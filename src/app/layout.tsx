import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import localFont from "next/font/local";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SITE_CONFIG } from "@/data/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { DEFAULT_OG_IMAGE, ORGANIZATION_JSON_LD } from "@/lib/seo";
import "./globals.css";

const interDisplay = localFont({
  src: [
    {
      path: "../../public/fonts/InterDisplay-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/InterDisplay-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/InterDisplay-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-inter-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "Startedge — Website Design & Digital Marketing Agency in Dhaka",
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    "Startedge is a digital agency in Jatrabari, Dhaka, Bangladesh offering web development from ৳15,000, e-commerce websites, UI/UX design, SEO, digital marketing, and website maintenance.",
  alternates: { canonical: "/" },
  icons: { icon: "/icon.svg" },
  openGraph: {
    type: "website",
    siteName: SITE_CONFIG.name,
    locale: "en_BD",
    url: SITE_CONFIG.url,
    title: "Startedge — Website Design & Digital Marketing Agency in Dhaka",
    description:
      "Web development from ৳15,000, e-commerce, UI/UX, SEO, and digital marketing for businesses in Bangladesh. Most websites in 7–14 business days.",
    images: [{ url: DEFAULT_OG_IMAGE, alt: "Startedge digital agency team in Dhaka, Bangladesh" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Startedge — Website Design & Digital Marketing Agency in Dhaka",
    description:
      "Web development from ৳15,000, e-commerce, UI/UX, SEO, and digital marketing for businesses in Bangladesh.",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${interDisplay.variable} ${inter.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#121212] font-sans">
        <JsonLd data={ORGANIZATION_JSON_LD} />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <MotionProvider>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
