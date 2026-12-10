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
          ? 'eng-grid-bg aspect-video relative flex w-full max-w-full items-center justify-center overflow-hidden rounded-lg border border-slate-200/90 bg-slate-950/5 p-1.5 dark:border-slate-800 dark:bg-slate-900/60'
          : 'eng-grid-bg aspect-video relative flex w-full max-w-full items-center justify-center overflow-hidden rounded-lg border border-slate-200/90 bg-slate-50/90 p-2.5 sm:p-3 dark:border-slate-800 dark:bg-[#0B0F17]'
      } ${className}`.trim()}
    >
      {showImage ? (
        <img
          src={resolvedSrc}
          alt={`${title} 대표 썸네일`}
          onError={() => setFailedSrc(resolvedSrc)}
          className="h-full w-full rounded-[5px] object-contain"
          loading="lazy"
        />
      ) : (
        <ProjectPreviewSvg variant={previewVariant} />
      )}
    </div>
  );
}
