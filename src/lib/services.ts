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
            en: "Custom websites and web apps. Dashboards, admin panels, customer portals. Fast, reliable, easy to update.",
            my: "Laman web dan aplikasi web khas. Dashboard, panel admin, portal pelanggan. Laju, stabil, senang dikemas kini.",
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
            en: "One-page sites that load fast. Perfect for product launches, promos, and first impressions.",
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
            en: "Apps for iPhone and Android. One codebase, both platforms. From booking systems to scheduling tools.",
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
            en: "Connect your app to payment gateways, databases, or any third-party service your business uses.",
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
