import { useState } from 'react';
import type { PreviewVariant } from '../types/portfolio';
import { ProjectPreviewSvg } from './ProjectPreviewSvg';

interface ProjectThumbnailProps {
  title: string;
  thumbnail: string;
  previewVariant: PreviewVariant;
  compact?: boolean;
}

export function ProjectThumbnail({
  title,
  thumbnail,
  previewVariant,
  compact = false,
}: ProjectThumbnailProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const normalized = thumbnail.trim().replace(/^\/+/, '');
  const resolvedSrc = normalized
    ? /^https?:\/\//i.test(normalized)
      ? normalized
      : `${import.meta.env.BASE_URL}${normalized}`
    : '';

  const showImage = Boolean(resolvedSrc) && !imgFailed;

  return (
    <div
      className={`eng-grid-bg relative overflow-hidden rounded-lg border border-slate-200 bg-slate-50/90 dark:border-slate-800 dark:bg-[#0B0F17] ${
        compact ? 'h-32' : 'h-44 sm:h-48'
      }`}
    >
      {showImage ? (
        <img
          src={resolvedSrc}
          alt={`${title} 썸네일`}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center p-2.5">
          <ProjectPreviewSvg variant={previewVariant} />
        </div>
      )}
    </div>
  );
}
