import { Language } from "./translations";

export type ProcessStep = {
    id: string;
    title: { en: string; my: string };
    description: { en: string; my: string };
};

export const processSteps: ProcessStep[] = [
    {
        id: "01",
        title: {
            en: "Discover",
            my: "Temui",
        },
        description: {
            en: "A 30-minute call. You tell me what you need; I ask questions until the problem is crystal clear.",
            my: "Panggilan 30 minit. Cerita apa yang nak dibina. Saya tanya soalan sampai faham sepenuhnya.",
        },
    },
    {
        id: "02",
        title: {
            en: "Design",
            my: "Reka",
        },
        description: {
            en: "Clickable mockups. You see every screen before I write a line of code \u2014 changes are cheap here.",
            my: "Mockup Figma yang boleh diklik. Tengok setiap screen sebelum saya tulis kod. Perubahan murah di sini.",
        },
    },
    {
        id: "03",
        title: {
            en: "Build",
            my: "Bina",
        },
        description: {
            en: "Weekly updates so you watch it come together. You test, you give feedback, I iterate.",
            my: "Saya mula coding. Update mingguan supaya anda nampak progress. Anda test, bagi feedback, saya perbaiki.",
        },
    },
    {
        id: "04",
        title: {
            en: "Deploy",
            my: "Lancar",
        },
        description: {
            en: "Store submission, domain, hosting \u2014 I handle the boring parts so you just celebrate the launch.",
            my: "Hantar ke App Store, setup domain, config hosting. Saya uruskan bahagian boring supaya anda boleh raikan pelancaran.",
        },
    },
];

// Helper to get localized process step
export function getLocalizedProcessStep(step: ProcessStep, language: Language) {
    return {
        id: step.id,
        title: step.title[language],
        description: step.description[language],
    };
}
