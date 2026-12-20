import { useEffect, useState } from "react";
import type { Testimonial } from "@/types";

type ApiItem = { id: string; quote: string; name: string; avatar?: string; sourceUrl: string };

/** Latest public YouTube comments via `/api/youtube-testimonials`. Resolves to `[]` when the key is not configured or the call fails. */
export function useYoutubeComments(limit = 3): Testimonial[] {
  const [items, setItems] = useState<Testimonial[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/youtube-testimonials", { signal: controller.signal })
      .then((response) => (response.ok ? (response.json() as Promise<{ items?: ApiItem[] }>) : { items: [] }))
      .then((data) =>
        setItems(
          (data.items ?? [])
            .filter((item) => item.quote.trim().length > 0)
            .slice(0, limit)
            .map((item) => ({
              id: `yt-${item.id}`,
              name: item.name.replace(/^@/, ""),
              role: "من تعليقات قناة خوارزم",
              avatar: item.avatar || undefined,
              quote: item.quote.trim(),
              source: { kind: "youtube" as const, url: item.sourceUrl },
            })),
        ),
      )
      .catch(() => undefined);
    return () => controller.abort();
  }, [limit]);

  return items;
}
