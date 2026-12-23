export const PROFILE = {
  name: "Efriandi",
  title: "Senior Software Engineer • Odoo & Python Developer",
  about:
    "Profesional TI dengan pengalaman dalam pemrograman, pemecahan masalah (problem solving), dan deployment aplikasi ke server. Saat ini aktif mengembangkan solusi ERP Odoo dan terus meningkatkan keterampilan sejalan dengan perkembangan teknologi terbaru.",
};

export const NAV = [
  ["about", "Tentang"],
  ["experience", "Pengalaman"],
  ["projects", "Proyek"],
  ["portfolio", "Portofolio"],
  ["skills", "Keahlian"],
  ["education", "Pendidikan"],
];

export const EXPERIENCE = [
  {
    role: "Senior Software Engineer",
    org: "Falinwa Group · Full-time",
    period: "Maret 2026 – Sekarang",
    points: [
      "Mengembangkan fitur kustom (custom module) pada sistem Odoo ERP.",
      "Mengelola server klien untuk proses pembaruan modul kustom Odoo.",
      "Membantu manajer menghitung estimasi man-days / man-hours untuk prospek baru.",
      "Mengintegrasikan Odoo.sh dengan GitHub Actions untuk otomatisasi Continuous Integration (CI).",
    ],
  },
  {
    role: "Odoo Developer",
    org: "PT Prima Sistem Terpadu",
    period: "November 2023 – Maret 2026",
    points: [
      "Mengembangkan fitur Odoo ERP dengan Python, HTML, CSS, dan JavaScript.",
      "Membuat modul kustom dan laporan akuntansi menggunakan OWL 2.0.",
      "Deployment ke server Ubuntu, optimasi kecepatan, dan pemantauan performa dengan Grafana, Prometheus, dan Htop.",
      "Deployment Odoo Community dan Enterprise menggunakan Docker.",
      "Mengintegrasikan REST API TikTok Shop SDK Golang ke Odoo.",
      "Deployment aplikasi Golang dengan Docker, NGINX, dan konfigurasi HTTPS.",
      "Mengelola basis data PostgreSQL.",
    ],
  },
  {
    role: "Application Development",
    org: "Agung Sedayu Group",
    period: "Agustus 2022 – Oktober 2023",
    points: [
      "Menerapkan konsep OOP dan arsitektur MVC pada proyek aplikasi.",
      "Membangun web Kuesioner dan Akuntansi dengan Python (Django dan FastAPI) berarsitektur REST API.",
      "Membuat layanan PDF dengan ReportLab serta fitur ekspor ke Excel.",
      "Merancang ERD, mengelola MySQL dan PostgreSQL, serta Git ke Azure DevOps.",
    ],
  },
  {
    role: "IT Programmer",
    org: "PT KBRU (Kali Besar Raya Utama)",
    period: "November 2021 – Juni 2022",
    points: [
      "Menambah fitur situs web dengan PHP, HTML, jQuery, dan CSS.",
      "Memodifikasi layanan pembuatan PDF dan pengiriman email berbasis PHP.",
      "Membantu tim infrastruktur: PC, printer, jaringan LAN, serta instalasi OS dan perangkat lunak.",
    ],
  },
];

export const PROJECTS = [
  {
    name: "Implementasi Odoo — PT Canopus Konverta Industri",
    period: "Des 2023 – Jul 2024 · bersama PT Prima Sistem Terpadu",
    points: [
      "Modul Maintenance: master Problem Category, Master BOM, permintaan suku cadang pada Maintenance Request Order, dan Laporan Analisis Biaya.",
      "Master parameter operasional: Maintenance, Line Clearance, QC, Production, dan Group Parameters.",
      "Pencatatan pengemasan hasil scan dan laporan PDF penandaan palet.",
      "Formulir Purchase Order PDF berbarcode yang hanya dapat disetujui direktur.",
      "Laporan DJP (NPWP, kode objek pajak, penghasilan bruto) dalam format Excel.",
      "Laporan COPA: pendapatan, retur, kuantitas, biaya, laba, dan margin per pelanggan dan produk.",
    ],
  },
  {
    name: "Implementasi Odoo — PT Nusa Cipta Indonesia",
    period: "Jul 2024 – Sekarang (Support) · bersama PT Prima Sistem Terpadu",
    points: [
      "Modifikasi fitur uang muka (down payment) agar mendukung pembayaran parsial.",
      "Laporan akuntansi BOQ: membandingkan outstanding budget dengan realisasi anggaran.",
      "Menambah beberapa status otorisasi persetujuan pada formulir faktur.",
    ],
  },
  {
    name: "Pengembangan Internal & Produk — PT Prima Sistem Terpadu",
    period: "Internal & Produk",
    points: [
      "Modul perpajakan Gunggung: pelaporan pajak format Excel dan XML untuk Coretax.",
      "Modul sinkronisasi data TikTok Shop melalui Golang SDK API dengan framework Gin.",
    ],
  },
];

export const PORTFOLIO = [
  {
    name: "Lithangs — Wedding Venue Booking & Negotiation",
    category: "Full-Stack Web App · Arsitektur MVC",
    desc: "Aplikasi pemesanan wedding venue dengan negosiasi harga dua arah, persetujuan harga final, dan pembayaran terintegrasi.",
    points: [
      "Alur booking dan negosiasi harga dua arah antara customer dan vendor hingga persetujuan (approval) harga final.",
      "Autentikasi JWT berbasis peran (bcrypt), pengelolaan profil rekening bank vendor, serta pembuatan PDF Invoice & Kwitansi resmi dengan ReportLab.",
      "Integrasi pembayaran otomatis ke layanan Mock Payment Gateway ketika pengajuan berstatus APPROVED.",
    ],
    stack: ["FastAPI (MVC)", "React", "Vite", "PostgreSQL", "SQLAlchemy", "JWT", "ReportLab"],
    url: "https://github.com/efriandi125/simulation-wedding-negotiation",
  },
  {
    name: "Mock Payment Gateway — Payment Testing Simulator",
    category: "Full-Stack Web App · Arsitektur MVC",
    desc: "Simulator payment gateway untuk pengujian transaksi pembayaran dan validasi rekening bank secara real-time.",
    points: [
      "Validasi status nomor rekening otomatis (rekening aktif, tidak ditemukan, atau nonaktif) beserta pencatatan seluruh riwayat transaksi.",
      "REST API FastAPI berarsitektur MVC dengan PostgreSQL untuk pemrosesan pembayaran dan manajemen rekening, dilengkapi unit test pytest.",
      "Dashboard interaktif berbasis React 19 dan Vite untuk simulasi pembayaran, pemantauan metrik, dan manajemen rekening terdaftar.",
    ],
    stack: ["FastAPI (MVC)", "React 19", "Vite", "PostgreSQL", "SQLAlchemy", "Pytest"],
    url: "https://github.com/efriandi125/simulation-payment-testing",
  },
  {
    name: "kitaManggung — Booking Jasa MC Wedding & Ulang Tahun",
    category: "Full-Stack Web App · REST API",
    desc: "Aplikasi pemesanan MC untuk wedding dan ulang tahun dengan filter lokasi, kalender booking, dan pembayaran bertahap.",
    points: [
      "Pencarian MC berdasarkan kota dan jenis acara, dengan date picker yang mengunci tanggal yang sudah dibooking.",
      "Pembayaran DP 30% dan pelunasan lewat Mock Payment Gateway, termasuk biaya maintenance dan riwayat transaksi.",
      "Pembatalan dengan refund 100% atau 70% ke wallet, serta penarikan saldo ke rekening tujuan.",
    ],
    stack: ["Express.js", "React", "Vite", "PostgreSQL", "JWT", "bcrypt"],
    url: "https://github.com/efriandi125/simulation-websitemc",
  },
];

export const SKILLS = [
  ["ERP & Backend", ["Odoo", "OWL 2.0", "Python", "Django", "FastAPI", "Express.js", "Golang (Gin)", "PHP", "REST API"]],
  ["Frontend", ["JavaScript", "React", "HTML", "CSS", "jQuery"]],
  ["Database", ["PostgreSQL", "MySQL"]],
  ["DevOps & Tools", ["Docker", "NGINX", "Ubuntu", "Git", "GitHub Actions", "CI", "CD", "Azure DevOps", "Odoo.sh", "Grafana", "Prometheus"]],
];

export const EDUCATION = {
  school: "Universitas Bunda Mulia",
  major: "Sistem Informasi",
  period: "2017 – 2021",
};

export const CERTS = [
  { name: "Belajar Fundamental Deep Learning", org: "Dicoding Indonesia · September 2026", url: "https://dicoding.com/certificates/53XEMNQG9PRN" },
  { name: "Belajar Machine Learning untuk Pemula", org: "Dicoding Indonesia · September 2026", url: "https://dicoding.com/certificates/0LZ0J1800X65" },
  { name: "Memulai Pemrograman dengan Python", org: "Dicoding Indonesia · Agustus 2026", url: "https://dicoding.com/certificates/L4PQW4LK7PO1" },
  { name: "Belajar Dasar AI", org: "Dicoding Indonesia · Agustus 2026", url: "https://dicoding.com/certificates/MRZMVD73LZYQ" },
  { name: "Working with React and Go (Golang)", org: "Udemy · Mei 2025" },
  { name: "FastAPI - The Complete Course 2023 (Beginner + Advanced)", org: "Udemy · Agustus 2023" },
  { name: "Build a Backend REST API with Python & Django - Beginner", org: "Udemy · September 2022" },
  { name: "Django 4 and Python Full-Stack Developer Masterclass", org: "Udemy · Juli 2022" },
  { name: "Pelatihan Junior Web Developer", org: "BPPTIK Kementerian Komunikasi dan Informatika RI · Juni 2021" },
];
