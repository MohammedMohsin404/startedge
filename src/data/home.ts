export interface ClientLogo {
  id: string;
  name: string;
  markSrc: string;
  markWidth: number;
  markHeight: number;
  textSrc: string;
  textWidth: number;
  textHeight: number;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface ReviewItem {
  id: string;
  variant: "light" | "photo";
  quote?: string;
  author: string;
  role: string;
  avatar?: string;
  backgroundImage?: string;
  logo: string;
  logoAlt: string;
}

export const HERO_DATA = {
  avatars: [
    "/images/hero-avatar-1.png",
    "/images/hero-avatar-2.png",
    "/images/hero-avatar-3.png",
  ],
  badgeCount: "150+",
  ratingValue: "4.9/5",
  ratingStars: [
    "/icons/star-1.svg",
    "/icons/star-2.svg",
    "/icons/star-3.svg",
    "/icons/star-4.svg",
    "/icons/star-5.svg",
  ],
  ratingLabel: "Trusted by 150+ Businesses",
  title: "Helping Businesses Build, Market & Grow Online",
  subtitle:
    "From stunning websites to result-driven digital marketing, we help businesses establish a strong online presence and achieve sustainable growth.",
  primaryCta: { label: "Get free consultation", href: "/contact" },
  secondaryCta: { label: "View our work", href: "/portfolio" },
  heroImage: "/images/hero-team.png",
  clientLogos: [
    {
      id: "commandr",
      name: "Command+R",
      markSrc: "/icons/client-commandr-mark.svg",
      markWidth: 36,
      markHeight: 36,
      textSrc: "/icons/client-commandr-text.svg",
      textWidth: 108,
      textHeight: 20,
    },
    {
      id: "cloudwatch",
      name: "CloudWatch",
      markSrc: "/icons/client-cloudwatch-mark.svg",
      markWidth: 36,
      markHeight: 36,
      textSrc: "/icons/client-cloudwatch-text.svg",
      textWidth: 112,
      textHeight: 20,
    },
    {
      id: "clandestine",
      name: "Clandestine",
      markSrc: "/icons/client-clandestine-mark.svg",
      markWidth: 36,
      markHeight: 36,
      textSrc: "/icons/client-clandestine-text.svg",
      textWidth: 110,
      textHeight: 20,
    },
    {
      id: "chromatools",
      name: "Chromatools",
      markSrc: "/icons/client-chromatools-mark.svg",
      markWidth: 36,
      markHeight: 36,
      textSrc: "/icons/client-chromatools-text.svg",
      textWidth: 116,
      textHeight: 20,
    },
  ] satisfies ClientLogo[],
};

export const AGENCY_POSITIONING = {
  leadPhrase: "We're a digital-first agency",
  restPhrase:
    "where strategy, creativity, and technology come together to build brands that grow.",
  stats: [
    { value: "100+", label: "Happy Clients" },
    { value: "150+", label: "Projects Completed" },
    { value: "2+", label: "Years Experience" },
  ],
};

export const WHY_CHOOSE_DATA = {
  eyebrow: "Why Choose Startedge",
  heading: "We Focus on Results, Not Just Deliverables",
  subtitle:
    "Our approach combines strategic thinking, creative design, and technical excellence to help businesses grow.",
  items: [
    {
      id: "quality-first",
      title: "Quality First",
      description: "Every project is built with attention to detail.",
      icon: "/icons/why-equalizer.svg",
    },
    {
      id: "transparent-process",
      title: "Transparent Process",
      description: "Clear communication from start to finish.",
      icon: "/icons/why-cube-transparent.svg",
    },
    {
      id: "business-focused",
      title: "Business-Focused Solutions",
      description: "We build websites that support business goals.",
      icon: "/icons/why-target.svg",
    },
    {
      id: "ongoing-support",
      title: "Ongoing Support",
      description: "Long-term assistance beyond project delivery.",
      icon: "/icons/why-headset.svg",
    },
    {
      id: "modern-technologies",
      title: "Modern Technologies",
      description: "Using today's best tools and technologies.",
      icon: "/icons/why-nut.svg",
    },
    {
      id: "on-time-delivery",
      title: "On-Time Delivery",
      description: "Reliable execution without compromising quality.",
      icon: "/icons/why-hourglass.svg",
    },
  ] satisfies WhyChooseItem[],
};

export const CLIENT_REVIEWS_DATA = {
  eyebrow: "Client Reviews",
  heading: "Trusted by Businesses Across Industries",
  items: [
    {
      id: "sarah-ahmed-quote",
      variant: "light",
      quote:
        "“Startedge completely transformed our online presence. From the initial strategy to the final website, their team was professional, responsive, and focused on getting every detail right. We’re extremely happy with the result and the overall experience.”",
      author: "Sarah Ahmed",
      role: "Founder, NovaTech",
      avatar: "/images/review-avatar-sarah.png",
      logo: "/icons/review-novatech-mark-dark.svg",
      logoAlt: "NovaTech",
    },
    {
      id: "sarah-ahmed-photo",
      variant: "photo",
      author: "Sarah Ahmed",
      role: "Founder, NovaTech",
      backgroundImage: "/images/review-card-sarah.png",
      logo: "/icons/review-novatech-mark-light.svg",
      logoAlt: "NovaTech",
    },
    {
      id: "mahmud-hasan",
      variant: "light",
      quote:
        "“Working with Startedge was a great experience. They understood our business goals and turned them into a clean, professional website that our customers actually enjoy using. Their communication and attention to detail really stood out throughout the project.”",
      author: "Mahmud Hasan",
      role: "Managing Director, UrbanNest",
      avatar: "/images/review-avatar-mahmud.png",
      logo: "/icons/review-urbannest-mark.svg",
      logoAlt: "UrbanNest",
    },
    {
      id: "tanvir-rahman",
      variant: "light",
      quote:
        "“We needed more than just a good-looking website, and Startedge delivered exactly that. Their team helped us improve our digital presence with a thoughtful design and effective marketing strategy. The quality of work and ongoing support have been impressive.”",
      author: "Tanvir Rahman",
      role: "Founder, GrowthLab",
      avatar: "/images/review-avatar-tanvir.png",
      logo: "/icons/review-growthlab-mark.svg",
      logoAlt: "GrowthLab",
    },
  ] satisfies ReviewItem[],
};

export const STORY_SHARED_DATA = {
  image: "/images/about-story.png",
  title: "Our story",
  paragraphs: [
    "Startedge began with a simple goal: helping businesses build a stronger presence in the digital world.",
    "Over the years, we've grown into a team delivering creative design, powerful websites, and result-driven marketing solutions.",
    "Today, we continue to help ambitious businesses turn their ideas into meaningful digital experiences.",
  ],
  stats: [
    { value: "100+", label: "Happy Clients" },
    { value: "150+", label: "Projects Completed" },
    { value: "2+", label: "Years Experience" },
  ],
};

export const HOME_ABOUT_INTRO = {
  eyebrow: "About us",
  heading: "Driven by Innovation. Focused on Your Growth.",
  subtitle:
    "Since our journey began, we've helped businesses establish strong digital identities through strategic design, development, and marketing solutions.",
  ctaLabel: "Learn more",
  ctaHref: "/about",
};

export const HOME_BLOOD_PREVIEW = {
  eyebrow: "Startedge Blood Community",
  heading: "One Registration Could Help Save a Life",
  subtitle:
    "Join our growing community of blood donors and help people find the right blood when they need it most.",
  needBloodLabel: "I need blood",
  becomeDonorLabel: "Become a donor",
  image: "/images/blood-hero-ribbon.png",
};
