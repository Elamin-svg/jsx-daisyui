import { Footer, Navbar } from "@/components/layout";
import { SiteShell } from "@/components/layout/site-shell";
import { Toaster } from "@registry/components/react/feedback/toast";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import NextTopLoader from "nextjs-toploader";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jsx-daisyui.com"),
  applicationName: "jsx-daisyui",
  title: {
    default: "jsx-daisyui | daisyUI Components for React and SolidJS",
    template: "%s | jsx-daisyui",
  },
  description:
    "Free daisyUI components for React and SolidJS: typed UI components built on daisyUI 5, Tailwind CSS 4 and TypeScript, added with one command, plus ready-made page blocks for React and SolidJS. Open source, MIT licensed.",
  keywords: [
    "daisyUI components",
    "daisyUI React",
    "React daisyUI",
    "daisyUI SolidJS",
    "SolidJS daisyUI",
    "SolidJS components",
    "SolidJS UI library",
    "daisyUI blocks",
    "daisyUI templates",
    "daisyUI landing page",
    "daisyUI v5",
    "Tailwind CSS blocks",
    "Tailwind CSS components",
    "Tailwind CSS v4",
    "React component library",
    "SolidJS component library",
    "React UI blocks",
    "SolidJS UI blocks",
    "copy paste React components",
    "shadcn alternative",
    "TypeScript components",
  ],
  authors: [{ name: "Elamin-svg", url: "https://github.com/Elamin-svg" }],
  creator: "Elamin-svg",
  openGraph: {
    type: "website",
    siteName: "jsx-daisyui",
    locale: "en_US",
    images: [{ url: "/logos/jsx-daisyui.png", alt: "jsx-daisyui logo" }],
  },
  twitter: {
    card: "summary",
    images: ["/logos/jsx-daisyui.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${outfit.className} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=localStorage.getItem('theme')||'dark';document.documentElement.setAttribute('data-theme',t);})();`,
          }}
        />
      </head>
      <body suppressHydrationWarning className="min-h-screen flex flex-col">
        <NextTopLoader showSpinner={false} color="var(--color-primary)" />
        <SiteShell navbar={<Navbar />} footer={<Footer />}>
          {children}
        </SiteShell>
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
