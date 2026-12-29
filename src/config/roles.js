/**
 * Central Role Configuration
 * 
 * Single source of truth for frontend role definitions, navigation items,
 * registration fields, and UI permissions.
 * 
 * NOTE FOR SUPABASE INTEGRATION:
 * When Supabase Auth is connected, the user's role will be loaded from
 * `profiles.role` in the database. This configuration will remain the
 * frontend UI mapping for those database role strings.
 */

export const ROLES = {
  student: {
    id: 'student',
    label: 'Student',
    tagline: 'Discover real-world challenges, submit solutions and collaborate on projects.',
    icon: 'GraduationCap',
    dashboardRoute: '/dashboard/student',
    isPublic: true,
    navigation: [
      { label: 'Dashboard', path: '/dashboard/student', icon: 'LayoutDashboard' },
      { label: 'Explore Challenges', path: '/challenges', icon: 'Search' },
      { label: 'My Solutions', path: '/my-solutions', icon: 'Lightbulb' },
      { label: 'My Projects', path: '/dashboard/student#projects', icon: 'FolderGit2' },
      { label: 'Saved Challenges', path: '/dashboard/student#saved', icon: 'Bookmark' },
      { label: 'Profile', path: '/profile', icon: 'User' }
    ],
    allowedActions: [
      'explore_challenges',
      'submit_solution',
      'save_challenges',
      'join_project',
      'comment_solutions'
    ],
    registrationFields: [
      { name: 'college', label: 'College / University', type: 'text', placeholder: 'e.g. BIT Mesra / NIT Jamshedpur', required: true },
      { name: 'course', label: 'Course / Degree', type: 'text', placeholder: 'e.g. B.Tech / M.Sc / Polytechnic', required: true },
      { name: 'branch', label: 'Branch / Department', type: 'text', placeholder: 'e.g. Environmental Engineering / Computer Science', required: true },
      { name: 'year', label: 'Year of Study', type: 'select', options: ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Postgraduate', 'PhD Scholar'], required: true },
      { name: 'skills', label: 'Technical & Practical Skills', type: 'text', placeholder: 'e.g. IoT, GIS Mapping, Water Testing, React, CAD', required: false }
    ]
  },

  faculty: {
    id: 'faculty',
    label: 'Faculty / Researcher',
    tagline: 'Mentor students, research local problems, lead funded projects and validate solutions.',
    icon: 'BookOpenCheck',
    dashboardRoute: '/dashboard/faculty',
    isPublic: true,
    navigation: [
      { label: 'Dashboard', path: '/dashboard/faculty', icon: 'LayoutDashboard' },
      { label: 'Explore Challenges', path: '/challenges', icon: 'Search' },
      { label: 'Student Solutions', path: '/dashboard/faculty#solutions', icon: 'Lightbulb' },
      { label: 'Mentorship', path: '/dashboard/faculty#mentorship', icon: 'Award' },
      { label: 'My Projects', path: '/dashboard/faculty#projects', icon: 'FolderGit2' },
      { label: 'Collaborations', path: '/dashboard/faculty#collaborations', icon: 'Network' },
      { label: 'Profile', path: '/profile', icon: 'User' }
    ],
    allowedActions: [
      'explore_challenges',
      'mentor_students',
      'create_project',
      'validate_solutions',
      'apply_grants'
    ],
    registrationFields: [
      { name: 'university', label: 'University / Institute', type: 'text', placeholder: 'e.g. IIT (ISM) Dhanbad / Ranchi University', required: true },
      { name: 'department', label: 'Department', type: 'text', placeholder: 'e.g. Centre for Rural Technology', required: true },
      { name: 'designation', label: 'Academic Designation', type: 'text', placeholder: 'e.g. Associate Professor / Principal Investigator', required: true },
      { name: 'researchAreas', label: 'Primary Research Areas', type: 'text', placeholder: 'e.g. Renewable Energy, Hydrology, Mine Reclamation', required: true },
      { name: 'expertise', label: 'Technical Expertise / Lab Facilities', type: 'textarea', placeholder: 'Describe your lab capabilities and research focus', required: false }
    ]
  },

  university: {
    id: 'university',
    label: 'University',
    tagline: 'Publish challenges, manage projects and connect students with industry.',
    icon: 'School',
    dashboardRoute: '/dashboard/university',
    isPublic: true,
    navigation: [
      { label: 'Dashboard', path: '/dashboard/university', icon: 'LayoutDashboard' },
      { label: 'Explore Challenges', path: '/challenges', icon: 'Search' },
      { label: 'Manage Challenges', path: '/admin/challenges', icon: 'FolderGit2' },
      { label: 'Student Solutions', path: '/dashboard/university#solutions', icon: 'Lightbulb' },
      { label: 'Students', path: '/dashboard/university#students', icon: 'GraduationCap' },
      { label: 'Faculty', path: '/dashboard/university#faculty', icon: 'Users' },
      { label: 'Projects', path: '/dashboard/university#projects', icon: 'Briefcase' },
      { label: 'Collaborations', path: '/universities', icon: 'Handshake' },
      { label: 'Analytics', path: '/dashboard/university#analytics', icon: 'BarChart3' },
      { label: 'Profile', path: '/profile', icon: 'School' }
    ],
    allowedActions: [
      'publish_challenge',
      'manage_projects',
      'manage_students',
      'manage_faculty',
      'partner_industry',
      'view_analytics'
    ],
    registrationFields: [
      { name: 'universityName', label: 'University / Institute Name', type: 'text', placeholder: 'e.g. Birsa Agricultural University', required: true },
      { name: 'description', label: 'Institution Overview', type: 'textarea', placeholder: 'Overview of academic institution and regional mandate', required: true },
      { name: 'researchAreas', label: 'Key Research Centers', type: 'text', placeholder: 'e.g. Agronomy, Precision Farming, Biotechnology', required: true },
      { name: 'facilities', label: 'Testing & Fabrication Facilities', type: 'text', placeholder: 'e.g. Central Instrumentation Facility, Soil Testing Lab', required: false },
      { name: 'innovationCenter', label: 'Innovation / IPR Cell Name', type: 'text', placeholder: 'e.g. Birsa Tech Transfer & Incubation Cell', required: false },
      { name: 'incubationSupport', label: 'Incubation Support Available', type: 'select', options: ['Yes - Dedicated Incubator', 'Yes - Seed Funding Only', 'In Progress', 'No'], required: true },
      { name: 'contactEmail', label: 'Official Registrar / Nodal Email', type: 'email', placeholder: 'nodal.innovation@university.ac.in', required: true }
    ]
  },

  industry: {
    id: 'industry',
    label: 'Industry / Startup',
    tagline: 'Post problems, discover solutions and collaborate with universities.',
    icon: 'Briefcase',
    dashboardRoute: '/dashboard/industry',
    isPublic: true,
    navigation: [
      { label: 'Dashboard', path: '/dashboard/industry', icon: 'LayoutDashboard' },
      { label: 'Post Industry Problem', path: '/submit-challenge', icon: 'PlusCircle' },
      { label: 'Explore Challenges', path: '/challenges', icon: 'Search' },
      { label: 'Solutions Received', path: '/industry/problems', icon: 'CheckSquare' },
      { label: 'Shortlisted Solutions', path: '/industry/problems#shortlisted', icon: 'Award' },
      { label: 'Collaboration Requests', path: '/dashboard/industry#collaborations', icon: 'Handshake' },
      { label: 'University Partners', path: '/universities', icon: 'School' },
      { label: 'Active Projects', path: '/dashboard/industry#projects', icon: 'FolderGit2' },
      { label: 'Analytics', path: '/dashboard/industry#analytics', icon: 'BarChart3' },
      { label: 'Profile', path: '/profile', icon: 'Building2' }
    ],
    allowedActions: [
      'post_industry_problem',
      'explore_solutions',
      'request_collaboration',
      'sponsor_pilot',
      'hire_talent'
    ],
    registrationFields: [
      { name: 'orgName', label: 'Organization / Startup Name', type: 'text', placeholder: 'e.g. Jharkhand CleanTech Solutions Pvt Ltd', required: true },
      { name: 'industrySector', label: 'Industry Sector', type: 'select', options: ['Mining & Minerals', 'Clean Energy & Solar', 'Agri-Tech & Food Processing', 'Manufacturing & Metals', 'Waste Management', 'Healthcare & Biotech', 'IT & Digital Services'], required: true },
      { name: 'companyDesc', label: 'Company Description', type: 'textarea', placeholder: 'Brief summary of commercial focus and CSR / innovation initiatives', required: true },
      { name: 'location', label: 'Operational Hub / Plant Location', type: 'text', placeholder: 'e.g. Jamshedpur Industrial Area / Namkum Ranchi', required: true },
      { name: 'expertise', label: 'Technical Problem Areas / Needs', type: 'text', placeholder: 'e.g. Fly Ash Utilization, Effluent Treatment, Automation', required: false },
      { name: 'contactEmail', label: 'Partnerships / R&D Contact Email', type: 'email', placeholder: 'partnerships@company.com', required: true }
    ]
  },

  government: {
    id: 'government',
    label: 'Government',
    tagline: 'Publish societal challenges and monitor innovation outcomes.',
    icon: 'Landmark',
    dashboardRoute: '/dashboard/government',
    isPublic: true,
    navigation: [
      { label: 'Dashboard', path: '/dashboard/government', icon: 'LayoutDashboard' },
      { label: 'Create Societal Challenge', path: '/submit-challenge', icon: 'PlusCircle' },
      { label: 'Explore Challenges', path: '/challenges', icon: 'Search' },
      { label: 'Solutions Received', path: '/government/challenges', icon: 'FolderGit2' },
      { label: 'Review Solutions', path: '/government/challenges/JH-2024-8902A/solutions', icon: 'CheckSquare' },
      { label: 'Shortlisted Solutions', path: '/government/challenges#shortlisted', icon: 'Award' },
      { label: 'Accepted Solutions', path: '/government/challenges#accepted', icon: 'CheckCircle2' },
      { label: 'Active Projects', path: '/dashboard/government#projects', icon: 'Briefcase' },
      { label: 'Impact Tracking', path: '/impact', icon: 'TrendingUp' },
      { label: 'Analytics', path: '/dashboard/government#analytics', icon: 'BarChart3' },
      { label: 'Profile', path: '/profile', icon: 'Landmark' }
    ],
    allowedActions: [
      'publish_societal_challenge',
      'triage_challenges',
      'review_solutions',
      'monitor_impact',
      'fund_pilots'
    ],
    registrationFields: [
      { name: 'department', label: 'Department / Board / Agency', type: 'text', placeholder: 'e.g. Department of Drinking Water & Sanitation', required: true },
      { name: 'designation', label: 'Official Designation', type: 'text', placeholder: 'e.g. District Nodal Officer / Superintending Engineer', required: true },
      { name: 'orgDescription', label: 'Administrative Mandate', type: 'textarea', placeholder: 'Brief scope of administrative jurisdiction and focus programs', required: false },
      { name: 'contactInfo', label: 'Official Govt Helpline / Phone', type: 'tel', placeholder: '+91 651 2400000', required: true }
    ]
  },

  citizen: {
    id: 'citizen',
    label: 'Citizen',
    tagline: 'Report societal problems and contribute ideas to improve communities.',
    icon: 'Users',
    dashboardRoute: '/dashboard/citizen',
    isPublic: true,
    navigation: [
      { label: 'Dashboard', path: '/dashboard/citizen', icon: 'LayoutDashboard' },
      { label: 'Report a Problem', path: '/submit-challenge', icon: 'PlusCircle' },
      { label: 'Explore Challenges', path: '/challenges', icon: 'Search' },
      { label: 'My Problems', path: '/my-challenges', icon: 'FolderGit2' },
      { label: 'My Ideas', path: '/dashboard/citizen#ideas', icon: 'Lightbulb' },
      { label: 'Saved Challenges', path: '/dashboard/citizen#saved', icon: 'Bookmark' },
      { label: 'Activity', path: '/dashboard/citizen#activity', icon: 'Activity' },
      { label: 'Profile', path: '/profile', icon: 'User' }
    ],
    allowedActions: [
      'report_problem',
      'explore_challenges',
      'upvote_challenges',
      'submit_ideas',
      'track_resolutions'
    ],
    registrationFields: [
      { name: 'interests', label: 'Primary Areas of Civic Interest', type: 'text', placeholder: 'e.g. Drinking Water, Village Roads, Primary Health, Solar Lighting', required: false }
    ]
  },

  admin: {
    id: 'admin',
    label: 'Admin',
    tagline: 'Statewide governance, platform oversight, and analytics.',
    icon: 'ShieldAlert',
    dashboardRoute: '/dashboard/admin',
    isPublic: false, // EXCLUDED from public registration
    navigation: [
      { label: 'Dashboard', path: '/dashboard/admin', icon: 'LayoutDashboard' },
      { label: 'Users', path: '/admin/users', icon: 'Users' },
      { label: 'Challenges', path: '/admin/challenges', icon: 'FolderGit2' },
      { label: 'Solutions', path: '/admin/solutions', icon: 'CheckSquare' },
      { label: 'Projects', path: '/dashboard/admin#projects', icon: 'Briefcase' },
      { label: 'Universities', path: '/universities', icon: 'School' },
      { label: 'Industry Partners', path: '/dashboard/admin#industry', icon: 'Building2' },
      { label: 'Government', path: '/dashboard/admin#government', icon: 'Landmark' },
      { label: 'Analytics', path: '/dashboard/admin#analytics', icon: 'BarChart3' },
      { label: 'Settings', path: '/settings', icon: 'Settings' }
    ],
    allowedActions: [
      'all'
    ],
    registrationFields: []
  }
};

/**
 * Public roles selectable during onboarding
 */
export const PUBLIC_ROLES = Object.values(ROLES).filter((r) => r.isPublic);

/**
 * Helper to get role configuration by key safely
 */
export function getRoleConfig(roleKey) {
  return ROLES[roleKey] || ROLES.citizen;
}
