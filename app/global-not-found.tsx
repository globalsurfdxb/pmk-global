import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Header from "./components/client/layout/Header";
import Footer from "./components/client/layout/Footer";
import LenisProvider from "./components/client/layout/LenisProvider";
import NotFoundContent from "./components/client/common/NotFoundContent";

// Any URL that matches no route. The root layout sits in the (user) route group, so there is no
// app/layout.tsx to host a 404; this page bypasses layouts and brings its own font, styles and chrome.
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Page Not Found | PMK Group",
  description: "The page you are looking for does not exist or has been moved.",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${montserrat.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <LenisProvider>
          <Header />
          <NotFoundContent />
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
