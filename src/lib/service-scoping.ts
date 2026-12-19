/** Service-specific cost guidance. No fixed prices or timelines without a project brief. */
export const SERVICE_SCOPING: Record<string, { question: string; answer: string; preparation: string }> = {
  "web-development": {
    question: "How much does website development cost?",
    answer: "The price depends on the number of pages, features and connections to other tools. A simple business website and a customer portal have different costs. Hosting, your domain and ongoing support also matter.",
    preparation: "Tell us about your current website, customers, pages you need and what you want visitors to be able to do.",
  },
  "ecommerce-development": {
    question: "How much does an ecommerce website cost?",
    answer: "The price depends on your products, checkout, payment methods, delivery and connections to your stock or accounting tools. Hosting and payment provider fees are separate running costs.",
    preparation: "Share your product count, pricing rules, payment and delivery needs, and current stock system.",
  },
  "mobile-development": {
    question: "How much does mobile app development cost?",
    answer: "The price depends on the iOS and Android features you need, accounts, data, connections and testing. App store accounts, hosting and support may also have ongoing costs.",
    preparation: "Tell us who will use your app, what they need to do, which devices it should support and whether it must work offline.",
  },
  "erp-systems-development": {
    question: "How much does a custom ERP system cost?",
    answer: "The price depends on your business size, branches, staff, data and the parts of the ERP you need. Sales and stock tools cost differently from a system that also manages finance, payroll and purchasing.",
    preparation: "Share your branches, current software, stock locations, reports and tasks that take too much time.",
  },
  "ai-automation": {
    question: "How much does AI automation cost for a business?",
    answer: "The price depends on the tasks, data, software connections and testing needed. Ongoing costs may include AI usage, hosting and monitoring. We suggest starting with a repetitive task that is worth automating.",
    preparation: "Show us a few examples of the task, how much time it takes and which decisions your team needs to approve.",
  },
  "whatsapp-ai-chatbot": {
    question: "What affects the price of a WhatsApp AI chatbot?",
    answer: "The price depends on your product count, languages, order process and software connections. Hosting, AI usage and any WhatsApp messaging fees may be separate ongoing costs.",
    preparation: "Share a sample product list, estimated message volume, languages and common questions. Remove personal customer information from examples.",
  },
  "custom-software-development": {
    question: "How much does custom software development cost?",
    answer: "The price depends on the features, users, data, security, connections and support you need. We can start with the most important features and add more as your business grows.",
    preparation: "Tell us how your team works today, what slows them down and what you want the new software to achieve.",
  },
};
