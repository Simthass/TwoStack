
export const SITE = {
  name: "TwoStack",
  alternateName: "TwoStack.lk",
  url: "https://twostack.lk",
  locale: "en_LK",
  language: "en-LK",
  email: "twostacklk@gmail.com",
  phoneDisplay: "+94 76 773 2288",
  phoneE164: "+94767732288",
  whatsapp: "https://wa.me/94767732288",
  location: "Colombo, Sri Lanka",
  region: "Western Province",
  country: "Sri Lanka",
  description:
    "TwoStack is a software development studio in Colombo, Sri Lanka building high-performance web applications, ecommerce systems, mobile apps, ERP platforms, custom software, AI automation and WhatsApp AI chatbots.",
  social: {
    linkedin: "https://www.linkedin.com/company/twostack-lk",
    facebook: "https://www.facebook.com/twostack.lk",
    instagram: "https://www.instagram.com/twostack.lk",
  },
} as const;

export const SERVICE_LINKS = [
  {
    label: "Web Development",
    href: "/services/web-development",
    short: "High-performance websites and web applications.",
  },
  {
    label: "Ecommerce Development",
    href: "/services/ecommerce-development",
    short: "Custom ecommerce storefronts, operations and payments.",
  },
  {
    label: "Mobile App Development",
    href: "/services/mobile-development",
    short: "iOS and Android applications connected to real business systems.",
  },
  {
    label: "ERP Systems Development",
    href: "/services/erp-systems-development",
    short:
      "POS, inventory, finance, HR and other ERP modules, connected in one system.",
  },
  {
    label: "AI Software Automation",
    href: "/services/ai-automation",
    short: "AI inside your software: document search, workflows and reports.",
  },
  {
    label: "WhatsApp AI Chatbot",
    href: "/services/whatsapp-ai-chatbot",
    short:
      "A custom AI chatbot that replies on WhatsApp in Sinhala, Tamil and English, and understands voice notes and product photos.",
  },
  {
    label: "Custom Software Development",
    href: "/services/custom-software-development",
    short: "Purpose-built portals, dashboards and operational software.",
  },
] as const;

export const PRIMARY_NAV = [
  { label: "Home", href: "/" },
  { label: "What we build", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/blog" },
  { label: "Process", href: "/process" },
  { label: "Contact us", href: "/contact" },
] as const;
