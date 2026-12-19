
export const HOME_TITLE = "AI-Powered Software Development Agency";
export const HOME_HEADING = "AI-Powered Web, Mobile & Ecommerce Development for Businesses Worldwide.";

export const SITE = {
  name: "TwoStack",
  alternateName: "TwoStack.lk",
  url: "https://twostack.lk",
  locale: "en_GB",
  language: "en",
  email: "twostacklk@gmail.com",
  phoneDisplay: "+94 76 773 2288",
  phoneE164: "+94767732288",
  whatsapp: "https://wa.me/94767732288",
  location: "Colombo, Sri Lanka",
  region: "Western Province",
  country: "Sri Lanka",
  description:
    "TwoStack is a custom software development agency. We build web apps, ecommerce, mobile apps, ERP and AI automation for businesses worldwide from Sri Lanka.",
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
    short: "Fast websites, custom web apps and online tools for your customers and team.",
  },
  {
    label: "Ecommerce Development",
    href: "/services/ecommerce-development",
    short: "Online stores for wholesale and retail, with checkout, stock and order management.",
  },
  {
    label: "Mobile App Development",
    href: "/services/mobile-development",
    short: "iOS and Android apps that connect to your business tools.",
  },
  {
    label: "ERP Systems Development",
    href: "/services/erp-systems-development",
    short:
      "Manage sales, stock, finance, staff and reports in one ERP system.",
  },
  {
    label: "AI Software Automation",
    href: "/services/ai-automation",
    short: "Save time with AI assistants, document search and automatic tasks.",
  },
  {
    label: "WhatsApp AI Chatbot",
    href: "/services/whatsapp-ai-chatbot",
    short:
      "Answer customer questions, check products and handle orders in multiple languages and voice notes.",
  },
  {
    label: "Custom Software Development",
    href: "/services/custom-software-development",
    short: "Custom tools, dashboards and software that fit your business.",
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
