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

export interface UnityBuild {
  verified: boolean;
  base: string;
  loader: string;
  framework: string;
  data: string;
  code: string;
  threads?: boolean;
  streamingAssets?: string;
}

export interface GameItem {
  id: number;
  unityVersion?: string;
  web?: UnityBuild;
  controls?: { input: string; action: string }[];
  technologies?: string[];
  technicalBreakdown?: string;
  windowsUrl?: string;
  slug: string;
  title: string;
  description: string;
  dimension?: "2D" | "3D";
  genre?: string;
  engine: "Unity" | "Unreal Engine";
  programmingLanguage: string;
  projectType: "Independent" | "GameDev.tv";
  status:
    | "Planned"
    | "In Development"
    | "Prototype"
    | "Playable Demo"
    | "Completed"
    | "Released"
    | "Unconfirmed";
  published: boolean;
  featured: boolean;
  platforms?: string[];
  releaseDate?: string;
  role?: string;
  notes?: string;
  titleImage?: GameShot;
  coverImage?: GameShot;
  screenshots?: GameShot[];
  gameplayVideo?: string;
  captions?: string;
  mechanics?: string[];
  technicalChallenges?: string;
  lessonsLearned?: string;
  personalContributions?: string;
  developmentLogs?: { title: string; href: string }[];
  githubUrl?: string;
  itchUrl?: string;
  steamUrl?: string;
  downloadUrl?: string;
}
