import "./globals.css";
import type { Metadata } from "next";
import { Geist, Quicksand } from "next/font/google";
import Header from "@/components/header";
import ActiveSectionContextProvider from "@/context/active-section";
import { Toaster } from "react-hot-toast";
import Footer from "@/components/footer";
import MotionProvider from "@/components/motion-provider";
import ThemeContextProvider from "@/context/theme-context";

const geist = Geist({ subsets: ["latin"] });
// Rounded, even strokes like the lettering in the logo.
const quicksand = Quicksand({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-display",
});

// Runs before first paint so dark-mode visitors don't see a light flash.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark")}}catch(e){}`;

const title = "Jalal Habeeb · Front-end Developer";
// LinkedIn warns under 100 characters; search results cut off around 160.
const description =
  "I'm a front-end developer at Appical in Amsterdam, building web apps with React and TypeScript. See my experience, projects and how to reach me.";

// Set at build time (next.config.js): the page re-renders for the GitHub
// numbers, and that must not change its publish date.
const publishedAt = process.env.PUBLISHED_AT ?? "";

export const metadata: Metadata = {
  // Absolute base for the generated Open Graph image URL in link previews.
  metadataBase: new URL("https://jalalhabeeb.vercel.app"),
  title,
  description,
  authors: [{ name: "Jalal Habeeb", url: "https://jalalhabeeb.vercel.app" }],
  // LinkedIn's Post Inspector reads the author and publish date from these.
  other: {
    publish_date: publishedAt,
  },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Jalal Habeeb",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className="motion-safe:scroll-smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${geist.className} ${quicksand.variable} relative bg-page pt-20 text-ink antialiased sm:pt-36`}
      >
        <ThemeContextProvider>
          <ActiveSectionContextProvider>
            <MotionProvider>
              <Header />
              {children}
              <Toaster position="top-right" />
              <Footer />
            </MotionProvider>
          </ActiveSectionContextProvider>
        </ThemeContextProvider>
      </body>
    </html>
  );
}
