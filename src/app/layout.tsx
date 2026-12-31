import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";
import { getCurrentUser } from "@/lib/auth";
import LogoutButton from "@/components/LogoutButton";
import ChatWidget from "@/components/ChatWidget";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL || "https://weldatlas.com"),
  title: {
    default: "WeldAtlas — welding knowledge for the shop floor",
    template: "%s | WeldAtlas",
  },
  description:
    "An alloy library, practical welding tips and beginner guides for welders, students and instructors.",
  applicationName: "WeldAtlas",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "WeldAtlas",
    statusBarStyle: "black-translucent",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0d10",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();

  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <Link href="/" className="brand" aria-label="WeldAtlas home">
              <span className="brand-mark" aria-hidden="true" />
              <span>
                WeldAtlas
                <small>WELDING KNOWLEDGE</small>
              </span>
            </Link>
            <nav className="nav" aria-label="Main">
              <Link href="/alloys">Alloys</Link>
              <Link href="/tips">Tips</Link>
              <Link href="/learn">Learn</Link>
              <Link href="/membership">Membership</Link>
              <Link href="/merch">Merch</Link>
              <Link href="/help">Help</Link>
              {user?.role === "admin" && <Link href="/admin">Admin</Link>}
              {user ? (
                <>
                  <Link href="/profile">{user.name}</Link>
                  <LogoutButton />
                </>
              ) : (
                <>
                  <Link href="/login">Log in</Link>
                  <Link href="/register" className="nav-cta">
                    Join
                  </Link>
                </>
              )}
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="container">
            <p>
              <strong>Settings in WeldAtlas are general starting points.</strong> They are not a
              welding procedure. Always follow the procedure for your job, the filler metal maker&apos;s
              instructions and your site rules.
            </p>
            <p>
              Built for Salt and the welding community. Content is for learning. For code work,
              pressure work and safety-critical parts, use a qualified welder and an approved
              procedure.
            </p>
            <p>
              WeldAtlas is not affiliated with or endorsed by AWS (the American Welding Society),
              ASME, or the National Board.
            </p>
            <p>
              Codes are named as references only: AWS D1.1, AWS D1.2, AWS D1.6, ASME BPVC Section IX,
              ASME BPVC Section II Part C and the NBIC (National Board Inspection Code). This site
              gives general guidance, not code compliance.
            </p>
          </div>
        </footer>
        <ChatWidget />
      </body>
    </html>
  );
}
