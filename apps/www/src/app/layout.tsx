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
    default: "jsx-daisyui | daisyUI Blocks & Components for React",
    template: "%s | jsx-daisyui",
  },
  description:
    "Free daisyUI blocks and components for React. Copy-paste page sections and typed UI components built on daisyUI 5, Tailwind CSS 4 and TypeScript. Open source, MIT licensed.",
  keywords: [
    "daisyUI blocks",
    "daisyUI components",
    "daisyUI React",
    "React daisyUI",
    "daisyUI templates",
    "daisyUI landing page",
    "daisyUI v5",
    "Tailwind CSS blocks",
    "Tailwind CSS components",
    "Tailwind CSS v4",
    "React UI blocks",
    "React component library",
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
