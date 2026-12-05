import { useEffect, useState } from "react";

const PLAYLIST_ID = "PLbSL3giyvFyc";
let cachedCountRequest: Promise<number> | null = null;
let cachedCountAt = 0;
const CACHE_DURATION = 5 * 60 * 1000;

function fetchPlaylistCount(): Promise<number> {
  if (cachedCountRequest && Date.now() - cachedCountAt < CACHE_DURATION) {
    return cachedCountRequest;
  }

  const apiKey = import.meta.env.VITE_YOUTUBE_API_KEY;
  if (!apiKey) {
    return Promise.reject(new Error("YouTube API key is not configured"));
  }

  const url = new URL("https://youtube.googleapis.com/youtube/v3/playlists");
  url.search = new URLSearchParams({
    part: "contentDetails",
    id: PLAYLIST_ID,
    key: apiKey,
  }).toString();

  cachedCountAt = Date.now();
  cachedCountRequest = fetch(url.toString())
    .then(async (response) => {
      if (!response.ok) throw new Error("YouTube API request failed");
      const data: {
        items?: Array<{ contentDetails?: { itemCount?: number } }>;
      } = await response.json();
      const count = data.items?.[0]?.contentDetails?.itemCount;
      if (typeof count !== "number") {
        throw new Error("YouTube playlist was not found");
      }
      return count;
    })
    .then((count) => {
      cachedCountAt = Date.now();
      return count;
    })
    .catch((error: unknown) => {
      cachedCountRequest = null;
      cachedCountAt = 0;
      throw error;
    });

  return cachedCountRequest;
}

export function useYoutubePlaylistCount() {
  const [count, setCount] = useState<number | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    const refreshCount = () => {
      fetchPlaylistCount()
        .then((value) => {
          if (active) {
            setCount(value);
            setError(false);
          }
        })
        .catch(() => {
          if (active) setError(true);
        });
    };

    refreshCount();
    const intervalId = window.setInterval(refreshCount, 10 * 60 * 1000);

    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, []);

  return { count, error };
}
