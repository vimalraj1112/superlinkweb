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
  | "Store" | "Building2" | "Headset";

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
    summary: "Complete hospital and clinic management, with apps for patients, doctors and management.",
    description:
      "MediSync AI brings patient records, appointments, e-prescriptions, lab reports, billing and pharmacy into one secure platform. It comes with Android, iOS and web apps.",
    highlights: [
      "Digital patient records (EMR / EHR)",
      "Online appointments, reminders & teleconsultation",
      "e-Prescriptions, lab reports & pharmacy stock",
      "Billing with GST invoices and admin dashboards",
    ],
    stat: { value: "+40%", label: "Process efficiency" },
  },
  {
    slug: "edusync-ai",
    name: "EduSync AI",
    category: "Education",
    icon: "GraduationCap",
    image: photos.classroom,
    summary: "AI-powered school and college management that connects every stakeholder.",
    description:
      "One secure portal for students, teachers, HODs, parents, accountants and administrators, with an AI academic assistant built in.",
    highlights: [
      "Attendance, timetable & grade book",
      "Fee ledger, online payments & parent gateway",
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
    summary: "Run your ISP end to end, from first order to the final bill.",
    description:
      "Manage every order from feasibility to live link, plus every site, ticket and bill. AI agents flag what needs attention each morning.",
    highlights: [
      "Orders, feasibility & site lifecycle",
      "Ticketing with SLA tracking & link-down alerts",
      "Client billing, ISP bills & payment follow-up",
      "AI daily agents & Excel import",
    ],
  },
  {
    slug: "mirai-crm",
    name: "MIRAI CRM",
    category: "CRM & Tasks",
    icon: "ListChecks",
    image: photos.crmMeeting,
    summary: "Customers, leads, tasks and teams, all managed in one place.",
    description:
      "Assign work, track follow-ups and close deals faster across every branch.",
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
      "Centralised project tracking for enterprise teams, with clear task ownership, real-time progress and reports your leadership can act on.",
    highlights: ["Projects, milestones & dependencies", "Live dashboards & automated reports", "Role-based access & audit logs"],
  },
  {
    slug: "assetflow",
    name: "AssetFlow",
    category: "Asset Leasing",
    icon: "Laptop",
    image: photos.devices,
    summary: "Track every leased laptop and device, its status and its renewals.",
    description:
      "Know who has each device, where it is, its rental status and when it is due for renewal or return.",
    highlights: ["Asset register with full history", "Lease, rental & renewal tracking", "Service and repair logs"],
  },
  {
    slug: "smart-pos",
    name: "Smart POS",
    category: "Retail & Hospitality",
    icon: "ShoppingCart",
    image: photos.posTerminal,
    summary: "Fast billing, stock and GST invoices for shops and restaurants.",
    description:
      "Simple, fast billing for shops, supermarkets, cafés and restaurants, with stock and daily sales reports built in.",
    highlights: ["Quick billing & GST invoices", "Inventory with low-stock alerts", "Daily sales & profit reports"],
  },
];

export type Service = { id: string; name: string; short: string; icon: IconName; image: string; summary: string; points: string[] };

export const services: Service[] = [
  {
    id: "software",
    short: "Custom Software",
    name: "Custom Software & Product Engineering",
    icon: "Code2",
    image: photos.coding,
    summary: "Scalable, secure software built around the way your business works.",
    points: ["ERP / CRM & enterprise applications", "Web & mobile apps (Android / iOS)", "MVPs, prototypes & API integrations", "Legacy system modernisation"],
  },
  {
    id: "ai",
    short: "AI & Automation",
    name: "AI, Data Intelligence & Automation",
    icon: "BrainCircuit",
    image: photos.analytics,
    summary: "Turn your data into decisions and automate repetitive work.",
    points: ["Real-time dashboards & BI reports", "Predictive analytics & machine learning", "AI chatbots & support agents", "Workflow & RPA automation"],
  },
  {
    id: "cloud",
    short: "Cloud & Managed IT",
    name: "Cloud & Managed IT",
    icon: "Cloud",
    image: photos.dataCenter,
    summary: "Reliable, scalable IT operations, supported end to end.",
    points: ["Private & hybrid cloud, backup, migration", "Server monitoring & management", "Endpoint & device lifecycle management", "Virtual desktops: AVD, Citrix, VMware"],
  },
  {
    id: "security",
    short: "Cybersecurity",
    name: "Network & Cybersecurity",
    icon: "ShieldCheck",
    image: photos.padlock,
    summary: "Protect your systems, with full visibility across your network.",
    points: ["Firewall, EDR & threat monitoring", "Vulnerability assessment & penetration testing", "24x7 NOC / SOC with SLA-based support", "Data protection & compliance controls"],
  },
  {
    id: "web",
    short: "Websites & SEO",
    name: "Websites, SEO, GEO & AEO",
    icon: "Search",
    image: photos.googleSearch,
    summary: "Get found on Google and recommended by AI assistants.",
    points: ["Fast, mobile-first business websites", "On-page SEO, schema & local SEO", "GEO: be recommended by ChatGPT & Gemini", "AEO: answer-first FAQ content"],
  },
  {
    id: "marketing",
    short: "Digital Marketing",
    name: "Digital Marketing & Ads",
    icon: "Megaphone",
    image: photos.phoneAnalytics,
    summary: "More enquiries, tracked and reported every month.",
    points: ["Google Ads & Meta (Facebook, Instagram) Ads", "Google Business Profile & reviews", "Social media, posters & reels", "Lead tracking & monthly reports"],
  },
];

export const connectivity: { name: string; icon: IconName; summary: string; image: string }[] = [
  { name: "Lease Line (ILL)", icon: "Activity", summary: "Dedicated, symmetric internet with SLA-backed uptime.", image: photos.networkSwitch },
  { name: "Broadband & Fiber", icon: "Cable", summary: "High-speed fiber for offices, branches and campuses.", image: photos.fiberGlow },
  { name: "SD-WAN", icon: "Network", summary: "Smart, secure links across all your branches.", image: photos.routerSwitch },
  { name: "Multi-site Connectivity", icon: "Globe", summary: "One partner for hundreds of locations across India.", image: photos.cityNight },
  { name: "PAN-India Field Engineers", icon: "Wrench", summary: "On-ground installation, maintenance and quick fixes.", image: photos.fieldEngineer },
  { name: "LAN / WAN & Wi-Fi", icon: "MonitorCog", summary: "Network design, deployment and managed services.", image: photos.wifiAccess },
];

export const industries: { name: string; icon: IconName; summary: string; solution: string; image?: string }[] = [
  { name: "Healthcare", icon: "HeartPulse", summary: "Hospitals, clinics, fertility and diagnostic centres.", solution: "MediSync AI", image: photos.doctor },
  { name: "Education", icon: "GraduationCap", summary: "Schools, colleges and universities.", solution: "EduSync AI", image: photos.classroom },
  { name: "Retail & Hospitality", icon: "Store", summary: "Supermarkets, restaurants, cafés and hotels.", solution: "Smart POS", image: photos.retail },
  { name: "ISPs & Telecom", icon: "Wifi", summary: "Internet providers and network operators.", solution: "ISP Flow CRM", image: photos.telecomTower },
  { name: "Multi-branch Enterprises", icon: "Building2", summary: "Companies running many sites and teams.", solution: "PMS · MIRAI CRM · SD-WAN", image: photos.officeTower },
  { name: "IT Operations", icon: "Headset", summary: "IT firms, helpdesks and managed services.", solution: "AssetFlow · Managed IT", image: photos.helpdesk },
];

export const process = [
  { name: "Discover", text: "We study your challenges and how your team works today." },
  { name: "Design", text: "We plan a scalable architecture and build a clickable prototype." },
  { name: "Develop", text: "We build in short sprints, with quality checks at every step." },
  { name: "Deploy", text: "We go live securely and train your team hands-on." },
  { name: "Optimize", text: "We provide 24x7 support, automation and steady improvement." },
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

/** Extra detail for each product page (keyed by product slug). */
export const productDetails: Record<string, { audience: string[]; platforms: string; features: Feature[] }> = {
  "medisync-ai": {
    audience: ["Multi-speciality hospitals", "Clinics & polyclinics", "Fertility & IVF centres", "Diagnostic labs"],
    platforms: "Web, Android & iOS apps",
    features: [
      { title: "Patient records", text: "Complete EMR / EHR with history, vitals, documents and visit notes in one place." },
      { title: "Appointments", text: "Online booking, queue management, SMS / WhatsApp reminders and teleconsultation." },
      { title: "e-Prescriptions", text: "Doctors prescribe in seconds, with templates and a drug list that links to pharmacy stock." },
      { title: "Lab & pharmacy", text: "Lab orders and reports, pharmacy billing and stock alerts, all connected to the patient file." },
      { title: "Billing & GST", text: "OPD, IPD and package billing with GST invoices, insurance details and payment tracking." },
      { title: "Management dashboards", text: "Daily revenue, footfall, doctor performance and branch reports at a glance." },
    ],
  },
  "edusync-ai": {
    audience: ["Schools", "Colleges", "Universities", "Coaching institutes"],
    platforms: "Web portal & mobile apps",
    features: [
      { title: "Six role-based portals", text: "Separate, secure views for students, teachers, HODs, parents, accountants and admins." },
      { title: "Attendance & timetable", text: "Mark attendance in a tap, build timetables and notify parents automatically." },
      { title: "Grade book & exams", text: "Marks entry, report cards and progress tracking for every class and subject." },
      { title: "Fees & payments", text: "Fee ledger, online payments, receipts and reminders through the parent gateway." },
      { title: "AI academic assistant", text: "Helps students and teachers with questions, summaries and study plans." },
      { title: "At-risk alerts", text: "Flags students whose attendance or marks are slipping, so you can act early." },
    ],
  },
  "isp-flow-crm": {
    audience: ["Internet service providers", "Network operators", "Lease line resellers", "Field service teams"],
    platforms: "Web app with mobile access",
    features: [
      { title: "Orders & feasibility", text: "Track every order from enquiry and feasibility through installation to a live link." },
      { title: "Sites & circuits", text: "Every customer site, circuit ID, bandwidth and vendor in one searchable register." },
      { title: "Ticketing with SLA", text: "Log faults, assign engineers and watch SLA timers, with link-down alerts." },
      { title: "Billing & payments", text: "Client billing, vendor ISP bills and payment follow-ups, so nothing slips." },
      { title: "AI daily agents", text: "Each morning, AI agents list overdue tickets, pending bills and orders that need attention." },
      { title: "Excel import", text: "Bring your existing sheets in quickly and start working the same day." },
    ],
  },
  "mirai-crm": {
    audience: ["Sales teams", "Service businesses", "Multi-branch companies", "Growing SMEs"],
    platforms: "Web & mobile",
    features: [
      { title: "Leads & customers", text: "Capture leads from every channel and see the full history of each customer." },
      { title: "Tasks & reminders", text: "Assign work with due dates, so follow-ups never get missed." },
      { title: "Pipeline view", text: "See every deal by stage and know exactly where to focus." },
      { title: "Team dashboards", text: "Track activity and results by person, team and branch." },
    ],
  },
  "project-management-system": {
    audience: ["Enterprise teams", "IT & telecom projects", "Construction & infrastructure", "Agencies"],
    platforms: "Web app",
    features: [
      { title: "Projects & milestones", text: "Break work into milestones and tasks with owners, dates and dependencies." },
      { title: "Live dashboards", text: "Real-time progress across every project, with risks flagged early." },
      { title: "Automated reports", text: "Weekly reports for leadership, generated without manual work." },
      { title: "Access & audit", text: "Role-based permissions and a full audit log of every change." },
    ],
  },
  assetflow: {
    audience: ["Laptop & IT rental companies", "IT departments", "Leasing firms", "Managed service providers"],
    platforms: "Web app",
    features: [
      { title: "Asset register", text: "Every device with serial number, specification, location and complete history." },
      { title: "Lease & renewals", text: "Rental status, contract dates and renewal or return reminders." },
      { title: "Service logs", text: "Repairs, replacements and service visits recorded against each device." },
      { title: "Customer view", text: "See which customer has which devices, and what is due next." },
    ],
  },
  "smart-pos": {
    audience: ["Supermarkets & shops", "Restaurants & cafés", "Bakeries & sweet shops", "Hotels"],
    platforms: "Desktop, tablet & mobile",
    features: [
      { title: "Fast billing", text: "Bill in seconds with barcode scanning, quick keys and GST invoices." },
      { title: "Inventory", text: "Live stock levels, purchase entries and low-stock alerts." },
      { title: "Reports", text: "Daily sales, profit and item-wise reports on your phone." },
      { title: "Multi-counter ready", text: "Run several counters or outlets from one account." },
    ],
  },
};

/** Why clients choose SuperLink (About and Services pages). */
export const whyUs: Feature[] = [
  { title: "Software we built ourselves", text: "Seven ready platforms, designed and engineered in-house, so we can shape them to your workflow." },
  { title: "One partner for everything", text: "Software, cloud, security and connectivity from one team that knows your setup." },
  { title: "Our own field team", text: "50+ field resources across India for installation, maintenance and quick on-site fixes." },
  { title: "Support that answers", text: "24x7 monitoring and support, with clear SLAs and a real person to talk to." },
];

export const values: Feature[] = [
  { title: "Build what matters", text: "We solve the real problem in front of you, not the one that is easiest to sell." },
  { title: "Own the outcome", text: "We stay with you after launch, measure results and keep improving." },
  { title: "Keep it simple", text: "Clear software, clear pricing conversations and clear communication." },
  { title: "Earn trust daily", text: "Secure systems, honest timelines and support you can count on." },
];

/** How a connectivity project runs. */
export const connectivitySteps = [
  { name: "Site survey", text: "Our engineers check each location and your bandwidth needs." },
  { name: "Feasibility", text: "We confirm the best route and provider for every site." },
  { name: "Installation", text: "Our field team installs, configures and tests the link." },
  { name: "Monitoring", text: "24x7 monitoring with alerts and SLA-backed support." },
];

export const connectivityPoints = [
  "SLA-backed uptime for business-critical links",
  "One point of contact for every branch",
  "Proactive link-down alerts and fast escalation",
  "Installation and support by our own engineers",
];

/** Details for each industry on the Industries page. */
export const industryDetails: Record<string, { needs: string[]; href: string }> = {
  Healthcare: { needs: ["Patient records and appointments in one place", "Faster billing and pharmacy control", "Apps for patients and doctors"], href: "/products/medisync-ai" },
  Education: { needs: ["Attendance, fees and results without paperwork", "Parents kept informed automatically", "AI help for students and teachers"], href: "/products/edusync-ai" },
  "Retail & Hospitality": { needs: ["Fast checkout with GST invoices", "Live stock and low-stock alerts", "Daily sales on your phone"], href: "/products/smart-pos" },
  "ISPs & Telecom": { needs: ["Orders and feasibility tracked to go-live", "Tickets with SLA timers", "Billing that never slips"], href: "/products/isp-flow-crm" },
  "Multi-branch Enterprises": { needs: ["Projects and teams across every site", "Reliable links between branches", "One dashboard for leadership"], href: "/products/project-management-system" },
  "IT Operations": { needs: ["Every device tracked and renewed on time", "Managed servers and endpoints", "Security monitoring around the clock"], href: "/products/assetflow" },
};

export const faqs = [
  { q: "How do I get a price?", a: "Every business is different, so we quote after a free consultation. Tell us what you need and we will send a clear proposal." },
  { q: "Can I see a demo before deciding?", a: "Yes. Book a demo and we will walk you through the product with your own workflow in mind." },
  { q: "Can the software be customised for us?", a: "Yes. Our products are built in-house, so we can add fields, reports, roles and integrations to fit the way you work." },
  { q: "Do you support businesses outside Bengaluru?", a: "Yes. Our software works anywhere, and our field team covers sites across India for connectivity and on-site support." },
  { q: "What support do you provide after launch?", a: "Training for your team, 24x7 support, regular updates and help whenever you need changes." },
  { q: "Is our data secure?", a: "We use role-based access, encrypted connections, regular backups and security monitoring to keep your data safe." },
];

/** Options for the enquiry form. */
export const enquiryTopics = [
  ...products.map((p) => p.name),
  ...services.map((s) => s.short),
  "Connectivity",
  "Something else",
];
