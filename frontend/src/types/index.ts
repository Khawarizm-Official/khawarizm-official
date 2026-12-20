import type { LucideIcon } from "lucide-react";

export type NavItem = { label: string; href: string };

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type ProjectKind = "website" | "app" | "other";

export type Project = {
  id: string;
  title: string;
  kind: ProjectKind;
  description: string;
  client: string;
  date: string;
  challenge: string;
  solution: string;
  note: string;
  liveUrl: string;
  image?: string;
  gallery: string[];
  /** Tailwind gradient classes provide a branded mat behind each real project image. */
  gradient: string;
};

export type Course = {
  title: string;
  level: string;
  duration: string;
  description: string;
  youtubeUrl?: string;
  communityUrl?: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  avatar?: string;
};

export type Stat = { value: string; label: string };

export type ServiceDetail = {
  /** Anchor id, e.g. `/services#web`. */
  id: string;
  title: string;
  /** One-line promise shown as the section heading. */
  heading: string;
  body: string;
  points: string[];
};

/** Hero collage cut-out images (transparent PNGs); an empty/missing path keeps the ghosted placeholder. */
export type HeroImages = { laptop?: string; portrait?: string };
