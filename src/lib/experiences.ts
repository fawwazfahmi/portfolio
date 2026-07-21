import { Language } from "./translations";

export type Experience = {
    id: string;
    title: { en: string; my: string };
    company: { en: string; my: string };
    period: { en: string; my: string };
    description: { en: string; my: string };
    technologies: string[];
    highlights: { en: string[]; my: string[] };
};

export const experiences: Experience[] = [
    {
        id: "freelance",
        title: {
            en: "Freelance Developer",
            my: "Pembangun Freelance",
        },
        company: {
            en: "Self-employed",
            my: "Bekerja Sendiri",
        },
        period: {
            en: "2020 \u2014 Now",
            my: "2020 \u2014 Kini",
        },
        description: {
            en: "Built 8+ apps across education, healthcare, and services \u2014 scheduling systems, learning platforms, job-matching apps. Most go from idea to App Store in 6\u20138 weeks with real-time sync, auth, and push baked in.",
            my: "Bina 7+ aplikasi untuk pelanggan dalam pendidikan, kesihatan, dan perkhidmatan. Sistem penjadualan, platform pembelajaran, aplikasi pemadanan kerja. Kebanyakan projek: dari idea ke App Store dalam 6-8 minggu.",
        },
        technologies: ["Next.js", "React", "Flutter", "Firebase", "Laravel", "PHP"],
        highlights: {
            en: [
                "Built **YOUMI scheduling app** with automated class requests, admin approval workflows, multi-user profiles, and in-app chat. Live on iOS and Android.",
                "Developed **custom Flutter apps** for multiple clients - scheduling systems, learning platforms, job matching apps, and booking systems.",
                "Integrated **Firebase** for real-time data sync, authentication, push notifications, and cloud functions.",
                "Designed all screens in **Figma** before development - clients approve mockups before a single line of code is written.",
                "Handled **full project lifecycle** from discovery calls to App Store/Play Store submission, including post-launch maintenance.",
                "Built **responsive business websites** using React, Next.js, and modern CSS frameworks.",
            ],
            my: [
                "Bina **aplikasi penjadualan YOUMI** dengan request kelas automatik, workflow kelulusan admin, profil berbilang pengguna, dan chat dalam app. Live di iOS dan Android.",
                "Bangunkan **aplikasi Flutter khas** untuk pelbagai pelanggan - sistem penjadualan, platform pembelajaran, aplikasi padanan kerja, dan sistem tempahan.",
                "Integrasikan **Firebase** untuk sync data masa nyata, authentication, push notification, dan cloud functions.",
                "Design semua screen dalam **Figma** sebelum pembangunan - pelanggan approve mockup sebelum satu baris kod ditulis.",
                "Handle **kitaran projek penuh** dari panggilan discovery sampai hantar ke App Store/Play Store, termasuk maintenance selepas launch.",
                "Bina **laman web perniagaan responsif** menggunakan React, Next.js, dan framework CSS moden.",
            ],
        },
    },
    {
        id: "mjiit",
        title: {
            en: "Research Assistant \u2014 Fullstack",
            my: "Pembantu Penyelidik - Pembangun Fullstack",
        },
        company: {
            en: "MJIIT, UTM",
            my: "MJIIT, UTM",
        },
        period: {
            en: "2020",
            my: "2020",
        },
        description: {
            en: "Built billing and inventory systems that replaced manual paperwork. Automated delivery-note printing cut shipping errors, and invoicing finally tracked what was paid vs. pending.",
            my: "Bina sistem bil dan inventori yang gantikan kerja manual. Automasi cetak nota penghantaran kurangkan kesilapan shipping.",
        },
        technologies: ["Laravel", "PHP", "JavaScript", "MySQL", "PHPMyAdmin"],
        highlights: {
            en: [
                "Built **Rakuten Billing System** - invoicing that actually tracks what's paid and what's pending.",
                "Developed **Inventory Management System** with real-time stock tracking.",
                "Automated delivery note printing - no more handwritten notes, fewer shipping mistakes.",
            ],
            my: [
                "Bina **Sistem Pengebilan Rakuten** - invois yang betul-betul track apa yang dah bayar dan apa yang pending.",
                "Bangunkan **Sistem Pengurusan Inventori** dengan tracking stok masa nyata.",
                "Automasikan cetak nota penghantaran - takde lagi nota tulis tangan, kurang kesilapan penghantaran.",
            ],
        },
    },
    {
        id: "lunalulu",
        title: {
            en: "System Developer Intern",
            my: "Pelatih Pembangun Sistem",
        },
        company: {
            en: "Lunalulu Ventures",
            my: "Lunalulu Ventures",
        },
        period: {
            en: "2019",
            my: "2019",
        },
        description: {
            en: "First real project. Built a customer management system from scratch \u2014 database schema, SQL queries, frontend, and full documentation, then presented it for FYP evaluation.",
            my: "Projek pertama sebenar. Bina sistem pengurusan pelanggan dari scratch - database, frontend, dokumentasi.",
        },
        technologies: ["PHP", "HTML", "JavaScript", "MySQL", "PHPMyAdmin"],
        highlights: {
            en: [
                "Built **Customer Management System** - add, edit, delete, search customer records.",
                "Designed the database schema and wrote the SQL queries.",
                "Created full documentation and presented to lecturers for FYP evaluation.",
            ],
            my: [
                "Bina **Sistem Pengurusan Pelanggan** - tambah, edit, padam, cari rekod pelanggan.",
                "Design skema database dan tulis SQL queries.",
                "Buat dokumentasi penuh dan present kepada pensyarah untuk penilaian FYP.",
            ],
        },
    },
];

// Helper to get localized experience
export function getLocalizedExperience(exp: Experience, language: Language) {
    return {
        title: exp.title[language],
        company: exp.company[language],
        period: exp.period[language],
        description: exp.description[language],
        technologies: exp.technologies,
        highlights: exp.highlights[language],
    };
}
