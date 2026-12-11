export type ProjectStatus = "Completed" | "In Progress";

export type ProjectCategory =
  | "Security Tooling"
  | "Blue Team Lab"
  | "Infrastructure"
  | "AppSec";

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  summary: string;
  highlights: string[];
  tags: string[];
  repoUrl: string;
  reportUrl?: string;
}

export interface SkillGroup {
  domain: string;
  items: string[];
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  focus: string;
}

export interface ProfileData {
  handle: string;
  name: string;
  role: string;
  targetRole: string;
  headline: string;
  about: string;
  aboutDetails: string[];
  affiliation: string;
  education: EducationItem;
  focusAreas: string[];
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  cvUrl: string;
  cvFileName: string;
  location: string;
  copyrightYear: number;
}

export const navLinks: NavLinkItem[] = [
  { label: "About", href: "#about" },
  { label: "Labs & Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const profile: ProfileData = {
  handle: "shidqy.dev",
  name: "Shidqy Khairu Dwijaya",
  role: "Informatics Student & Aspiring SOC Analyst",
  targetRole: "SOC Analyst (Tier 1) / Blue Team",
  headline:
    "Membangun pemahaman pertahanan sistem melalui analisis log, administrasi infrastruktur Linux, dan otomasi keamanan berbasis skrip.",
  about:
    "Mahasiswa Informatika di Universitas Singaperbangsa Karawang dengan fokus pada operasi Blue Team dan keamanan siber defensif. Berpengalaman mengelola administrasi server Linux, menganalisis perilaku lalu lintas jaringan, serta membangun utilitas sistem dan aplikasi web yang aman untuk mendukung deteksi dini dan ketahanan infrastruktur.",
  aboutDetails: [
    "Saya menempuh studi Informatika di Universitas Singaperbangsa Karawang dengan fokus pada pertahanan sistem dan pemantauan keamanan (Blue Team). Pendekatan belajar saya berangkat dari pemahaman cara kerja infrastruktur terlebih dahulu—mulai dari layanan Linux, segmentasi jaringan, dan DNS—sebelum masuk ke deteksi ancaman serta analisis log.",
    "Melalui eksperimen home lab berbasis Wazuh SIEM dan pembuatan utilitas keamanan seperti File Integrity Monitoring (FIM) dengan Python, saya melatih alur kerja Tier 1 SOC: memverifikasi alert, membedakan false positive, dan menyusun dokumentasi investigasi insiden secara terstruktur. Saat ini saya terbuka untuk peluang magang di bidang keamanan siber maupun operasional SOC.",
  ],
  affiliation: "Informatika — Universitas Singaperbangsa Karawang",
  education: {
    degree: "S1 Informatika",
    institution: "Universitas Singaperbangsa Karawang",
    location: "Karawang, Jawa Barat",
    focus: "Keamanan Siber Defensif, Jaringan Komputer & Sistem Linux",
  },
  focusAreas: [
    "Analisis log & alert triage (Blue Team)",
    "Administrasi server Linux & segmentasi jaringan",
    "Otomasi pemantauan integritas & keamanan aplikasi",
  ],
  email: "shidqykhairudwijayaa@gmail.com",
  githubUrl: "https://github.com/shidqykhairudwijaya",
  linkedinUrl: "https://www.linkedin.com/in/shidqykhairudwijaya",
  cvUrl: "/CV_ShidqyKhairuDwijaya.pdf",
  cvFileName: "CV_ShidqyKhairuDwijaya.pdf",
  location: "Bekasi, Indonesia",
  copyrightYear: 2026,
};

export const projects: ProjectItem[] = [
  {
    id: "fim-sha256-cli",
    title: "SHA-256 File Integrity Monitoring (FIM) CLI",
    category: "Security Tooling",
    status: "Completed",
    summary:
      "Alat baris perintah berbasis Python untuk memantau integritas berkas sistem dan mendeteksi modifikasi tidak sah menggunakan baseline kriptografi SHA-256.",
    highlights: [
      "Menghasilkan baseline hash SHA-256 secara rekursif per direktori dan menyimpannya dalam format terstruktur untuk verifikasi berkala.",
      "Mendeteksi perubahan konten, penambahan berkas baru, maupun penghapusan berkas sensitif terhadap snapshot baseline.",
      "Menggunakan pustaka standar Python (hashlib & pathlib) tanpa dependensi eksternal agar ringan dijalankan pada host Linux.",
    ],
    tags: ["Python", "hashlib", "SHA-256", "Host Security"],
    repoUrl: "https://github.com/shidqykhairudwijaya/sha256-fim-cli",
  },
  {
    id: "soc-homelab-wazuh",
    title: "SOC Home Lab: Wazuh SIEM & Alert Triage",
    category: "Blue Team Lab",
    status: "In Progress",
    summary:
      "Simulasi pemantauan keamanan terpusat menggunakan Wazuh di atas Proxmox VE untuk mengagregasi log Linux/Windows, mendeteksi serangan SSH brute-force maupun port scan, serta mendokumentasikan alur incident triage.",
    highlights: [
      "Menyusun arsitektur Wazuh Manager, Indexer, dan Dashboard pada node virtual terisolasi serta mengintegrasikan Wazuh Agent ke endpoint Linux dan Windows.",
      "Menguji skenario serangan SSH brute-force dan pemindaian port dengan Nmap untuk memvalidasi rule deteksi dan korelasi alert.",
      "Mendokumentasikan prosedur triage Tier 1 mencakup verifikasi false positive, ekstraksi indikator kompromi (IoC), dan langkah eskalasi awal.",
    ],
    tags: ["Wazuh", "Proxmox", "Linux Logs", "Incident Response"],
    repoUrl: "https://github.com/shidqykhairudwijaya/wazuh-soc-homelab",
    reportUrl: "https://github.com/shidqykhairudwijaya/wazuh-soc-homelab/tree/main/reports",
  },
  {
    id: "linux-multiservice-lab",
    title: "Multi-Service Linux Server & Network Lab",
    category: "Infrastructure",
    status: "Completed",
    summary:
      "Konfigurasi server Debian dengan segmentasi jaringan virtual, layanan DNS internal Bind9, web server Apache2, basis data MariaDB, serta pengamanan akses SSH.",
    highlights: [
      "Merancang topologi jaringan virtual tersegmentasi dengan penomoran IP statis dan resolusi nama domain internal melalui Bind9 (forward & reverse zone).",
      "Mengonfigurasi virtual host Apache2 dan integrasi basis data MariaDB dengan prinsip least privilege untuk pengguna layanan.",
      "Menerapkan hardening SSH (penonaktifan login root, autentikasi berbasis kunci, dan pembatasan akses) serta verifikasi port aktif.",
    ],
    tags: ["Debian Linux", "DNS", "SSH", "Network Config"],
    repoUrl: "https://github.com/shidqykhairudwijaya/debian-multiservice-lab",
  },
  {
    id: "rbac-web-architecture",
    title: "Role-Based Access Control (RBAC) Web Architecture",
    category: "AppSec",
    status: "Completed",
    summary:
      "Implementasi otorisasi berbasis peran (RBAC), validasi input sisi server, dan pencatatan log audit transaksi pada arsitektur aplikasi web.",
    highlights: [
      "Memisahkan hak akses pengguna menggunakan middleware dan policy otorisasi untuk mencegah eskalasi privilese horizontal maupun vertikal.",
      "Menerapkan validasi input ketat di sisi server serta prepared statements Eloquent/SQL untuk mitigasi injeksi dan manipulasi parameter.",
      "Menyimpan rekam jejak aktivitas dan perubahan transaksi kritis sebagai audit trail guna memudahkan investigasi anomali aplikasi.",
    ],
    tags: ["Laravel", "RBAC", "MySQL", "Secure Coding"],
    repoUrl: "https://github.com/maharestu/Toko-Kelontong-Mas-Fadil",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    domain: "SIEM & Traffic Analysis",
    items: [
      "Wazuh (Lab)",
      "Wireshark",
      "Nmap",
      "Log Analysis",
      "MITRE ATT&CK",
    ],
  },
  {
    domain: "OS & Infrastructure",
    items: [
      "Linux Administration (Debian/Arch)",
      "Proxmox VE",
      "Bash CLI",
      "TCP/IP & DNS",
      "SSH Hardening",
    ],
  },
  {
    domain: "Scripting & Development",
    items: [
      "Python",
      "Bash Scripting",
      "PHP / Laravel",
      "TypeScript / Next.js",
      "SQL",
    ],
  },
];
