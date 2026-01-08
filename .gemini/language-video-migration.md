# Language-Aware Video Updates - Migration Guide

## Overview
This update adds language-aware video filtering to "My Promotions and Recommendations". Indonesian videos are shown when the language is set to Indonesian, and English/overseas videos are shown when set to English.

## Changes Made

### 1. YouTube API Enhancement (`lib/youtube.ts`)
- Added `language` parameter to `fetchPopularGamingVideos()` 
- Uses `regionCode: 'ID'` for Indonesian videos
- Uses `regionCode: 'US'` for English/overseas videos  
- Stores language field in returned video data

### 2. Database Schema Update (`prisma/schema.prisma`)
- Added `language` field to `Promo` model
- Default value is `"id"` for Indonesian

### 3. Seed Script Update (`prisma/seed.ts`)
- Now fetches **both** Indonesian and English videos
- Stores 8 videos per language (16 total)
- Each video is tagged with its language

### 4. Frontend Updates
- **PromoClient Component**: New client component that filters promos by current language
- **Promo Page**: Updated to use PromoClient for language-aware filtering
- **HomeClient**: Updated to filter "Video Pilihan Kami" section by language

## Migration Steps

**IMPORTANT**: You must complete these steps for the changes to work:

### Step 1: Stop the Development Server
```powershell
# Press Ctrl+C in the terminal running npm run dev
```

### Step 2: Apply Database Migration
```powershell
cd C:\unipin
npx prisma db push
```

### Step 3: Re-seed the Database with Both Languages
```powershell
npx prisma db seed
```

This will:
- Fetch 8 Indonesian gaming videos (using region ID)
- Fetch 8 English/overseas gaming videos (using region US)
- Store all 16 videos with their respective language tags

### Step 4: Restart Development Server
```powershell
npm run dev
```

## How It Works

### Language Selection
When users change the language in the navbar:
- **Indonesian (id)**: Shows only videos with `language = 'id'` (Indonesian gaming content)
- **English (en)**: Shows only videos with `language = 'en'` (Overseas/international gaming content)

### Affected Pages
1. **Homepage** (`/`): "Video Pilihan Kami" section filters promos by language
2. **Promo Page** (`/promo`): All video listings filter by language
3. Both pages update automatically when language is changed

### Video Sources
- **Indonesian Videos**: Popular gaming videos from YouTube Indonesia (region: ID)
- **English Videos**: Popular gaming videos from YouTube US (region: US)

## Verification

After migration, test the feature:

1. Visit the homepage
2. Check the "Video Pilihan Kami" section - should show Indonesian videos
3. Switch language to English using the language selector in navbar
4. Videos should automatically change to English/overseas content
5. Visit `/promo` page and verify filtering works there too
6. Switch back to Indonesian and confirm Indonesian videos appear

## Notes

- The YouTube API will fetch fresh videos each time you run `npx prisma db seed`
- If the API key is missing, fallback videos will be used (they'll still be tagged with the correct language)
- The system stores both languages in the database, filtering happens on the client side based on user's language preference
