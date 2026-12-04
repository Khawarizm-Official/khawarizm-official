import type { IncomingMessage, ServerResponse } from "node:http";

type ApiRequest = IncomingMessage & { url?: string };
type ApiResponse = ServerResponse<IncomingMessage> & {
  statusCode: number;
};

type YouTubeThread = {
  id: string;
  snippet?: {
    videoId?: string;
    topLevelComment?: {
      id?: string;
      snippet?: {
        authorDisplayName?: string;
        authorProfileImageUrl?: string;
        authorChannelUrl?: string;
        textDisplay?: string;
        publishedAt?: string;
      };
    };
  };
};

function send(res: ApiResponse, status: number, payload: unknown) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=600");
  res.end(JSON.stringify(payload));
}

/**
 * Only returns comment threads explicitly approved by the channel owner.
 * Configure YOUTUBE_API_KEY and comma-separated YOUTUBE_TESTIMONIAL_THREAD_IDS
 * in the Vercel project environment. Never expose the API key to the browser.
 */
export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return send(res, 405, { error: "Method not allowed" });
  }

  const apiKey = process.env.YOUTUBE_API_KEY;
  const threadIds = (process.env.YOUTUBE_TESTIMONIAL_THREAD_IDS ?? "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean)
    .slice(0, 50);

  if (!apiKey) {
    return send(res, 503, { error: "YouTube integration is not configured yet." });
  }

  if (threadIds.length === 0) {
    return send(res, 200, { items: [] });
  }

  try {
    const params = new URLSearchParams({
      part: "snippet",
      id: threadIds.join(","),
      textFormat: "plainText",
      key: apiKey,
    });
    const response = await fetch(
      `https://youtube.googleapis.com/youtube/v3/commentThreads?${params.toString()}`,
    );

    if (!response.ok) {
      return send(res, 502, { error: "YouTube comments could not be loaded." });
    }

    const data = (await response.json()) as { items?: YouTubeThread[] };
    const items = (data.items ?? []).flatMap((thread) => {
      const comment = thread.snippet?.topLevelComment;
      const snippet = comment?.snippet;
      const videoId = thread.snippet?.videoId;
      if (!comment?.id || !snippet?.textDisplay || !videoId) return [];

      return [{
        id: comment.id,
        quote: snippet.textDisplay,
        name: snippet.authorDisplayName ?? "YouTube user",
        avatar: snippet.authorProfileImageUrl ?? "",
        role: "تعليق على YouTube",
        sourceUrl: `https://www.youtube.com/watch?v=${videoId}&lc=${comment.id}`,
        publishedAt: snippet.publishedAt ?? "",
      }];
    });

    return send(res, 200, { items });
  } catch {
    return send(res, 500, { error: "Unexpected error while loading YouTube comments." });
  }
}
