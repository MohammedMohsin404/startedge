export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  emphasisPhrase?: string;
}

export const AGENCY_FAQS: FAQItem[] = [
  {
    id: "timeline",
    question: "How long does a website take?",
    answer:
      "Most websites are completed within 7–14 business days, depending on the project’s size, features, and content requirements.",
  },
  {
    id: "redesign",
    question: "Do you redesign existing websites?",
    answer:
      "Yes. We redesign existing websites to improve usability, visual quality, performance, and conversions while keeping what already works.",
  },
  {
    id: "maintenance",
    question: "Do you provide maintenance services?",
    answer:
      "Yes. We offer ongoing maintenance to keep your website updated, secure, optimized, and running smoothly after launch.",
  },
  {
    id: "custom-features",
    question: "Can I request custom features?",
    answer:
      "Absolutely. We can design and develop custom features based on your business needs, workflows, and technical requirements.",
  },
  {
    id: "post-launch-marketing",
    question: "Do you offer marketing after launch?",
    answer:
      "Yes. We can support post-launch marketing with SEO, content, analytics, and conversion-focused improvements to help your website grow.",
  },
  {
    id: "website-cost",
    question: "How much does a website cost at Startedge?",
    answer:
      "Website packages start at ৳15,000 for Basic (up to 5 pages) and ৳35,000 for Professional (up to 10 pages with CMS). E-commerce and custom features are quoted after scoping.",
  },
  {
    id: "location",
    question: "Where is Startedge located?",
    answer:
      "Startedge is based at Kalom Mansion, Jatrabari, Dhaka, Bangladesh, and works with businesses across Bangladesh.",
  },
  {
    id: "google-visibility",
    question: "Will my website appear on Google?",
    answer:
      "Every package includes an SEO foundation — titles, descriptions, headings, and a sitemap — so Google can index your pages. Ranking for competitive searches also needs ongoing SEO, content, and reviews.",
  },
  {
    id: "start-project",
    question: "What do you need from me to start?",
    answer:
      "Your logo, service list, prices, photos, contact details, and any text you already have. We guide you through anything missing during discovery.",
  },
];

export const BLOOD_FAQS: FAQItem[] = [
  {
    id: "request-blood",
    question: "How can I request blood?",
    answer:
      "Click “I Need Blood”, provide the required patient and contact information, verify your mobile number with an OTP. Our team will review your request and contact you shortly.",
    emphasisPhrase: "I Need Blood",
  },
  {
    id: "become-donor",
    question: "How can I become a blood donor?",
    answer:
      "Click “Become a Blood Donor”, provide your basic information, blood group, and location, then verify your mobile number. Once registered, you’ll be part of our donor community.",
    emphasisPhrase: "Become a Blood Donor",
  },
  {
    id: "privacy",
    question: "Will my personal information be kept private?",
    answer:
      "Yes. Your information is kept private and used only for relevant blood-related communication and donor matching.",
  },
  {
    id: "donor-availability",
    question: "How will I know if a donor is available?",
    answer:
      "After submitting a request, our team will check for potential donors based on blood group and location. If a suitable match is available, we’ll contact you on your verified number.",
  },
  {
    id: "medical-verification",
    question: "Is the blood compatibility information medically verified?",
    answer:
      "The compatibility checker provides general information only. Blood compatibility and transfusion decisions must always be confirmed by qualified medical professionals or the treating hospital.",
  },
];
