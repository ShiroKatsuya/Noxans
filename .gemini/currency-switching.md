# Currency Switching Implementation

## Summary
Implemented a comprehensive currency switching system that automatically changes all prices and monetary values based on the selected language:
- **English (en)**: Displays prices in **US Dollars ($)** 
- **Indonesian (id)**: Displays prices in **Indonesian Rupiah (Rp/IDR)**

## Exchange Rate
Using an approximate conversion rate of **1 USD = 15,700 IDR**

## Implementation Details

### 1. Core Currency Utilities (`lib/LanguageContext.tsx`)
Added two new functions to the LanguageContext:
- `formatCurrency(amount: number): string` - Formats currency based on current language
- `getCurrencySymbol(): string` - Returns currency symbol ($ or Rp)

### 2. Server-Side Utility (`lib/currency.ts`)
Created standalone currency utilities for server components:
- `formatCurrencyIDR(amount)` - Indonesian Rupiah formatting
- `formatCurrencyUSD(amount)` - US Dollar formatting with conversion
- `formatCurrency(amount, language)` - Generic formatter with language parameter

### 3. Updated Components

#### Client Components (using `useLanguage` hook):
1. **CheckoutForm.tsx** - All price displays in checkout process
2. **HomeClient.tsx** - Game prices in all sections (Popular, Mobile, Voucher, Local)
3. **RewardsClient.tsx** - Reward prices and point redemption values
4. **app/others/page.tsx** - Tournament prizes and reseller capital amounts

#### Translations Added:
Added complete translation strings for the Rewards page in both languages:
- Title, labels, button text, empty states
- All user-facing text now properly translated

### 4. Files Modified
- `lib/LanguageContext.tsx` - Added currency formatting functions
- `lib/translations.ts` - Added rewards section translations
- `lib/currency.ts` - **NEW FILE** - Server-side currency utilities
- `components/CheckoutForm.tsx` - Updated all currency displays
- `components/HomeClient.tsx` - Updated all price displays
- `components/RewardsClient.tsx` - Updated prices and added translations
- `app/others/page.tsx` - Updated tournament prizes and reseller info

## How It Works

### For Client Components:
```tsx
import { useLanguage } from '../lib/LanguageContext'

function MyComponent() {
    const { formatCurrency, t } = useLanguage()
    
    return <div>{formatCurrency(100000)}</div>
    // English: $6.37
    // Indonesian: Rp 100.000
}
```

### For Server Components:
```tsx
import { formatCurrency } from '@/lib/currency'

// Default IDR
formatCurrency(100000) // "Rp 100.000"

// Explicit USD
formatCurrency(100000, 'en') // "$6.37"
```

## Testing
To test the implementation:
1. **Switch Language**: Use the language selector in the navbar
2. **Check Pages**:
   - Home page - All game prices should change
   - Checkout page - Product prices, totals, and payment amounts
   - Rewards page - Reward prices and points
   - Others page - Tournament prizes

All currency values will automatically switch between USD ($) and IDR (Rp) based on the selected language.

## Notes
- The admin orders page (`app/admin/orders/page.tsx`) remains in IDR as it's an internal admin tool
- All prices are stored in the database as IDR amounts
- Conversion to USD happens dynamically on the client side
- The exchange rate is hardcoded and can be updated in `lib/LanguageContext.tsx` if needed
