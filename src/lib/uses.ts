import { Language } from "./translations";

export type UseCategory = {
    title: { en: string; my: string };
    items: string[];
};

export const usesData: UseCategory[] = [
    {
        title: {
            en: "HARDWARE",
            my: "PERKAKASAN",
        },
        items: [
            "Mac Mini M4 (16GB RAM, 1TB SSD)",
            "Custom PC: Ryzen 5 7500F, GTX 1660Ti, 16GB Kingston Fury RGB RAM",
            "MSI B650M Motherboard, Gigabyte P650B PSU",
            "Zowie XL2546K (Main Monitor)",
            "VXE R1 Pro Max Mouse",
            "Razer Viper Mini (Backup)",
            "Keychron Q1 75% Mechanical Keyboard",
            "Brain (Most Important)",
        ],
    },
    {
        title: {
            en: "DEV_TOOLS",
            my: "ALAT_PEMBANGUNAN",
        },
        items: [
            "VS Code",
            "iTerm2",
            "Android Studio",
            "Postman",
            "Figma",
        ],
    },
    {
        title: {
            en: "CORE_STACK",
            my: "TERAS_TEKNOLOGI",
        },
        items: [
            "Next.js / TanStack Start",
            "Flutter",
            "PHP / Laravel",
            "JavaScript / HTML / CSS",
            "Firebase",
            "Tailwind CSS",
        ],
    },
];

// Helper to get localized uses category
export function getLocalizedUsesCategory(category: UseCategory, language: Language) {
    return {
        title: category.title[language],
        items: category.items,
    };
}
