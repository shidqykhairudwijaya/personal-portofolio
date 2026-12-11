import type { Metadata } from "next";
import {
  IBM_Plex_Mono,
  Newsreader,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Shidqy Khairu Dwijaya — Aspiring SOC Analyst (Tier 1) & Blue Team Portfolio",
  description:
    "Portofolio teknis Shidqy Khairu Dwijaya, mahasiswa Informatika Universitas Singaperbangsa Karawang dengan fokus pada SOC Tier 1, Blue Team operations, analisis log SIEM, administrasi server Linux, dan keamanan aplikasi.",
  keywords: [
    "SOC Analyst Tier 1",
    "Blue Team",
    "Cybersecurity Portfolio",
    "Wazuh SIEM",
    "Linux Administration",
    "File Integrity Monitoring",
    "Incident Triage",
    "Shidqy Khairu Dwijaya",
  ],
  authors: [{ name: "Shidqy Khairu Dwijaya" }],
  openGraph: {
    title:
      "Shidqy Khairu Dwijaya — Aspiring SOC Analyst (Tier 1) & Blue Team Portfolio",
    description:
      "Membangun pemahaman pertahanan sistem melalui analisis log, administrasi infrastruktur Linux, dan otomasi keamanan berbasis skrip.",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary",
    title: "Shidqy Khairu Dwijaya — Aspiring SOC Analyst & Blue Team Portfolio",
    description:
      "Dokumentasi lab keamanan, SIEM alert triage, infrastruktur Linux, dan otomasi pertahanan sistem.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${newsreader.variable} ${ibmPlexMono.variable} antialiased`}
    >
      <body className="min-h-full bg-[#FAFAFA] font-sans text-zinc-950 selection:bg-zinc-900 selection:text-white">
        {children}
      </body>
    </html>
  );
}
