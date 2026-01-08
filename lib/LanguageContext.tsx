'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { translations, Language } from './translations'

type LanguageContextType = {
    language: Language
    setLanguage: (lang: Language) => void
    t: typeof translations.id
    formatCurrency: (amount: number) => string
    getCurrencySymbol: () => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [language, setLanguage] = useState<Language>('id')

    // Load saved language from local storage on mount
    useEffect(() => {
        const saved = localStorage.getItem('Noxans-language') as Language
        if (saved && (saved === 'id' || saved === 'en')) {
            setLanguage(saved)
        }
    }, [])

    const handleSetLanguage = (lang: Language) => {
        setLanguage(lang)
        localStorage.setItem('Noxans-language', lang)
    }

    // Currency formatting functions
    const formatCurrency = (amount: number): string => {
        if (language === 'en') {
            // Convert IDR to USD (approximate rate: 1 USD = 15,700 IDR)
            const usdAmount = amount / 15700
            return `$${usdAmount.toFixed(2)}`
        } else {
            // Indonesian Rupiah
            return `Rp ${amount.toLocaleString('id-ID')}`
        }
    }

    const getCurrencySymbol = (): string => {
        return language === 'en' ? '$' : 'Rp'
    }

    return (
        <LanguageContext.Provider
            value={{
                language,
                setLanguage: handleSetLanguage,
                t: translations[language],
                formatCurrency,
                getCurrencySymbol
            }}
        >
            {children}
        </LanguageContext.Provider>
    )
}

export function useLanguage() {
    const context = useContext(LanguageContext)
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider')
    }
    return context
}
