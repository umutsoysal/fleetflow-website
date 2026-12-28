import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/manrope";
import "./globals.css";
import { Brand, releases } from "./site";
import { Header } from "./header";

export const metadata: Metadata = {
  title: {default: "FleetFlow | Live AIS tracking for sailboat racing", template: "%s | FleetFlow"},
  description: "Follow your fleet on race day. FleetFlow brings live AIS positions, speeds and courses from your onboard instruments to your phone or tablet.",
};

export default function Layout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header/>
        {children}
        <footer>
          <div className="wrap">
            <div className="flex flex-wrap items-center justify-between gap-7">
              <Brand/>
              <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-7 gap-y-4">
                <Link href="/support">Support</Link>
                <Link href="/privacy">Privacy policy</Link>
                <Link href="/terms">Terms of use</Link>
                <a href={releases}>App releases</a>
              </nav>
            </div>
            <div className="fine-print flex flex-wrap justify-between gap-4">
              <span>© {new Date().getFullYear()} FleetFlow</span>
              <span>For race awareness only. Always verify information with your primary instruments.</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
