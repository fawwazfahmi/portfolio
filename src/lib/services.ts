import { AppWindow, Layout, Smartphone, Plug, LucideIcon } from "lucide-react";
import { Language } from "./translations";

export type Service = {
    id: string;
    title: { en: string; my: string };
    description: { en: string; my: string };
    icon: LucideIcon;
};

export const services: Service[] = [
    {
        id: "web-apps",
        title: {
            en: "Web Apps",
            my: "Aplikasi Web",
        },
        description: {
            en: "Custom dashboards, admin panels, and customer portals built with React and Next.js. Fast, reliable, and easy to update long after launch.",
            my: "Dashboard khas, panel admin, dan portal pelanggan dibina dengan React dan Next.js. Laju, stabil, dan senang dikemas kini lama selepas dilancarkan.",
        },
        icon: AppWindow,
    },
    {
        id: "landing-pages",
        title: {
            en: "Landing Pages",
            my: "Laman Utama",
        },
        description: {
            en: "One-page sites that load fast and convert. Built for product launches, promos, and strong first impressions.",
            my: "Laman satu halaman yang load laju. Sesuai untuk pelancaran produk, promosi, dan first impression.",
        },
        icon: Layout,
    },
    {
        id: "mobile-apps",
        title: {
            en: "Mobile Apps",
            my: "Aplikasi Telefon",
        },
        description: {
            en: "Native-quality iOS and Android apps from one Flutter codebase. Booking systems, scheduling tools, anything your customers keep in their pocket.",
            my: "Aplikasi untuk iPhone dan Android. Satu kod, dua platform. Dari sistem tempahan hingga alat penjadualan.",
        },
        icon: Smartphone,
    },
    {
        id: "custom-integrations",
        title: {
            en: "System Integrations",
            my: "Integrasi Sistem",
        },
        description: {
            en: "Wire your app to payment gateways, databases, or any third-party service your business already depends on.",
            my: "Sambungkan aplikasi anda ke payment gateway, database, atau mana-mana servis yang perniagaan anda guna.",
        },
        icon: Plug,
    },
];

// Helper to get localized service
export function getLocalizedService(service: Service, language: Language) {
    return {
        title: service.title[language],
        description: service.description[language],
        icon: service.icon,
    };
}
