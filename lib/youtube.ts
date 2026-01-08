interface YouTubeVideo {
    id: string
    title: string
    description: string
    thumbnail: string
    channelTitle: string
    duration: string
    viewCount: string
    videoUrl: string
    language?: string // 'id' for Indonesian, 'en' for English
}

interface YouTubeAPIResponse {
    items: Array<{
        id: string
        snippet: {
            title: string
            description: string
            channelTitle: string
            thumbnails: {
                medium: { url: string }
                high: { url: string }
            }
        }
        contentDetails: {
            duration: string
        }
        statistics: {
            viewCount: string
        }
    }>
}

// Convert ISO 8601 duration to readable format (e.g., "PT10M23S" -> "10:23")
function parseDuration(duration: string): string {
    const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/)
    if (!match) return '0:00'

    const hours = match[1] ? parseInt(match[1]) : 0
    const minutes = match[2] ? parseInt(match[2]) : 0
    const seconds = match[3] ? parseInt(match[3]) : 0

    if (hours > 0) {
        return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
    }
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

// Format view count to readable format (e.g., "1234567" -> "1.2M views")
function formatViewCount(viewCount: string): string {
    const count = parseInt(viewCount)
    if (count >= 1000000) {
        return `${(count / 1000000).toFixed(1)}M views`
    } else if (count >= 1000) {
        return `${(count / 1000).toFixed(1)}K views`
    }
    return `${count} views`
}

export async function fetchPopularGamingVideos(maxResults: number = 10, language: 'id' | 'en' = 'id'): Promise<YouTubeVideo[]> {
    const apiKey = process.env.YOUTUBE_API_KEY

    if (!apiKey) {
        console.warn('YouTube API key not found, using fallback data')
        return getFallbackVideos(language)
    }

    try {
        const url = new URL('https://www.googleapis.com/youtube/v3/videos')
        url.searchParams.append('part', 'snippet,contentDetails,statistics')
        url.searchParams.append('chart', 'mostPopular')
        url.searchParams.append('videoCategoryId', '20') // Gaming category
        // Use ID for Indonesian, US for English (overseas content)
        url.searchParams.append('regionCode', language === 'id' ? 'ID' : 'US')
        url.searchParams.append('maxResults', maxResults.toString())
        url.searchParams.append('key', apiKey)

        const response = await fetch(url.toString())

        if (!response.ok) {
            throw new Error(`YouTube API error: ${response.status} ${response.statusText}`)
        }

        const data: YouTubeAPIResponse = await response.json()

        return data.items.map(item => ({
            id: item.id,
            title: item.snippet.title,
            description: item.snippet.description.slice(0, 200), // Truncate description
            thumbnail: item.snippet.thumbnails.high?.url || item.snippet.thumbnails.medium.url,
            channelTitle: item.snippet.channelTitle,
            duration: parseDuration(item.contentDetails.duration),
            viewCount: formatViewCount(item.statistics.viewCount),
            videoUrl: `https://www.youtube.com/watch?v=${item.id}`,
            language
        }))
    } catch (error) {
        console.error('Error fetching YouTube videos:', error)
        return getFallbackVideos(language)
    }
}

// Fallback data in case API fails or key is missing
function getFallbackVideos(language: 'id' | 'en' = 'id'): YouTubeVideo[] {
    return [
        {
            id: 'dQw4w9WgXcQ',
            title: 'Genshin Impact Version 5.3 Update - New Character Gameplay',
            description: 'Check out the latest character gameplay from Genshin Impact',
            thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg',
            channelTitle: 'Genshin Impact Official',
            duration: '10:23',
            viewCount: '1.2M views',
            videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
            language
        },
        {
            id: 'jNQXAC9IVRw',
            title: 'Mobile Legends: Bang Bang - New Hero Spotlight',
            description: 'Discover the newest hero in Mobile Legends',
            thumbnail: 'https://img.youtube.com/vi/jNQXAC9IVRw/mqdefault.jpg',
            channelTitle: 'Mobile Legends: Bang Bang',
            duration: '8:45',
            viewCount: '850K views',
            videoUrl: 'https://www.youtube.com/watch?v=jNQXAC9IVRw',
            language
        },
        {
            id: '9bZkp7q19f0',
            title: 'Free Fire - New Gun Review & Tips',
            description: 'Master the new weapon in Free Fire with these pro tips',
            thumbnail: 'https://img.youtube.com/vi/9bZkp7q19f0/mqdefault.jpg',
            channelTitle: 'Free Fire Official',
            duration: '12:15',
            viewCount: '2.1M views',
            videoUrl: 'https://www.youtube.com/watch?v=9bZkp7q19f0',
            language
        },
        {
            id: 'kJQP7kiw5Fk',
            title: 'PUBG Mobile - Season 25 Battle Pass Overview',
            description: 'Everything you need to know about the new season',
            thumbnail: 'https://img.youtube.com/vi/kJQP7kiw5Fk/mqdefault.jpg',
            channelTitle: 'PUBG Mobile',
            duration: '15:30',
            viewCount: '1.5M views',
            videoUrl: 'https://www.youtube.com/watch?v=kJQP7kiw5Fk',
            language
        },
        {
            id: 'y6120QOlsfU',
            title: 'Valorant - Pro Player Highlights & Best Plays',
            description: 'Watch the most insane plays from professional Valorant matches',
            thumbnail: 'https://img.youtube.com/vi/y6120QOlsfU/mqdefault.jpg',
            channelTitle: 'Valorant Esports',
            duration: '18:42',
            viewCount: '3.2M views',
            videoUrl: 'https://www.youtube.com/watch?v=y6120QOlsfU',
            language
        },
        {
            id: 'fJ9rUzIMcZQ',
            title: 'Call of Duty Mobile - Tournament Finals Live',
            description: 'The biggest COD Mobile tournament of the year',
            thumbnail: 'https://img.youtube.com/vi/fJ9rUzIMcZQ/mqdefault.jpg',
            channelTitle: 'Call of Duty: Mobile',
            duration: '45:20',
            viewCount: '950K views',
            videoUrl: 'https://www.youtube.com/watch?v=fJ9rUzIMcZQ',
            language
        },
        {
            id: 'dQw4w9WgXcQ',
            title: 'Honkai: Star Rail - New Event Guide',
            description: 'Complete guide for the latest limited-time event',
            thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg',
            channelTitle: 'Honkai: Star Rail',
            duration: '14:55',
            viewCount: '680K views',
            videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
            language
        },
        {
            id: 'L_jWHffIx5E',
            title: 'League of Legends: Wild Rift - Patch Notes Analysis',
            description: 'Breaking down all the changes in the latest patch',
            thumbnail: 'https://img.youtube.com/vi/L_jWHffIx5E/mqdefault.jpg',
            channelTitle: 'Wild Rift Official',
            duration: '11:08',
            viewCount: '1.8M views',
            videoUrl: 'https://www.youtube.com/watch?v=L_jWHffIx5E',
            language
        }
    ]
}
