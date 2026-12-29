/**
 * Jobs and Career-Punjab | Central Configuration
 * ----------------------------------------------
 * Paste your Supabase Project URL and Anon (public) Key below.
 * You can find both in: Supabase Dashboard -> Project Settings -> API
 *
 * NOTE: The Anon key is SAFE to use in frontend code ONLY because
 * supabase-schema.sql enables strict Row Level Security (RLS) on every table.
 * NEVER paste your service_role secret key here.
 */
window.SITE_CONFIG = {
  SITE_NAME: "Jobs and Career-Punjab",
  TAGLINE: "Verified Punjab Government, Banking & Private Job Alerts",
  YEAR: "2026",

  // Connected to your Supabase project (publishable key — safe for frontend with RLS)
  SUPABASE_URL: "https://xeqhdadjtnpxdvdfqieb.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_IFpNw1Luir0hw-2_-f2w1A_QanppXVU",

  // Internal email mapped silently when you type username "admin" on login.html
  // (You only ever have to type "admin" + your password — never this email!)
  ADMIN_EMAIL: "admin@jobsandcareerpunjab.com",

  // Category catalog & local photorealistic thumbnails
  CATEGORIES: [
    {
      name: "Police",
      label: "Police & Defence",
      subtitle: "Constable, SI & Armed Forces",
      image: "assets/cat-police.jpg",
      color: "#0d2a5c"
    },
    {
      name: "Teaching",
      label: "Teaching & Education",
      subtitle: "Master Cadre, ETT & Lecturers",
      image: "assets/cat-teaching.jpg",
      color: "#0f766e"
    },
    {
      name: "Health",
      label: "Health & Medical",
      subtitle: "Staff Nurse, Doctors & Lab Tech",
      image: "assets/cat-health.jpg",
      color: "#b8125f"
    },
    {
      name: "Banking",
      label: "Banking & Finance",
      subtitle: "SBI, IBPS, PNB & Cooperative",
      image: "assets/cat-office.jpg",
      color: "#b45309"
    },
    {
      name: "Clerk & SSC",
      label: "Clerk, PSSSB & SSC",
      subtitle: "State Boards, DEO & Patwari",
      image: "assets/cat-office.jpg",
      color: "#1e3a8a"
    },
    {
      name: "Railways",
      label: "Railways & Technical",
      subtitle: "RRC, RRB, Apprentice & ITI",
      image: "assets/hero-banner.jpg",
      color: "#334155"
    },
    {
      name: "Private",
      label: "Private Sector",
      subtitle: "IT, Retail, Sales & Corporate",
      image: "assets/cat-office.jpg",
      color: "#4338ca"
    }
  ],

  PUNJAB_DISTRICTS: [
    "Amritsar", "Barnala", "Bathinda", "Faridkot", "Fatehgarh Sahib",
    "Fazilka", "Firozpur", "Gurdaspur", "Hoshiarpur", "Jalandhar",
    "Kapurthala", "Ludhiana", "Malerkotla", "Mansa", "Moga",
    "Mohali (SAS Nagar)", "Muktsar", "Pathankot", "Patiala", "Rupnagar",
    "Sangrur", "SBS Nagar (Nawanshahr)", "Tarn Taran", "Chandigarh", "Other State"
  ],

  QUALIFICATIONS: [
    "10th Pass",
    "12th Pass",
    "ITI / Diploma",
    "Graduate (Any Stream)",
    "B.Ed / ETT / PSTET",
    "B.Sc Nursing / GNM / Medical",
    "B.Tech / BCA / MCA",
    "Post Graduate",
    "Other"
  ]
};
