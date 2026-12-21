# YouTube integration

The homepage uses the server-side YouTube Data API integration for public channel comments and the Go course playlist count.

## Configure the YouTube API key

1. Enable **YouTube Data API v3** in a Google Cloud project.
2. Create an API key and restrict it to YouTube Data API v3.
3. In the Vercel project, add the key as an environment variable named `YOUTUBE_API_KEY`.
4. Keep the variable server-side: do not use a `VITE_` prefix and do not commit the key to GitHub.

## Deploy

Redeploy the production project after adding the environment variable.

- `/api/youtube-testimonials` fetches recent public channel comments.
- `/api/youtube-playlist-count` returns the current video count for the public Go course playlist.
- The frontend calls the playlist-count endpoint without ever receiving the API key.

Both endpoints use Vercel response caching to reduce YouTube Data API requests.

The homepage opinions section (05) merges up to three live YouTube comments with the transcribed screenshots in `frontend/src/constants/testimonials.ts` (images in `frontend/public/assets/reviews/`). Each card shows its source: a link to the YouTube comment, or the original screenshot on demand. If the API key is missing the section still shows the screenshot opinions.
