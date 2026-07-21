"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

type Language = "en" | "my";

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = "portfolio-language";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [language, setLanguageState] = useState<Language>("en");
    const [mounted, setMounted] = useState(false);

    // The language toggle is currently not surfaced anywhere in the UI, so
    // English is the effective default and we do NOT restore a stored choice —
    // otherwise a visitor who once picked MY would be stuck with no way back.
    // Re-enable the block below when the toggle returns to the header.
    useEffect(() => {
        setMounted(true);
        // const stored = localStorage.getItem(STORAGE_KEY) as Language | null;
        // if (stored === "en" || stored === "my") setLanguageState(stored);
    }, []);

    const setLanguage = useCallback((lang: Language) => {
        setLanguageState(lang);
        localStorage.setItem(STORAGE_KEY, lang);
    }, []);

    const toggleLanguage = useCallback(() => {
        const newLang = language === "en" ? "my" : "en";
        setLanguage(newLang);
    }, [language, setLanguage]);

    // Prevent hydration mismatch
    if (!mounted) {
        return (
            <LanguageContext.Provider value={{ language: "en", setLanguage, toggleLanguage }}>
                {children}
            </LanguageContext.Provider>
        );
    }

    return (
        <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error("useLanguage must be used within a LanguageProvider");
    }
    return context;
}
