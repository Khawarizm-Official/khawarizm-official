# YouTube testimonials setup

The homepage testimonials section reads only comments explicitly approved by the channel owner.

## 1. Configure the YouTube API key

1. Enable **YouTube Data API v3** in a Google Cloud project.
2. Create an API key and restrict it to YouTube Data API v3.
3. In the Vercel project, add the key as an environment variable named `YOUTUBE_API_KEY`.
4. Do not use a `VITE_` prefix and do not commit the key to GitHub.

## 2. Review candidate comments

After the API route is deployed and the key is configured, open:

`/api/youtube-testimonials`

When no approved thread IDs are configured, the endpoint returns a `candidates` array. Review the original YouTube comment and make sure you have the author's permission to feature it as a testimonial. Copy the corresponding `threadId` for each approved comment.

## 3. Publish only approved comments

Add a comma-separated list of approved thread IDs to the Vercel environment variable:

`YOUTUBE_TESTIMONIAL_THREAD_IDS`

For example, use the actual thread IDs you selected, separated by commas. Do not use the top-level comment `id`; use `threadId`.

Redeploy the production project after changing environment variables. The homepage will then show only the approved comments, with the author's public display name, avatar, and a link to the original YouTube comment.

If the allowlist is empty, the testimonials section stays hidden rather than displaying placeholder or unapproved comments.
