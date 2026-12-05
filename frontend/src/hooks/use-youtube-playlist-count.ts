import { useEffect, useState } from "react";

let cachedCountRequest: Promise<number> | null = null;
let cachedCountAt = 0;
const CACHE_DURATION = 5 * 60 * 1000;

function fetchPlaylistCount(): Promise<number> {
  if (cachedCountRequest && Date.now() - cachedCountAt < CACHE_DURATION) {
    return cachedCountRequest;
  }

  cachedCountAt = Date.now();
  cachedCountRequest = fetch("/api/youtube-playlist-count")
    .then(async (response) => {
      if (!response.ok) throw new Error("YouTube playlist count request failed");
      const data: { count?: number } = await response.json();
      if (typeof data.count !== "number") {
        throw new Error("YouTube playlist count is unavailable");
      }
      return data.count;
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
