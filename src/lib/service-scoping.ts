/** Visible, service-specific purchase guidance. No invented prices or delivery promises. */
export const SERVICE_SCOPING: Record<string, { question: string; answer: string; preparation: string }> = {
  "web-development": {
    question: "How much does website development cost in Sri Lanka?",
    answer: "A website is quoted in LKR according to the number of page templates, content management, custom functionality and integrations. A brochure website and a secure customer portal require different budgets. Hosting, domain renewals and ongoing support should be considered separately.",
    preparation: "Share your existing website, target customers, required pages, content, integrations and the enquiries or workflows you want the site to support.",
  },
  "ecommerce-development": {
    question: "How much does an ecommerce website cost in Sri Lanka?",
    answer: "The cost depends on the catalogue, product variants, checkout, payment gateway, delivery rules and whether the store must connect to existing inventory or accounting software. Payment provider fees, hosting and ongoing catalogue maintenance are separate operating costs.",
    preparation: "Share your product count, retail or wholesale pricing rules, payment and delivery requirements, returns workflow and current stock system.",
  },
  "mobile-development": {
    question: "How much does mobile app development cost in Sri Lanka?",
    answer: "App development is quoted according to the required iOS and Android features, user roles, backend, integrations, offline behaviour and testing. App store accounts, infrastructure and ongoing maintenance should also be budgeted for. Cross-platform development can be suitable when both platforms share similar requirements.",
    preparation: "Describe who will use the app, their main tasks, target platforms, existing APIs, offline needs and any data or notification requirements.",
  },
  "erp-systems-development": {
    question: "How much does a custom ERP system cost in Sri Lanka?",
    answer: "ERP cost depends on the modules, branches, users, approval rules, data migration and integrations required. A stock and POS rollout has a different scope from a system that also handles finance, payroll and procurement. A phased rollout can help validate stock and reporting before expanding.",
    preparation: "List your branches, stock locations, current software, reports, staff permissions and the workflows that currently require duplicate data entry.",
  },
  "ai-automation": {
    question: "How much does AI automation cost for a Sri Lankan business?",
    answer: "AI automation is quoted around the workflow, data access, integrations, safeguards and testing required. Recurring costs can include model usage, hosting, third-party APIs and monitoring. Start with one measurable repetitive task and compare the operating cost against the staff time it saves before expanding.",
    preparation: "Share the task frequency, approximate time spent, example inputs and outputs, software involved and which decisions must be approved by a person.",
  },
  "whatsapp-ai-chatbot": {
    question: "What affects the price of a WhatsApp AI chatbot in Sri Lanka?",
    answer: "A WhatsApp chatbot quote depends on catalogue size, languages, order workflows, stock integrations and human handover. The implementation fee is separate from recurring hosting, AI processing and any applicable Meta messaging charges. The quote and ongoing costs depend on expected usage.",
    preparation: "Share a sample catalogue, expected message volume, languages, existing order or stock system and examples of questions that should go to staff. Remove personal customer information from samples.",
  },
  "custom-software-development": {
    question: "How much does custom software development cost in Sri Lanka?",
    answer: "A custom software estimate depends on workflows, user roles, data migration, integrations, security and support. A scoped first release is usually easier to estimate than replacing every existing process at once. Agree on acceptance criteria, maintenance and code ownership before development.",
    preparation: "Describe the current process, the most expensive manual steps, affected users, systems to integrate and the result the first release must deliver.",
  },
};
