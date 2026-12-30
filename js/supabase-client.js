/**
 * Jobs and Career-Punjab | Shared Supabase Client & UI Utilities
 */
(function () {
  const cfg = window.SITE_CONFIG || {};
  const isConfigured =
    typeof cfg.SUPABASE_URL === "string" &&
    cfg.SUPABASE_URL.startsWith("https://") &&
    !cfg.SUPABASE_URL.includes("YOUR_PROJECT_ID") &&
    typeof cfg.SUPABASE_ANON_KEY === "string" &&
    cfg.SUPABASE_ANON_KEY.length > 20 &&
    !cfg.SUPABASE_ANON_KEY.includes("YOUR_SUPABASE_ANON_KEY");

  let sbClient = null;
  if (isConfigured && window.supabase && typeof window.supabase.createClient === "function") {
    sbClient = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    });
  }

  // Fallback demo jobs shown ONLY before Supabase keys are added in js/config.js
  const offsetDate = (days) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  };

  const DEMO_JOBS = [
    {
      id: "demo-police-constable",
      title: "Punjab Police Constable Recruitment 2027",
      department: "Punjab Police Department",
      category: "Police",
      location: "All Districts, Punjab",
      vacancies: 1746,
      qualification: "12th Pass (with Punjabi up to Matric)",
      salary: "Rs. 19,900 / month (Initial Pay)",
      age_limit: "18 to 28 years (relaxation as per Govt rules)",
      application_fee: "Gen: Rs. 1,150 | SC/ST/BC: Rs. 650 | Ex-Servicemen: Rs. 500",
      advertisement_no: "PP/CONST/2027/01",
      posted_date: offsetDate(-5),
      last_date: offsetDate(28),
      exam_date: "To be announced on official portal",
      status: "Open",
      selection_process: "1. Computer Based Test (CBT)\n2. Physical Measurement Test (PMT)\n3. Physical Screening Test (PST)\n4. Document Verification & Medical",
      how_to_apply: "Click Apply Online to redirect to the official Punjab Police recruitment website, register using mobile/email, upload required documents, pay the application fee online, and print the confirmation slip.",
      description: "Punjab Police invites online applications from eligible male and female candidates for District and Armed Police Cadre Constable vacancies. Always verify physical standards and category-wise seat distribution from the official notification PDF before submitting.",
      apply_url: "https://www.punjabpolice.gov.in/",
      notification_url: "https://www.punjabpolice.gov.in/",
      official_website_url: "https://www.punjabpolice.gov.in/",
      image_url: "assets/cat-police.jpg",
      is_featured: true,
      apply_clicks: 128
    },
    {
      id: "demo-psssb-clerk",
      title: "PSSSB Clerk & Data Entry Operator Posts",
      department: "Subordinate Services Selection Board, Punjab",
      category: "Clerk & SSC",
      location: "Mohali / Across Punjab",
      vacancies: 420,
      qualification: "Graduate + 120 hrs Computer Course (ISO certified)",
      salary: "Rs. 19,900 - 63,200 (Pay Level 2)",
      age_limit: "18 to 37 years",
      application_fee: "Gen: Rs. 1,000 | SC/BC/EWS: Rs. 250 | Ex-Servicemen: Rs. 200",
      advertisement_no: "PSSSB/ADVT/04/2027",
      posted_date: offsetDate(-8),
      last_date: offsetDate(5),
      exam_date: "Tentative: Q1 2027",
      status: "Closing Soon",
      selection_process: "1. Written Objective Examination\n2. Punjabi & English Typing Test (30 WPM)\n3. Counselling & Document Verification",
      how_to_apply: "Click Apply Online to open the official PSSSB portal. Fill in your personal, educational, and category details accurately and submit the fee before the last date.",
      description: "Online applications are invited for Clerk, Clerk-cum-Data Entry Operator, and IT Clerk vacancies across various Punjab State Government departments.",
      apply_url: "https://sssb.punjab.gov.in/",
      notification_url: "https://sssb.punjab.gov.in/",
      official_website_url: "https://sssb.punjab.gov.in/",
      image_url: "assets/cat-office.jpg",
      is_featured: true,
      apply_clicks: 94
    },
    {
      id: "demo-master-cadre",
      title: "Master Cadre & ETT Teacher Recruitment",
      department: "Department of School Education, Punjab",
      category: "Teaching",
      location: "Punjab State Schools",
      vacancies: 680,
      qualification: "Graduate + B.Ed / ETT & PSTET Qualified",
      salary: "Rs. 35,400 / month (Initial Pay)",
      age_limit: "18 to 37 years (age relaxation applicable)",
      application_fee: "Gen/OBC: Rs. 1,000 | SC/ST: Rs. 500",
      advertisement_no: "EDU/PB/MC/2027/02",
      posted_date: offsetDate(-3),
      last_date: offsetDate(35),
      exam_date: "As notified by Education Recruitment Board",
      status: "Open",
      selection_process: "1. Subject-specific Written Examination\n2. Merit List Preparation\n3. Scrutiny of Original Documents",
      how_to_apply: "Use the Apply Online link to open the official Education Recruitment Board Punjab website. Register, choose subject category, upload scanned certificates, and submit online.",
      description: "Recruitment for Science, Mathematics, English, Punjabi, and Social Studies teachers under the Department of School Education, Punjab.",
      apply_url: "https://educationrecruitmentboard.com/",
      notification_url: "https://educationrecruitmentboard.com/",
      official_website_url: "https://educationrecruitmentboard.com/",
      image_url: "assets/cat-teaching.jpg",
      is_featured: true,
      apply_clicks: 76
    },
    {
      id: "demo-bfuhs-nurse",
      title: "Staff Nurse & Medical Officer Vacancies",
      department: "Baba Farid University of Health Sciences (BFUHS)",
      category: "Health",
      location: "Faridkot / Govt Hospitals, Punjab",
      vacancies: 250,
      qualification: "B.Sc Nursing / GNM / MBBS with PNRC Registration",
      salary: "Rs. 29,200 - 53,100 / month",
      age_limit: "18 to 37 years",
      application_fee: "Gen: Rs. 1,770 | SC: Rs. 885 (including GST)",
      advertisement_no: "BFUHS/NHM/2027/11",
      posted_date: offsetDate(-10),
      last_date: offsetDate(4),
      exam_date: "Will be notified via official website",
      status: "Closing Soon",
      selection_process: "1. Written Recruitment Exam\n2. Clinical / Practical Verification\n3. Document Scrutiny",
      how_to_apply: "Redirect to the official BFUHS portal via Apply Online, register candidate profile, upload nursing/medical registration certificate, and pay online.",
      description: "BFUHS invites applications on behalf of Health & Family Welfare Department Punjab for Staff Nurse, Lab Technician, and Medical Officer positions across district hospitals.",
      apply_url: "https://bfuhs.ac.in/",
      notification_url: "https://bfuhs.ac.in/",
      official_website_url: "https://bfuhs.ac.in/",
      image_url: "assets/cat-health.jpg",
      is_featured: false,
      apply_clicks: 63
    },
    {
      id: "demo-sbi-clerk",
      title: "SBI Junior Associate (Customer Support & Sales)",
      department: "State Bank of India",
      category: "Banking",
      location: "Punjab Circle & Pan India",
      vacancies: 1200,
      qualification: "Any Graduate from recognized University",
      salary: "Rs. 24,050 - 64,480 + Allowances",
      age_limit: "20 to 28 years",
      application_fee: "Gen/OBC/EWS: Rs. 750 | SC/ST/PwBD: Nil",
      advertisement_no: "CRPD/CR/2026-27/18",
      posted_date: offsetDate(-2),
      last_date: offsetDate(22),
      exam_date: "Prelims & Mains (Official Schedule)",
      status: "Open",
      selection_process: "1. Preliminary Online Exam\n2. Main Online Exam\n3. Local Language Proficiency Test (Punjabi)",
      how_to_apply: "Click Apply Online to open the official SBI Careers portal. Complete online registration, upload photo/signature, and keep a printout of your e-receipt.",
      description: "Join India's largest public sector bank as a Junior Associate (Clerk) in the Punjab Circle. Proficiency in Punjabi reading, writing, and speaking is required.",
      apply_url: "https://sbi.co.in/web/careers",
      notification_url: "https://sbi.co.in/web/careers",
      official_website_url: "https://sbi.co.in/",
      image_url: "assets/cat-office.jpg",
      is_featured: true,
      apply_clicks: 152
    },
    {
      id: "demo-railway-tech",
      title: "Northern Railway Apprentice & Technician Posts",
      department: "Railway Recruitment Cell (RRC), Northern Railway",
      category: "Railways",
      location: "Ludhiana / Amritsar / Jalandhar",
      vacancies: 890,
      qualification: "10th Pass + ITI in relevant trade",
      salary: "Rs. 19,900 - 35,400 / month + Allowances",
      age_limit: "15 to 24 years (Apprentice) / 18 to 33 (Tech)",
      application_fee: "Gen/OBC: Rs. 100 | SC/ST/Women/PwBD: Exempted",
      advertisement_no: "RRC/NR/07/2027",
      posted_date: offsetDate(-4),
      last_date: offsetDate(40),
      exam_date: "Merit / CBT as per official notification",
      status: "Open",
      selection_process: "1. Merit List / CBT Screening\n2. Document Verification\n3. Medical Fitness Exam",
      how_to_apply: "Click Apply Online to visit the official RRC Northern Railway recruitment website, fill trade preferences and ITI marks accurately, and submit.",
      description: "Applications invited across Punjab workshops and divisions (Ludhiana, Amritsar, Firozpur, Jalandhar) for Apprentice and Technician trade openings.",
      apply_url: "https://www.rrcnr.org/",
      notification_url: "https://www.rrcnr.org/",
      official_website_url: "https://www.rrcnr.org/",
      image_url: "assets/cat-office.jpg",
      is_featured: false,
      apply_clicks: 81
    }
  ];

  // Safe HTML escaping
  function escapeHtml(val) {
    return String(val ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Safe URL validation (allows http, https, or local assets/*.png|jpg|svg|webp)
  function sanitizeUrl(url, fallback = "#") {
    const s = String(url ?? "").trim();
    if (!s) return fallback;
    if (/^https?:\/\//i.test(s)) return s;
    if (/^(assets\/|images\/)[a-zA-Z0-9_./-]+\.(png|jpg|jpeg|webp|svg)$/i.test(s)) return s;
    return fallback;
  }

  function getCategoryMeta(catName) {
    const list = cfg.CATEGORIES || [];
    return (
      list.find((c) => c.name.toLowerCase() === String(catName || "").toLowerCase()) || {
        name: catName || "General",
        label: catName || "General Jobs",
        image: "assets/cat-office.jpg",
        color: "#0d2a5c"
      }
    );
  }

  function getJobImage(job) {
    const raw = sanitizeUrl(job && job.image_url, "");
    if (raw) return raw;
    return getCategoryMeta(job && job.category).image;
  }

  function daysUntil(dateStr) {
    if (!dateStr) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(dateStr + "T00:00:00");
    if (Number.isNaN(target.getTime())) return null;
    return Math.round((target - today) / (1000 * 60 * 60 * 24));
  }

  function getEffectiveStatus(job) {
    const d = daysUntil(job.last_date);
    if (job.status === "Closed" || (d !== null && d < 0)) return "Closed";
    if (job.status === "Closing Soon" || (d !== null && d >= 0 && d <= 7)) return "Closing Soon";
    return "Open";
  }

  function formatDate(dateStr) {
    if (!dateStr) return "—";
    const d = new Date(dateStr + "T00:00:00");
    if (Number.isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  }

  function formatDateTime(isoStr) {
    if (!isoStr) return "—";
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return isoStr;
    return d.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  function statusBadgeHtml(status) {
    if (status === "Closing Soon") {
      return '<span class="badge badge-soon">Closing Soon</span>';
    }
    if (status === "Closed") {
      return '<span class="badge badge-closed">Closed</span>';
    }
    return '<span class="badge badge-open">Open Now</span>';
  }

  function showToast(message, type = "info") {
    let container = document.getElementById("toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-container";
      container.className = "toast-container";
      document.body.appendChild(container);
    }
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add("show"));
    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 300);
    }, 3400);
  }

  // Data layer: Jobs
  const DEMO_JOBS_KEY = "jcp_demo_jobs_v1";
  const DEMO_USERS_KEY = "jcp_demo_users_v1";
  const DEMO_CURRENT_USER_KEY = "jcp_demo_current_user_v1";
  const DEMO_ADMIN_KEY = "jcp_demo_admin_v1";
  const DEMO_SETTINGS_KEY = "jcp_demo_settings_v1";

  function readJson(storage, key, fallback) {
    try {
      const raw = storage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeJson(storage, key, val) {
    try {
      storage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  function getDemoJobs() {
    const saved = readJson(localStorage, DEMO_JOBS_KEY, null);
    if (Array.isArray(saved) && saved.length > 0) return saved;
    writeJson(localStorage, DEMO_JOBS_KEY, DEMO_JOBS);
    return DEMO_JOBS.slice();
  }

  function saveDemoJobs(list) {
    writeJson(localStorage, DEMO_JOBS_KEY, list);
  }

  function getDemoUsers() {
    return readJson(localStorage, DEMO_USERS_KEY, []);
  }

  function saveDemoUsers(list) {
    writeJson(localStorage, DEMO_USERS_KEY, list);
  }

  function getDemoCurrentUser() {
    return readJson(sessionStorage, DEMO_CURRENT_USER_KEY, null) || readJson(localStorage, DEMO_CURRENT_USER_KEY, null);
  }

  function setDemoCurrentUser(userObj) {
    writeJson(sessionStorage, DEMO_CURRENT_USER_KEY, userObj);
    writeJson(localStorage, DEMO_CURRENT_USER_KEY, userObj);
  }

  function isDemoAdmin() {
    return !isConfigured && sessionStorage.getItem(DEMO_ADMIN_KEY) === "1";
  }

  function setDemoAdmin(active) {
    if (!isConfigured && active) {
      sessionStorage.setItem(DEMO_ADMIN_KEY, "1");
    } else {
      sessionStorage.removeItem(DEMO_ADMIN_KEY);
    }
  }

  function clearAllDemoAuth() {
    sessionStorage.removeItem(DEMO_CURRENT_USER_KEY);
    localStorage.removeItem(DEMO_CURRENT_USER_KEY);
    sessionStorage.removeItem(DEMO_ADMIN_KEY);
  }

  function getDemoSettings() {
    const defaults = {
      ticker_text: "Latest 2026–27 Punjab Government, Banking & Private Job alerts updated daily. Create a free account to save jobs and track your official applications!",
      contact_email: "support@jobsandcareerpunjab.in",
      contact_phone: "+91 98765 00000",
      telegram_url: "",
      youtube_url: "",
      whatsapp_url: ""
    };
    const saved = readJson(localStorage, DEMO_SETTINGS_KEY, null);
    return saved ? { ...defaults, ...saved } : defaults;
  }

  function saveDemoSettings(obj) {
    writeJson(localStorage, DEMO_SETTINGS_KEY, obj);
  }

  // Gate public portal pages so login.html always opens first
  async function requireSiteAccess() {
    if (sbClient) {
      const session = await getSession();
      if (!session) {
        window.location.replace("login.html");
        return false;
      }
      return true;
    }
    if (getDemoCurrentUser() || isDemoAdmin()) {
      return true;
    }
    window.location.replace("login.html");
    return false;
  }

  async function fetchJobs() {
    if (!sbClient) {
      return { jobs: getDemoJobs(), fromDemo: true };
    }
    const { data, error } = await sbClient
      .from("jobs")
      .select("*")
      .order("is_featured", { ascending: false })
      .order("posted_date", { ascending: false })
      .order("created_at", { ascending: false });

    if (error) throw error;
    return { jobs: data || [], fromDemo: false };
  }

  async function fetchJobById(id) {
    if (!sbClient) {
      const list = getDemoJobs();
      const found = list.find((j) => j.id === id) || list[0];
      return { job: found || null, related: list.filter((j) => j.id !== (found && found.id)).slice(0, 3), fromDemo: true };
    }
    const { data, error } = await sbClient.from("jobs").select("*").eq("id", id).maybeSingle();
    if (error) throw error;
    if (!data) return { job: null, related: [], fromDemo: false };

    const { data: relatedData } = await sbClient
      .from("jobs")
      .select("*")
      .neq("id", id)
      .order("is_featured", { ascending: false })
      .order("last_date", { ascending: true })
      .limit(4);

    return { job: data, related: relatedData || [], fromDemo: false };
  }

  async function fetchSiteSettings() {
    if (!sbClient) return getDemoSettings();
    const defaults = getDemoSettings();
    const { data, error } = await sbClient.from("site_settings").select("*").eq("id", 1).maybeSingle();
    if (error || !data) return defaults;
    return { ...defaults, ...data };
  }

  // Auth helpers
  async function getSession() {
    if (!sbClient) return null;
    const { data, error } = await sbClient.auth.getSession();
    if (error) return null;
    return data.session || null;
  }

  async function getCurrentUserProfile() {
    const session = await getSession();
    if (!session || !sbClient) return { session: null, profile: null };
    const { data, error } = await sbClient
      .from("profiles")
      .select("*")
      .eq("id", session.user.id)
      .maybeSingle();
    if (error) return { session, profile: null };
    return { session, profile: data };
  }

  // Record apply-click without ever blocking the official portal redirect
  async function trackApplyClick(job) {
    if (!sbClient || !job || !job.id) return;
    // Don't track demo string IDs in Supabase UUID RPC
    if (String(job.id).startsWith("demo-")) return;
    try {
      sbClient.rpc("track_apply_click", { p_job_id: job.id }).then(() => {}).catch(() => {});
      const session = await getSession();
      if (session) {
        sbClient
          .from("applications")
          .upsert(
            {
              user_id: session.user.id,
              job_id: job.id,
              apply_url: sanitizeUrl(job.apply_url, "https://example.com"),
              clicked_at: new Date().toISOString()
            },
            { onConflict: "user_id,job_id" }
          )
          .then(() => {})
          .catch(() => {});
      }
    } catch (_) {
      // Never block redirect
    }
  }

  // Populate dynamic auth button & mobile menu toggle on public pages
  async function initPublicChrome() {
    const toggle = document.getElementById("nav-toggle");
    const navLinks = document.getElementById("nav-links");
    if (toggle && navLinks) {
      toggle.addEventListener("click", () => {
        const expanded = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!expanded));
        navLinks.classList.toggle("open");
      });
    }

    const authSlot = document.getElementById("nav-auth-slot");
    // Attach secret admin entry triggers (keyboard shortcut + 5-tap footer credit)
    initSecretAdminEntry();
    if (!authSlot) return;

    const session = await getSession();
    const demoUser = !sbClient ? getDemoCurrentUser() : null;
    const demoAdm = isDemoAdmin();

    if (session) {
      let isAdmin = false;
      try {
        const { data: prof } = await sbClient
          .from("profiles")
          .select("role, full_name")
          .eq("id", session.user.id)
          .maybeSingle();
        isAdmin = Boolean(prof && prof.role === "admin");
        var profName = prof && prof.full_name;
      } catch (_) {}

      const displayName =
        (profName && profName.split(" ")[0]) ||
        session.user.user_metadata?.full_name?.split(" ")[0] ||
        session.user.email?.split("@")[0] ||
        "Account";

      if (isAdmin) {
        authSlot.innerHTML = `<a href="portal-mgmt-9x7k.html" class="btn btn-apply btn-sm">Admin Panel</a><button type="button" class="btn btn-outline-light btn-sm" id="nav-signout-btn">Sign Out</button>`;
      } else {
        authSlot.innerHTML = `<a href="profile.html" class="btn btn-gold btn-sm">My Account (${escapeHtml(displayName)})</a><button type="button" class="btn btn-outline-light btn-sm" id="nav-signout-btn">Sign Out</button>`;
      }
      document.getElementById("nav-signout-btn")?.addEventListener("click", async () => {
        await sbClient.auth.signOut();
        window.location.href = "index.html";
      });
    } else if (demoUser) {
      const displayName = (demoUser.full_name || demoUser.email || "Candidate").split(" ")[0];
      authSlot.innerHTML = `<a href="profile.html" class="btn btn-gold btn-sm">My Account (${escapeHtml(displayName)})</a><button type="button" class="btn btn-outline-light btn-sm" id="nav-signout-btn">Sign Out</button>`;
      document.getElementById("nav-signout-btn")?.addEventListener("click", () => {
        clearAllDemoAuth();
        window.location.href = "index.html";
      });
    } else if (demoAdm) {
      authSlot.innerHTML = `<a href="portal-mgmt-9x7k.html" class="btn btn-apply btn-sm">Admin Panel</a><button type="button" class="btn btn-outline-light btn-sm" id="nav-signout-btn">Sign Out</button>`;
      document.getElementById("nav-signout-btn")?.addEventListener("click", () => {
        clearAllDemoAuth();
        window.location.href = "index.html";
      });
    } else {
      authSlot.innerHTML = `<a href="login.html" class="btn btn-outline-light btn-sm">Login</a><a href="login.html?mode=register" class="btn btn-gold btn-sm">Register Free</a>`;
    }
  }

  // Discreet single-site admin launcher (still protected by Supabase Auth + RLS)
  let _secretEntryBound = false;
  function initSecretAdminEntry() {
    if (_secretEntryBound) return;
    _secretEntryBound = true;

    // 1. Desktop shortcut: Ctrl + Shift + Alt + A
    document.addEventListener("keydown", (e) => {
      if (e.ctrlKey && e.shiftKey && e.altKey && e.key.toLowerCase() === "a") {
        e.preventDefault();
        window.location.href = "portal-mgmt-9x7k.html";
      }
    });

    // 2. Mobile / desktop discreet trigger: 5 quick taps on the footer creator line
    const credit = document.querySelector(".footer-credit");
    if (credit) {
      let taps = 0;
      let timer = null;
      credit.style.cursor = "default";
      credit.addEventListener("click", () => {
        taps++;
        clearTimeout(timer);
        if (taps >= 5) {
          taps = 0;
          window.location.href = "portal-mgmt-9x7k.html";
          return;
        }
        timer = setTimeout(() => { taps = 0; }, 1600);
      });
    }
  }

  // Populate footer contact & social links from site_settings
  async function hydrateSiteSettings() {
    try {
      const settings = await fetchSiteSettings();
      const tickerEl = document.getElementById("ticker-text");
      if (tickerEl && settings.ticker_text) {
        tickerEl.textContent = settings.ticker_text;
      }
      const emailEl = document.getElementById("footer-email");
      if (emailEl && settings.contact_email) {
        emailEl.textContent = settings.contact_email;
        emailEl.href = `mailto:${settings.contact_email}`;
      }
      const phoneEl = document.getElementById("footer-phone");
      if (phoneEl && settings.contact_phone) {
        phoneEl.textContent = settings.contact_phone;
      }
      const ytLink = document.getElementById("footer-youtube-link");
      if (ytLink && settings.youtube_url && /^https?:\/\//i.test(settings.youtube_url)) {
        ytLink.href = settings.youtube_url;
      }
      const extraWrap = document.getElementById("footer-socials-extra");
      if (extraWrap) {
        const items = [];
        if (settings.telegram_url && /^https?:\/\//i.test(settings.telegram_url)) {
          items.push(`<a href="${escapeHtml(settings.telegram_url)}" target="_blank" rel="noopener noreferrer" class="social-pill">Telegram</a>`);
        }
        if (settings.whatsapp_url && /^https?:\/\//i.test(settings.whatsapp_url)) {
          items.push(`<a href="${escapeHtml(settings.whatsapp_url)}" target="_blank" rel="noopener noreferrer" class="social-pill">WhatsApp</a>`);
        }
        extraWrap.innerHTML = items.join("");
      }
    } catch (_) {
      // Keep graceful defaults
    }
  }

  window.JCP = {
    sb: sbClient,
    isConfigured,
    DEMO_JOBS,
    escapeHtml,
    sanitizeUrl,
    getCategoryMeta,
    getJobImage,
    daysUntil,
    getEffectiveStatus,
    formatDate,
    formatDateTime,
    statusBadgeHtml,
    showToast,
    fetchJobs,
    fetchJobById,
    fetchSiteSettings,
    getSession,
    getCurrentUserProfile,
    trackApplyClick,
    initPublicChrome,
    hydrateSiteSettings,
    requireSiteAccess,
    getDemoJobs,
    saveDemoJobs,
    getDemoUsers,
    saveDemoUsers,
    getDemoCurrentUser,
    setDemoCurrentUser,
    isDemoAdmin,
    setDemoAdmin,
    clearAllDemoAuth,
    getDemoSettings,
    saveDemoSettings
  };
})();
