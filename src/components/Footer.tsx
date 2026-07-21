import { Link } from "@tanstack/react-router";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";
import { email as contactEmail } from "~/lib/constants";
import { ChevronRight, Linkedin, Mail } from "lucide-react";
import { SiGithub, SiInstagram } from "@icons-pack/react-simple-icons";

/**
 * Prototype sitemap — same-page anchors — plus a real /projects route link so
 * that page stays discoverable now that it is out of the header.
 */
const footerLinks = [
    { labelKey: "nav.about", hash: "about" },
    { labelKey: "nav.work", hash: "work" },
    { labelKey: "nav.stack", hash: "stack" },
    { labelKey: "nav.faq", hash: "faq" },
] as const;

const socials = [
    { label: "LinkedIn", href: "https://linkedin.com/in/fwzfhmy", Icon: Linkedin },
    { label: "GitHub", href: "https://github.com/fawwazfahmi", Icon: SiGithub },
    { label: "Instagram", href: "https://instagram.com/wxziee", Icon: SiInstagram },
] as const;

export default function Footer() {
    const { language } = useLanguage();
    const t = (key: string) => getTranslation(language, key as any);

    return (
        <footer className="w-full border-t border-line bg-band">
            {/* Dashed machine-status strip */}
            <div className="border-b border-dashed border-line-strong px-5 py-3 text-center font-mono text-[11px] tracking-[0.08em] text-muted-2">
                {t("footer.status")}
            </div>

            <div className="mx-auto max-w-[1120px] px-[22px] pt-12 pb-[22px] nav:px-10">
                <div className="grid grid-cols-1 gap-10 nav:grid-cols-[1.4fr_1fr_1fr]">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2.5">
                            <span
                                aria-hidden="true"
                                className="blink-dot h-2 w-2 rounded-full bg-accent shadow-[0_0_8px_rgba(63,125,90,0.7)]"
                            />
                            <span className="font-term text-[17px] font-bold text-ink">
                                wazfahmi<span className="text-accent">.</span>
                            </span>
                        </div>

                        <p className="mt-4 max-w-[300px] font-mono text-[13px] leading-[1.7] text-muted">
                            {t("footer.blurb")}
                        </p>

                        <Link
                            to="/"
                            hash="contact-me"
                            className="mt-[18px] inline-flex items-center gap-2 font-mono text-xs text-accent no-underline hover:text-accent-dark"
                        >
                            <ChevronRight className="h-3 w-3" aria-hidden="true" />
                            {t("footer.availableCta")}
                        </Link>
                    </div>

                    {/* Sitemap */}
                    <nav aria-label="Footer">
                        <h2 className="font-mono text-[11px] tracking-[0.14em] text-muted-2">
                            {t("footer.sitemap")}
                        </h2>
                        <ul className="mt-4 flex flex-col gap-[11px] font-mono text-[13px]">
                            {footerLinks.map(({ labelKey, hash }) => (
                                <li key={hash}>
                                    <Link
                                        to="/"
                                        hash={hash}
                                        className="text-muted no-underline transition-colors hover:text-ink"
                                    >
                                        {t(labelKey).toLowerCase()}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link
                                    to="/projects"
                                    className="text-muted no-underline transition-colors hover:text-ink"
                                >
                                    {t("nav.projects").toLowerCase()}
                                </Link>
                            </li>
                        </ul>
                    </nav>

                    {/* Elsewhere */}
                    <div>
                        <h2 className="font-mono text-[11px] tracking-[0.14em] text-muted-2">
                            {t("footer.elsewhere")}
                        </h2>
                        <ul className="mt-4 flex flex-col gap-[11px] font-mono text-[13px]">
                            {socials.map(({ label, href, Icon }) => (
                                <li key={label}>
                                    <a
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2.5 text-muted no-underline transition-colors hover:text-ink"
                                    >
                                        <Icon size={16} className="text-accent" aria-hidden="true" />
                                        {label}
                                    </a>
                                </li>
                            ))}
                            <li>
                                <a
                                    href={`mailto:${contactEmail}`}
                                    className="inline-flex items-center gap-2.5 text-muted no-underline transition-colors hover:text-ink"
                                >
                                    <Mail size={16} className="text-accent" aria-hidden="true" />
                                    Email
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-10 flex flex-col flex-wrap items-start gap-2.5 border-t border-line pt-5 nav:flex-row nav:items-center nav:gap-4">
                    <span className="font-mono text-xs text-muted-2">
                        © {new Date().getFullYear()} Fawwaz Fahmi. {t("footer.copyright")}
                    </span>
                    <Link to="/privacy" className="font-mono text-xs text-muted-2 no-underline hover:text-ink">
                        {t("footer.privacy")}
                    </Link>
                    <span className="font-mono text-[11px] tracking-[0.06em] text-muted-3 nav:ml-auto">
                        {t("footer.builtIn")}
                    </span>
                </div>
            </div>
        </footer>
    );
}
