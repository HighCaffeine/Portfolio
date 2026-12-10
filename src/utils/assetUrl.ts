import type {
  ArchitectureDetailEntry,
  InlineImage,
  ProjectItem,
} from '../types/portfolio';

export interface ResolvedInlineImage {
  url: string;
  caption: string;
}

/**
 * GitHub Pages 서브패스(/Portfolio/) 환경에서도 public/ 정적 이미지가 깨지지 않도록
 * import.meta.env.BASE_URL을 안전하게 결합하고 경로 세그먼트를 인코딩합니다.
 */
export function resolvePublicAssetUrl(rawPath?: string | null): string {
  const trimmed = rawPath?.trim() ?? '';
  if (!trimmed) return '';

  if (/^(https?:|data:|blob:)/i.test(trimmed)) {
    return trimmed;
  }

  let normalized = trimmed
    .replace(/\\/g, '/')
    .replace(/^(?:\.\/)+/, '')
    .replace(/^\/+/, '');

  if (normalized.toLowerCase().startsWith('public/')) {
    normalized = normalized.slice('public/'.length).replace(/^\/+/, '');
  }

  if (!normalized) return '';

  const baseRaw = import.meta.env.BASE_URL || '/';
  const normalizedBase = baseRaw.endsWith('/') ? baseRaw : `${baseRaw}/`;
  const basePrefix = normalizedBase.replace(/^\/+/, '');

  if (basePrefix && normalized.toLowerCase().startsWith(basePrefix.toLowerCase())) {
    normalized = normalized.slice(basePrefix.length).replace(/^\/+/, '');
  }

  if (!normalized) return '';

  const encodedPath = normalized
    .split('/')
    .filter((segment) => segment.length > 0 && segment !== '.')
    .map((segment) => {
      try {
        return encodeURIComponent(decodeURIComponent(segment));
      } catch {
        return encodeURIComponent(segment);
      }
    })
    .join('/');

  return encodedPath ? `${normalizedBase}${encodedPath}` : '';
}

/**
 * 문자열 또는 { text, images } 구현 디테일 항목을 일관된 형태로 정규화합니다.
 */
export function normalizeArchitectureEntry(entry: ArchitectureDetailEntry): {
  text: string;
  images: InlineImage[];
} {
  if (typeof entry === 'string') {
    return { text: entry, images: [] };
  }
  return {
    text: entry.text,
    images: entry.images ?? [],
  };
}

/**
 * 인라인 이미지 배열을 BASE_URL이 결합된 유효 URL 목록으로 변환하고 중복을 제거합니다.
 */
export function resolveInlineImages(images?: InlineImage[]): ResolvedInlineImage[] {
  if (!images || images.length === 0) return [];

  const seen = new Set<string>();
  const result: ResolvedInlineImage[] = [];

  for (const item of images) {
    const url = resolvePublicAssetUrl(item.src);
    if (!url || seen.has(url)) continue;
    seen.add(url);
    result.push({ url, caption: item.caption.trim() });
  }

  return result;
}

/**
 * 프로젝트의 모든 인라인 이미지를 읽기 순서대로 수집합니다 (모달 라이트박스 내비게이션용).
 */
export function collectProjectInlineImages(
  project: Pick<ProjectItem, 'details' | 'detailParts'>,
  activePartId: 'all' | string = 'all'
): ResolvedInlineImage[] {
  const seen = new Set<string>();
  const result: ResolvedInlineImage[] = [];

  const append = (rawImages?: InlineImage[]) => {
    for (const item of resolveInlineImages(rawImages)) {
      if (seen.has(item.url)) continue;
      seen.add(item.url);
      result.push(item);
    }
  };

  if (project.detailParts && project.detailParts.length > 0) {
    for (const part of project.detailParts) {
      if (activePartId !== 'all' && part.id !== activePartId) continue;
      for (const group of part.architectureGroups) {
        for (const item of group.items) {
          append(item.images);
        }
      }
    }
    return result;
  }

  for (const entry of project.details.architecture) {
    const { images } = normalizeArchitectureEntry(entry);
    append(images);
  }

  return result;
}
