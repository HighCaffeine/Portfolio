import { useState } from 'react';
import type { PreviewVariant } from '../types/portfolio';
import { resolvePublicAssetUrl } from '../utils/assetUrl';
import { ProjectPreviewSvg } from './ProjectPreviewSvg';

interface ProjectThumbnailProps {
  title: string;
  thumbnail: string;
  previewVariant: PreviewVariant;
  fallback?: 'svg' | 'none';
  className?: string;
}

export function ProjectThumbnail({
  title,
  thumbnail,
  previewVariant,
  fallback = 'svg',
  className = '',
}: ProjectThumbnailProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const resolvedSrc = resolvePublicAssetUrl(thumbnail);
  const showImage = Boolean(resolvedSrc) && failedSrc !== resolvedSrc;

  if (!showImage && fallback === 'none') {
    return null;
  }

  return (
    <div
      className={`${
        showImage
          ? 'aspect-video relative w-full max-w-full overflow-hidden rounded-lg border border-slate-200/90 bg-slate-100/70 ring-1 ring-inset ring-slate-900/5 dark:border-slate-700/80 dark:bg-[#0B0F17] dark:ring-white/5'
          : 'eng-grid-bg aspect-video relative flex w-full max-w-full items-center justify-center overflow-hidden rounded-lg border border-slate-200/90 bg-slate-50/90 p-2.5 sm:p-3 dark:border-slate-800 dark:bg-[#0B0F17]'
      } ${className}`.trim()}
    >
      {showImage ? (
        <img
          src={resolvedSrc}
          alt={`${title} 대표 썸네일`}
          onError={() => setFailedSrc(resolvedSrc)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.015]"
          loading="lazy"
        />
      ) : (
        <ProjectPreviewSvg variant={previewVariant} />
      )}
    </div>
  );
}
