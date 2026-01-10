import { Language } from "./translations";

export type FAQItem = {
    question: { en: string; my: string };
    answer: { en: string; my: string };
};

export const faqData: FAQItem[] = [
    {
        question: {
            en: "How long does a project take?",
            my: "Berapa lama projek ambil masa?",
        },
        answer: {
            en: "Simple landing page: 1-2 weeks. Mobile app with backend: 6-8 weeks. Complex system with multiple user roles: 10-12 weeks. I'll give you a real estimate after our first call.",
            my: "Landing page simple: 1-2 minggu. App telefon dengan backend: 6-8 minggu. Sistem kompleks dengan pelbagai role pengguna: 10-12 minggu. Saya bagi anggaran sebenar lepas panggilan pertama kita.",
        },
    },
    {
        question: {
            en: "Do you fix bugs after launch?",
            my: "Adakah anda betulkan bug selepas launch?",
        },
        answer: {
            en: "Yes. Monthly maintenance covers bug fixes, security updates, and small changes. Bigger features are quoted separately. Most clients stay on for at least 3-6 months after launch.",
            my: "Ya. Maintenance bulanan cover bug fixes, security updates, dan perubahan kecil. Feature besar di-quote berasingan. Kebanyakan klien kekal sekurang-kurangnya 3-6 bulan selepas launch.",
        },
    },
    {
        question: {
            en: "How do I start?",
            my: "Macam mana nak mula?",
        },
        answer: {
            en: "Fill out the form below or email fwzfhmy@gmail.com. Tell me what you're building and your rough timeline. I'll reply within 24 hours to schedule a call.",
            my: "Isi borang di bawah atau email fwzfhmy@gmail.com. Bagitahu apa yang nak dibina dan timeline kasar. Saya reply dalam 24 jam untuk jadualkan panggilan.",
        },
    },
];

// Helper to get localized FAQ
export function getLocalizedFAQ(faq: FAQItem, language: Language) {
    return {
        question: faq.question[language],
        answer: faq.answer[language],
    };
}
