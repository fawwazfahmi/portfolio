import { Language } from "./translations";

export type Testimonial = {
    name: string;
    role?: { en: string; my: string };
    description: { en: string; my: string };
    image?: string;
};

export const testimonials: Testimonial[] = [
    {
        name: "Taj Mahal",
        role: {
            en: "CEO, Youmi Mandarin",
            my: "CEO, Youmi Mandarin",
        },
        description: {
            en: "Before the app, our admin spent hours every week juggling teacher and student schedules manually. Now the app handles it automatically. Our team can focus on growing the business instead of paperwork. That's the difference Fawwaz made.",
            my: "Sebelum ada app ni, admin kami habis berjam-jam setiap minggu susun jadual cikgu dan pelajar secara manual. Sekarang app yang uruskan semua tu. Team boleh fokus kembangkan bisnes, bukan buat kerja kertas. Tu lah beza yang Fawwaz buat.",
        },
        image: "/images/projects/youmi.png",
    },
    {
        name: "Wan Maisarah",
        role: {
            en: "Student",
            my: "Pelajar",
        },
        description: {
            en: "I was stuck on my PHP project and Fawwaz didn't just fix my code - he explained WHY it was broken and showed me how to avoid the same mistakes. Good developer, better teacher.",
            my: "Saya stuck dengan projek PHP dan Fawwaz bukan sekadar betulkan kod - dia terangkan KENAPA kod tu rosak dan tunjuk macam mana nak elak buat silap yang sama. Developer bagus, cikgu lagi bagus.",
        },
        image: "/images/projects/youmi.png",
    },
    {
        name: "Aisyah Rahim",
        role: {
            en: "College Student",
            my: "Pelajar Kolej",
        },
        description: {
            en: "Fawwaz built the mobile app for my FYP - and it won the competition. If you need someone who can actually deliver under a deadline, this is your guy.",
            my: "Fawwaz bina app untuk FYP saya - dan app tu menang pertandingan. Kalau anda cari orang yang boleh deliver dalam deadline, ini orangnya.",
        },
        image: "/images/projects/youmi.png",
    },
];

// Helper to get localized testimonial
export function getLocalizedTestimonial(testimonial: Testimonial, language: Language) {
    return {
        name: testimonial.name,
        role: testimonial.role?.[language],
        description: testimonial.description[language],
        image: testimonial.image,
    };
}
