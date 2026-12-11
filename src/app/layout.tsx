import RootProviders from "@/components/providers";
import { siteConfig } from "@/config/site.config";
import { getSiteText } from "@/config/localized";
import { cn } from "@/lib/utils";
import "@/styles/code.css";
import "@/styles/globals.css";
import type { Metadata } from "next";
import { Be_Vietnam_Pro, Geist } from "next/font/google";

const fontSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
});

const fontHeading = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700"],
  variable: "--font-heading",
});

const text = getSiteText("vi");

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.origin),
  title: text.title,
  description: text.description,
  keywords: siteConfig.keywords,
  creator: siteConfig.name,
  icons: {
    icon: [
      { url: "https://cdn.jsdelivr.net/gh/hoangpham2263/brand@main/favicon/favicon.ico", sizes: "any" },
      { url: "https://cdn.jsdelivr.net/gh/hoangpham2263/brand@main/favicon/favicon.svg", type: "image/svg+xml" },
      { url: "https://cdn.jsdelivr.net/gh/hoangpham2263/brand@main/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "https://cdn.jsdelivr.net/gh/hoangpham2263/brand@main/favicon/apple-touch-icon.png",
  },
  openGraph: {
    title: text.title,
    description: text.description,
    url: siteConfig.origin,
    siteName: siteConfig.siteName,
    images: [
      {
        url: siteConfig.og,
        width: 2880,
        height: 1800,
        alt: siteConfig.name,
      },
    ],
    type: "website",
    locale: "vi_VN",
  },
  twitter: {
    card: "summary_large_image",
    site: siteConfig.socials.x,
    title: text.title,
    description: text.description,
    images: {
      url: siteConfig.og,
      width: 2880,
      height: 1800,
      alt: siteConfig.name,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        {/* Site name shown by Google above the URL (otherwise it falls back to "is-a.dev") */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: siteConfig.siteName,
              alternateName: [siteConfig.name, "Phạm Quốc Hoàng", "hoangpham.is-a.dev"],
              url: `${siteConfig.origin}/`,
            }),
          }}
        />
        {/* Before first paint: hide lists that will switch to a remembered filter, to avoid a visible jump */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var l=localStorage;if(l.getItem("hp-blog-category")||l.getItem("hp-projects-type")==="Github"){var d=document.documentElement;d.classList.add("hp-restoring");setTimeout(function(){d.classList.remove("hp-restoring")},800)}}catch(e){}`,
          }}
        />
      </head>
      <body className={cn("min-h-screen lg:h-screen lg:overflow-hidden bg-background font-sans antialiased", fontSans.variable, fontHeading.variable)}>
        <RootProviders>{children}</RootProviders>
      </body>
    </html>
  );
}
