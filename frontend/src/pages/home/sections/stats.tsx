import { Section, StatsBand } from "@/components/blocks";
import { STATS } from "@/constants/home";
import { useYoutubePlaylistCount } from "@/hooks/use-youtube-playlist-count";

/** Three flush stat cards (176px tall in the Figma grid), separated by hairline gold borders; numbers rise staggered — shared `StatsBand` block. */
function Stats() {
  const { count } = useYoutubePlaylistCount();
  const stats = [
    ...STATS,
    {
      value: count === null ? "—" : String(count).padStart(2, "0"),
      label: "فيديوهات منشورة في كورس Go",
    },
  ];

  return (
    <Section aria-label="أرقامنا" tone="background" containerClassName="pt-8 pb-14 md:pt-12 md:pb-20">
      <StatsBand stats={stats} />
    </Section>
  );
}

export { Stats };
