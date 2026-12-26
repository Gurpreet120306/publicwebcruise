import type { Metadata } from "next";
import "@fontsource/im-fell-english/latin-400.css";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-600.css";
import "./voyage.css";

export const metadata: Metadata = {
  title: "WebCruise | Navigate Beyond Ordinary",
  description: "WebCruise is a creative full-stack website development agency. Explore our services, work and development process.",
  openGraph: {
    title: "WebCruise | Navigate Beyond Ordinary",
    description: "Explore the WebCruise voyage.",
    type: "website",
    ...(process.env.WEBCRUISE_SITE_URL ? { images: ["/assets/01-1536.webp"] } : {}),
  },
  ...(process.env.WEBCRUISE_SITE_URL ? { metadataBase: new URL(process.env.WEBCRUISE_SITE_URL) } : {}),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
