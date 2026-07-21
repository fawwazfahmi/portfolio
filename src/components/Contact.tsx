import React, { useState, useCallback } from "react";
import { Send } from "lucide-react";
import { toast } from "sonner";
import FadeIn from "./FadeIn";
import { submitContactForm } from "~/server/contact";
import { email as contactEmail } from "~/lib/constants";
import { useLanguage } from "~/context/LanguageContext";
import { getTranslation } from "~/lib/translations";

type FormErrors = {
    name?: string;
    email?: string;
    message?: string;
};

const fieldClass = (hasError: boolean) =>
    [
        "w-full rounded-[7px] border bg-transparent px-4 py-3 font-mono text-sm text-paper",
        "placeholder:text-[#6b675d] outline-none transition-colors",
        hasError ? "border-[#a45b4e] focus:border-[#a45b4e]" : "border-[#3a3934] focus:border-accent-light",
    ].join(" ");

export default function Contact({ index }: { index?: string }) {
    const { language } = useLanguage();
    const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [errors, setErrors] = useState<FormErrors>({});
    const [touched, setTouched] = useState<Record<string, boolean>>({});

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

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const newErrors: FormErrors = {
            name: validateField("name", formData.name),
            email: validateField("email", formData.email),
            message: validateField("message", formData.message),
        };
        setErrors(newErrors);
        setTouched({ name: true, email: true, message: true });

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
        <section id="contact-me" className="mx-auto max-w-[1120px] px-[22px] pt-13 pb-8 nav:px-10 nav:pt-[88px] nav:pb-10">
            <FadeIn>
                <div className="relative overflow-hidden rounded-2xl border border-line bg-ink px-[26px] py-10 text-paper nav:px-12 nav:py-14">
                    {/* Subtle dot grid in the top-right corner. */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:22px_22px]"
                        style={{
                            WebkitMaskImage: "radial-gradient(120% 120% at 100% 0%, #000, transparent 70%)",
                            maskImage: "radial-gradient(120% 120% at 100% 0%, #000, transparent 70%)",
                        }}
                    />

                    <div className="relative">
                        <p className="font-mono text-xs tracking-[0.14em] text-accent-light">
                            {index ? `[ ${index} ] ` : ""}
                            {t("contact.eyebrow")}
                        </p>

                        <h2
                            className="mt-4 max-w-[660px] font-display text-[32px] font-semibold leading-[1.05] tracking-[-0.02em] nav:text-[52px]"
                            style={{ textWrap: "balance" } as React.CSSProperties}
                        >
                            {t("contact.headline")}
                        </h2>

                        <p className="mt-[22px] max-w-[540px] font-mono text-[15px] leading-[1.7] text-[#b7b2a7]">
                            {t("contact.body")}
                        </p>

                        <div className="mt-[34px] flex flex-wrap gap-3.5">
                            <a
                                href={`mailto:${contactEmail}`}
                                className="inline-flex items-center gap-2 rounded-[7px] bg-accent px-[26px] py-[15px] font-mono text-[13px] font-semibold tracking-[0.06em] text-[#06170e] no-underline transition-colors hover:bg-accent-light"
                            >
                                {">> "}
                                {t("contact.emailMe")}
                            </a>
                            <a
                                href="/Resume Fawwaz Fahmi - latest August 2023.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-[7px] border border-[#3a3934] px-[26px] py-[15px] font-mono text-[13px] tracking-[0.06em] text-paper no-underline transition-colors hover:bg-[#26251f]"
                            >
                                {">> "}
                                {t("contact.viewResume")}
                            </a>
                        </div>

                        {/* The prototype stops at the two buttons; the live site
                            keeps its working contact form, restyled for the panel. */}
                        <form onSubmit={handleSubmit} className="mt-12 max-w-[640px] border-t border-[#2f2e28] pt-10">
                            <h3 className="font-mono text-xs tracking-[0.14em] text-accent-light">
                                {t("contact.sendMessage")}
                            </h3>

                            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                                <div>
                                    <label
                                        htmlFor="contact-name"
                                        className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8f8a7e]"
                                    >
                                        {t("contact.name")}
                                    </label>
                                    <input
                                        id="contact-name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        placeholder={t("contact.namePlaceholder")}
                                        aria-invalid={Boolean(errors.name && touched.name)}
                                        className={`mt-2 ${fieldClass(Boolean(errors.name && touched.name))}`}
                                    />
                                    {errors.name && touched.name && (
                                        <p className="mt-1.5 font-mono text-[11px] text-[#d99286]">{">> "}{errors.name}</p>
                                    )}
                                </div>

                                <div>
                                    <label
                                        htmlFor="contact-email"
                                        className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8f8a7e]"
                                    >
                                        {t("contact.email")}
                                    </label>
                                    <input
                                        id="contact-email"
                                        name="email"
                                        type="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        placeholder={t("contact.emailPlaceholder")}
                                        aria-invalid={Boolean(errors.email && touched.email)}
                                        className={`mt-2 ${fieldClass(Boolean(errors.email && touched.email))}`}
                                    />
                                    {errors.email && touched.email && (
                                        <p className="mt-1.5 font-mono text-[11px] text-[#d99286]">{">> "}{errors.email}</p>
                                    )}
                                </div>
                            </div>

                            <div className="mt-5">
                                <label
                                    htmlFor="contact-message"
                                    className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8f8a7e]"
                                >
                                    {t("contact.message")}
                                </label>
                                <textarea
                                    id="contact-message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    rows={5}
                                    placeholder={t("contact.messagePlaceholder")}
                                    aria-invalid={Boolean(errors.message && touched.message)}
                                    className={`mt-2 resize-none ${fieldClass(Boolean(errors.message && touched.message))}`}
                                />
                                {errors.message && touched.message && (
                                    <p className="mt-1.5 font-mono text-[11px] text-[#d99286]">{">> "}{errors.message}</p>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting || !isFormValid()}
                                className="mt-6 inline-flex items-center gap-2 rounded-[7px] bg-accent px-[26px] py-[13px] font-mono text-[13px] font-semibold tracking-[0.06em] text-[#06170e] transition-colors hover:bg-accent-light disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {isSubmitting ? (
                                    <>{">> "}{t("contact.transmitting")}</>
                                ) : (
                                    <>
                                        {">> "}
                                        {t("contact.submit")}
                                        <Send className="h-4 w-4" aria-hidden="true" />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </FadeIn>
        </section>
    );
}
