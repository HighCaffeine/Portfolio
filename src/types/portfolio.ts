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
  | 'exosister-audio';

export type DeepDiveDiagramId =
  | 'distributed-lobby-redis'
  | 'ring-buffer-rapidjson'
  | 'authoritative-trade-acid'
  | 'async-gpu-job-burst';

export interface AwardItem {
  title: string;
  prize: string;
  date: string;
  project?: string;
}

export interface ProfileData {
  name: string;
  handle: string;
  role: string;
  positioning: string;
  githubUrl: string;
  email: string;
  notionUrl: string;
  awards: AwardItem[];
  education: string[];
}

export interface EngineeringNote {
  id: string;
  label?: string;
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

export interface InlineImage {
  /** public/ 기준 상대 경로 (예: "images/project-run-timesync.webp") */
  src: string;
  /** 이미지 설명 캡션 */
  caption: string;
}

export interface ArchitectureDetailItem {
  text: string;
  images?: InlineImage[];
}

export type ArchitectureDetailEntry = string | ArchitectureDetailItem;

export interface ArchitectureItem {
  title: string;
  description?: string;
  subItems?: string[];
  images?: InlineImage[];
}

export interface ArchitectureGroup {
  groupTitle?: string;
  items: ArchitectureItem[];
}

export interface ProjectDetailPart {
  id: string;
  badge?: string;
  tabLabel: string;
  title: string;
  accent: 'blue' | 'emerald';
  role: string;
  overview: string[];
  techRationale: { name: string; reason: string }[];
  architectureGroups: ArchitectureGroup[];
  troubleshooting: TroubleshootingItem[];
}

export interface ProjectOverviewRow {
  projectId: string;
  title: string;
  category: string;
  period: string;
  role: string;
  tech: string;
  statusOutcome: string;
  isRepresentative?: boolean;
  hasAward?: boolean;
}

export interface ProjectItem {
  id: string;
  category: ProjectCategory;
  additionalCategories?: Exclude<ArchiveCategory, 'all'>[];
  categoryLabel: string;
  awardLabel?: string;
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
  /** public/images/ 기준 상대 경로 (예: "images/project-run-toon-result.webp"). 비어 있으면 맞춤형 SVG 프리뷰 표시 */
  thumbnail: string;
  githubUrl: string;
  extraGithubUrls?: { label: string; url: string }[];
  youtubeUrl: string;
  notionUrl: string;
  details: {
    overview: string[];
    techRationale: { name: string; reason: string }[];
    architecture: ArchitectureDetailEntry[];
    troubleshooting: TroubleshootingItem[];
    limitationAndNext?: string;
  };
  /** 2개 이상 전문 파트로 구분되는 프로젝트용 상세 데이터 (웹 모달 및 PDF 뷰 양쪽에서 활용) */
  detailParts?: ProjectDetailPart[];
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
