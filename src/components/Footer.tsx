import { Link } from "@tanstack/react-router";
import { Separator } from "./ui/separator";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";
import { ToggleGroup } from "./ToggleButtons";
import { Linkedin } from "lucide-react";
import { SiGithub, SiInstagram } from "@icons-pack/react-simple-icons";

const footerLinks = [
    { labelKey: "nav.home", to: "/" },
    { labelKey: "nav.about", to: "/about" },
    { labelKey: "nav.projects", to: "/projects" },
    { labelKey: "nav.blog", to: "/blog" },
    { labelKey: "nav.uses", to: "/uses" },
] as const;

export default function Footer() {
    const { language } = useLanguage();
    const t = (key: string) => getTranslation(language, key as any);

    return (
        <footer className="w-full bg-zinc-800 pt-16 pb-8 border-t border-zinc-700 mt-32">
            <div className="max-w-screen-xl mx-auto px-6">
                {/* ASCII Decorative Divider */}
                <div className="flex flex-col items-center mb-12 select-none pointer-events-none opacity-40">
                    <div className="font-mono text-[10px] leading-tight text-center text-zinc-500">
                        {`╔═══════════════════════════════════════════════════════════════════════════╗`}
                        <br />
                        {`║     < FWZ.Portfolio / System.Status: Running / Environment: Modern >      ║`}
                        <br />
                        {`╚═══════════════════════════════════════════════════════════════════════════╝`}
                    </div>
                </div>

                <div className="flex flex-col items-center">
                    {/* Logo */}
                    <Link to="/" className="group mb-8">
                        <div className="font-press-start text-xl text-zinc-100 font-bold hover:scale-105 transition-transform">
                            {"<FWZ/>"}
                        </div>
                    </Link>

                    {/* Links */}
                    <ul className="flex flex-wrap justify-center items-center gap-6 mb-8">
                        {footerLinks.map(({ labelKey, to }) => (
                            <li key={labelKey}>
                                <Link
                                    to={to}
                                    className="font-press-start text-[10px] tracking-tight text-zinc-400 hover:text-pink-500 active:text-pink-500 transition-colors duration-[250ms] relative group"
                                >
                                    {`[ ${t(labelKey).toUpperCase()} ]`}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {/* Toggles */}
                    <div className="flex justify-center mb-8">
                        <ToggleGroup />
                    </div>

                    <Separator className="bg-zinc-700 mb-8" />

                    {/* Bottom Bar */}
                    <div className="w-full flex flex-col sm:flex-row justify-between items-center gap-6">
                        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
                            <p className="text-zinc-400 font-mono text-sm">
                                &copy; {new Date().getFullYear()} <span className="font-bold text-zinc-100">Fawwaz Fahmi</span>. {t("footer.copyright")}
                            </p>
                            <Link
                                to="/privacy"
                                className="text-zinc-500 font-mono text-xs hover:text-pink-500 active:text-pink-500 transition-colors"
                            >
                                Privacy Policy
                            </Link>
                        </div>

                        <div className="flex items-center gap-4">
                            <a
                                href="https://linkedin.com/in/fwzfhmy"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-zinc-400 hover:text-pink-500 active:text-pink-500 transition-colors duration-[250ms]"
                            >
                                <Linkedin size={20} />
                            </a>
                            <a
                                href="https://github.com/fawwazfahmi"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-zinc-400 hover:text-pink-500 active:text-pink-500 transition-colors duration-[250ms]"
                            >
                                <SiGithub size={20} />
                            </a>
                            <a
                                href="https://instagram.com/wxziee"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-zinc-400 hover:text-pink-500 active:text-pink-500 transition-colors duration-[250ms]"
                            >
                                <SiInstagram size={20} />
                            </a>
                        </div>
                    </div>

                    <div className="mt-8 text-center text-[10px] font-mono text-zinc-600">
                        [ LOG: CONNECTION_STABLE | FRAMEWORK: TANSTACK_START | STYLE: ASCII_FLAIR ]
                    </div>
                </div>
            </div>
        </footer>
    );
}
