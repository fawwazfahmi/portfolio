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
            en: "DISCOVER",
            my: "TEMUI",
        },
        description: {
            en: "30-minute call. Tell me what you need built. I ask questions until I fully understand the problem.",
            my: "Panggilan 30 minit. Cerita apa yang nak dibina. Saya tanya soalan sampai faham sepenuhnya.",
        },
    },
    {
        id: "02",
        title: {
            en: "DESIGN",
            my: "REKA",
        },
        description: {
            en: "Figma mockups you can click through. See every screen before I write any code. Changes are cheap here.",
            my: "Mockup Figma yang boleh diklik. Tengok setiap screen sebelum saya tulis kod. Perubahan murah di sini.",
        },
    },
    {
        id: "03",
        title: {
            en: "BUILD",
            my: "BINA",
        },
        description: {
            en: "I start coding. Weekly updates so you see progress. You test, give feedback, I iterate.",
            my: "Saya mula coding. Update mingguan supaya anda nampak progress. Anda test, bagi feedback, saya perbaiki.",
        },
    },
    {
        id: "04",
        title: {
            en: "DEPLOY",
            my: "LANCAR",
        },
        description: {
            en: "App Store submission, domain setup, hosting config. I handle the boring parts so you can celebrate the launch.",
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
