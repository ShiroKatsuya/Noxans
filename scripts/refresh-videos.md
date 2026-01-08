# YouTube Videos Daily Refresh Script

This script refreshes the gaming videos in the promos section by re-running the database seed.

## For Windows (PowerShell)

Create a scheduled task to run this daily:

```powershell
# Navigate to project directory
cd C:\Noxans

# Run the seed command
npx prisma db seed
```

### Setting up Windows Task Scheduler:

1. Open Task Scheduler
2. Create Basic Task
3. Name: "Noxans YouTube Refresh"
4. Trigger: Daily (choose time, e.g., 3:00 AM)
5. Action: Start a program
   - Program: `powershell.exe`
   - Arguments: `-ExecutionPolicy Bypass -File C:\Noxans\scripts\refresh-videos.ps1`
6. Save the task

## For Linux/Mac (Cron)

Add to crontab (`crontab -e`):

```bash
# Run daily at 3:00 AM
0 3 * * * cd /path/to/Noxans && npx prisma db seed
```

## Manual Refresh

To manually refresh the videos at any time:

```bash
npx prisma db seed
```

## Note

The seed script will:
- Fetch 8 popular gaming videos from YouTube (if API key is set)
- Use fallback data if API key is missing
- Clear existing promo videos
- Populate with fresh gaming content
