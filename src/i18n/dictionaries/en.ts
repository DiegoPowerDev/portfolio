/** Textos del portafolio en inglés (fuente de la forma del diccionario) */
const en = {
  meta: {
    title: "Diego Torres | Full Stack Developer (React & Next.js)",
    description:
      "Full Stack Developer focused on React, Next.js and TypeScript. Founder of Trendly Studio, a live SaaS with social media APIs, AI and subscriptions. Open to remote roles.",
    ogTitle: "Diego Torres | Full Stack Developer",
    ogDescription:
      "React & Next.js developer and founder of Trendly Studio. Building fast, SEO-optimized web apps. Open to remote roles.",
    twitterDescription: "React & Next.js developer. Founder of Trendly Studio. Open to remote roles.",
    ogLocale: "en_US",
    ogBadge: "Open to remote roles",
  },
  nav: {
    items: [
      { title: "About", url: "#about" },
      { title: "Experience", url: "#experience" },
      { title: "Trendly", url: "#featured" },
      { title: "Projects", url: "#projects" },
      { title: "Skills", url: "#skills" },
      { title: "Contact", url: "#contact" },
    ],
    hireMe: "Hire me",
    openMenu: "Open menu",
    backToTop: "Diego Torres, back to top",
    holidaysAlt: "Happy holidays",
    language: "Language",
  },
  about: {
    available: "Open to remote Full Stack / React roles",
    eyebrow: "Full Stack Developer · Founder of Trendly Studio",
    tagline: "I build fast web products end to end, and I ship my own.",
    intro: {
      before: "Full Stack Developer focused on React and Next.js. I designed, built and launched ",
      after:
        ", a multi-network social publishing SaaS with AI, subscriptions and a multi-tenant team model. I have also worked remotely with US clients, delivering measurable improvements in performance, SEO and user experience, plus solid WordPress work.",
    },
    downloadCv: "Download CV",
    cvFile: { href: "/CV-en.pdf", name: "Diego Torres - CV.pdf" },
    contactMe: "Contact me",
    founder: "Founder",
    highlights: [
      { value: "1", label: "SaaS of my own, live with paid plans" },
      { value: "5", label: "social network APIs integrated" },
      { value: "US · PE", label: "clients, working remotely" },
      { value: "EN · ES", label: "bilingual products and teams" },
    ],
  },
  experience: {
    eyebrow: "Experience",
    title: { pre: "Where I've ", hl: "shipped", post: "" },
    items: {
      trendly: {
        role: "Founder & Full Stack Developer",
        duration: "Oct 2026 – Present",
        location: "Remote · Peru",
        tasks: [
          "Designed, built and launched a multi-tenant SaaS with Next.js, React, TypeScript and Firebase, with role-based access (owner, admin, editor, viewer) enforced in Firestore security rules and API routes",
          "Integrated the OAuth and publishing APIs of Facebook, Instagram, YouTube, LinkedIn and TikTok, including scheduled publishing, token refresh and the platform app reviews",
          "Built subscription billing with PayPal: webhooks, instant upgrades, downgrades and cancellations that keep access until the paid period ends, and time-limited promotions",
          "Shipped AI caption and image generation with Gemini, with monthly quotas per plan and a content-safety strike system",
          "Delivered a bilingual (EN/ES) marketing site with seasonal themes and SEO, transactional emails, and a separate internal admin panel",
        ],
      },
      trainbeyond: {
        role: "Web Programmer (Contractor)",
        duration: "Apr 2026 – Jul 2026",
        location: "Houston, TX · Remote",
        tasks: [
          "Took ownership of a poorly performing website with unresolved SEO issues and significantly improved Core Web Vitals, page speed, and search visibility",
          "Designed and developed new Industry sections (Logistics, Construction, Manufacturing, Chemical, Oil & Gas) from scratch",
          "Built interactive training modules including Emergency on Rig Site, Coil Tubing, and Risks & Hazards, with 4 practical exercises per module",
          "Automated the production deployment process and resolved critical issues related to custom themes, improving the release workflow",
        ],
      },
      dhmont: {
        role: "Web Programmer",
        duration: "Oct 2025 – Present",
        location: "Peru",
        tasks: [
          "Managed and improved 7 websites with severe performance and SEO problems",
          "Redesigned key pages, created new sections, and significantly reduced the number of plugins to improve speed and maintainability",
          "Led the complete optimization of Bidmont Villa (hotel website): managed Google Ads campaigns, configured Google Analytics, and increased organic traffic",
          "Implemented WooCommerce with OpenPay payment integration and successfully migrated multiple sites from Elementor to Gutenberg",
        ],
      },
      nhl: {
        role: "Full Stack Developer",
        duration: "May 2025 – Aug 2025",
        location: "Peru",
        tasks: [
          "Led a small full-stack development team responsible for two production websites built with Next.js and Laravel",
          "Developed new sections and fixed critical error handling issues in backend API requests",
          "Implemented automated email sending using cron jobs",
          "Set up a continuous deployment pipeline by connecting GitHub to Hostinger, enabling automatic production deployments from a dedicated “production” branch",
        ],
      },
    },
  },
  featured: {
    eyebrow: "Featured product",
    title: { pre: "My own SaaS, ", hl: "live and selling", post: "" },
    description:
      "I took Trendly Studio from idea to production on my own: product, design, code, payments, platform reviews and marketing.",
    watchVideo: "Watch the Trendly Studio promo video",
    videoTitle: "Trendly Studio promo video",
    subtitle: "Multi-network social publishing",
    badge: "Live SaaS",
    logoAlt: "Trendly Studio logo",
    summary:
      "A platform for teams and agencies to create, schedule and publish content across five social networks from a single place, with AI-powered captions and images.",
    features: [
      "Publishing to Facebook, Instagram, YouTube, LinkedIn & TikTok",
      "Content calendar and scheduled publishing",
      "AI captions and image generation",
      "Teams with roles and permissions",
      "PayPal subscriptions with promotions",
      "Bilingual product (EN / ES)",
    ],
    plans: ["Free", "Basic", "Premium"],
    perMonth: "/mo",
    visit: "Visit Trendly Studio",
  },
  projects: {
    eyebrow: "Projects",
    title: { pre: "Client work and ", hl: "side projects", post: "" },
    description: "Real problems, my role, and what changed after I shipped.",
    problem: "Problem: ",
    role: "Role: ",
    result: "Result: ",
    liveDemo: "Live Demo",
    preview: "preview",
    items: {
      bidmont: {
        problem:
          "The hotel website had poor performance, outdated design, and limited online visibility, affecting both organic traffic and paid campaign results.",
        role: "Frontend & WordPress Developer",
        result:
          "Completely redesigned and optimized the website, significantly improving performance and SEO. Implemented WooCommerce with OpenPay payment integration, migrated the site from Elementor to Gutenberg, and managed Google Ads + Google Analytics to increase organic traffic and conversion opportunities.",
      },
      trainbeyond: {
        problem: "The existing website had outdated structure, poor performance, and weak SEO.",
        role: "Web Developer (Remote Contractor – US)",
        result:
          "Redesigned and optimized key pages, improved Core Web Vitals and SEO, and delivered interactive experiences for a US-based Oil & Gas company while working remotely in an Agile team.",
      },
      bantel: {
        problem:
          "The main company website was built on WordPress + Elementor and suffered from very poor performance due to excessive plugins, slow loading times, and lack of optimization. It also had content and structural issues that affected user experience and SEO.",
        role: "Frontend & WordPress Developer",
        result:
          "Completely redesigned key sections of the site, significantly improved performance by reducing unnecessary plugins, and optimized loading speed. Created new sections, updated content according to business needs, implemented proper security practices, regular backups, and ensured correct integration with Google Analytics.",
      },
      imageLibrary: {
        problem:
          "Marketing teams struggled with disorganized asset management and lacked a clear way to plan content.",
        role: "Full Stack Developer",
        result:
          "Built a complete platform with real-time collaboration and an integrated content calendar, improving organization and workflow efficiency for marketing teams.",
      },
      fastPdf: {
        problem: "Existing PDF tools were slow and unreliable for everyday editing tasks.",
        role: "Full Stack Developer",
        result:
          "Developed a fast, server-rendered PDF tool with strong Core Web Vitals performance and a clean user experience.",
      },
    },
  },
  skills: {
    eyebrow: "Skills",
    title: { pre: "The ", hl: "stack", post: " I work with" },
    groups: {
      frontend: "Frontend",
      backend: "Backend & Database",
      ai: "AI",
      saas: "SaaS & Integrations",
      cms: "CMS & Marketing",
      tools: "Tools & DevOps",
    },
    names: {
      generativeAi: "Generative AI",
      claudeCode: "Claude Code (AI-assisted development)",
      socialApis: "Meta / TikTok / YouTube / LinkedIn APIs",
      paypal: "PayPal Subscriptions",
    },
  },
  contact: {
    eyebrow: "Contact",
    title: { pre: "Let's ", hl: "work together", post: "" },
    description: "Open to remote roles and freelance projects. I reply within 24 hours.",
    info: [
      { key: "location", label: "Location", value: "Peru (UTC-5)" },
      { key: "work", label: "Work", value: "Remote, worldwide · English & Spanish" },
      { key: "response", label: "Response time", value: "Within 24 hours" },
    ],
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "you@email.com",
    message: "Message",
    messagePlaceholder: "Tell me about your project or role...",
    send: "Send Message",
    sending: "Sending...",
    toastLoading: "Sending message...",
    toastSuccess: "Message sent. I will get in touch with you shortly!",
    toastError: "Error",
    failed: "Failed to send message",
    successBefore: "Message sent — thanks for reaching out.",
    successAfter: "I will get in touch with you shortly.",
    errorBefore: "Something went wrong. Please try again in a few minutes or message me on ",
    errorAfter: ".",
  },
  footer: {
    available: "Currently available for work",
    title: { pre: "Let's build something ", hl: "great", post: " together." },
    rights: "All rights reserved.",
    founderOf: "Founder of ",
  },
};

export default en;
