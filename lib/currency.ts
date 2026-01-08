// Currency formatting utilities
// Default currency is IDR for server-side components

export function formatCurrencyIDR(amount: number): string {
    return `Rp ${amount.toLocaleString('id-ID')}`
}

export function formatCurrencyUSD(amount: number): string {
    // Convert IDR to USD (approximate rate: 1 USD = 15,700 IDR)
    const usdAmount = amount / 15700
    return `$${usdAmount.toFixed(2)}`
}

export function formatCurrency(amount: number, language: 'id' | 'en' = 'id'): string {
    return language === 'en' ? formatCurrencyUSD(amount) : formatCurrencyIDR(amount)
}
