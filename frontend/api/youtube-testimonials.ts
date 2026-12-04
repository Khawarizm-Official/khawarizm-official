import type { IncomingMessage, ServerResponse } from "node:http";

type ApiRequest = IncomingMessage & { url?: string };
type ApiResponse = ServerResponse<IncomingMessage> & { statusCode: number };

type YouTubeThread = {
  id: string;
  snippet?: {
    videoId?: string;
    topLevelComment?: {
      id?: string;
      snippet?: {
        authorDisplayName?: string;
        authorProfileImageUrl?: string;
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

async function youtubeGet<T>(path: string, params: Record<string, string>, apiKey: string) {
  const query = new URLSearchParams({ ...params, key: apiKey });
  const response = await fetch(`https://youtube.googleapis.com/youtube/v3/${path}?${query}`);
  if (!response.ok) throw new Error("YouTube API request failed");
  return (await response.json()) as T;
}

function mapThread(thread: YouTubeThread) {
  const comment = thread.snippet?.topLevelComment;
  const snippet = comment?.snippet;
  const videoId = thread.snippet?.videoId;
  if (!comment?.id || !snippet?.textDisplay || !videoId) return null;

  return {
    threadId: thread.id,
    id: comment.id,
    quote: snippet.textDisplay,
    name: snippet.authorDisplayName ?? "YouTube user",
    avatar: snippet.authorProfileImageUrl ?? "",
    role: "تعليق على YouTube",
    sourceUrl: `https://www.youtube.com/watch?v=${videoId}&lc=${comment.id}`,
    publishedAt: snippet.publishedAt ?? "",
  };
}

/**
 * With no approved thread IDs, returns a private-to-the-workflow candidate list
 * (still public YouTube comments) so the owner can choose what to feature.
 * The public testimonials UI only renders the approved IDs in the env allowlist.
 */
export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return send(res, 405, { error: "Method not allowed" });
  }

  const apiKey = process.env.YOUTUBE_API_KEY;
  const approvedIds = (process.env.YOUTUBE_TESTIMONIAL_THREAD_IDS ?? "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean)
    .slice(0, 50);

  if (!apiKey) {
    return send(res, 503, { error: "YouTube integration is not configured yet." });
  }

  try {
    let threads: YouTubeThread[];

    if (approvedIds.length > 0) {
      const data = await youtubeGet<{ items?: YouTubeThread[] }>(
        "commentThreads",
        {
          part: "snippet",
          id: approvedIds.join(","),
          textFormat: "plainText",
        },
        apiKey,
      );
      threads = data.items ?? [];
      const approvedItems = threads
        .map(mapThread)
        .filter((item): item is NonNullable<typeof item> => item !== null)
        .map(({ threadId: _threadId, ...item }) => item);

      return send(res, 200, { items: approvedItems });
    }

    const channel = await youtubeGet<{ items?: Array<{ id: string }> }>(
      "channels",
      { part: "id", forHandle: "KhawarizmOfficial" },
      apiKey,
    );
    const channelId = channel.items?.[0]?.id;
    if (!channelId) return send(res, 404, { error: "Khawarizm channel was not found." });

    const data = await youtubeGet<{ items?: YouTubeThread[] }>(
      "commentThreads",
      {
        part: "snippet",
        allThreadsRelatedToChannelId: channelId,
        maxResults: "100",
        textFormat: "plainText",
      },
      apiKey,
    );

    const candidates = (data.items ?? [])
      .map(mapThread)
      .filter((item): item is NonNullable<typeof item> => item !== null);
    return send(res, 200, {
      items: [],
      candidates,
      note: "Choose the comments you have permission to feature, then add their threadId values to YOUTUBE_TESTIMONIAL_THREAD_IDS.",
    });
  } catch {
    return send(res, 502, { error: "YouTube comments could not be loaded. Check the API key and YouTube Data API access." });
  }
}
