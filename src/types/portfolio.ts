export type ArchiveCategory = 'all' | 'award' | 'devops' | 'pipeline' | 'audio';

export type ProjectCategory = 'core' | Exclude<ArchiveCategory, 'all'>;

export type PreviewVariant =
  | 'project-run'
  | 'item-trade'
  | 'mocap-rd'
  | 'coloring-nightmare'
  | 'smilegate-sandbox'
  | 'studio-automation'
  | 'pc-provisioning'
  | 'wak-ent-story'
  | 'monster-hair-salon'
  | 'exorcister-audio';

export type DeepDiveDiagramId =
  | 'distributed-lobby-redis'
  | 'ring-buffer-rapidjson'
  | 'authoritative-trade-acid'
  | 'async-gpu-job-burst';

export interface ProfileData {
  name: string;
  handle: string;
  role: string;
  statusBadge: string;
  positioning: string;
  githubUrl: string;
  email: string;
  notionUrl: string;
  award: {
    title: string;
    prize: string;
    date: string;
  };
  education: string[];
}

export interface EngineeringNote {
  id: string;
  label: string;
  title: string;
  lead: string;
  bullets: {
    keyword: string;
    text: string;
  }[];
}

export interface TechStackRow {
  category: string;
  badge: string;
  items: {
    name: string;
    evidence: string;
  }[];
}

export interface TroubleshootingItem {
  title: string;
  problem: string;
  cause: string;
  solution: string;
  result: string;
}

export interface ProjectItem {
  id: string;
  category: ProjectCategory;
  categoryLabel: string;
  isRepresentative?: boolean;
  title: string;
  subtitle: string;
  period: string;
  status: string;
  role: string;
  tags: string[];
  summary: string;
  oneLiner?: string;
  keyBullets?: {
    keyword: string;
    text: string;
  }[];
  metrics: string[];
  previewVariant: PreviewVariant;
  /** public/images/ 기준 상대 경로 (예: "images/project-run.png"). 비어 있으면 맞춤형 SVG 프리뷰 표시 */
  thumbnail: string;
  githubUrl: string;
  extraGithubUrls?: { label: string; url: string }[];
  youtubeUrl: string;
  notionUrl: string;
  details: {
    overview: string[];
    techRationale: { name: string; reason: string }[];
    architecture: string[];
    troubleshooting: TroubleshootingItem[];
  };
}

export interface DeepDiveItem {
  id: string;
  tag: string;
  title: string;
  projectRef: string;
  diagramId: DeepDiveDiagramId;
  summary: string;
  highlights: string[];
  logSnippet?: string[];
}

export interface SectionNavItem {
  id: string;
  label: string;
  shortLabel: string;
}
