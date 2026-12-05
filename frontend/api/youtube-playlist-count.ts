import type { IncomingMessage, ServerResponse } from "node:http";

type ApiRequest = IncomingMessage & { url?: string };
type ApiResponse = ServerResponse<IncomingMessage> & { statusCode: number };

function send(res: ApiResponse, status: number, payload: unknown) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=600");
  res.end(JSON.stringify(payload));
}

/** Returns the current number of videos in the public Go course playlist. */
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
    const params = new URLSearchParams({
      part: "contentDetails",
      id: "PLbSL3giyvFyc",
      key: apiKey,
    });
    const response = await fetch(`https://youtube.googleapis.com/youtube/v3/playlists?${params}`);
    if (!response.ok) {
      return send(res, 502, { error: "YouTube playlist count could not be loaded." });
    }

    const data = (await response.json()) as {
      items?: Array<{ contentDetails?: { itemCount?: number } }>;
    };
    const count = data.items?.[0]?.contentDetails?.itemCount;
    if (typeof count !== "number") {
      return send(res, 404, { error: "The Go course playlist was not found." });
    }

    return send(res, 200, { count });
  } catch {
    return send(res, 502, { error: "YouTube playlist count could not be loaded." });
  }
}
