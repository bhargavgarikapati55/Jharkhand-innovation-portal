-- ==============================================================================
-- Migration: Automatic Profile Creation via PostgreSQL Trigger on auth.users
-- File: supabase/migrations/20260906_create_profiles_trigger.sql
-- Description:
--   1. Ensures public.profiles has RLS enabled with strict, secure policies.
--   2. Defines handle_new_user() function with SECURITY DEFINER to bypass client RLS safely.
--   3. Creates on_auth_user_created trigger on auth.users for atomic profile provisioning.
--   4. Uses ON CONFLICT (id) DO UPDATE to prevent duplicate profile errors.
-- ==============================================================================

-- 1. Ensure public.profiles table exists and has RLS enabled
ALTER TABLE IF EXISTS public.profiles ENABLE ROW LEVEL SECURITY;

-- 2. Drop existing conflicting policies if any, and set strict policies
DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON public.profiles;
DROP POLICY IF EXISTS "Profiles are viewable by authenticated users" ON public.profiles;
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON public.profiles;

-- Allow reading profiles (needed across the portal for challenge/solution author attribution)
CREATE POLICY "Public profiles are viewable by everyone"
  ON public.profiles FOR SELECT
  USING (true);

-- Allow users to update ONLY their own profile row
CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Allow authenticated users to insert ONLY their own profile row
-- (Note: The trigger runs as SECURITY DEFINER so it can insert automatically,
-- but this policy ensures any direct client inserts are strictly restricted to auth.uid() = id)
CREATE POLICY "Users can insert own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- 3. Create or replace the handle_new_user function
-- SECURITY DEFINER allows the function to execute with the privileges of the database owner.
-- SET search_path = public mitigates search-path hijacking security risks.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_name text;
  v_role text;
  v_org text;
  v_district text;
  v_phone text;
BEGIN
  -- Extract metadata provided during supabase.auth.signUp({ options: { data: { ... } } })
  v_name := COALESCE(
    NEW.raw_user_meta_data->>'name',
    split_part(NEW.email, '@', 1),
    'Portal Contributor'
  );
  
  -- Sanitize role: strictly disallow client-side admin elevation
  v_role := COALESCE(NEW.raw_user_meta_data->>'role', 'citizen');
  IF v_role = 'admin' OR v_role NOT IN ('citizen', 'student', 'faculty', 'university', 'industry', 'government') THEN
    v_role := 'citizen';
  END IF;

  v_org := COALESCE(
    NEW.raw_user_meta_data->>'organization',
    NEW.raw_user_meta_data->>'college',
    NEW.raw_user_meta_data->>'universityName',
    NEW.raw_user_meta_data->>'institution'
  );

  v_district := COALESCE(
    NEW.raw_user_meta_data->>'district',
    'Ranchi'
  );

  v_phone := NEW.raw_user_meta_data->>'phone';

  -- Insert profile using auth.users.id
  INSERT INTO public.profiles (
    id,
    name,
    email,
    role,
    organization,
    district,
    phone,
    created_at,
    updated_at
  )
  VALUES (
    NEW.id,
    v_name,
    NEW.email,
    v_role,
    v_org,
    v_district,
    v_phone,
    NOW(),
    NOW()
  )
  ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    email = EXCLUDED.email,
    role = EXCLUDED.role,
    organization = COALESCE(EXCLUDED.organization, public.profiles.organization),
    district = COALESCE(EXCLUDED.district, public.profiles.district),
    phone = COALESCE(EXCLUDED.phone, public.profiles.phone),
    updated_at = NOW();

  RETURN NEW;
END;
$$;

-- 4. Create trigger on auth.users (runs after every new auth user is created)
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();
