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
        authorChannelId?: { value?: string };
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
    id: thread.id,
    quote: snippet.textDisplay,
    name: snippet.authorDisplayName ?? "YouTube user",
    authorKey: snippet.authorChannelId?.value ?? (snippet.authorDisplayName ?? "YouTube user").trim().toLocaleLowerCase(),
    avatar: snippet.authorProfileImageUrl ?? "",
    role: "تعليق على YouTube",
    sourceUrl: `https://www.youtube.com/watch?v=${videoId}&lc=${comment.id}`,
    publishedAt: snippet.publishedAt ?? "",
  };
}

/** Returns a larger sample of public comments, excluding the team's own account. */
export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return send(res, 405, { error: "Method not allowed" });
  }

  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) {
    return send(res, 503, { error: "YouTube integration is not configured yet." });
  }

  try {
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
        order: "time",
        textFormat: "plainText",
      },
      apiKey,
    );

    const uniqueAuthors = new Set<string>();
    const items = (data.items ?? [])
      .map(mapThread)
      .filter((item): item is NonNullable<typeof item> => item !== null)
      .filter((item) => item.authorKey !== channelId)
      .filter((item) => item.name.trim().replace(/^@/, "").toLocaleLowerCase() !== "oceandevdx")
      .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
      .filter((item) => {
        if (uniqueAuthors.has(item.authorKey)) return false;
        uniqueAuthors.add(item.authorKey);
        return true;
      })
      .slice(0, 12)
      .map((item) => {
        const { authorKey, ...publicItem } = item;
        void authorKey;
        return publicItem;
      });

    return send(res, 200, { items });
  } catch {
    return send(res, 502, { error: "YouTube comments could not be loaded. Check the API key and YouTube Data API access." });
  }
}
