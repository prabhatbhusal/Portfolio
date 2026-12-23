export interface GalleryItem {
  id: number;
  slug: string;
  title: string;
  location: string;
  date: string;
  image: GameShot;
}

export interface WorkProject {
  status: string;
  categories: string[];
  objective?: string;
  approach?: string;
  challenge?: string;
  solution?: string;
  result?: string;
  lessons?: string;
  future?: string;
  shots?: GameShot[];
  captions?: string;
  video?: string;
  id: number;
  slug: string;
  year?: string;
  role?: string;
  highlights?: string[];
  stack: string;
  sector: string;
  architecture?: { title: string; detail: string }[];
  performance?: string;
  featured: boolean;
  title: string;
  description: string;
  skills: string[];
  github: string | null;
  live: string | null;
  cover?: GameShot;
  /* optional sketchfab embed url (…/models/<id>/embed), shown on the detail
     page. other hosts are blocked by frame-src in public/_headers */
  embed?: string;
  /* optional artstation post for 3d work */
  artstation?: string;
  /* kept at its url, left out of every list — see lib/content.ts */
  archived?: boolean;
}

export interface GameShot {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface GameItem {
  id: number;
  slug: string;
  title: string;
  /* one line under the title, on the card and on the detail page */
  tagline: string;
  description: string;
  engine: "Unity" | "Unreal Engine";
  platforms: string[];
  genre: string;
  year?: string;
  role: string;
  status:
    "concept" | "prototype" | "in development" | "playable demo" | "released";
  notes?: string;
  video?: string;
  captions?: string;
  itch?: string;
  steam?: string;
  featured?: boolean;
  cover?: GameShot;
  shots: GameShot[];
  mediaKind?: "concept" | "gameplay";
  /* what is actually built, one line each */
  features: string[];
  tech: string[];
  download: string | null;
  source: string | null;
}
