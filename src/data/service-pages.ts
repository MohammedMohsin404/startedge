import type { FAQItem } from "@/data/faq";

export interface ServicePage {
  slug: string;
  name: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  image: string;
  imageAlt: string;
  whoFor: string[];
  deliverables: { title: string; text: string }[];
  process: { title: string; text: string }[];
  priceHeading: string;
  priceText: string;
  faqs: FAQItem[];
  related: string[];
}

const faq = (id: string, question: string, answer: string): FAQItem => ({
  id,
  question,
  answer,
});

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "web-development",
    name: "Web Development",
    title: "Web Design & Development Company in Dhaka",
    description:
      "Startedge builds fast, mobile-first business websites in Dhaka, Bangladesh. Packages from ৳15,000, most websites delivered in 7–14 business days.",
    eyebrow: "Web Development in Dhaka",
    h1: "Web Design & Development Company in Dhaka, Bangladesh",
    intro:
      "Startedge is a web design and development agency in Jatrabari, Dhaka. We build fast, mobile-first business websites for startups and growing companies in Bangladesh, with packages starting at ৳15,000 and most websites completed within 7–14 business days.",
    image: "/images/service-webdev.png",
    imageAlt: "Startedge web development team building a business website in Dhaka",
    whoFor: [
      "Startups and small businesses that need a professional online presence",
      "Service companies that want enquiries from Google, not just a Facebook page",
      "Businesses redesigning a slow or outdated website",
      "Founders who need a website they can update without a developer for every change",
    ],
    deliverables: [
      { title: "Custom, mobile-first design", text: "A design built around your brand and customers, tested on the phones your visitors actually use." },
      { title: "Fast, clean development", text: "Performance-focused code, optimized images, and sensible page structure from day one." },
      { title: "Contact & enquiry setup", text: "Contact forms, click-to-call, and clear calls to action so visitors can reach you in one tap." },
      { title: "Basic SEO foundation", text: "Titles, descriptions, headings, sitemap, and search-friendly URLs set up before launch." },
      { title: "CMS option", text: "The Professional package includes CMS integration so your team can update pages and content." },
      { title: "Launch support", text: "1 month of support on Basic and 3 months on Professional, covering fixes and small adjustments." },
    ],
    process: [
      { title: "Discovery", text: "We learn about your business, customers, pages, and goals, then confirm scope and price in writing." },
      { title: "Design", text: "You review the design direction and page layouts before development begins." },
      { title: "Development", text: "We build the website, add your content, and connect forms and essential tools." },
      { title: "Review & launch", text: "You test the live preview, we fix feedback, then launch and hand over access." },
    ],
    priceHeading: "Website packages from ৳15,000",
    priceText:
      "Basic is ৳15,000 for up to 5 pages with responsive design, a contact form, basic SEO, and 1 month of support. Professional is ৳35,000 for up to 10 pages with CMS integration, speed optimization, on-page SEO, and 3 months of support. Most websites are completed within 7–14 business days, depending on size, features, and content readiness.",
    faqs: [
      faq("cost", "How much does a business website cost in Bangladesh?", "At Startedge, a business website starts at ৳15,000 (Basic, up to 5 pages) and the Professional package is ৳35,000 (up to 10 pages with CMS). Custom features are quoted after we understand your requirements."),
      faq("timeline", "How long does a website take?", "Most websites are completed within 7–14 business days, depending on the project's size, features, and how quickly content is ready."),
      faq("update", "Can I update the website myself?", "Yes. The Professional package includes CMS integration so you can update text, images, and pages without writing code."),
      faq("google", "Will my website appear on Google?", "Every package includes an SEO foundation — titles, descriptions, headings, and a sitemap — so Google can find and index your pages. Ranking for competitive searches also needs ongoing SEO and content, which we can help with after launch."),
      faq("redesign", "Can you redesign my current website?", "Yes. We redesign existing websites to improve usability, visual quality, performance, and conversions while keeping what already works."),
    ],
    related: ["ecommerce-website-development", "seo-services", "website-maintenance"],
  },
  {
    slug: "ecommerce-website-development",
    name: "E-commerce Website Development",
    title: "E-commerce Website Development in Bangladesh",
    description:
      "Startedge builds online stores for Bangladeshi businesses with product pages, checkout, cash on delivery, and mobile payment options. Get a custom quote.",
    eyebrow: "E-commerce in Bangladesh",
    h1: "E-commerce Website Development in Bangladesh",
    intro:
      "Startedge builds e-commerce websites for businesses in Bangladesh that want to sell beyond a Facebook page — with clear product pages, a checkout customers can follow, and payment and delivery options suited to how Bangladeshi customers actually buy.",
    image: "/images/portfolio-kintsugi-bg.png",
    imageAlt: "Online store website designed by Startedge for a Bangladeshi business",
    whoFor: [
      "Facebook sellers ready for their own online store and brand",
      "Shops that want orders, payments, and customers in one system",
      "Brands that need product pages Google can index and rank",
      "Businesses tired of managing every order manually in Messenger",
    ],
    deliverables: [
      { title: "Product catalogue", text: "Categories, product pages, variants, search, and filters that make buying easy on mobile." },
      { title: "Checkout that converts", text: "A short, clear checkout with cash on delivery and mobile payment options discussed during scoping." },
      { title: "Order management", text: "An admin view for orders, products, stock, and customers instead of scattered chat threads." },
      { title: "Trust essentials", text: "Delivery, return, privacy, and contact information presented clearly before checkout." },
      { title: "SEO-ready product pages", text: "Search-friendly titles, descriptions, and structure so products can appear on Google." },
      { title: "Training & support", text: "We show your team how to add products and process orders, with support after launch." },
    ],
    process: [
      { title: "Scoping", text: "Products, payments, delivery areas, and courier needs are confirmed before we quote." },
      { title: "Store design", text: "Homepage, category, product, and checkout designs are reviewed with you." },
      { title: "Build & setup", text: "We build the store, load initial products, and configure payment and delivery options." },
      { title: "Test & launch", text: "Test orders end to end, train your team, then launch." },
    ],
    priceHeading: "Custom quote based on your store",
    priceText:
      "E-commerce pricing depends on product count, payment methods, courier integration, and custom features, so we quote after a short scoping discussion rather than publishing a misleading fixed price. Tell us what you sell and how you deliver, and we will send a written quote.",
    faqs: [
      faq("cost", "How much does an e-commerce website cost in Bangladesh?", "It depends on catalogue size, payments, and integrations. Startedge quotes e-commerce projects after scoping so the price matches the actual work. Business websites start at ৳15,000 for comparison."),
      faq("payments", "Can customers pay with bKash or Nagad?", "Mobile payment options can be included depending on the gateway and your merchant account. We confirm the exact setup during scoping before quoting."),
      faq("cod", "Can I offer cash on delivery?", "Yes. Cash on delivery is a standard option we can configure alongside your delivery areas and charges."),
      faq("manage", "Can I manage products myself?", "Yes. You get an admin panel for products, prices, stock, and orders, and we train your team before handover."),
      faq("facebook", "I sell on Facebook. Do I need a website?", "A website gives you a store you own, product pages Google can rank, and a checkout that works while you sleep. Many sellers keep Facebook for reach and use the website for orders."),
    ],
    related: ["web-development", "digital-marketing", "seo-services"],
  },
  {
    slug: "seo-services",
    name: "SEO Services",
    title: "SEO Services in Bangladesh",
    description:
      "SEO services in Dhaka, Bangladesh from Startedge: technical SEO, service pages, local search, Google Business Profile, and AI-search-ready content.",
    eyebrow: "SEO in Bangladesh",
    h1: "SEO Services in Dhaka, Bangladesh",
    intro:
      "Startedge provides SEO services for businesses in Dhaka and across Bangladesh: technical fixes, search-focused service pages, local visibility, and content that Google and AI answer engines can understand and cite. We explain what we will do, why, and how progress is measured — without promising a guaranteed #1 ranking nobody can honestly guarantee.",
    image: "/images/service-seo.png",
    imageAlt: "Startedge SEO specialist reviewing search performance in Dhaka",
    whoFor: [
      "Businesses whose website exists but brings no enquiries from Google",
      "Local companies that want to appear in Dhaka and near-me searches",
      "Owners who want to be cited by Google AI Overviews, ChatGPT, and Perplexity",
      "Teams that need technical SEO fixed by the same people who build websites",
    ],
    deliverables: [
      { title: "Technical SEO audit & fixes", text: "Indexing, sitemap, robots, metadata, canonicals, structured data, speed, and mobile issues." },
      { title: "Keyword & page strategy", text: "One clear target page per search intent — services, pricing, locations, and buyer questions." },
      { title: "On-page optimization", text: "Titles, headings, internal links, image alt text, and answer-first copy." },
      { title: "Local SEO", text: "Google Business Profile setup guidance, consistent business details, reviews system, and local pages." },
      { title: "AEO / GEO content", text: "Guides, FAQs, pricing explainers, and comparisons written so AI engines can quote accurate facts about you." },
      { title: "Reporting", text: "Search Console and analytics reporting on impressions, clicks, queries, and enquiries — not vanity screenshots." },
    ],
    process: [
      { title: "Audit", text: "We check indexing, technical health, current pages, competitors, and local presence." },
      { title: "Fix & build", text: "Technical fixes first, then the service, pricing, and content pages that can rank." },
      { title: "Publish & earn trust", text: "Guides, case studies, reviews, and legitimate mentions that build authority over time." },
      { title: "Measure & improve", text: "Monthly review of queries and enquiries, then the next round of improvements." },
    ],
    priceHeading: "Quoted by scope, reported monthly",
    priceText:
      "SEO pricing depends on your website's condition, competition, and how much content is needed, so we quote after an audit. Every website package already includes an SEO foundation; ongoing SEO is a separate monthly engagement with clear deliverables.",
    faqs: [
      faq("cost", "How much does SEO cost in Bangladesh?", "It varies with competition and scope. Startedge quotes SEO after auditing your site so you pay for the work your business actually needs, with deliverables agreed in writing."),
      faq("timeline", "How long does SEO take?", "Technical fixes and indexing can improve within weeks. Competitive rankings and steady enquiries usually build over months of consistent pages, content, and reviews."),
      faq("guarantee", "Do you guarantee first position on Google?", "No — and you should be careful with anyone who does. Google decides rankings. We guarantee clear work, honest reporting, and improvements measured in Search Console."),
      faq("local", "What is local SEO?", "Local SEO helps you appear when nearby customers search — for example on Google Maps and in 'near me' results. It combines a complete Google Business Profile, consistent business details, reviews, and location-relevant pages."),
      faq("aeo", "What is AEO / GEO?", "AEO (answer engine optimization) and GEO (generative engine optimization) mean making your business easy for AI tools like Google AI Overviews, ChatGPT, and Perplexity to understand and cite. In practice it is good SEO plus clear facts, FAQs, pricing, and expert content."),
    ],
    related: ["web-development", "digital-marketing", "website-maintenance"],
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    title: "Digital Marketing Agency in Dhaka",
    description:
      "Digital marketing services in Dhaka, Bangladesh: social media, content, campaigns, and landing pages that turn attention into enquiries.",
    eyebrow: "Digital Marketing in Dhaka",
    h1: "Digital Marketing Agency in Dhaka, Bangladesh",
    intro:
      "Startedge helps businesses in Bangladesh grow online with digital marketing that connects to a website built to convert: campaigns, content, and landing pages planned together, measured by enquiries rather than likes alone.",
    image: "/images/service-marketing.png",
    imageAlt: "Startedge digital marketing team planning a campaign in Dhaka",
    whoFor: [
      "Businesses launching a website that now needs traffic and enquiries",
      "Brands that post on social media without a clear offer or landing page",
      "Owners who want marketing and website work handled by one accountable team",
      "Companies testing Facebook or Google campaigns with a sensible budget",
    ],
    deliverables: [
      { title: "Campaign strategy", text: "Audience, offer, budget, and channel plan agreed before money is spent." },
      { title: "Landing pages", text: "Pages matched to each campaign so clicks turn into calls, messages, and orders." },
      { title: "Content & creative", text: "Posts, designs, and copy written for your customers in English and Bangla where useful." },
      { title: "Social media management", text: "A consistent publishing rhythm for the platforms your customers actually use." },
      { title: "SEO + marketing together", text: "Campaigns for immediate demand, SEO and content for demand that compounds." },
      { title: "Clear reporting", text: "What was spent, what it produced, and what we change next — in plain language." },
    ],
    process: [
      { title: "Understand", text: "Your offer, customers, margins, and current channels." },
      { title: "Plan", text: "Channels, content, landing pages, and a test budget with clear goals." },
      { title: "Launch", text: "Campaigns and content go live with tracking in place." },
      { title: "Optimize", text: "We keep what produces enquiries and cut what does not." },
    ],
    priceHeading: "Custom marketing quote",
    priceText:
      "Marketing packages are quoted around your goals, channels, and content needs. Request a marketing quote and we will propose a plan with deliverables and pricing in writing — ad spend is always separate and controlled by you.",
    faqs: [
      faq("cost", "How much does digital marketing cost in Bangladesh?", "It depends on channels, content volume, and ad budget. Startedge sends a written proposal after understanding your goals, so there are no surprise line items."),
      faq("channel", "Facebook ads or Google ads — which is better?", "Facebook is strong for discovery and local offers; Google captures people already searching to buy. The right mix depends on your product, budget, and how customers find you today."),
      faq("website", "Do I need a website before running ads?", "Not always, but a focused landing page usually converts better than sending everyone to a page inbox, and it gives you tracking and a place Google can rank."),
      faq("results", "How fast will I get results?", "Campaigns can produce enquiries quickly once live, but profitable results come from testing audiences, creative, and offers over the first weeks."),
      faq("ownership", "Who owns the ad account and data?", "You do. We work in accounts owned by your business so your data, audiences, and history stay with you."),
    ],
    related: ["seo-services", "web-development", "ecommerce-website-development"],
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    title: "UI/UX Design Services in Bangladesh",
    description:
      "UI/UX design services in Dhaka, Bangladesh: user-focused website and product interfaces that are clear, beautiful, and built to convert.",
    eyebrow: "UI/UX Design in Dhaka",
    h1: "UI/UX Design Services in Bangladesh",
    intro:
      "Startedge designs user interfaces and experiences for websites and digital products in Bangladesh — clear structure, thoughtful interactions, and a visual identity your customers trust, designed before a line of code is written.",
    image: "/images/service-uiux.png",
    imageAlt: "Startedge UI UX designer creating a website interface in Dhaka",
    whoFor: [
      "Founders who want design approved before paying for development",
      "Businesses whose current website looks dated or confuses visitors",
      "Product teams that need flows, wireframes, and polished screens",
      "Brands that need a consistent look across website and marketing",
    ],
    deliverables: [
      { title: "UX structure", text: "Sitemap, user flows, and wireframes that make the journey obvious." },
      { title: "UI design", text: "Polished screens for desktop and mobile in your brand style." },
      { title: "Design system basics", text: "Colors, typography, buttons, and components your developers can reuse." },
      { title: "Conversion-focused layout", text: "Calls to action, pricing, proof, and forms placed where decisions happen." },
      { title: "Developer handoff", text: "Organized Figma files and notes so build matches design." },
      { title: "Design + build option", text: "We can develop what we design, keeping quality consistent end to end." },
    ],
    process: [
      { title: "Research", text: "Your users, competitors, and the actions the design must produce." },
      { title: "Wireframe", text: "Structure first, reviewed with you before visual design." },
      { title: "Visual design", text: "Full screens in your brand identity, desktop and mobile." },
      { title: "Handoff", text: "Files, assets, and guidance for development." },
    ],
    priceHeading: "Quoted by screens and complexity",
    priceText:
      "UI/UX pricing depends on page count, product complexity, and whether development is included. Share what you are building and we will quote design separately or as part of a website package from ৳15,000.",
    faqs: [
      faq("difference", "What is the difference between UI and UX?", "UX is how the experience works — structure, flow, and ease of use. UI is how it looks — layout, color, typography, and components. Good products need both."),
      faq("figma", "Do you design in Figma?", "Yes. Designs are delivered in Figma so you can review screens, comment, and hand files to developers."),
      faq("redesign", "Can you redesign only the look of my site?", "Yes. We can audit the current experience, redesign key pages, and keep the parts that already perform."),
      faq("mobile", "Will designs include mobile?", "Yes. Mobile layouts are part of every design because most Bangladeshi visitors browse on phones."),
    ],
    related: ["web-development", "ecommerce-website-development", "digital-marketing"],
  },
  {
    slug: "website-maintenance",
    name: "Website Maintenance",
    title: "Website Maintenance Services in Bangladesh",
    description:
      "Website maintenance in Bangladesh from Startedge: updates, security checks, backups, content changes, and performance care after launch.",
    eyebrow: "Website Maintenance",
    h1: "Website Maintenance Services in Bangladesh",
    intro:
      "Startedge keeps business websites secure, updated, and performing after launch — so your site stays fast, your content stays current, and small problems are fixed before customers notice them.",
    image: "/images/service-maintenance.png",
    imageAlt: "Startedge maintaining and updating a business website",
    whoFor: [
      "Owners who do not want to manage updates, backups, and security alone",
      "Businesses whose website has not been touched since launch",
      "Teams that need regular content, price, or page changes",
      "Anyone who wants one team responsible when something breaks",
    ],
    deliverables: [
      { title: "Updates & security checks", text: "Platform, plugin, and dependency updates with basic security reviews." },
      { title: "Backups", text: "Regular backups so your website can be restored if something goes wrong." },
      { title: "Content updates", text: "Text, image, price, and page changes handled for you." },
      { title: "Performance care", text: "Speed checks, image optimization, and fixes for slow pages." },
      { title: "Uptime & issue response", text: "We watch for problems and respond when your site needs attention." },
      { title: "Small improvements", text: "Ongoing tweaks to forms, calls to action, and search basics." },
    ],
    process: [
      { title: "Health check", text: "We review your current site, hosting, and risks." },
      { title: "Care plan", text: "A maintenance scope matched to how often your site changes." },
      { title: "Ongoing care", text: "Updates, backups, checks, and requested changes each month." },
      { title: "Reports", text: "A simple summary of work done and anything needing your decision." },
    ],
    priceHeading: "Monthly care, quoted by site needs",
    priceText:
      "Every Startedge website package includes support after launch — 1 month on Basic (৳15,000) and 3 months on Professional (৳35,000). Ongoing maintenance after that is quoted monthly based on your site's size and update frequency.",
    faqs: [
      faq("included", "What does website maintenance include?", "Updates, security checks, backups, content changes, performance care, and help when something breaks — scoped to your website's needs."),
      faq("existing", "Can you maintain a website you did not build?", "Usually yes. We start with a health check of the platform, hosting, and access, then propose a care plan."),
      faq("support", "Is support included with a new website?", "Yes. Basic includes 1 month of support and Professional includes 3 months. Ongoing maintenance can continue after that."),
      faq("changes", "How do I request changes?", "Message or email us the change. Small updates are handled under your care plan; larger features are quoted before work starts."),
    ],
    related: ["web-development", "seo-services", "ui-ux-design"],
  },
];

export function getServicePage(slug: string) {
  return SERVICE_PAGES.find((service) => service.slug === slug);
}
