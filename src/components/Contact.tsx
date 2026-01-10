import React, { useState, useCallback } from "react";
import { Mail, Paperclip, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "./ui/button";
import SectionHeader from "./SectionHeader";
import FadeIn from "./FadeIn";
import { submitContactForm } from "~/server/contact";
import AsciiFrame from "./AsciiFrame";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";

type FormErrors = {
    name?: string;
    email?: string;
    message?: string;
};

export default function Contact({ index }: { index?: string }) {
    const { language } = useLanguage();
    const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

    const [copied, setCopied] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [errors, setErrors] = useState<FormErrors>({});
    const [touched, setTouched] = useState<Record<string, boolean>>({});
    const email = "fwzfhmy@gmail.com";

    const validateField = useCallback((field: keyof typeof formData, value: string): string | undefined => {
        switch (field) {
            case "name":
                if (!value.trim()) return language === "en" ? "Name is required" : "Nama diperlukan";
                if (value.trim().length < 2) return language === "en" ? "Name must be at least 2 characters" : "Nama mestilah sekurang-kurangnya 2 aksara";
                return undefined;
            case "email":
                if (!value.trim()) return language === "en" ? "Email is required" : "Emel diperlukan";
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) return language === "en" ? "Please enter a valid email" : "Sila masukkan emel yang sah";
                return undefined;
            case "message":
                if (!value.trim()) return language === "en" ? "Message is required" : "Mesej diperlukan";
                if (value.trim().length < 10) return language === "en" ? "Message must be at least 10 characters" : "Mesej mestilah sekurang-kurangnya 10 aksara";
                return undefined;
            default:
                return undefined;
        }
    }, [language]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        // Validate on change if field has been touched
        if (touched[name]) {
            const error = validateField(name as keyof typeof formData, value);
            setErrors(prev => ({ ...prev, [name]: error }));
        }
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setTouched(prev => ({ ...prev, [name]: true }));
        const error = validateField(name as keyof typeof formData, value);
        setErrors(prev => ({ ...prev, [name]: error }));
    };

    const isFormValid = () => {
        return formData.name.trim().length >= 2 &&
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) &&
            formData.message.trim().length >= 10;
    };

    const handleCopy = async () => {
        await navigator.clipboard.writeText(email);
        setCopied(true);
        toast.success(t("toast.emailCopied"));
        setTimeout(() => setCopied(false), 2000);
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // Validate all fields
        const newErrors: FormErrors = {
            name: validateField("name", formData.name),
            email: validateField("email", formData.email),
            message: validateField("message", formData.message),
        };
        setErrors(newErrors);
        setTouched({ name: true, email: true, message: true });

        // Check if there are any errors
        if (Object.values(newErrors).some(error => error !== undefined)) {
            return;
        }

        setIsSubmitting(true);

        try {
            await submitContactForm({ data: formData });
            toast.success(t("toast.messageSent"));
            setFormData({ name: "", email: "", message: "" });
            setTouched({});
            setErrors({});
        } catch (error: unknown) {
            const errorMessage = error instanceof Error ? error.message : t("toast.messageError");
            toast.error(errorMessage);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact-me" className="py-32 px-6 lg:px-[20vw] bg-background">
            <SectionHeader
                title={t("section.contact")}
                ascii={`╔═════════╗\n║ CONTACT ║\n╚═════════╝`}
                index={index}
            />

            <AsciiFrame title="COMM_UPLINK">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start max-w-6xl mx-auto p-8">
                    {/* Left: Contact Info / ASCII Terminal UI */}
                    <FadeIn>
                        <div className="flex justify-center lg:justify-start pt-8">
                            <AsciiFrame
                                title="USER_UPLINK.v4"
                                className="w-[320px] sm:w-[380px] bg-background"
                            >
                                <div className="p-8 sm:p-10 font-mono space-y-8">
                                    <div className="space-y-2 border-b border-dashed border-foreground/20 pb-6">
                                        <h4 className="text-xl font-press-start tracking-tight uppercase">{t("contact.connect")}</h4>
                                        <div className="flex items-center gap-2">
                                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                            <p className="text-muted-foreground text-[8px] uppercase tracking-tighter">
                                                {t("contact.status")}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <div className="flex flex-col gap-2">
                                            <span className="text-[10px] text-muted-foreground uppercase">{t("contact.directAccess")}</span>
                                            <Button
                                                variant="ascii"
                                                onClick={handleCopy}
                                                className="group/btn w-full justify-start gap-4 text-[10px] px-4 py-6 hover-glitch"
                                            >
                                                {copied ? <Mail className="w-4 h-4 text-pink-500" /> : <Mail className="w-4 h-4" />}
                                                <span className="flex items-center">
                                                    <span className="mr-2 group-hover/btn:translate-x-1 group-active/btn:translate-x-1 transition-transform inline-block">{">>"}</span>
                                                    {copied ? t("contact.emailCopied") : t("contact.copyEmail")}
                                                    <span className="ml-1 w-2 h-4 bg-foreground animate-blink" />
                                                </span>
                                            </Button>
                                        </div>

                                        <div className="flex flex-col gap-2">
                                            <span className="text-[10px] text-muted-foreground uppercase">{t("contact.documentation")}</span>
                                            <Button
                                                variant="ascii"
                                                className="group/btn w-full justify-start gap-4 text-[10px] px-4 py-6 hover-glitch"
                                                asChild
                                            >
                                                <a href="/Resume Fawwaz Fahmi - latest August 2023.pdf" target="_blank" rel="noopener noreferrer">
                                                    <Paperclip className="w-4 h-4" />
                                                    <span className="flex items-center">
                                                        <span className="mr-2 group-hover/btn:translate-x-1 group-active/btn:translate-x-1 transition-transform inline-block">{">>"}</span>
                                                        {t("contact.viewResume")}
                                                        <span className="ml-1 w-2 h-4 bg-foreground animate-blink opacity-50" />
                                                    </span>
                                                </a>
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="pt-8 border-t border-dashed border-foreground/20 text-center space-y-3">
                                        <div className="font-mono text-[8px] text-muted-foreground/40 leading-tight flex flex-col gap-1">
                                            <span>{t("contact.deviceId")}</span>
                                            <span>{t("contact.location")}</span>
                                        </div>
                                        <div className="font-press-start text-[6px] text-pink-500/40 animate-pulse">
                                            {t("contact.waiting")}
                                        </div>
                                    </div>
                                </div>
                            </AsciiFrame>
                        </div>
                    </FadeIn>

                    {/* Right: Modern Form */}
                    <FadeIn delay={200}>
                        <div className="space-y-8 font-mono">
                            <div className="space-y-2">
                                <h4 className="text-xl font-press-start text-pink-500 uppercase tracking-tighter">
                                    {t("contact.sendMessage")}
                                </h4>
                                <div className="h-0.5 w-full bg-pink-500/20" />
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] text-muted-foreground uppercase tracking-widest">{t("contact.name")}</label>
                                        <input
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            placeholder={t("contact.namePlaceholder")}
                                            className={`w-full bg-background border-2 p-4 outline-none transition-all duration-[250ms] text-sm ${
                                                errors.name && touched.name
                                                    ? "border-red-500 focus:border-red-500"
                                                    : "border-border focus:border-pink-500"
                                            }`}
                                        />
                                        {errors.name && touched.name && (
                                            <p className="text-red-500 text-[10px] font-mono">{">>"} {errors.name}</p>
                                        )}
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] text-muted-foreground uppercase tracking-widest">{t("contact.email")}</label>
                                        <input
                                            name="email"
                                            type="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            placeholder={t("contact.emailPlaceholder")}
                                            className={`w-full bg-background border-2 p-4 outline-none transition-all duration-[250ms] text-sm ${
                                                errors.email && touched.email
                                                    ? "border-red-500 focus:border-red-500"
                                                    : "border-border focus:border-pink-500"
                                            }`}
                                        />
                                        {errors.email && touched.email && (
                                            <p className="text-red-500 text-[10px] font-mono">{">>"} {errors.email}</p>
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] text-muted-foreground uppercase tracking-widest">{t("contact.message")}</label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        rows={6}
                                        placeholder={t("contact.messagePlaceholder")}
                                        className={`w-full bg-background border-2 p-4 outline-none transition-all duration-[250ms] text-sm resize-none ${
                                            errors.message && touched.message
                                                ? "border-red-500 focus:border-red-500"
                                                : "border-border focus:border-pink-500"
                                        }`}
                                    />
                                    {errors.message && touched.message && (
                                        <p className="text-red-500 text-[10px] font-mono">{">>"} {errors.message}</p>
                                    )}
                                </div>

                                <Button
                                    type="submit"
                                    variant="ascii"
                                    disabled={isSubmitting || !isFormValid()}
                                    className="group/btn w-full sm:w-auto px-8 py-6 hover-glitch disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <span className="mr-2">{">>"}</span>
                                            {t("contact.transmitting")}
                                        </>
                                    ) : (
                                        <>
                                            <span className="mr-2 group-hover/btn:translate-x-1 group-active/btn:translate-x-1 transition-transform inline-block">{">>"}</span>
                                            {t("contact.submit")} <Send className="w-4 h-4 ml-2" />
                                        </>
                                    )}
                                </Button>
                            </form>

                            <div className="mt-12 p-6 border border-dashed border-border rounded-xl bg-foreground/5">
                                <div className="font-mono text-[10px] text-muted-foreground/60 leading-relaxed">
                                    {`[ LOG: ${new Date().toISOString()} ]`}
                                    <br />
                                    {language === "en"
                                        ? `[ INFO: Messages are delivered via Resend_API_v1.0 ]`
                                        : `[ INFO: Mesej dihantar melalui Resend_API_v1.0 ]`}
                                    <br />
                                    {language === "en"
                                        ? `[ INFO: Secure encryption: AES-256 enabled ]`
                                        : `[ INFO: Enkripsi selamat: AES-256 diaktifkan ]`}
                                </div>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </AsciiFrame>
        </section>
    );
}
