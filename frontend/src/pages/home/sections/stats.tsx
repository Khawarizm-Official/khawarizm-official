import { Section, StatsBand } from "@/components/blocks";
import { STATS } from "@/constants/home";
import { useYoutubePlaylistCount } from "@/hooks/use-youtube-playlist-count";

/** Tightened the transition from About while preserving the shared Figma stats band. */
function Stats() {
  const { count, error } = useYoutubePlaylistCount();
  // While loading show a dash; if the count can't be fetched, drop the card rather than show an empty "—".
  const stats =
    error && count === null
      ? STATS
      : [
          ...STATS,
          {
            value: count === null ? "—" : String(count).padStart(2, "0"),
            label: "فيديوهات منشورة في كورس Go",
          },
        ];

  return (
    <Section
      aria-label="أرقامنا"
      tone="background"
      containerClassName="pt-4 pb-12 md:pt-6 md:pb-16"
    >
      <StatsBand stats={stats} />
    </Section>
  );
}

export { Stats };
