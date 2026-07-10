// Shared content types for the progress updates.

export type Stat = { value: string; label: string; caption?: string };
export type PathNode = { name: string; layer: "L1" | "L2" | "L3"; note?: string };
export type DetailItem = {
  title: string;
  body: string[];
  tag?: string;
  figure?: { src: string; alt: string; caption: string };
};

export type Section =
  | { type: "prose"; title: string; paragraphs: string[]; emphasis?: boolean }
  | { type: "stats"; title: string; items: Stat[] }
  | { type: "path"; title: string; nodes: PathNode[] }
  | { type: "table"; title: string; head: string[]; rows: string[][]; note?: string }
  | { type: "cards"; title: string; items: { title: string; body: string }[] }
  | { type: "list"; title: string; items: string[] }
  | { type: "detail"; title: string; intro?: string; items: DetailItem[] }
  | {
      type: "figures";
      title: string;
      intro?: string;
      cols?: number;
      items: { src: string; caption: string; alt: string }[];
    }
  | {
      type: "arch";
      title: string;
      intro?: string;
      layers: { label: string; tag: string; color: "cedar" | "moss" | "ink"; points: string[] }[];
    };

export type Update = {
  slug: string;
  number: string;
  kicker: string;
  title: string;
  subtitle: string;
  status: "Complete" | "In progress";
  date: string;
  lead: string;
  meta: string[];
  headline: Stat[];
  sections: Section[];
};
