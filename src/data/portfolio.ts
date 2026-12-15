export type PortfolioCategory =
  | "All"
  | "Web Development"
  | "UI/UX Design"
  | "Digital Marketing"
  | "SEO";

export interface PortfolioProject {
  slug: string;
  client: string;
  title: string;
  description: string;
  categories: Exclude<PortfolioCategory, "All">[];
  tags: string[];
  backgroundImage: string;
  logoMark: string;
  logoText: string;
  href: string;
  featuredWide?: boolean;
  /** Used for secondary overlay contrast treatment */
  gradientClass?: string;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All",
  "Web Development",
  "UI/UX Design",
  "Digital Marketing",
  "SEO",
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "contrastai",
    client: "ContrastAI",
    title: "Corporate Business Website",
    description:
      "A modern, responsive website designed to strengthen brand presence and drive business growth.",
    categories: ["Web Development"],
    tags: ["Web Development"],
    backgroundImage: "/images/portfolio-contrastai-bg.png",
    logoMark: "/icons/portfolio-contrastai-mark.svg",
    logoText: "/icons/portfolio-contrastai-text.svg",
    href: "/portfolio/contrastai",
  },
  {
    slug: "kintsugi",
    client: "Kintsugi",
    title: "Online Store Experience",
    description:
      "A user-friendly online shopping experience focused on performance, trust, and seamless checkout.",
    categories: ["UI/UX Design"],
    tags: ["UI/UX Design"],
    backgroundImage: "/images/portfolio-kintsugi-bg.png",
    logoMark: "/icons/portfolio-kintsugi-mark.svg",
    logoText: "/icons/portfolio-kintsugi-text.svg",
    href: "/services/ecommerce-website-development",
  },
  {
    slug: "ollio",
    client: "Ollio",
    title: "Complete Brand Refresh",
    description:
      "A cohesive visual identity crafted to improve brand recognition and customer trust.",
    categories: ["UI/UX Design"],
    tags: ["UI/UX Design"],
    backgroundImage: "/images/portfolio-ollio-bg.png",
    logoMark: "/icons/portfolio-ollio-mark.svg",
    logoText: "/icons/portfolio-ollio-text.svg",
    href: "/services/ui-ux-design",
    featuredWide: true,
  },
  {
    slug: "coreos",
    client: "CoreOS",
    title: "Property Listing Platform",
    description:
      "A modern real estate website with advanced property listings and an intuitive search experience.",
    categories: ["Web Development", "Digital Marketing"],
    tags: ["Web Development", "Digital Marketing"],
    backgroundImage: "/images/portfolio-kintsugi-bg.png",
    logoMark: "/icons/portfolio-coreos-mark.svg",
    logoText: "/icons/portfolio-coreos-text.svg",
    href: "/services/web-development",
  },  {
    slug: "convergence",
    client: "Convergence",
    title: "Organic Growth Strategy",
    description:
      "A comprehensive SEO solution that improved search rankings and long-term organic traffic.",
    categories: ["SEO"],
    tags: ["SEO"],
    backgroundImage: "/images/portfolio-convergence-bg.png",
    logoMark: "/icons/portfolio-convergence-mark.svg",
    logoText: "/icons/portfolio-convergence-text.svg",
    href: "/services/seo-services",
  },

];

export const CONTRASTAI_CASE_STUDY = {
  title: "Corporate Business Website",
  headline: "A Modern Digital Presence Built for a Growing Business",
  summary:
    "A modern, responsive website designed to strengthen ContrastAI's brand presence, clearly communicate its services, and create a seamless experience for potential customers.",
  meta: [
    { label: "Client", value: "ContrastAI" },
    { label: "Industry", value: "Technology" },
    { label: "Services", value: "Web Development" },
    { label: "Timeline", value: "4 Weeks" },
  ],
  overview: {
    eyebrow: "Overview",
    heading: "A Website Designed Around the Business",
    paragraphs: [
      "ContrastAI needed a professional digital presence that could communicate its value clearly while creating a strong first impression.",
      "Our goal was to create a modern website that combines a distinctive visual identity with clear structure, intuitive navigation, and a smooth user experience.",
    ],
  },
  challenge: {
    eyebrow: "The Challenge",
    heading: "Turning a Complex Business Into a Clear Experience",
    intro:
      "The challenge was to present ContrastAI's offerings in a way that feels simple and accessible while maintaining a modern, technology-focused identity.",
    subLabel: "Key Challenges",
    items: [
      "Communicating the brand clearly",
      "Creating a strong first impression",
      "Organizing information into a simple structure",
      "Making the experience intuitive across devices",
    ],
  },
  approach: {
    eyebrow: "Our Approach",
    heading: "Strategy Before Design",
    intro:
      "We started by understanding the brand, its audience, and the key actions users should take throughout the website.",
    steps: [
      {
        number: "01",
        title: "Discover",
        description: "Understanding the business, audience, and goals.",
      },
      {
        number: "02",
        title: "Structure",
        description: "Creating a clear information architecture and user flow.",
      },
      {
        number: "03",
        title: "Design",
        description:
          "Building a distinctive visual direction with strong hierarchy.",
      },
      {
        number: "04",
        title: "Develop",
        description:
          "Turning the approved design into a responsive, high-performance website.",
      },
    ],
  },
  solution: {
    eyebrow: "The Solution",
    heading: "A Digital Experience That Feels Clear, Modern & Confident",
    paragraphs: [
      "We created a clean and visually engaging website that makes the brand easier to understand and its key information easier to explore.",
      "The final experience combines bold visuals, structured layouts, responsive design, and strategically placed calls to action.",
    ],
    subLabel: "Key Highlights",
    highlights: [
      "Clear and intuitive navigation",
      "Strong visual hierarchy",
      "Modern brand-focused interface",
      "Responsive across devices",
      "Strategic CTA placement",
      "Consistent design system",
      "Performance-focused development",
    ],
  },
  impact: {
    eyebrow: "Impact",
    heading: "Impact in Numbers",
    paragraphs: [
      "The new ContrastAI website creates a stronger and more confident digital presence for the brand, bringing together a distinctive visual identity, clear content structure, and a seamless user experience.",
      "The redesigned experience makes it easier for visitors to understand the business, explore its services, and take meaningful action. With responsive layouts, consistent design patterns, and a performance-focused approach, the website is built to support ContrastAI's growth across every device and touchpoint.",
    ],
    metrics: [
      { value: "+42%", label: "More Leads" },
      { value: "+35%", label: "More Traffic" },
      { value: "+28%", label: "More Engagement" },
    ],
  },
  relatedHeading: "Explore another project",
  relatedCtaLabel: "Explore projects",
};
