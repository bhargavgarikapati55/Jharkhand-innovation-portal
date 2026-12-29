/**
 * Demo Users Repository
 * 
 * Contains mock user records for development and testing across all 7 portal roles.
 * Note: Database does not contain profiles.university_id; university affiliation
 * is captured via descriptive strings (institution / university name).
 */

export const DEMO_USERS = {
  student: {
    id: "usr-student-01",
    name: "Aman Verma",
    email: "aman.verma@bitmesra.ac.in",
    role: "student",
    roleLabel: "Student Innovator",
    district: "Ranchi",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    phone: "+91 98350 44120",
    // Student specifics
    college: "BIT Mesra, Ranchi",
    course: "B.Tech",
    branch: "Environmental Engineering",
    year: "3rd Year",
    skills: "IoT Sensing, Water Filtration, Micro-controller CAD, React, GIS",
    challengesCount: 1,
    solutionsCount: 4,
    upvotesCount: 388,
    projectsCount: 2,
    savedCount: 5
  },

  faculty: {
    id: "usr-faculty-01",
    name: "Dr. Rajesh Mukherjee",
    email: "r.mukherjee@iitism.ac.in",
    role: "faculty",
    roleLabel: "Faculty Researcher & Mentor",
    district: "Dhanbad",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    phone: "+91 94301 55670",
    // Faculty specifics
    university: "IIT (ISM) Dhanbad",
    department: "Centre for Innovation & Rural Technology",
    designation: "Associate Professor & Lab Head",
    researchAreas: "Rural Hydrology, Mine Water Desalination, Solar Cold Storage",
    expertise: "Membrane Distillation, Solar-Powered Reverse Osmosis, Heavy Metal Extraction",
    challengesCount: 2,
    solutionsCount: 6,
    upvotesCount: 612,
    projectsCount: 5,
    mentorshipRequests: 3
  },

  university: {
    id: "usr-univ-01",
    name: "Birsa Agricultural University (IPR & Innovation Hub)",
    email: "innovation.cell@bauranchi.org",
    role: "university",
    roleLabel: "University Incubation Hub",
    district: "Ranchi",
    avatar: "https://images.unsplash.com/photo-1562774053-701939374585?w=150&auto=format&fit=crop&q=80",
    phone: "+91 651 245567",
    // University specifics
    universityName: "Birsa Agricultural University",
    description: "State Agricultural University spearheading agro-tech mechanization, drought-resistant millets, and tribal farmer livelihood technology.",
    researchAreas: "Drought Resilience, Soil Nutrient Mapping, Farm Mechanization, Micro-Irrigation",
    facilities: "Central Soil Testing Lab, Cold Chain Testbed, Precision Drone Facility",
    innovationCenter: "Birsa AgTech Incubation & Technology Transfer Centre",
    incubationSupport: "Yes - Dedicated Incubator",
    contactEmail: "nodal.innovation@bauranchi.org",
    challengesCount: 8,
    solutionsCount: 19,
    activeStudents: 420,
    activeFaculty: 35
  },

  industry: {
    id: "usr-ind-01",
    name: "Jharkhand CleanTech & Minerals Labs",
    email: "rnd@jharkhandcleantech.in",
    role: "industry",
    roleLabel: "Industry Partner / Startup",
    district: "East Singhbhum",
    avatar: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=150&auto=format&fit=crop&q=80",
    phone: "+91 657 223400",
    // Industry specifics
    orgName: "Jharkhand CleanTech Solutions Pvt Ltd",
    industrySector: "Mining & Minerals",
    companyDesc: "Pioneering fly-ash aggregate utilization, circular economy mineral processing, and automated tailing filtration.",
    location: "Adityapur Industrial Area, Jamshedpur",
    expertise: "Tailing Recovery, Mine Drainage Neutralization, Eco-Concrete",
    contactEmail: "csr-partnerships@jharkhandcleantech.in",
    problemsPosted: 3,
    activePilots: 2,
    collaborationsCount: 4
  },

  government: {
    id: "usr-gov-01",
    name: "Pooja Sharma, IAS",
    email: "p.sharma.ias@jharkhand.gov.in",
    role: "government",
    roleLabel: "State Planning & Evaluation Official",
    district: "Ranchi",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    phone: "+91 651 240012",
    // Government specifics
    department: "Department of Planning & Information Technology, Govt of Jharkhand",
    designation: "Special Secretary & State Nodal Officer",
    orgDescription: "Oversees statewide digital delivery, district innovation challenges, and pilot deployments for tribal development.",
    contactInfo: "+91 651 240012 / nodal-it@jharkhand.gov.in",
    challengesCreated: 14,
    evaluatedCount: 48,
    activePilotsFunded: 6
  },

  citizen: {
    id: "usr-citizen-01",
    name: "Sunita Soren",
    email: "sunita.soren@jharkhand.in",
    role: "citizen",
    roleLabel: "Citizen Submitter",
    district: "Khunti",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    phone: "+91 94311 28945",
    // Citizen specifics
    interests: "Safe Drinking Water, Cold Storage for Minor Forest Produce, Solar Lighting",
    challengesCount: 3,
    solutionsCount: 0,
    upvotesCount: 142
  },

  admin: {
    id: "usr-admin-01",
    name: "State Innovation Directorate",
    email: "director.innovation@jharkhand.gov.in",
    role: "admin",
    roleLabel: "State Portal Administrator",
    district: "Ranchi",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
    phone: "+91 651 240099",
    department: "Jharkhand Innovation Council & Dept of Higher Education",
    challengesCount: 0,
    solutionsCount: 0,
    evaluatedCount: 120
  }
};
