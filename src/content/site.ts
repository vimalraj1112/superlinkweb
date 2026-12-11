// All website content lives here. The admin panel will later read/write the same shapes.

export const company = {
  name: "SuperLink IT Services Pvt. Ltd.",
  short: "SuperLink",
  tagline: "Key to Smartest Network",
  founded: 2024,
  phone: "+91 79758 24447",
  phoneHref: "tel:+917975824447",
  whatsapp: "+91 81975 85151",
  whatsappNumber: "918197585151",
  whatsappHref:
    "https://wa.me/918197585151?text=Hi%20SuperLink%2C%20I%27d%20like%20to%20book%20a%20demo",
  email: "info@superlinkit.com", // TODO: switch to the new domain's email
  address:
    "1st Floor, Thimmaiah Complex, Immadihalli Main Road, near BESCOM Office, Whitefield, Bengaluru 560066",
  mapQuery: "Thimmaiah Complex, Immadihalli Main Road, Whitefield, Bengaluru 560066",
  linkedin: "https://www.linkedin.com/company/143783060",
  instagram: "https://www.instagram.com/superlinkitservices",
  facebook: "https://www.facebook.com/profile.php?id=61596458823641",
  developer: { name: "Vimal Raj", url: "https://vjtech.netlify.app/" },
};

/** Real photos (Unsplash, free licence). */
const u = (id: string) => `https://images.unsplash.com/photo-${id}`;
export const photos = {
  heroTeam: u("1622675363311-3e1904dc1885"),
  officeTeam: u("1542744173-8e7e53415bb0"),
  meeting: u("1521737604893-d14cc237f11d"),
  doctor: u("1758691462353-36b215702253"),
  classroom: u("1709290749293-c6152a187b14"),
  fiber: u("1594915440248-1e419eba6611"),
  serverRack: u("1744868562210-fffb7fa882d9"),
  fieldEngineer: u("1785682117394-4c8d27afc12a"),
  ispTechnician: u("1785682117028-6fcf2c0b515b"),
  retail: u("1778792331936-4a408b81c8ef"),
  building: u("1623051786552-e46ef84e6c07"),
  // Topic photos used behind cards (all free under the Unsplash License)
  crmMeeting: u("1676277759633-e19dbcd979f8"),
  kanbanBoard: u("1677506048377-1099738d294d"),
  devices: u("1750744788280-aa47aba79a57"),
  posTerminal: u("1647427017067-8f33ccbae493"),
  coding: u("1753715613434-9c7cb58876b9"),
  analytics: u("1686061593213-98dad7c599b9"),
  dataCenter: u("1564457461758-8ff96e439e83"),
  padlock: u("1774898989484-0b9becf69efb"),
  googleSearch: u("1586125674857-4eb86880905d"),
  phoneAnalytics: u("1746014601552-4ed3d01da7e8"),
  networkSwitch: u("1680691257251-5fead813b73e"),
  fiberGlow: u("1742774101928-f7e92a471c1b"),
  routerSwitch: u("1691435828932-911a7801adfb"),
  cityNight: u("1704223059229-79d62dd98b18"),
  wifiAccess: u("1750711158632-5273ec9b9b86"),
  telecomTower: u("1690267230323-89bd19287406"),
  officeTower: u("1745015446589-7ee6f702d8c1"),
  helpdesk: u("1714079761488-e0c9b9ac4138"),
};

export const stats = [
  { value: 10, suffix: "+", label: "Corporate clients" },
  { value: 2000, suffix: "+", label: "Links delivered" },
  { value: 50, suffix: "+", label: "Field resources" },
  { value: 15, suffix: "+", label: "Districts covered" },
];

export type IconName =
  | "HeartPulse" | "GraduationCap" | "Wifi" | "ListChecks" | "KanbanSquare" | "Laptop"
  | "ShoppingCart" | "Code2" | "BrainCircuit" | "Cloud" | "ShieldCheck" | "Search"
  | "Megaphone" | "Network" | "Cable" | "Globe" | "Wrench" | "MonitorCog" | "Activity"
  | "Store" | "Building2" | "Headset" | "Users";

export type Product = {
  slug: string;
  name: string;
  category: string;
  icon: IconName;
  summary: string;
  description: string;
  highlights: string[];
  stat?: { value: string; label: string };
  featured?: boolean;
  image?: string;
};

export const products: Product[] = [
  {
    slug: "medisync-ai",
    name: "MediSync AI",
    category: "Healthcare",
    icon: "HeartPulse",
    featured: true,
    image: photos.doctor,
    summary: "Hospital and clinic management software, with apps for patients, doctors and staff.",
    description:
      "MediSync AI keeps patient records, appointments, prescriptions, lab reports, billing and pharmacy in one secure system. It works on the web, Android and iOS.",
    highlights: [
      "Digital patient records (EMR / EHR)",
      "Online appointments, reminders & teleconsultation",
      "e-Prescriptions, lab reports & pharmacy stock",
      "GST billing and management dashboards",
    ],
    stat: { value: "+40%", label: "Process efficiency" },
  },
  {
    slug: "edusync-ai",
    name: "EduSync AI",
    category: "Education",
    icon: "GraduationCap",
    image: photos.classroom,
    summary: "School and college management software that keeps students, staff and parents connected.",
    description:
      "One secure portal for students, teachers, HODs, parents, accountants and administrators, with an AI academic assistant built in.",
    highlights: [
      "Attendance, timetable & grade book",
      "Fee tracking, online payments & parent portal",
      "AI academic assistant & at-risk student alerts",
      "10 modules across 6 role-based portals",
    ],
    stat: { value: "10", label: "Integrated modules" },
  },
  {
    slug: "isp-flow-crm",
    name: "ISP Flow CRM",
    category: "ISP & Telecom",
    icon: "Wifi",
    image: photos.ispTechnician,
    summary: "Manage your ISP business from the first order to the final bill.",
    description:
      "Track every order from feasibility to a live link, along with every site, support ticket and bill. AI agents list what needs attention each morning.",
    highlights: [
      "Orders, feasibility & site tracking",
      "Support tickets with SLA timers & link-down alerts",
      "Customer billing, vendor bills & payment follow-up",
      "AI daily summaries & Excel import",
    ],
  },
  {
    slug: "mirai-crm",
    name: "MIRAI CRM",
    category: "CRM & Tasks",
    icon: "ListChecks",
    image: photos.crmMeeting,
    summary: "Manage customers, leads, tasks and teams in one place.",
    description:
      "Assign work, track every follow-up and see where each deal stands, across all your branches.",
    highlights: ["Lead & customer management", "Tasks with due dates & reminders", "Team performance dashboards"],
  },
  {
    slug: "project-management-system",
    name: "Project Management System",
    category: "Enterprise",
    icon: "KanbanSquare",
    image: photos.kanbanBoard,
    summary: "Plan, assign and track projects with live dashboards and reports.",
    description:
      "One place to plan projects, give every task a clear owner, follow progress as it happens and share reports with management.",
    highlights: ["Projects, milestones & dependencies", "Live dashboards & automatic reports", "Role-based access & audit logs"],
  },
  {
    slug: "assetflow",
    name: "AssetFlow",
    category: "Asset Management",
    icon: "Laptop",
    image: photos.devices,
    summary: "Track every laptop and device, who has it and when it is due back.",
    description:
      "See where each device is, who is using it, its rental or lease status and when it is due for renewal or return.",
    highlights: ["Asset register with full history", "Lease, rental & renewal tracking", "Service and repair logs"],
  },
  {
    slug: "smart-pos",
    name: "Smart POS",
    category: "Retail & Hospitality",
    icon: "ShoppingCart",
    image: photos.posTerminal,
    summary: "Fast billing, stock control and GST invoices for shops and restaurants.",
    description:
      "Simple, quick billing for shops, supermarkets, cafés and restaurants, with stock tracking and daily sales reports built in.",
    highlights: ["Quick billing & GST invoices", "Stock tracking with low-stock alerts", "Daily sales & profit reports"],
  },
  {
    slug: "hrms",
    name: "HRMS",
    category: "Human Resources",
    icon: "Users",
    image: photos.officeTeam,
    summary: "HR and payroll software for employee records, attendance, leave, payslips and hiring.",
    description:
      "HRMS brings your people processes into one system: employee records, attendance, leave approvals, payroll, documents, recruitment and performance reviews. It works on the web and as a mobile app.",
    highlights: [
      "Employee records, departments & roles",
      "Attendance with clock in / clock out",
      "Leave requests with manager & HR approval",
      "Payroll with payslips, PF, ESI & TDS",
    ],
  },
];

export type Service = { id: string; name: string; short: string; icon: IconName; image: string; summary: string; points: string[] };

export const services: Service[] = [
  {
    id: "software",
    short: "Custom Software",
    name: "Custom Software, Websites & Mobile Apps",
    icon: "Code2",
    image: photos.coding,
    summary: "Software, web apps and mobile apps built around the way your business works.",
    points: ["ERP, CRM & business applications", "Web & mobile apps (Android / iOS)", "Prototypes, MVPs & API integrations", "Upgrading old systems"],
  },
  {
    id: "ai",
    short: "AI & Automation",
    name: "AI, Automation & WhatsApp Integration",
    icon: "BrainCircuit",
    image: photos.analytics,
    summary: "Use your data to make better decisions, automate repetitive work and connect WhatsApp to your business.",
    points: [
      "Live dashboards & business reports",
      "Predictive analytics & machine learning",
      "AI chatbots & support assistants",
      "Workflow & process automation",
      "WhatsApp Business integration",
    ],
  },
  {
    id: "cloud",
    short: "Cloud & Managed IT",
    name: "Cloud & Managed IT",
    icon: "Cloud",
    image: photos.dataCenter,
    summary: "We set up, run and support your servers, cloud and devices, so your team can focus on work.",
    points: ["Private & hybrid cloud, backup and migration", "Server monitoring & management", "Laptop and device management", "Virtual desktops: AVD, Citrix, VMware"],
  },
  {
    id: "security",
    short: "Cybersecurity",
    name: "Network & Cybersecurity",
    icon: "ShieldCheck",
    image: photos.padlock,
    summary: "Protect your systems and data, and see what is happening across your network.",
    points: ["Firewall, EDR & threat monitoring", "Vulnerability testing & penetration testing", "24x7 NOC / SOC with SLA-based support", "Data protection & compliance controls"],
  },
  {
    id: "web",
    short: "Websites & SEO",
    name: "Websites, SEO, GEO & AEO",
    icon: "Search",
    image: photos.googleSearch,
    summary: "Websites that load fast, rank on Google and are easy for AI assistants to understand.",
    points: ["Fast, mobile-friendly business websites", "On-page SEO, schema & local SEO", "GEO: content AI assistants like ChatGPT and Gemini can use", "AEO: clear answers to the questions customers ask"],
  },
  {
    id: "marketing",
    short: "Digital Marketing",
    name: "Digital Marketing & Ads",
    icon: "Megaphone",
    image: photos.phoneAnalytics,
    summary: "Get more enquiries from Google and social media, with clear monthly reports.",
    points: ["Google Ads & Meta (Facebook, Instagram) Ads", "Google Business Profile & reviews", "Social media posts, posters & reels", "Lead tracking & monthly reports"],
  },
];

/** WhatsApp Business Integration (shown inside the AI & Automation service). */
export const whatsappIntegration = {
  title: "WhatsApp Business Integration",
  text: "Most of your customers already use WhatsApp. We connect your business number to WhatsApp through Meta's official WhatsApp Business Platform, so enquiries, updates and reminders reach people where they already are.",
  points: [
    { title: "Official WhatsApp Business connection", text: "Your own business number, connected through Meta's WhatsApp Cloud API." },
    { title: "Updates and reminders", text: "Send texts, documents and Meta-approved template messages for bookings, payments and alerts." },
    { title: "Customer replies in one place", text: "Incoming messages and enquiries arrive in one dashboard your team can work from." },
    { title: "Delivery status", text: "See whether each message was sent, delivered and read." },
    { title: "Connected to your software", text: "Link WhatsApp with your CRM, hospital, school or billing software so messages go out automatically." },
  ],
};

export const connectivity: { name: string; icon: IconName; summary: string; image: string }[] = [
  { name: "Internet Leased Line (ILL)", icon: "Activity", summary: "Dedicated internet with equal upload and download speeds, backed by an uptime SLA.", image: photos.networkSwitch },
  { name: "Broadband & Fiber", icon: "Cable", summary: "High-speed fiber internet for offices, branches and campuses.", image: photos.fiberGlow },
  { name: "SD-WAN", icon: "Network", summary: "Secure, centrally managed links between all your branches.", image: photos.routerSwitch },
  { name: "Multi-site Connectivity", icon: "Globe", summary: "One partner to connect and manage all your locations across India.", image: photos.cityNight },
  { name: "PAN-India Field Engineers", icon: "Wrench", summary: "Our engineers install, maintain and repair links on site.", image: photos.fieldEngineer },
  { name: "LAN / WAN & Wi-Fi", icon: "MonitorCog", summary: "Office network and Wi-Fi design, setup and ongoing management.", image: photos.wifiAccess },
];

export const industries: { name: string; icon: IconName; summary: string; solution: string; image?: string }[] = [
  { name: "Healthcare", icon: "HeartPulse", summary: "Hospitals, clinics, fertility centres and diagnostic labs.", solution: "MediSync AI", image: photos.doctor },
  { name: "Education", icon: "GraduationCap", summary: "Schools, colleges, universities and coaching institutes.", solution: "EduSync AI", image: photos.classroom },
  { name: "Retail & Hospitality", icon: "Store", summary: "Supermarkets, shops, restaurants, cafés and hotels.", solution: "Smart POS", image: photos.retail },
  { name: "ISPs & Telecom", icon: "Wifi", summary: "Internet service providers and network operators.", solution: "ISP Flow CRM", image: photos.telecomTower },
  { name: "Multi-branch Enterprises", icon: "Building2", summary: "Companies with many offices, sites and teams.", solution: "Project Management · MIRAI CRM · HRMS · SD-WAN", image: photos.officeTower },
  { name: "IT Operations", icon: "Headset", summary: "IT companies, helpdesks and managed service teams.", solution: "AssetFlow · Managed IT", image: photos.helpdesk },
];

export const process = [
  { name: "Understand", text: "We learn how your business works today and what is slowing it down." },
  { name: "Plan", text: "We agree on the solution, the scope and a clear timeline." },
  { name: "Build", text: "We build and test in short stages, and show you progress along the way." },
  { name: "Launch", text: "We go live safely and train your team to use it." },
  { name: "Support", text: "We stay with you for support, updates and improvements." },
];

// Copied word for word from the current website. Confirm with each client before launch.
export const testimonials = [
  {
    quote: "SuperLink's Lease Line and SD-WAN helped us achieve 99.99% uptime across 12 branches. Support is fast and reliable.",
    name: "Shiv Ji Gupta",
    role: "Manager, Aspirare Communication",
  },
  {
    quote: "Their digital marketing services tripled our organic traffic within 6 months. It's like having a full in-house team.",
    name: "Sadhish",
    role: "Solution Architect, BrightMart",
  },
  {
    quote: "From field engineer support to website deployment, SuperLink helped us roll out digital infra across 30+ sites smoothly.",
    name: "Anandh",
    role: "Founder, Puppy Factory",
  },
];

export const nav = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Connectivity", href: "/connectivity" },
  { label: "Industries", href: "/industries" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** Opening splash (same structure and timing as the Sosial site's intro). */
export const intro = {
  enabled: true,
  kicker: "Software · AI · Cloud · Connectivity",
  location: "Bengaluru, India",
  name: "SuperLink",
  legalLine: "IT Services Private Limited",
  tagline: "Key to Smartest Network.",
  footerLine: "Software / AI / Connectivity",
  /** milliseconds from mount */
  timeline: { symbol: 200, wordmark: 950, tagline: 1450, exit: 2750 },
  fallbackExit: 4600,
} as const;

/* ------------------------------------------------------------------ */
/* Inner pages                                                         */
/* ------------------------------------------------------------------ */

type Feature = { title: string; text: string };

export type ProductDetail = {
  audience: string[];
  platforms: string;
  /** The everyday problem the product solves, in one or two sentences. */
  problem: string;
  features: Feature[];
  /** What the business gains, in short plain points. */
  benefits: string[];
};

/** Extra detail for each product page (keyed by product slug). */
export const productDetails: Record<string, ProductDetail> = {
  "medisync-ai": {
    audience: ["Multi-speciality hospitals", "Clinics & polyclinics", "Fertility & IVF centres", "Diagnostic labs"],
    platforms: "Web, Android & iOS apps",
    problem:
      "Many hospitals still keep patient files on paper and use separate tools for billing, the lab and the pharmacy. Records go missing, patients wait longer and management cannot see the full picture.",
    features: [
      { title: "Patient records", text: "Full EMR / EHR with history, vitals, documents and visit notes in one place." },
      { title: "Appointments", text: "Online booking, queue management, SMS and WhatsApp reminders, and teleconsultation." },
      { title: "e-Prescriptions", text: "Doctors prescribe in seconds using templates and a drug list linked to pharmacy stock." },
      { title: "Lab & pharmacy", text: "Lab orders and reports, pharmacy billing and stock alerts, all linked to the patient file." },
      { title: "Billing & GST", text: "OPD, IPD and package billing with GST invoices, insurance details and payment tracking." },
      { title: "Management dashboards", text: "Daily revenue, patient visits, doctor performance and branch reports at a glance." },
    ],
    benefits: [
      "Every patient's history is available in seconds",
      "Shorter waiting times at reception and billing",
      "Fewer billing and stock mistakes",
      "A clear daily view of every branch",
    ],
  },
  "edusync-ai": {
    audience: ["Schools", "Colleges", "Universities", "Coaching institutes"],
    platforms: "Web portal & mobile apps",
    problem:
      "Attendance registers, fee records and report cards take hours of manual work, and parents often hear about problems too late.",
    features: [
      { title: "Six role-based portals", text: "Separate, secure access for students, teachers, HODs, parents, accountants and admins." },
      { title: "Attendance & timetable", text: "Mark attendance in a tap, build timetables and update parents automatically." },
      { title: "Grade book & exams", text: "Enter marks, create report cards and track progress for every class and subject." },
      { title: "Fees & payments", text: "Fee records, online payments, receipts and reminders through the parent portal." },
      { title: "AI academic assistant", text: "Helps students and teachers with questions, summaries and study plans." },
      { title: "At-risk alerts", text: "Highlights students whose attendance or marks are dropping, so you can act early." },
    ],
    benefits: [
      "Less paperwork for teachers and office staff",
      "Parents stay informed without extra calls",
      "Fees are collected and tracked on time",
      "Students who need help are spotted early",
    ],
  },
  "isp-flow-crm": {
    audience: ["Internet service providers", "Network operators", "Leased line resellers", "Field service teams"],
    platforms: "Web app with mobile access",
    problem:
      "ISPs often track orders, sites, faults and bills across spreadsheets and chat groups. Orders get delayed, SLAs are missed and bills go out late.",
    features: [
      { title: "Orders & feasibility", text: "Follow every order from enquiry and feasibility to installation and a live link." },
      { title: "Sites & circuits", text: "Every customer site, circuit ID, bandwidth and vendor in one searchable list." },
      { title: "Tickets with SLA", text: "Log faults, assign engineers and watch SLA timers, with link-down alerts." },
      { title: "Billing & payments", text: "Customer billing, vendor ISP bills and payment follow-ups in one place." },
      { title: "AI daily summaries", text: "Each morning, AI agents list overdue tickets, pending bills and orders that need attention." },
      { title: "Excel import", text: "Bring in your existing spreadsheets and start working the same day." },
    ],
    benefits: [
      "Orders move to go-live faster",
      "Fewer missed SLAs",
      "Bills and payments never slip through",
      "Your team starts each day knowing what matters",
    ],
  },
  "mirai-crm": {
    audience: ["Sales teams", "Service businesses", "Multi-branch companies", "Growing SMEs"],
    platforms: "Web & mobile",
    problem:
      "When leads and follow-ups live in notebooks and phones, customers get forgotten and managers cannot see what each team is doing.",
    features: [
      { title: "Leads & customers", text: "Capture leads from every channel and see the full history of each customer." },
      { title: "Tasks & reminders", text: "Assign work with due dates, so no follow-up is missed." },
      { title: "Sales pipeline", text: "See every deal by stage and know where to focus." },
      { title: "Team dashboards", text: "Track activity and results by person, team and branch." },
    ],
    benefits: [
      "No lead or follow-up gets missed",
      "Clear ownership for every task",
      "Managers see progress across all branches",
    ],
  },
  "project-management-system": {
    audience: ["Enterprise teams", "IT & telecom projects", "Construction & infrastructure", "Agencies"],
    platforms: "Web app",
    problem:
      "Large projects spread across email, calls and spreadsheets. Deadlines slip, nobody knows who owns what, and status reports take days to prepare.",
    features: [
      { title: "Projects & milestones", text: "Break work into milestones and tasks, each with an owner, dates and dependencies." },
      { title: "Live dashboards", text: "See progress across every project as it happens, with risks highlighted early." },
      { title: "Automatic reports", text: "Weekly reports for management, prepared without manual work." },
      { title: "Access & audit", text: "Role-based permissions and a full record of every change." },
    ],
    benefits: [
      "Everyone knows who owns each task",
      "Delays are spotted before they grow",
      "Status reports without the manual effort",
    ],
  },
  assetflow: {
    audience: ["Laptop & IT rental companies", "IT departments", "Leasing firms", "Managed service providers"],
    platforms: "Web app",
    problem:
      "When hundreds of laptops and devices are out with staff or customers, it is easy to lose track of who has what, what needs repair and which contracts are due.",
    features: [
      { title: "Asset register", text: "Every device with serial number, specification, location and full history." },
      { title: "Lease & renewals", text: "Rental status, contract dates, and renewal or return reminders." },
      { title: "Service logs", text: "Repairs, replacements and service visits recorded against each device." },
      { title: "Customer view", text: "See which customer has which devices, and what is due next." },
    ],
    benefits: [
      "Know where every device is",
      "Renewals and returns happen on time",
      "Complete repair history for each asset",
    ],
  },
  "smart-pos": {
    audience: ["Supermarkets & shops", "Restaurants & cafés", "Bakeries & sweet shops", "Hotels"],
    platforms: "Desktop, tablet & mobile",
    problem:
      "Slow billing creates queues, and without live stock levels, shops run out of popular items or hold too much of others.",
    features: [
      { title: "Fast billing", text: "Bill in seconds with barcode scanning, quick keys and GST invoices." },
      { title: "Stock tracking", text: "Live stock levels, purchase entries and low-stock alerts." },
      { title: "Reports", text: "Daily sales, profit and item-wise reports on your phone." },
      { title: "Multiple counters", text: "Run several counters or outlets from one account." },
    ],
    benefits: [
      "Shorter queues at the counter",
      "Correct GST invoices every time",
      "Know your daily sales and stock from anywhere",
    ],
  },
  hrms: {
    audience: ["Growing companies", "Multi-branch businesses", "HR & finance teams", "Managers & employees"],
    platforms: "Web app & mobile app",
    problem:
      "HR teams often manage attendance, leave, salaries and employee documents in spreadsheets and email. Payroll takes days, leave balances go wrong and employees keep asking HR for the same information.",
    features: [
      { title: "Employee records", text: "Every employee's details, department, designation and documents in one place." },
      { title: "Attendance", text: "Employees clock in and out from the app, and HR can review and correct records." },
      { title: "Leave & holidays", text: "Leave balances, online requests and two-step approval by the manager and HR, with a holiday calendar." },
      { title: "Payroll & payslips", text: "Salary structures, monthly payroll from attendance, PF, ESI, professional tax and TDS, with downloadable payslips." },
      { title: "Recruitment", text: "Job openings, candidates, interviews and offers, with hired candidates moving straight into employee records." },
      { title: "Performance reviews", text: "Goals with KPIs, manager reviews and employee acknowledgement." },
      { title: "Announcements & alerts", text: "Share news with everyone, a department or one person, with in-app notifications." },
      { title: "Reports & access control", text: "HR and payroll reports with CSV export, role-based access and a full audit log." },
    ],
    benefits: [
      "Payroll in hours, not days",
      "Correct leave balances for everyone",
      "Employees see their own attendance, leave and payslips",
      "Every change is recorded and secure",
    ],
  },
};

/** Why clients choose SuperLink (About and Services pages). */
export const whyUs: Feature[] = [
  { title: "Our own software", text: "Eight ready-to-use products, designed and built by our own team, so we can adapt them to your workflow." },
  { title: "One partner for everything", text: "Software, cloud, security and connectivity from one team that knows your setup." },
  { title: "Our own field team", text: "50+ field resources across India for installation, maintenance and on-site support." },
  { title: "Support you can reach", text: "24x7 monitoring and support, with clear SLAs and a real person to talk to." },
];

/** Mission and vision (About page). */
export const mission = {
  mission: "To give growing businesses simple, reliable software and IT services that save time and help them grow.",
  vision: "To be the technology partner Indian businesses trust for their software, IT and connectivity needs.",
};

export const values: Feature[] = [
  { title: "Solve the real problem", text: "We focus on what will actually help your business, not on what is easiest to sell." },
  { title: "Stay after launch", text: "We support you after go-live, check the results and keep improving." },
  { title: "Keep it simple", text: "Easy-to-use software, honest pricing conversations and clear communication." },
  { title: "Earn your trust", text: "Secure systems, realistic timelines and support you can rely on." },
];

/** How a connectivity project runs. */
export const connectivitySteps = [
  { name: "Site survey", text: "Our engineers visit each location and understand your bandwidth needs." },
  { name: "Feasibility", text: "We find the best route and provider for every site." },
  { name: "Installation", text: "Our field team installs, configures and tests the link." },
  { name: "Monitoring", text: "We monitor every link 24x7, with alerts and SLA-backed support." },
];

export const connectivityPoints = [
  "SLA-backed uptime for business-critical links",
  "One point of contact for all your branches",
  "Early link-down alerts and quick escalation",
  "Installation and support by our own engineers",
];

/** Details for each industry on the Industries page. */
export const industryDetails: Record<string, { needs: string[]; href: string }> = {
  Healthcare: { needs: ["Patient records and appointments in one system", "Faster billing and better pharmacy control", "Apps for patients and doctors"], href: "/products/medisync-ai" },
  Education: { needs: ["Attendance, fees and results without paperwork", "Parents updated automatically", "AI help for students and teachers"], href: "/products/edusync-ai" },
  "Retail & Hospitality": { needs: ["Fast checkout with GST invoices", "Live stock levels and low-stock alerts", "Daily sales on your phone"], href: "/products/smart-pos" },
  "ISPs & Telecom": { needs: ["Orders tracked from feasibility to go-live", "Support tickets with SLA timers", "Billing that never slips"], href: "/products/isp-flow-crm" },
  "Multi-branch Enterprises": { needs: ["Projects, sales and HR across every site", "Reliable links between branches", "One view for management"], href: "/products/project-management-system" },
  "IT Operations": { needs: ["Every device tracked and renewed on time", "Managed servers and laptops", "Round-the-clock security monitoring"], href: "/products/assetflow" },
};

export const faqs = [
  { q: "How much does it cost?", a: "Every business is different, so we share a price after a free consultation. Tell us what you need and we will send a clear proposal." },
  { q: "Can I see a demo first?", a: "Yes. Book a free demo and we will show you the product using examples from your own business." },
  { q: "Can the software be customised for us?", a: "Yes. We build our products ourselves, so we can add fields, reports, user roles and integrations to match how you work." },
  { q: "Do you have HR and payroll software?", a: "Yes. Our HRMS covers employee records, attendance, leave, payroll and payslips, recruitment and performance reviews, on the web and as a mobile app." },
  { q: "Can you connect WhatsApp to our business?", a: "Yes. We connect your business number through Meta's official WhatsApp Business Platform, so you can send updates and reminders and handle customer messages from one dashboard." },
  { q: "Do you work with businesses outside Bengaluru?", a: "Yes. Our software works anywhere, and our field team supports sites across India for connectivity and on-site work." },
  { q: "What support do you give after launch?", a: "We train your team, provide 24x7 support and regular updates, and help whenever you need changes." },
  { q: "Is our data safe?", a: "We use role-based access, encrypted connections, regular backups and security monitoring to protect your data." },
];

/** Options for the enquiry form. */
export const enquiryTopics = [
  ...products.map((p) => p.name),
  ...services.map((s) => s.short),
  "WhatsApp Business Integration",
  "Connectivity",
  "Something else",
];
