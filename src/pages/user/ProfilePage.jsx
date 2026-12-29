import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { JHARKHAND_DISTRICTS, INNOVATION_CATEGORIES } from '../../data/districts';
import Sidebar from '../../components/layout/Sidebar';
import Button from '../../components/common/Button';
import { User, Mail, Phone, MapPin, Building, Award, Save, ShieldCheck } from 'lucide-react';

export default function ProfilePage() {
  const { currentUser, updateProfile } = useAuth();
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '+91 94311 28945',
    district: currentUser?.district || 'Ranchi',
    occupation: currentUser?.occupation || 'Community Lead & Social Worker',
    institution: currentUser?.institution || 'Birla Institute of Technology (BIT) Mesra',
    bio: 'Passionate about leveraging decentralized engineering and community empowerment to address drinking water, clean energy, and education across Jharkhand.'
  });

  const [saving, setSaving] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      updateProfile(formData);
      showToast('Profile information updated successfully!', 'success');
      setSaving(false);
    }, 400);
  };

  return (
    <div className="py-8 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <Sidebar />

        <div className="flex-1 w-full space-y-6">
          <div>
            <h1 className="font-headline text-2xl font-bold text-primary">
              User Profile & Credentials
            </h1>
            <p className="text-xs text-on-surface-variant">
              Manage your personal and institutional details registered on the portal.
            </p>
          </div>

          <div className="glass-card rounded-3xl p-6 sm:p-10 border border-outline-variant/30 shadow-xl">
            {/* Top Avatar Banner */}
            <div className="flex flex-col sm:flex-row items-center gap-6 pb-8 border-b border-outline-variant/30 mb-8 text-center sm:text-left">
              <img
                src={currentUser?.avatar}
                alt={currentUser?.name}
                className="w-24 h-24 rounded-full object-cover border-4 border-primary-fixed shadow-md"
              />
              <div className="space-y-1">
                <div className="flex items-center gap-2 justify-center sm:justify-start">
                  <h2 className="font-headline text-xl font-bold text-on-surface">
                    {currentUser?.name}
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-primary-fixed/60 text-primary border border-primary-fixed">
                    {currentUser?.roleLabel}
                  </span>
                </div>
                <div className="text-xs text-secondary font-semibold">
                  {currentUser?.institution || currentUser?.occupation}
                </div>
                <div className="text-xs text-on-surface-variant flex items-center gap-1 justify-center sm:justify-start">
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                  <span>{currentUser?.district} District Nodal Division</span>
                </div>
              </div>
            </div>

            {/* Profile Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full text-xs font-medium p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full text-xs font-medium p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full text-xs font-medium p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                    Primary District (Jharkhand)
                  </label>
                  <select
                    value={formData.district}
                    onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                    className="w-full text-xs font-medium p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary"
                  >
                    {JHARKHAND_DISTRICTS.map((d) => (
                      <option key={d.id} value={d.name}>
                        {d.name} ({d.region})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                  Bio / Focus Scope
                </label>
                <textarea
                  rows={3}
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  className="w-full text-xs font-medium p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary"
                />
              </div>

              <div className="flex justify-end pt-4 border-t border-outline-variant/30">
                <Button type="submit" variant="primary" size="md" loading={saving} icon={Save}>
                  Save Profile Changes
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
