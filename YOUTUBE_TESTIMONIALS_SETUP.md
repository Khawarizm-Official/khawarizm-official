# YouTube comments in testimonials

The homepage automatically displays up to 12 of the newest public top-level comments from the Khawarizm YouTube channel.

## Configure the YouTube API key

1. Enable **YouTube Data API v3** in a Google Cloud project.
2. Create an API key and restrict it to YouTube Data API v3.
3. In the Vercel project, add the key as an environment variable named `YOUTUBE_API_KEY`.
4. Do not use a `VITE_` prefix and do not commit the key to GitHub.

## Deploy

Redeploy the production project after adding the environment variable. The API route at `/api/youtube-testimonials` will fetch up to 100 recent channel comment threads, then return the newest 12 comments to the homepage.

Each displayed comment keeps the author's public YouTube display name and avatar and links to the original comment. Comments are shown as public channel comments; they are not represented as verified customer reviews or endorsements.
