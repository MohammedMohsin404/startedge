export interface HomeServiceCard {
  id: string;
  title: string;
  description: string;
  image: string;
  column: "left" | "right";
  cardVariant: "standard" | "wide" | "dark";
}

export interface ServiceDetailItem {
  id: string;
  title: string;
  description: string;
  image: string;
  href: string;
}

export const HOME_SERVICES: HomeServiceCard[] = [
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    description:
      "Beautiful, user-focused interfaces that deliver seamless digital experiences.",
    image: "/images/service-uiux.png",
    column: "left",
    cardVariant: "standard",
  },
  {
    id: "seo-optimization",
    title: "SEO Optimization",
    description:
      "Improve visibility and drive qualified traffic to your business.",
    image: "/images/service-seo.png",
    column: "left",
    cardVariant: "wide",
  },
  {
    id: "website-maintenance",
    title: "Website Maintenance",
    description:
      "Keep your website secure, updated, and performing at its best.",
    image: "/images/service-maintenance.png",
    column: "left",
    cardVariant: "dark",
  },
  {
    id: "web-development",
    title: "Web Development",
    description:
      "Custom websites built for speed, performance, and scalability.",
    image: "/images/service-webdev.png",
    column: "right",
    cardVariant: "dark",
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    description:
      "Grow your online presence through data-driven marketing strategies.",
    image: "/images/service-marketing.png",
    column: "right",
    cardVariant: "standard",
  },
];

export const SERVICES_PAGE_LIST: ServiceDetailItem[] = [
  {
    id: "web-development",
    title: "Web Development",
    description:
      "We build fast, responsive websites tailored to your business goals, combining clean development, strong performance, and seamless user experiences across every device.",
    image: "/images/service-webdev.png",
    href: "/contact?service=web-development",
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    description:
      "We create targeted digital campaigns that expand your reach, engage the right audience, and turn online attention into meaningful business results.",
    image: "/images/service-marketing.png",
    href: "/contact?service=digital-marketing",
  },
  {
    id: "website-maintenance",
    title: "Website Maintenance",
    description:
      "We keep your website secure, responsive, and up to date with ongoing technical support, performance improvements, content updates, and reliable maintenance.",
    image: "/images/service-maintenance.png",
    href: "/contact?service=website-maintenance",
  },
  {
    id: "seo-optimization",
    title: "SEO Optimization",
    description:
      "We improve your search visibility with practical SEO strategies that attract relevant traffic, strengthen rankings, and help your business grow organically over time.",
    image: "/images/service-seo.png",
    href: "/contact?service=seo-optimization",
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    description:
      "Designing intuitive digital experiences that feel simple, engaging, and easy to use. We create user-focused interfaces with clear structure, thoughtful interactions, and a strong visual identity.",
    image: "/images/service-uiux.png",
    href: "/contact?service=ui-ux-design",
  },
];
