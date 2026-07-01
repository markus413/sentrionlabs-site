import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const plexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});
const plexSans = IBM_Plex_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Sentrion Labs",
  description:
    "Sentrion Labs builds privacy-first software for people who need deep " +
    "research and the protections to secure it.",
  metadataBase: new URL("https://sentrionlabs.io"),
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${plexMono.variable} ${plexSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#06090f] text-slate-200 font-mono">
        {/* Cookieless Umami, proxied first-party via /o/* (see public/_worker.js)
            so tracker/ad blockers can't match a third-party host or script.js. */}
        <script
          defer
          src="/o/o.js"
          data-website-id="f0eb201a-ca6f-49f4-89c8-2eeebeba95b0"
          data-host-url="/o"
        />
        {children}
      </body>
    </html>
  );
}
