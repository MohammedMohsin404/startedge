export interface NavItem {
  label: string;
  href: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  heading: string;
  links: FooterLink[];
}

const RESOLVED_SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://startedge-website.vercel.app");

export const SITE_CONFIG = {
  name: "Startedge",
  legalName: "Start Edge",
  url: RESOLVED_SITE_URL,
  tagline: "Helping Businesses Build, Market & Grow Online",
  footerDescription:
    "Let's create a website and marketing strategy that helps your business stand out and grow with confidence.",
  contact: {
    email: "Startedge@gmail.com",
    phone: "+880 164 444 4889",
    phoneHref: "tel:+8801644444889",
    address: "Kalom Mansion, Jatrabari, Dhaka, Bangladesh",
  },
  cta: {
    heading: "Ready to Grow Your Business Online?",
    primaryLabel: "Get free consultation",
    primaryHref: "/contact",
    secondaryLabel: "Contact us",
    secondaryHref: "/contact",
    backgroundImage: "/images/cta-bg.png",
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About Us", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blood Community", href: "/blood-community" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Pricing", href: "/pricing" },
      { label: "About Us", href: "/about" },
      { label: "Blood Community", href: "/blood-community" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "Web Development", href: "/services/web-development" },
      { label: "E-commerce Websites", href: "/services/ecommerce-website-development" },
      { label: "SEO Services", href: "/services/seo-services" },
      { label: "Digital Marketing", href: "/services/digital-marketing" },
      { label: "UI/UX Design", href: "/services/ui-ux-design" },
      { label: "Website Maintenance", href: "/services/website-maintenance" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "FAQ", href: "/faq" },
      { label: "Pricing", href: "/pricing" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
    ],
  },
];
