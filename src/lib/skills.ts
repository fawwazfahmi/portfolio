import { Language } from "./translations";

export type Skill = {
    name: string;
    level: number; // 0-100
    icon?: string;
};

export type SkillCategory = {
    category: { en: string; my: string };
    skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
    {
        category: {
            en: "Frontend",
            my: "Frontend",
        },
        skills: [
            { name: "React / Next.js", level: 95 },
            { name: "TypeScript", level: 90 },
            { name: "Tailwind CSS", level: 95 },
            { name: "TanStack Start", level: 85 },
        ],
    },
    {
        category: {
            en: "Mobile",
            my: "Mudah Alih",
        },
        skills: [
            { name: "Flutter", level: 90 },
            { name: "React Native", level: 80 },
            { name: "Firebase", level: 85 },
        ],
    },
    {
        category: {
            en: "Backend & Tools",
            my: "Backend & Alat",
        },
        skills: [
            { name: "Node.js", level: 85 },
            { name: "Laravel", level: 80 },
            { name: "Docker", level: 75 },
            { name: "Git / GitHub", level: 90 },
        ],
    },
];

// Helper to get localized skill category
export function getLocalizedSkillCategory(category: SkillCategory, language: Language) {
    return {
        category: category.category[language],
        skills: category.skills,
    };
}
