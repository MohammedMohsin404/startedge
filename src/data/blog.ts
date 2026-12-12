import type { FAQItem } from "@/data/faq";

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  h1: string;
  category: string;
  image: string;
  imageAlt: string;
  published: string;
  updated: string;
  readingTime: string;
  directAnswer: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  faqs: FAQItem[];
  relatedService: string;
}

const faq = (id: string, question: string, answer: string): FAQItem => ({ id, question, answer });
const DATE = "2026-12-12";

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "website-design-cost-in-bangladesh",
    title: "Website Design Cost in Bangladesh (2026 Guide)",
    description: "How much does a website cost in Bangladesh in 2026? Startedge packages from ৳15,000, what affects price, hidden costs, and how to compare quotes.",
    h1: "Website Design Cost in Bangladesh: 2026 Price Guide",
    category: "Pricing",
    image: "/images/service-webdev.png",
    imageAlt: "Business website design cost guide for Bangladesh",
    published: DATE, updated: DATE, readingTime: "6 min read",
    directAnswer: "At Startedge, a business website in Bangladesh costs ৳15,000 for the Basic package (up to 5 pages) or ৳35,000 for Professional (up to 10 pages with CMS). Most websites are completed within 7–14 business days. Custom features, e-commerce, and integrations are quoted separately.",
    sections: [
      { heading: "Startedge website packages", paragraphs: ["Basic (৳15,000) suits startups and small businesses: up to 5 pages, responsive design, contact form, basic SEO, and 1 month of support. Professional (৳35,000) suits growing businesses: up to 10 pages, CMS integration, speed optimization, on-page SEO, and 3 months of support."], bullets: ["Basic — ৳15,000 — up to 5 pages", "Professional — ৳35,000 — up to 10 pages with CMS", "Timeline — most websites in 7–14 business days"] },
      { heading: "What affects the final price?", paragraphs: ["Page count is only one factor. Custom design, copywriting, photography, booking or payment features, integrations, and how ready your content is all affect cost. A clear written scope protects both sides."], bullets: ["Number of pages and languages", "Custom features: booking, payments, dashboards", "Content readiness: text, photos, logo", "Integrations: CRM, courier, payment gateways"] },
      { heading: "Hidden costs to ask about", paragraphs: ["Ask every provider what happens after year one: domain renewal, hosting, maintenance, and who owns the domain and website files. Ownership should stay with your business."] },
      { heading: "How to compare quotes fairly", paragraphs: ["Compare deliverables, not just the headline price. Ask what pages, SEO setup, support period, revision rounds, and handover access are included, and get it in writing before paying."] },
    ],
    faqs: [
      faq("bangla", "ওয়েবসাইট বানাতে কত টাকা লাগে?", "Startedge-এ ব্যবসায়িক ওয়েবসাইটের প্যাকেজ শুরু ৳15,000 থেকে (Basic, ৫ পেজ পর্যন্ত), আর Professional প্যাকেজ ৳35,000 (CMS সহ ১০ পেজ পর্যন্ত)।"),
      faq("timeline", "How long will my website take?", "Most websites are completed within 7–14 business days, depending on size, features, and content readiness."),
      faq("seo", "Is SEO included in the website price?", "Basic includes basic SEO setup and Professional includes on-page SEO. Ongoing SEO campaigns are a separate service."),
    ],
    relatedService: "web-development",
  },
  {
    slug: "ecommerce-website-cost-in-bangladesh",
    title: "E-commerce Website Cost in Bangladesh",
    description: "What an online store costs in Bangladesh: products, bKash/Nagad payments, cash on delivery, courier, and what to confirm before getting a quote.",
    h1: "E-commerce Website Cost in Bangladesh: What to Budget",
    category: "E-commerce",
    image: "/images/portfolio-kintsugi-bg.png",
    imageAlt: "E-commerce website for a Bangladeshi online store",
    published: DATE, updated: DATE, readingTime: "5 min read",
    directAnswer: "E-commerce website pricing in Bangladesh depends on product count, payment methods, and courier integration, so Startedge quotes online stores after a short scoping discussion. The biggest cost drivers are catalogue size, payment gateway setup, delivery rules, and custom features.",
    sections: [
      { heading: "The main cost drivers", paragraphs: ["A small catalogue with cash on delivery is very different from thousands of products with variants, multiple payment gateways, and courier automation. Scoping first prevents surprise costs later."], bullets: ["Number of products and variants", "Payments: COD, bKash, Nagad, cards", "Delivery areas, charges, and courier integration", "Custom features: offers, loyalty, multi-vendor"] },
      { heading: "Payments Bangladeshi customers expect", paragraphs: ["Cash on delivery remains essential for many stores, while mobile payments reduce fake orders. Confirm which gateways you can open merchant accounts for before development starts."] },
      { heading: "What a good store must include", paragraphs: ["Clear product pages, delivery and return information, a short checkout, order management, and product pages Google can index. Trust information should be visible before checkout, not hidden."] },
    ],
    faqs: [
      faq("bkash", "Can customers pay with bKash or Nagad?", "Mobile payment options can be included depending on the gateway and your merchant account; we confirm during scoping."),
      faq("cod", "Is cash on delivery supported?", "Yes, COD can be configured with your delivery areas and charges."),
      faq("facebook", "I sell on Facebook. Why build a store?", "Your own store gives you Google-indexable product pages, a checkout that works without inbox replies, and customer data you own."),
    ],
    relatedService: "ecommerce-website-development",
  },
  {
    slug: "seo-services-cost-in-bangladesh",
    title: "SEO Services in Bangladesh: Price & What's Included",
    description: "What SEO services in Bangladesh should include, how pricing works, realistic timelines, local SEO, and AEO/GEO for AI search.",
    h1: "SEO Services in Bangladesh: What You Should Get",
    category: "SEO",
    image: "/images/service-seo.png",
    imageAlt: "SEO services and search growth in Bangladesh",
    published: DATE, updated: DATE, readingTime: "6 min read",
    directAnswer: "Good SEO in Bangladesh combines technical fixes, search-focused service and pricing pages, local visibility through Google Business Profile and reviews, and helpful content. Pricing depends on competition and scope; beware anyone guaranteeing #1 on Google.",
    sections: [
      { heading: "What SEO should include", paragraphs: ["Technical health first: indexing, sitemap, metadata, structured data, speed, and mobile. Then pages matched to real searches, internal links, local signals, and content that answers buyer questions."], bullets: ["Technical audit and fixes", "Service, pricing, and location pages", "Google Business Profile and reviews", "Guides and FAQs for Google and AI answers", "Search Console reporting"] },
      { heading: "Realistic timelines", paragraphs: ["Indexing and technical improvements can show within weeks. Competitive rankings and steady enquiries usually take months of consistent work. Any provider promising instant #1 is selling risk, not SEO."] },
      { heading: "SEO, AEO, and GEO together", paragraphs: ["AI Overviews, ChatGPT, and Perplexity cite businesses with clear facts: services, location, prices, FAQs, reviews, and expert content. That is why answer-first pages and accurate business details matter as much as keywords."] },
    ],
    faqs: [
      faq("guarantee", "Can anyone guarantee #1 on Google?", "No. Google decides rankings. Honest providers guarantee clear deliverables and transparent reporting instead."),
      faq("local", "What is local SEO?", "Local SEO helps nearby customers find you on Google Maps and in near-me searches through your Business Profile, reviews, and location-relevant pages."),
      faq("new-site", "Do I need a new website for SEO?", "Not always. Many sites rank after technical fixes and better pages. A rebuild makes sense when the platform blocks speed, mobile, or content."),
    ],
    relatedService: "seo-services",
  },
  {
    slug: "google-business-profile-checklist-dhaka",
    title: "Google Business Profile Checklist for Dhaka Businesses",
    description: "Set up and optimize a Google Business Profile in Dhaka: categories, service area, photos, services, reviews, posts, and suspension mistakes to avoid.",
    h1: "Google Business Profile Checklist for Dhaka Businesses",
    category: "Local SEO",
    image: "/images/services-hero-analytics.png",
    imageAlt: "Google Business Profile and local search visibility in Dhaka",
    published: DATE, updated: DATE, readingTime: "5 min read",
    directAnswer: "A strong Google Business Profile uses your real business name, the correct primary category, accurate phone and service area, real photos, listed services, and a steady flow of genuine reviews. Never stuff keywords into the business name or buy reviews — both risk suspension.",
    sections: [
      { heading: "Setup essentials", paragraphs: ["Use the exact business name customers know, choose the closest primary category, add phone, website, hours, and either a visitable address or a service area if customers do not visit you."], bullets: ["Real business name — no keyword stuffing", "Correct primary and secondary categories", "Accurate phone, hours, website", "Services with descriptions and prices where possible"] },
      { heading: "Photos and posts", paragraphs: ["Add real photos of your team, workplace, and work. Publish short posts about services, offers, and helpful tips so the profile looks active and trustworthy."] },
      { heading: "Reviews the right way", paragraphs: ["Ask real customers after real work, share your review link, and reply to every review. Bought or fake reviews can get the profile filtered or suspended."] },
    ],
    faqs: [
      faq("address", "What if customers don't visit my office?", "Set up as a service-area business and hide the street address, listing the areas you serve instead."),
      faq("name", "Can I add keywords to my business name?", "No. Use your real business name only. Keyword-stuffed names violate Google guidelines and risk suspension."),
      faq("reviews", "How many reviews do I need?", "Quality and consistency matter more than a magic number. Ask every happy customer and reply to all reviews."),
    ],
    relatedService: "seo-services",
  },
  {
    slug: "how-long-does-a-website-take",
    title: "How Long Does a Business Website Take?",
    description: "Most Startedge websites are completed in 7–14 business days. What speeds a project up, what slows it down, and how to prepare content.",
    h1: "How Long Does a Business Website Take to Build?",
    category: "Web Development",
    image: "/images/about-webdev.png",
    imageAlt: "Website development timeline and process",
    published: DATE, updated: DATE, readingTime: "4 min read",
    directAnswer: "Most Startedge websites are completed within 7–14 business days. The biggest factors are page count, custom features, and how quickly text, photos, and feedback are ready.",
    sections: [
      { heading: "A typical timeline", paragraphs: ["Discovery and scope, design review, development, content loading, testing, and launch. Small business sites move fastest when decisions and content arrive together."], bullets: ["Days 1–2: scope and design direction", "Days 3–8: build and content", "Days 9–14: review, fixes, launch"] },
      { heading: "What slows projects down", paragraphs: ["Waiting for text and photos, changing scope mid-build, and slow feedback are the usual delays — rarely the coding itself."] },
      { heading: "Prepare before kickoff", paragraphs: ["Gather your logo, service list, prices, photos, contact details, and examples of websites you like. That single step can save a week."] },
    ],
    faqs: [
      faq("fast", "Can you build faster than 7 days?", "Sometimes for very small sites with ready content. Tell us your deadline during scoping and we will be honest about what is possible."),
      faq("content", "What do you need from me to start?", "Logo, services, prices, photos, contact details, and any text you already have. We guide the rest."),
    ],
    relatedService: "web-development",
  },
  {
    slug: "wordpress-vs-nextjs-bangladesh",
    title: "WordPress vs Next.js for Bangladeshi Businesses",
    description: "WordPress or Next.js for your business website in Bangladesh? Compare cost, speed, editing, maintenance, and when each platform makes sense.",
    h1: "WordPress vs Next.js: Which Fits Your Business?",
    category: "Web Development",
    image: "/images/service-uiux.png",
    imageAlt: "Comparing WordPress and Next.js for a business website",
    published: DATE, updated: DATE, readingTime: "5 min read",
    directAnswer: "WordPress suits businesses that want easy editing and plugins. Next.js suits businesses that prioritize speed, custom design, and scalability. The right choice depends on who updates the site, what features you need, and your maintenance budget.",
    sections: [
      { heading: "Choose WordPress when", paragraphs: ["Your team updates content often, you need common plugins, or you want the largest pool of affordable help in Bangladesh."], bullets: ["Frequent blog or product updates", "Standard business or store features", "Non-technical editors"] },
      { heading: "Choose Next.js when", paragraphs: ["Performance, custom interfaces, and long-term scalability matter most, and a developer will handle structural changes."], bullets: ["Speed-critical marketing sites", "Custom design and interactions", "Web apps and dashboards"] },
      { heading: "Maintenance reality", paragraphs: ["WordPress needs regular plugin and security updates. Next.js sites have fewer moving parts but need developer help for bigger changes. Budget for care either way."] },
    ],
    faqs: [
      faq("seo", "Which ranks better on Google?", "Neither automatically. Rankings come from content, structure, speed, and authority. Both can rank well when built properly."),
      faq("cost", "Which costs less?", "WordPress is often cheaper to start; Next.js can cost less to maintain at scale. We quote based on your actual requirements."),
    ],
    relatedService: "web-development",
  },
  {
    slug: "facebook-page-vs-website-bangladesh",
    title: "Facebook Page vs Website for Bangladeshi Businesses",
    description: "Do Bangladeshi businesses need a website if they have a Facebook page? Compare reach, Google visibility, trust, orders, and ownership.",
    h1: "Facebook Page vs Website: What Does Your Business Need?",
    category: "Digital Marketing",
    image: "/images/service-marketing.png",
    imageAlt: "Facebook page and website for a Bangladeshi business",
    published: DATE, updated: DATE, readingTime: "4 min read",
    directAnswer: "Keep Facebook for reach and community, and add a website for Google visibility, trust, and orders you own. A website package at Startedge starts at ৳15,000, and most sites launch within 7–14 business days.",
    sections: [
      { heading: "What Facebook does well", paragraphs: ["Discovery, community, live selling, and quick customer conversations. For many Bangladeshi businesses it is the first channel that works."] },
      { heading: "What only a website gives you", paragraphs: ["Pages Google can rank, a store and checkout you control, professional credibility with bigger clients, and an asset that survives algorithm or account problems."], bullets: ["Google and AI-search visibility", "Online orders and payments", "Ownership of data and brand", "Credibility for corporate clients"] },
      { heading: "The practical combination", paragraphs: ["Use Facebook to create demand and your website to capture it: ads and posts link to service, product, and pricing pages built to convert."] },
    ],
    faqs: [
      faq("both", "Should I stop using Facebook after launching a website?", "No. The strongest setup uses both: Facebook for reach, website for search, trust, and orders."),
      faq("cost", "How much does a starter website cost?", "Startedge Basic is ৳15,000 for up to 5 pages; Professional is ৳35,000 with CMS and up to 10 pages."),
    ],
    relatedService: "digital-marketing",
  },
  {
    slug: "website-maintenance-cost-bangladesh",
    title: "Website Maintenance Cost in Bangladesh",
    description: "What website maintenance includes in Bangladesh: updates, security, backups, content changes, support periods, and how monthly care is priced.",
    h1: "Website Maintenance Cost in Bangladesh: What's Included",
    category: "Maintenance",
    image: "/images/service-maintenance.png",
    imageAlt: "Website maintenance, updates, and security care",
    published: DATE, updated: DATE, readingTime: "4 min read",
    directAnswer: "Startedge website packages include support after launch — 1 month on Basic (৳15,000) and 3 months on Professional (৳35,000). Ongoing maintenance is then quoted monthly based on site size and update frequency.",
    sections: [
      { heading: "What maintenance covers", paragraphs: ["Updates, security checks, backups, content changes, performance care, and help when something breaks. The goal is a site that stays fast, safe, and current."], bullets: ["Platform and plugin updates", "Backups and restore readiness", "Text, image, and price changes", "Speed and uptime checks"] },
      { heading: "What affects monthly price", paragraphs: ["Platform, page and product count, change frequency, and response expectations. A small brochure site needs far less care than a busy online store."] },
      { heading: "The cost of no maintenance", paragraphs: ["Outdated plugins, broken forms, slow pages, and security incidents cost more in lost enquiries than a care plan. Maintenance is insurance plus steady improvement."] },
    ],
    faqs: [
      faq("included", "Is maintenance included with a new Startedge website?", "Yes — 1 month of support on Basic and 3 months on Professional, with ongoing care available after that."),
      faq("other", "Can you maintain a site built by someone else?", "Usually yes, after a health check of the platform, hosting, and access."),
    ],
    relatedService: "website-maintenance",
  },
];

export function getBlogPost(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
