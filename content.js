/* ─────────────────────────────────────────────────────────────
   TOUT LE CONTENU DU PORTFOLIO EST ICI. Modifie ce fichier seul.

   Un projet :
     spread: true  → double page   |  sans spread → une seule page
     images: [fichier, x, y, largeur, rotation, style, accessoire]
       page = 480 x 680.  style : "print" (tirage bord blanc),
       "screen" (capture), "cut" (détouré sur fond blanc)
       accessoire : "clip", "tape" ou rien
     left: images posées sur la page de texte (doubles pages)
   ───────────────────────────────────────────────────────────── */
const CONTACT = {
  email: "tissamaitsaid@gmail.com",
  linkedin: { label: "ibtissam-ait-said", url: "https://www.linkedin.com/in/ibtissam-ait-said/" },
  github: { label: "tisssam", url: "https://github.com/tisssam" },
  discord: "@tissam"
};

const DESIGN = [
  { id: "loopartner", title: "Loopartner", kind: "Co-founder and CTO, my main project", spread: true,
    text: "From the idea to the company, with the right experts. Describe a project, get a plan, find your whole team.",
    didTitle: "What it does",
    did: ["Lia, an AI copilot that builds your roadmap", "Experts across ten fields, from design to legal", "Workspace for steps, tasks and messages", "Available in 11 languages"],
    links: [["loopartner.com", "https://loopartner.com"]],
    left: [["loo3", 34, 484, 394, -2, "print", "tape"]],
    images: [["loo1", 40, 46, 408, 1.5, "screen", "clip"], ["loo2", 40, 420, 270, -2.5, "print", "tape"], ["loo5", 306, 350, 142, 3, "screen"]] },

  { id: "globintern", title: "GlobIntern", kind: "UI/UX design and development", spread: true,
    text: "An international internship platform connecting students and recruiters worldwide.",
    did: ["Multi-page web platform, designed and built", "Student dashboard and job discovery", "Recruiter dashboard and hiring management", "Listing, detail and application flows", "Company profiles with verification"],
    note: ["Key focus", "International-only offers, a fast application process and a clean SaaS interface."],
    images: [["glob2", 48, 52, 392, 1.5, "screen", "clip"], ["glob1", 52, 372, 392, -2, "screen"]] },

  { id: "shukery", title: "Shukery", kind: "Website for a modern café", spread: true,
    text: "The brand, the menu and the atmosphere of the café, in one warm and playful digital presence.",
    did: ["Four to five page website", "Homepage with brand storytelling", "Interactive menu and product pages", "About, contact and reservation", "Responsive for desktop and mobile"],
    left: [["shu3", 40, 462, 330, -3, "print", "tape"]],
    images: [["shu2", 46, 46, 222, -1.5, "screen"], ["shu1", 270, 110, 178, 3, "screen", "clip"], ["shu4", 150, 478, 300, -2, "print", "tape"]] },

  { id: "broom", title: "Broom", kind: "Brand identity, website and mobile app", spread: true,
    text: "A daily wellness coach: move smart, eat well. Two AI coaches, meal scanning and activity turned into a game.",
    did: ["Logo and brand guidelines", "Instagram posts", "Website design", "Mobile app design"], tools: "Figma, Canva, CapCut",
    links: [["broomapps.com", "https://broomapps.com"], ["App Store", "https://apps.apple.com/fr/app/broom/id6767874097"], ["Google Play", "https://play.google.com/store/apps/details?id=com.broomapps.mobile&hl=fr"]],
    left: [["bro2", 316, 384, 96, 5, "cut"], ["bro1", 26, 526, 412, -2, "print"]],
    images: [["bro6", 40, 46, 408, 1.5, "screen", "clip"], ["bro3", 44, 366, 270, -2.5, "print", "tape"], ["bro4", 70, 520, 214, 2, "screen"], ["bro5", 312, 352, 136, 3, "screen"]] },

  { id: "kao", title: "KAO", kind: "Brand identity and social media", spread: true,
    text: "A full identity for a group that hikes, skates and plays outside, led by a very sleepy mascot.",
    did: ["Logo and brand guidelines", "Instagram posts and stories", "Animated video content"], tools: "Canva, Photoshop, CapCut, After Effects",
    left: [["kao4", 90, 408, 290, -2, "cut"]],
    images: [["kao1", 48, 46, 226, -3, "print", "clip"], ["kao2", 272, 116, 176, 3, "print"], ["kao3", 92, 346, 170, 2, "print", "tape"]],
    },

  { id: "run-the-world", title: "Run The World", kind: "Mobile game UI/UX", spread: true,
    text: "A bright, chunky interface for a game that gets you running, with a dog as your running mate.",
    did: ["Game logo", "Start screen", "Player card, rankings and stats", "Profile and avatar editor"], tools: "Figma",
    left: [["rtw2", 74, 440, 310, -3, "cut"]],
    images: [["rtw1", 32, 150, 440, 0, "cut"]] },

  { id: "radiance", title: "Radiance", kind: "Brand identity, UI/UX and development", spread: true,
    text: "Full creative direction for a natural Moroccan skincare brand, from the first asset to the live site.",
    did: ["Logo and brand guidelines", "Flyers", "Business card", "Website design", "Website development"],
    note: ["Approach", "One soft rose palette carried across print and screen."],
    images: [["rad2", 48, 50, 252, -3, "print", "clip"], ["rad1", 188, 262, 256, 3, "print", "tape"]] },

  { id: "celsius", title: "Celsius", kind: "UI/UX concept", spread: true,
    text: "A concept for the fitness energy drink: performance, wellness and a lot of colour.",
    did: ["Homepage built around product discovery", "Product pages for flavours and benefits", "Interactive user journeys", "Mobile-first, responsive interface"],
    left: [["cel1", 130, 424, 250, 3, "print", "tape"]],
    images: [["cel2", 44, 42, 300, -2, "print", "clip"], ["cel3", 166, 230, 282, 3, "print"], ["cel4", 48, 416, 280, -2, "print", "tape"]] },

  { id: "campaign", title: "Municipal Campaign", kind: "Visual identity and promotional assets", spread: true,
    text: "Creative direction for a local 2026 campaign, from the storefront to social media.",
    did: ["Storefront design", "Visual identity elements", "Campaign calendar", "Facebook posts and banner"],
    left: [["mun2", 34, 474, 390, -2, "print", "tape"]],
    images: [["mun3", 98, 44, 276, -3, "print", "clip"], ["mun1", 52, 388, 384, 2, "print", "tape"]] },

  { id: "adj", title: "Académie des Dresseurs", kind: "UI/UX for a learning platform",
    text: "Learning, coaching and shop for Pokémon TCG players: more than 30 pages, with dashboards and course interfaces.",
    images: [["adj2", 34, 58, 258, -2, "screen"], ["adj3", 238, 134, 206, 3, "screen", "clip"]] },

  { id: "eventpass", title: "EventPass", kind: "Event discovery web app",
    text: "One place to find, explore and book events by category, with search and navigation that stay out of the way.",
    images: [["eve3", 32, 88, 146, -3, "screen"], ["eve1", 168, 70, 136, 1, "screen", "clip"], ["eve2", 292, 102, 154, 3, "screen"]] },

  { id: "locpro", title: "Locpro", kind: "Mobile app UI/UX", 
    text: "Property owners find a concierge or a trusted professional nearby, on a map or by search.",
    images: [["loc1", 32, 48, 134, -3, "screen"], ["loc2", 172, 34, 140, 1, "screen", "tape"], ["loc3", 312, 64, 136, 3, "screen"]] },

  { id: "hearthworks", title: "HearthWorks", kind: "Reading app UI/UX",
    text: "A calm, immersive home for digital books. Readability, layout and comfort come first.",
    images: [["hea1", 32, 96, 148, -4, "screen"], ["hea2", 166, 74, 148, 0, "screen", "clip"], ["hea3", 300, 100, 148, 4, "screen"]] },

  { id: "beldi-bled", title: "Beldi & Bled", kind: "Restaurant branding and website",
    text: "Logo, website, flyers, business cards and social media for one authentic Moroccan table.",
    images: [["bel2", 34, 76, 150, -3, "screen", "clip"], ["bel5", 158, 88, 196, 1, "screen"], ["bel4", 318, 106, 130, 4, "screen"]] },

  { id: "luuq", title: "LUUQ Café", kind: "Menu design, print and digital",
    text: "A clear, easy menu, and an animated display that puts the signature drinks forward.",
    images: [["caf1", 38, 108, 218, -3, "print", "tape"], ["caf2", 232, 122, 212, 3, "print"]] },

  { id: "demasquee", title: "Démasquée", kind: "Logo design",
    text: "Two masks for a debate platform about open dialogue, critical thinking and the unveiling of ideas.",
    images: [["dem1", 80, 74, 316, -3, "print", "clip"]] },

  { id: "guidney", title: "Guidney", kind: "Logo design",
    text: "A traveller hidden in a G, for an app that guides you through trips and discoveries.",
    images: [["gui3", 40, 74, 344, -2, "print", "tape"], ["gui1", 68, 234, 166, 3, "print"], ["gui2", 250, 242, 170, -3, "print"]] }
];

const CYBER = [
  { id: "depan-pro", title: "Dépan.Pro", kind: "Basic website security", spread: true,
    text: "An emergency repair platform that connects customers with certified locksmiths, plumbers and electricians, day and night. I set up its basic security.",
    links: [["depan.pro", "https://depan.pro/"]],
    left: [["dep2", 146, 320, 168, -3, "screen", "tape"]],
    images: [["dep1", 38, 196, 412, 1.5, "screen", "clip"]] },

  { id: "safepipeline", title: "SafePipeline", kind: "End-to-end DevSecOps platform", spread: true,
    text: "CI/CD, security scanning, orchestration and threat detection in one production-grade pipeline.",
    did: ["Automated build, test, scan, deploy", "SAST and DAST scanning", "Real-time detection with Wazuh", "Automatic IP blocking with Fail2Ban", "Terraform infrastructure on Kubernetes", "Prometheus and Grafana dashboards"],
    tools: "Docker, Kubernetes, Terraform, GitHub Actions, OWASP ZAP, Bandit, Python, Flask",
    steps: ["Push", "Build", "Test", "Scan", "Deploy", "Monitor"],
    images: [["sap1", 40, 60, 408, 1.5, "screen", "clip"]] },

  { id: "intrusionx", title: "IntrusionX", kind: "Real-time SSH attack dashboard", spread: true,
    text: "Parses authentication logs, groups failed logins by IP, flags brute-force attacks and shows them live.",
    did: ["SSH log analysis", "Brute-force detection", "World map of attacking IPs", "Attack statistics", "IP blocking on Linux, simulation on Windows"],
    tools: "Python, Flask, JavaScript, Chart.js, Leaflet.js",
    images: [["int1", 62, 72, 366, -2, "print", "clip"]] },

  { id: "mireon", title: "Mireon", kind: "AI-powered cybersecurity learning", spread: true,
    text: "Hands-on missions that take learners from beginner to professional, with an AI coach beside them.",
    did: ["Guided missions at every level", "Simulated labs: logs, terminal, web", "Progress tracking and skill assessment", "XP, badges and leaderboards", "SOC analyst and pentester paths"],
    tools: "Next.js, Tailwind CSS, Node.js, PostgreSQL, Docker, Xterm.js",
    images: [["mir2", 42, 62, 404, -1.5, "screen", "clip"], ["mir1", 46, 354, 400, 2, "screen"]] },

  { id: "cloud-security-center", title: "Cloud Security Center", kind: "SIEM-inspired cloud monitoring", spread: true,
    text: "Simulates cloud assessments, detects misconfigurations, scores the risk and raises alerts in real time.",
    did: ["Automated infrastructure scanning", "Security rules engine", "Incident classification and priority", "REST API for alerts and scans", "Modular, easy to extend"],
    tools: "Python, Flask, Discord webhooks, JSON, Git",
    flow: [["Cloud resources", "Scanned automatically"], ["Rules engine", "Finds misconfigurations"], ["Risk score", "0 to 100, from detected issues"], ["Discord alert", "Sent by severity, in real time"]] }
];
