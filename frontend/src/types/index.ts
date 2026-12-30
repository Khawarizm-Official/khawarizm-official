export type NavItem = { label: string; href: string };

export type ProjectKind = "website" | "app" | "other";

/** One real screen of a project: what it shows, in plain words. */
export type ProjectScreen = { src: string; title: string; caption: string };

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
  /** Real screens with a caption each; the first one is the cover. */
  screens: ProjectScreen[];
  /** Derived from `screens`: image paths only (cover = first). */
  gallery: string[];
  /** What the product does, taken from its screens. */
  features: string[];
  technologies: string[];
  sourceUrl?: string;
  /** Tailwind gradient classes provide a branded mat behind each real project image. */
  gradient: string;
};

export type Course = {
  title: string;
  level: string;
  duration: string;
  description: string;
  /** The course page on Khawarizm Hub (all lessons in order). */
  hubUrl?: string;
  youtubeUrl?: string;
  communityUrl?: string;
  /** Facts the description already states, shown as badges. Only list what is true for this course. */
};


export type ServiceDetail = {
  /** English name, shown small under the Arabic title. */
  en: string;
  /** What the client ends up with, in a few words each. */
  outputs: string[];
  /** The four stages of this service, in order. */
  flow: string[];
  /** What the price depends on (no fixed prices are published). */
  priceBy: string;
  /** Anchor id, e.g. `/services#web`. */
  id: string;
  title: string;
  /** One-line promise shown as the section heading. */
  heading: string;
  body: string;
  points: string[];
};

/** Hero collage cut-out images (transparent PNGs); an empty/missing path keeps the ghosted placeholder. */

/** Where an opinion came from — shown on every card so nothing is unattributed. */
export type TestimonialSource =
  | { kind: "youtube"; url: string }
  | { kind: "screenshot"; image: string; label: string };

export type Testimonial = {
  id: string;
  quote: string;
  /** Person's name when it is known. */
  name: string;
  /** What we know about them (role, what they took), when the source says it. */
  role?: string;
  /** Profile picture URL when one exists; otherwise the card shows an initial. */
  avatar?: string;
  source: TestimonialSource;
};
