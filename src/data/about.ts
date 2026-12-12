export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface ValueItem {
  id: string;
  label: string;
  description: string;
  icon: string;
}

export interface TeamRoleCard {
  id: string;
  role: string;
  department: string;
  image: string;
  /** Note: Figma repeated these 3 supplied roles across 8 cards without staff names. */
  variant?: "large" | "standard";
}

export const ABOUT_HERO = {
  eyebrow: "About Start Edge",
  heading: "Building Digital Experiences That Move Businesses Forward.",
  subtitle:
    "Start Edge is a digital agency helping businesses grow through thoughtful design, reliable technology, and result-driven digital marketing.",
  primaryCta: { label: "Get free consultation", href: "/contact" },
  secondaryCta: { label: "View our work", href: "/portfolio" },
  image: "/images/about-hero.png",
};

export const ABOUT_STORY_HEADER = {
  eyebrow: "Our Story",
  headingLine1: "From a Simple Idea",
  headingLine2: "to a Growing Digital Agency",
};

export const ABOUT_MISSION_VISION = {
  mission: {
    label: "Our Mission",
    heading: "Making Digital Growth Simpler and More Effective",
    description:
      "Our mission is to empower businesses with creative, reliable, and effective digital solutions that drive real growth. We combine strategy, creativity, and technology to turn business challenges into opportunities.",
    image: "/images/about-mission.png",
  },
  vision: {
    label: "Our Vision",
    heading: "A Future Where Every Business Can Grow Digitally",
    description:
      "We aim to become a trusted digital partner for businesses locally and globally. Our vision is to create meaningful digital experiences that help brands build stronger connections and achieve lasting growth.",
    image: "/images/about-vision.png",
  },
};

export const ABOUT_CAPABILITIES = {
  eyebrow: "What We Do Best",
  heading: "Creative Thinking Meets Technical Expertise",
  subtitle:
    "We combine creativity, technology, and strategic thinking to deliver digital solutions that create real value for your business.",
  items: [
    {
      id: "web-development",
      title: "Web Development",
      description:
        "Building fast, responsive, and scalable websites that give your business a strong and reliable digital presence.",
      image: "/images/about-webdev.png",
    },
    {
      id: "digital-marketing",
      title: "Digital Marketing",
      description:
        "Developing targeted marketing strategies that help your brand reach the right audience, increase engagement, and drive growth.",
      image: "/images/service-marketing.png",
    },
    {
      id: "seo-growth",
      title: "SEO & Growth",
      description:
        "Improving your online visibility with data-driven SEO strategies that attract qualified traffic and support sustainable business growth.",
      image: "/images/service-seo.png",
    },
    {
      id: "ui-ux-design",
      title: "UI/UX Design",
      description:
        "Creating intuitive and engaging digital experiences that make every interaction simple, purposeful, and enjoyable.",
      image: "/images/service-uiux.png",
    },
  ] satisfies CapabilityItem[],
};

export const ABOUT_VALUES = {
  eyebrow: "Our Values",
  heading: "The Principles Behind Everything We Do",
  subtitle:
    "Our approach combines strategic thinking, creative design, and technical excellence to help businesses grow.",
  items: [
    {
      id: "integrity",
      label: "01 — Integrity",
      description:
        "We believe in honest communication, transparent processes, and doing what's right for our clients.",
      icon: "/icons/value-shield-check.svg",
    },
    {
      id: "excellence",
      label: "02 — Excellence",
      description:
        'We pay attention to the details and never settle for work that\'s simply "good enough."',
      icon: "/icons/value-medal.svg",
    },
    {
      id: "innovation",
      label: "03 — Innovation",
      description:
        "We continuously explore better ideas, tools, and technologies to create smarter solutions.",
      icon: "/icons/value-lightbulb.svg",
    },
    {
      id: "collaboration",
      label: "04 — Collaboration",
      description:
        "The best results come from working closely with our clients and understanding their vision.",
      icon: "/icons/value-handshake.svg",
    },
  ] satisfies ValueItem[],
};

export const ABOUT_TEAM = {
  eyebrow: "The People Behind Startedge",
  heading: "A Team Driven by Ideas, Creativity & Results",
  // Figma-literal: 8 cards repeating the 3 portraits/roles, no personal names.
  roles: [
    {
      id: "founder-1",
      role: "Founder",
      department: "Leadership & Strategy",
      image: "/images/team-founder.png",
    },
    {
      id: "co-founder-1",
      role: "Co-Founder",
      department: "Business & Operations",
      image: "/images/team-cofounder.png",
    },
    {
      id: "founder-2",
      role: "Founder",
      department: "Leadership & Strategy",
      image: "/images/team-founder.png",
    },
    {
      id: "co-founder-2",
      role: "Co-Founder",
      department: "Business & Operations",
      image: "/images/team-cofounder.png",
    },
    {
      id: "lead-developer-1",
      role: "Lead Developer",
      department: "Technology & Development",
      image: "/images/team-lead-dev.png",
    },
    {
      id: "founder-3",
      role: "Founder",
      department: "Leadership & Strategy",
      image: "/images/team-founder.png",
    },
    {
      id: "co-founder-3",
      role: "Co-Founder",
      department: "Business & Operations",
      image: "/images/team-cofounder.png",
    },
    {
      id: "lead-developer-2",
      role: "Lead Developer",
      department: "Technology & Development",
      image: "/images/team-lead-dev.png",
    },
  ] satisfies TeamRoleCard[],
};
