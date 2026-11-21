import { Language } from "./translations";

export type Project = {
  title: string;
  description: { en: string; my: string };
  services: string[];
  stack: string[];
  featured: boolean;
  /**
   * Optional pill rendered next to the project's `PRJ.0X` marker on the home
   * page, e.g. `{ en: "NEW · 2026", my: "BARU · 2026" }`. Left unset until
   * there is a real date/status to advertise.
   */
  tag?: { en: string; my: string };
  coverImage?: string | null;
  points?: { en: string[]; my: string[] };
  figmaUrl?: string | null;
  githubUrl?: string | null;
};

export const projects: Project[] = [
  {
    title: "Meowtrix — Youmi Web & LMS",
    description: {
      en: "Youmi Mandarin Centre's web platform: the class schedule, analytics and a Google Classroom-style learning platform. Assignments, submissions, grading, class materials, and announcements, all powered by a self-hosted Node.js API so teachers and parents can work from any browser. No app required, and room to keep growing with everything the web opens up.",
      my: "Platform web Youmi Mandarin Centre: jadual kelas, analitik dan platform pembelajaran ala Google Classroom. Tugasan, penghantaran, pemarkahan, bahan kelas, dan pengumuman, semuanya dikuasakan API Node.js sendiri supaya cikgu dan ibu bapa boleh guna dari mana-mana pelayar. Tanpa perlu app, dan ada ruang untuk terus berkembang.",
    },
    services: ["Web + LMS", "Web Apps", "System Integrations"],
    stack: ["React", "TypeScript", "TanStack", "Tailwind", "Node.js", "Firebase", "Docker"],
    featured: true,
    tag: { en: "NEW · 2026", my: "BARU · 2026" },
    points: {
      en: [
        "Opens in any browser, so teachers, admins and parents work from a laptop, tablet or phone with no app install.",
        "Google Classroom-style LMS per subject: assignments, submissions, grading, class materials, and announcements.",
        "Self-hosted Node.js API in front of Firebase, so access rules live in one place instead of being repeated in each client.",
        "Role-based access across admin, teacher, student and finance views.",
        "No app store review between a fix and the people using it, so new features ship the same day.",
      ],
      my: [
        "Dibuka di mana-mana pelayar, jadi cikgu, admin dan ibu bapa boleh guna dari laptop, tablet atau telefon tanpa pasang app.",
        "LMS ala Google Classroom untuk setiap subjek: tugasan, penghantaran, pemarkahan, bahan kelas, dan pengumuman.",
        "API Node.js sendiri di hadapan Firebase, jadi peraturan akses berada di satu tempat dan bukan diulang dalam setiap klien.",
        "Akses ikut peranan merangkumi paparan admin, cikgu, pelajar dan kewangan.",
        "Tiada semakan app store antara pembaikan dan pengguna, jadi ciri baharu boleh dilancarkan pada hari yang sama.",
      ],
    },
    coverImage: "/images/meowtrix-web.webp",
  },
  {
    title: "Youmi \u2014 Mandarin Scheduling",
    description: {
      en: "A tutoring company was drowning in scheduling spreadsheets. Now parents book classes, teachers accept jobs, admins approve \u2014 automatically. Live on iOS + Android.",
      my: "Syarikat tuisyen Mandarin tenggelam dalam spreadsheet penjadualan. Bina untuk mereka satu app: ibu bapa tempah kelas, cikgu terima kerja, admin approve. Kini live di iOS dan Android.",
    },
    services: ["Mobile", "Mobile Apps", "Custom Integrations"],
    stack: ["Flutter", "Firebase", "Node.js"],
    featured: true,
    points: {
      en: [
        "Automated class scheduling - students request, admins approve/reject, schedules display in calendar view with push notifications.",
        "Built in-app chat for teachers and students to discuss homework, assignments, and scheduling changes.",
        "Multi-child profiles allow parents to manage class schedules for multiple children under one account.",
        "Job posting feature lets admins post available class slots that teachers can accept (Grab-style workflow).",
        "Firebase backend handles real-time data sync, authentication, and cloud functions for notifications.",
        "Released on both iOS and Android - significantly reduced admin workload from manual spreadsheet scheduling.",
      ],
      my: [
        "Penjadualan kelas automatik - pelajar request, admin approve/reject, jadual papar dalam kalendar dengan push notification.",
        "Bina chat dalam app untuk cikgu dan pelajar bincang homework, tugasan, dan perubahan jadual.",
        "Profil berbilang anak membolehkan ibu bapa urus jadual kelas untuk beberapa anak dalam satu akaun.",
        "Ciri posting kerja membolehkan admin post slot kelas tersedia yang cikgu boleh terima (workflow macam Grab).",
        "Backend Firebase handle sync data masa nyata, authentication, dan cloud functions untuk notification.",
        "Dilancarkan di iOS dan Android - kurangkan beban kerja admin dari penjadualan spreadsheet manual.",
      ],
    },
    figmaUrl:
      "https://embed.figma.com/design/6JkVaAgVtK8oJsql7oO6n0/Freelance?&node-id=2891-6&embed-host=share&footer=false&theme=system&scaling=scale-down&content-scaling=fixed",
    coverImage: "/images/youmi.svg",
  },
  {
    title: "University Summons + NFC",
    description: {
      en: "Students tap their NFC card, see their fines, pay on the spot \u2014 no more queuing at the security office. Built to speed up summons processing campus-wide.",
      my: "Pelajar tap kad NFC mereka, nampak saman mereka, bayar terus. Takde lagi beratur di pejabat keselamatan. Dibina untuk universiti untuk percepatkan proses saman.",
    },
    services: ["Mobile + NFC", "Mobile Apps", "Custom Integrations"],
    stack: ["Flutter", "Firebase", "Node.js", "NFC"],
    featured: true,
    points: {
      en: [
        "Integrated NFC technology - students tap their card to view and settle summons instantly.",
        "Built mobile interface for security staff to issue summons digitally instead of paper forms.",
        "Firebase backend for real-time payment tracking and comprehensive payment records.",
        "Worked directly with university security to design workflows that fit their existing operations.",
      ],
      my: [
        "Integrasikan teknologi NFC - pelajar tap kad untuk lihat dan bayar saman dengan serta-merta.",
        "Bina antaramuka mobile untuk staff keselamatan keluarkan saman secara digital, bukan borang kertas.",
        "Backend Firebase untuk tracking pembayaran masa nyata dan rekod pembayaran komprehensif.",
        "Bekerja terus dengan keselamatan universiti untuk design workflow yang sesuai dengan operasi sedia ada.",
      ],
    },
    figmaUrl:
      "https://embed.figma.com/design/6JkVaAgVtK8oJsql7oO6n0/Freelance?&node-id=3372-9&embed-host=share&footer=false&theme=system&scaling=scale-down&content-scaling=fixed",
    coverImage: "/images/summon.svg",
  },
  {
    title: "Elder Companion Booking App",
    description: {
      en: "Families can book companions for their elderly parents - for medical appointments, daily activities, or just company. Built with privacy in mind for sensitive health data.",
      my: "Keluarga boleh tempah teman untuk ibu bapa warga emas mereka - untuk temu janji perubatan, aktiviti harian, atau sekadar teman. Dibina dengan privasi untuk data kesihatan sensitif.",
    },
    services: ["Mobile Apps"],
    stack: ["Flutter", "Firebase"],
    featured: false,
    points: {
      en: [
        "Scheduling features for routine activities, medical appointments, and companion bookings.",
        "Family members can book and manage services for elderly relatives remotely.",
        "User-friendly interface designed specifically for elderly users and their families.",
        "Strong data privacy measures for handling sensitive health information.",
      ],
      my: [
        "Ciri penjadualan untuk aktiviti rutin, temu janji perubatan, dan tempahan teman.",
        "Ahli keluarga boleh tempah dan urus perkhidmatan untuk saudara warga emas dari jauh.",
        "Antaramuka mesra pengguna direka khusus untuk warga emas dan keluarga mereka.",
        "Langkah privasi data yang kukuh untuk mengendalikan maklumat kesihatan sensitif.",
      ],
    },
    coverImage: "/images/adinita.svg",
  },
  {
    title: "Part-Time Job Matching App",
    description: {
      en: "Think Grab, but for part-time gigs. Workers browse available jobs, apply, track status. Admins review and assign. Built as an FYP project for a Polytechnic student.",
      my: "Macam Grab, tapi untuk kerja part-time. Pekerja browse kerja tersedia, mohon, track status. Admin review dan assign. Dibina sebagai projek FYP untuk pelajar Politeknik.",
    },
    services: ["Mobile", "Mobile Apps", "Custom Integrations"],
    stack: ["Flutter", "Firebase", "Dart"],
    featured: false,
    points: {
      en: [
        "Grab-style job assignment workflow - users browse available jobs and apply in real-time.",
        "Application status tracking so users know exactly where they stand.",
        "Job history feature to view past and ongoing assignments.",
        "Admin approval system for reviewing applications and assigning workers to jobs.",
        "User profile management for personal details and work history.",
      ],
      my: [
        "Workflow tugasan kerja macam Grab - pengguna browse kerja tersedia dan mohon secara masa nyata.",
        "Tracking status permohonan supaya pengguna tahu kedudukan permohonan mereka.",
        "Ciri sejarah kerja untuk lihat tugasan lepas dan semasa.",
        "Sistem kelulusan admin untuk review permohonan dan assign pekerja kepada kerja.",
        "Pengurusan profil pengguna untuk maklumat peribadi dan sejarah kerja.",
      ],
    },
    figmaUrl: null,
    coverImage: null,
  },
  {
    title: "Kids Learning App (LMS)",
    description: {
      en: "Simple learning app for kids. Teachers upload lessons and quizzes, students complete them on their phones. No complicated features - just what a small tuition center needs.",
      my: "App pembelajaran ringkas untuk kanak-kanak. Cikgu upload lesson dan kuiz, pelajar selesaikan dalam telefon. Takde ciri complicated - cuma apa yang pusat tuisyen kecil perlukan.",
    },
    services: ["Mobile", "Mobile Apps", "Custom Integrations"],
    stack: ["Flutter", "Firebase", "Dart"],
    featured: false,
    points: {
      en: [
        "Teachers can create, edit, and manage courses and learning materials.",
        "Quiz functionality to assess student understanding within the app.",
        "Students access courses, view materials, and complete quizzes via mobile.",
        "Simple CRUD-based content management flow suitable for non-technical users.",
      ],
      my: [
        "Cikgu boleh buat, edit, dan urus kursus dan bahan pembelajaran.",
        "Fungsi kuiz untuk menilai kefahaman pelajar dalam app.",
        "Pelajar akses kursus, lihat bahan, dan jawab kuiz melalui mobile.",
        "Aliran pengurusan kandungan CRUD ringkas sesuai untuk pengguna bukan teknikal.",
      ],
    },
    figmaUrl: null,
    coverImage: null,
  },
  {
    title: "Inventory Management System",
    description: {
      en: "Track stock with QR and barcode scanning. Started as a basic PHP app, rebuilt in Laravel when it needed to scale. Built during my time at MJIIT.",
      my: "Track stok dengan scan QR dan barcode. Bermula sebagai app PHP asas, dibina semula dalam Laravel bila perlu scale. Dibina semasa di MJIIT.",
    },
    services: ["Web Apps"],
    stack: ["Laravel", "PHP", "MySQL"],
    featured: false,
  },
  {
    title: "Rakuten Billing System",
    description: {
      en: "Billing system with QR code support. Scan items, generate invoices, track payments. Built for a research project at MJIIT.",
      my: "Sistem bil dengan sokongan QR code. Scan item, jana invois, track bayaran. Dibina untuk projek penyelidikan di MJIIT.",
    },
    services: ["Web Apps"],
    stack: ["Laravel", "PHP", "MySQL"],
    featured: false,
  },
];

// Helper to get localized project
export function getLocalizedProject(project: Project, language: Language) {
  return {
    title: project.title,
    description: project.description[language],
    services: project.services,
    stack: project.stack,
    featured: project.featured,
    coverImage: project.coverImage,
    points: project.points?.[language],
    figmaUrl: project.figmaUrl,
    githubUrl: project.githubUrl,
  };
}
