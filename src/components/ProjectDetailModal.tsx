import { useEffect, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Play,
  X,
  ZoomIn,
} from 'lucide-react';
import type { InlineImage, ProjectItem } from '../types/portfolio';
import {
  collectProjectInlineImages,
  normalizeArchitectureEntry,
  resolveInlineImages,
} from '../utils/assetUrl';
import { ProjectPreviewSvg } from './ProjectPreviewSvg';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});
  const [activePartId, setActivePartId] = useState<'all' | string>('all');

  useEffect(() => {
    setLightboxUrl(null);
    setActivePartId('all');
  }, [project?.id]);

  const allInlineImages = project ? collectProjectInlineImages(project, activePartId) : [];
  const validInlineImages = allInlineImages.filter((item) => !failedUrls[item.url]);
  const safeLightboxIndex =
    lightboxUrl !== null
      ? validInlineImages.findIndex((item) => item.url === lightboxUrl)
      : -1;

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (safeLightboxIndex >= 0 && validInlineImages.length > 0) {
        if (event.key === 'Escape') {
          setLightboxUrl(null);
          return;
        }
        if (event.key === 'ArrowLeft') {
          const prevIdx =
            safeLightboxIndex <= 0 ? validInlineImages.length - 1 : safeLightboxIndex - 1;
          setLightboxUrl(validInlineImages[prevIdx]?.url ?? null);
          return;
        }
        if (event.key === 'ArrowRight') {
          const nextIdx =
            safeLightboxIndex >= validInlineImages.length - 1 ? 0 : safeLightboxIndex + 1;
          setLightboxUrl(validInlineImages[nextIdx]?.url ?? null);
          return;
        }
      }
      if (event.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, safeLightboxIndex, validInlineImages]);

  if (!project) return null;

  const activeLightboxItem =
    safeLightboxIndex >= 0 ? (validInlineImages[safeLightboxIndex] ?? null) : null;

  const markImageFailed = (url: string) => {
    setFailedUrls((prev) => (prev[url] ? prev : { ...prev, [url]: true }));
  };

  const renderInlineImages = (rawImages?: InlineImage[]) => {
    const resolved = resolveInlineImages(rawImages).filter((item) => !failedUrls[item.url]);
    if (resolved.length === 0) return null;

    if (resolved.length === 1) {
      const shot = resolved[0];
      return (
        <div className="mt-2.5 w-full max-w-xl">
          <button
            type="button"
            onClick={() => setLightboxUrl(shot.url)}
            className="group flex w-full cursor-zoom-in flex-col overflow-hidden rounded-lg border border-slate-200 bg-white text-left transition-colors hover:border-blue-400 dark:border-slate-800 dark:bg-slate-900/40 dark:hover:border-sky-500/60"
          >
            <div className="relative w-full border-b border-slate-200/80 bg-slate-950/5 p-2 dark:border-slate-800 dark:bg-slate-900/60">
              <img
                src={shot.url}
                alt={shot.caption || `${project.title} 구현 이미지`}
                onError={() => markImageFailed(shot.url)}
                className="block h-auto max-h-80 w-full object-contain"
                loading="lazy"
              />
              <span className="pointer-events-none absolute top-2 right-2 inline-flex items-center gap-1 rounded bg-slate-950/70 px-1.5 py-0.5 font-mono text-[10px] font-medium text-white opacity-80 transition-opacity group-hover:opacity-100">
                <ZoomIn className="h-3 w-3" />
                확대
              </span>
            </div>
            {shot.caption && (
              <p className="px-3 py-2 text-xs font-medium leading-snug break-words text-slate-700 dark:text-slate-300">
                {shot.caption}
              </p>
            )}
          </button>
        </div>
      );
    }

    const isCompactMulti = resolved.length >= 4;

    return (
      <div
        className={
          isCompactMulti
            ? 'mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-2.5'
            : 'mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2'
        }
      >
        {resolved.map((shot, idx) => (
          <button
            key={shot.url}
            type="button"
            onClick={() => setLightboxUrl(shot.url)}
            className="group flex cursor-zoom-in flex-col overflow-hidden rounded-lg border border-slate-200 bg-white text-left transition-colors hover:border-blue-400 dark:border-slate-800 dark:bg-slate-900/40 dark:hover:border-sky-500/60"
          >
            <div className="relative flex flex-1 w-full items-center justify-center border-b border-slate-200/80 bg-slate-950/5 p-1.5 dark:border-slate-800 dark:bg-slate-900/60">
              <img
                src={shot.url}
                alt={shot.caption || `${project.title} 구현 이미지 ${idx + 1}`}
                onError={() => markImageFailed(shot.url)}
                className={`block h-auto w-full object-contain ${
                  isCompactMulti ? 'max-h-44' : 'max-h-52'
                }`}
                loading="lazy"
              />
              <span className="pointer-events-none absolute top-1.5 right-1.5 inline-flex items-center gap-1 rounded bg-slate-950/70 px-1.5 py-0.5 font-mono text-[10px] font-medium text-white opacity-80 transition-opacity group-hover:opacity-100">
                <ZoomIn className="h-3 w-3" />
                확대
              </span>
            </div>
            {shot.caption && (
              <p
                className={`font-medium leading-snug break-words text-slate-700 dark:text-slate-300 ${
                  isCompactMulti ? 'px-2.5 py-1.5 text-[11px]' : 'px-2.5 py-2 text-xs'
                }`}
              >
                {shot.caption}
              </p>
            )}
          </button>
        ))}
      </div>
    );
  };

  const isCompact = project.category !== 'core';
  const hasGithubUrl = Boolean(project.githubUrl.trim());
  const hasYoutubeUrl = Boolean(project.youtubeUrl.trim());
  const hasNotionUrl = Boolean(project.notionUrl.trim());
  const hasAnyLink = Boolean(
    hasGithubUrl ||
      (project.extraGithubUrls && project.extraGithubUrls.length > 0) ||
      hasYoutubeUrl ||
      hasNotionUrl
  );

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        className="relative flex h-full w-full max-w-3xl flex-col border-l border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0F1522]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4 dark:border-slate-800 dark:bg-[#0F1522]">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="rounded border border-blue-200 bg-blue-50 px-2 py-0.5 font-semibold text-blue-700 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300">
                {project.categoryLabel}
              </span>
              {project.awardLabel && (
                <span className="inline-flex items-center rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
                  <span>{project.awardLabel}</span>
                </span>
              )}
              <span className="text-slate-600 dark:text-slate-400">
                {project.period} · {project.status}
              </span>
            </div>
            <h2
              id="modal-project-title"
              className="mt-1.5 text-xl font-bold text-slate-900 dark:text-slate-50"
            >
              {project.title}
            </h2>
            <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
              {project.role}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="상세 창 닫기"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          <div className="eng-grid-bg flex h-36 w-full items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50/90 p-2.5 sm:h-40 sm:p-3 dark:border-slate-800 dark:bg-[#0B0F17]">
            <ProjectPreviewSvg variant={project.previewVariant} />
          </div>

          {project.detailParts && project.detailParts.length > 0 ? (
            <div className="space-y-6">
              {/* Part Switcher Bar */}
              <div
                className="flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/80 p-2 dark:border-slate-800 dark:bg-slate-900/60"
                role="tablist"
                aria-label="프로젝트 상세 파트 전환"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activePartId === 'all'}
                  onClick={() => setActivePartId('all')}
                  className={`rounded-md px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                    activePartId === 'all'
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                      : 'text-slate-700 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  전체 보기
                </button>
                {project.detailParts.map((part) => {
                  const isSelected = activePartId === part.id;
                  const activeCls =
                    part.accent === 'emerald'
                      ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950'
                      : 'bg-blue-600 text-white dark:bg-sky-500 dark:text-slate-950';
                  return (
                    <button
                      key={part.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActivePartId(part.id)}
                      className={`rounded-md px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                        isSelected
                          ? activeCls
                          : 'text-slate-700 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      {part.tabLabel}
                    </button>
                  );
                })}
              </div>

              {/* Part Cards */}
              {project.detailParts
                .filter((part) => activePartId === 'all' || part.id === activePartId)
                .map((part) => {
                  const isEmerald = part.accent === 'emerald';
                  const bannerCls = isEmerald
                    ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-500/30 dark:bg-emerald-500/10'
                    : 'border-blue-200 bg-blue-50/70 dark:border-sky-500/30 dark:bg-sky-500/10';
                  const badgeCls = isEmerald
                    ? 'text-emerald-700 dark:text-emerald-300'
                    : 'text-blue-700 dark:text-sky-300';
                  const dotCls = isEmerald
                    ? 'bg-emerald-600 dark:bg-emerald-400'
                    : 'bg-blue-600 dark:bg-sky-400';

                  return (
                    <div
                      key={part.id}
                      className="min-w-0 space-y-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-[#0B0F17]/60"
                    >
                      {/* Part Header Banner */}
                      <div className={`rounded-lg border p-4 ${bannerCls}`}>
                        {part.badge && (
                          <p className={`font-mono text-xs font-bold tracking-wide ${badgeCls}`}>
                            {part.badge}
                          </p>
                        )}
                        <h3 className={`${part.badge ? 'mt-1 ' : ''}text-lg font-bold text-slate-900 dark:text-slate-50`}>
                          {part.title}
                        </h3>
                        <p className="mt-1 text-xs font-medium leading-relaxed text-slate-700 dark:text-slate-300">
                          {part.role}
                        </p>
                      </div>

                      {/* 1. 개요 및 역할 */}
                      <section className="min-w-0">
                        <h4 className="border-b border-slate-200 pb-2 text-sm font-bold text-slate-900 dark:border-slate-800 dark:text-slate-100">
                          1. 개요 및 역할
                        </h4>
                        <div className="mt-3 space-y-2 text-sm leading-[1.75] text-slate-700 dark:text-slate-300">
                          {part.overview.map((paragraph) => (
                            <p key={paragraph} className="break-words">
                              {paragraph}
                            </p>
                          ))}
                        </div>
                      </section>

                      {/* 2. 기술 선택 근거 */}
                      {part.techRationale.length > 0 && (
                        <section className="min-w-0">
                          <h4 className="border-b border-slate-200 pb-2 text-sm font-bold text-slate-900 dark:border-slate-800 dark:text-slate-100">
                            2. 기술 선택 근거
                          </h4>
                          <div className="mt-3 space-y-2.5">
                            {part.techRationale.map((tech) => (
                              <div
                                key={tech.name}
                                className="min-w-0 rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/60"
                              >
                                <p className={`font-mono text-xs font-bold break-words ${badgeCls}`}>
                                  {tech.name}
                                </p>
                                <p className="mt-1.5 text-sm leading-relaxed break-words text-slate-700 dark:text-slate-300">
                                  {tech.reason}
                                </p>
                              </div>
                            ))}
                          </div>
                        </section>
                      )}

                      {/* 3. 핵심 구조 및 구현 */}
                      <section className="min-w-0">
                        <h4 className="border-b border-slate-200 pb-2 text-sm font-bold text-slate-900 dark:border-slate-800 dark:text-slate-100">
                          3. 핵심 구조 및 구현
                        </h4>
                        <div className="mt-3 space-y-4">
                          {part.architectureGroups.map((group, gIdx) => (
                            <div key={group.groupTitle ?? `group-${gIdx}`} className="min-w-0 space-y-2.5">
                              {group.groupTitle && (
                                <p className={`rounded-md border px-3 py-1.5 font-mono text-xs font-bold ${bannerCls} ${badgeCls}`}>
                                  {group.groupTitle}
                                </p>
                              )}
                              <ul className="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                                {group.items.map((item) => (
                                  <li
                                    key={item.title}
                                    className="min-w-0 rounded-lg border border-slate-200/80 bg-slate-50/50 p-3 dark:border-slate-800/90 dark:bg-slate-900/40"
                                  >
                                    <div className="flex items-start gap-2">
                                      <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${dotCls}`} />
                                      <div className="min-w-0 flex-1">
                                        <p className="font-semibold break-words text-slate-900 dark:text-slate-100">
                                          {item.title}
                                        </p>
                                        {item.description && (
                                          <p className="mt-1 text-sm leading-relaxed break-words text-slate-700 dark:text-slate-300">
                                            {item.description}
                                          </p>
                                        )}
                                        {item.subItems && item.subItems.length > 0 && (
                                          <ul className="mt-2 space-y-1.5 border-l-2 border-slate-200 pl-3 dark:border-slate-700">
                                            {item.subItems.map((sub) => (
                                              <li
                                                key={sub}
                                                className="text-sm leading-relaxed break-words text-slate-700 dark:text-slate-300"
                                              >
                                                {sub}
                                              </li>
                                            ))}
                                          </ul>
                                        )}
                                        {renderInlineImages(item.images)}
                                      </div>
                                    </div>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </section>

                      {/* 4. 트러블슈팅 */}
                      {part.troubleshooting.length > 0 && (
                        <section className="min-w-0">
                          <h4 className="border-b border-slate-200 pb-2 text-sm font-bold text-slate-900 dark:border-slate-800 dark:text-slate-100">
                            4. 트러블슈팅 (문제 → 원인 → 해결 → 결과)
                          </h4>
                          <div className="mt-3 space-y-3.5">
                            {part.troubleshooting.map((ts) => (
                              <div
                                key={ts.title}
                                className="min-w-0 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111827]"
                              >
                                <h5
                                  className={`border-l-2 pl-2.5 text-sm font-bold break-words text-slate-900 dark:text-slate-100 ${
                                    isEmerald
                                      ? 'border-emerald-600 dark:border-emerald-400'
                                      : 'border-blue-600 dark:border-sky-400'
                                  }`}
                                >
                                  {ts.title}
                                </h5>
                                <dl className="mt-3 space-y-2.5 text-sm leading-relaxed">
                                  <div className="grid gap-1 sm:grid-cols-[76px_1fr]">
                                    <dt className="font-mono text-xs font-bold text-rose-600 dark:text-rose-400">
                                      문제
                                    </dt>
                                    <dd className="min-w-0 break-words text-slate-700 dark:text-slate-300">
                                      {ts.problem}
                                    </dd>
                                  </div>
                                  <div className="grid gap-1 sm:grid-cols-[76px_1fr]">
                                    <dt className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400">
                                      원인 분석
                                    </dt>
                                    <dd className="min-w-0 break-words text-slate-700 dark:text-slate-300">
                                      {ts.cause}
                                    </dd>
                                  </div>
                                  <div className="grid gap-1 sm:grid-cols-[76px_1fr]">
                                    <dt className="font-mono text-xs font-bold text-blue-600 dark:text-sky-400">
                                      해결
                                    </dt>
                                    <dd className="min-w-0 break-words text-slate-700 dark:text-slate-300">
                                      {ts.solution}
                                    </dd>
                                  </div>
                                  <div className="grid gap-1 sm:grid-cols-[76px_1fr]">
                                    <dt className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                                      결과
                                    </dt>
                                    <dd className="min-w-0 font-medium break-words text-slate-900 dark:text-slate-100">
                                      {ts.result}
                                    </dd>
                                  </div>
                                </dl>
                              </div>
                            ))}
                          </div>
                        </section>
                      )}
                    </div>
                  );
                })}
            </div>
          ) : (
            <>
              {/* 개요 및 역할 */}
              <section>
                <h3 className="border-b border-slate-200 pb-2 text-base font-bold text-slate-900 dark:border-slate-800 dark:text-slate-100">
                  {isCompact ? '개요 및 역할' : '1. 개요 및 역할'}
                </h3>
                <div className="mt-3 space-y-2.5 text-[15px] leading-[1.75] text-slate-700 dark:text-slate-300">
                  {project.details.overview.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>

              {/* 기술 선택 근거 */}
              {project.details.techRationale.length > 0 && (
                <section>
                  <h3 className="border-b border-slate-200 pb-2 text-base font-bold text-slate-900 dark:border-slate-800 dark:text-slate-100">
                    2. 기술 선택 근거
                  </h3>
                  <div className="mt-3 space-y-2.5">
                    {project.details.techRationale.map((tech) => (
                      <div
                        key={tech.name}
                        className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/60"
                      >
                        <p className="font-mono text-xs font-bold text-blue-700 dark:text-sky-400">
                          {tech.name}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                          {tech.reason}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 주요 구현 내용 */}
              <section>
                <h3 className="border-b border-slate-200 pb-2 text-base font-bold text-slate-900 dark:border-slate-800 dark:text-slate-100">
                  {isCompact ? '주요 구현 내용' : '3. 핵심 구조 및 구현'}
                </h3>
                <ul className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {project.details.architecture.map((entry) => {
                    const { text, images } = normalizeArchitectureEntry(entry);
                    return (
                      <li key={text} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-sky-400" />
                        <div className="min-w-0 flex-1">
                          <p className="break-words">{text}</p>
                          {renderInlineImages(images)}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>

              {/* 트러블슈팅 / 해결한 이슈 */}
              {project.details.troubleshooting.length > 0 && (
                <section>
                  <h3 className="border-b border-slate-200 pb-2 text-base font-bold text-slate-900 dark:border-slate-800 dark:text-slate-100">
                    {isCompact ? '해결한 이슈' : '4. 트러블슈팅 (문제 → 원인 → 해결 → 결과)'}
                  </h3>

                  <div className="mt-3 space-y-4">
                    {project.details.troubleshooting.map((ts) => (
                      <div
                        key={ts.title}
                        className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111827]"
                      >
                        <h4 className="border-l-2 border-blue-600 pl-2.5 text-sm font-bold text-slate-900 dark:border-sky-400 dark:text-slate-100">
                          {ts.title}
                        </h4>
                        <dl className="mt-3 space-y-2.5 text-sm leading-relaxed">
                          <div className="grid gap-1 sm:grid-cols-[76px_1fr]">
                            <dt className="font-mono text-xs font-bold text-rose-600 dark:text-rose-400">
                              문제
                            </dt>
                            <dd className="text-slate-700 dark:text-slate-300">{ts.problem}</dd>
                          </div>
                          <div className="grid gap-1 sm:grid-cols-[76px_1fr]">
                            <dt className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400">
                              원인 분석
                            </dt>
                            <dd className="text-slate-700 dark:text-slate-300">{ts.cause}</dd>
                          </div>
                          <div className="grid gap-1 sm:grid-cols-[76px_1fr]">
                            <dt className="font-mono text-xs font-bold text-blue-600 dark:text-sky-400">
                              해결
                            </dt>
                            <dd className="text-slate-700 dark:text-slate-300">{ts.solution}</dd>
                          </div>
                          <div className="grid gap-1 sm:grid-cols-[76px_1fr]">
                            <dt className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                              결과
                            </dt>
                            <dd className="font-medium text-slate-900 dark:text-slate-100">
                              {ts.result}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 현재 구조의 한계 및 다음 과제 */}
              {project.details.limitationAndNext && (
                <section className="rounded-lg border border-slate-200 border-l-4 border-l-slate-400 bg-slate-50/80 px-4 py-3.5 dark:border-slate-800 dark:border-l-slate-500 dark:bg-slate-900/60">
                  <h3 className="font-mono text-xs font-bold tracking-wide text-slate-700 dark:text-slate-300">
                    현재 구조의 한계 및 다음 과제
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {project.details.limitationAndNext}
                  </p>
                </section>
              )}
            </>
          )}

          {/* 관련 링크 */}
          {hasAnyLink && (
            <section>
              <h3 className="border-b border-slate-200 pb-2 text-base font-bold text-slate-900 dark:border-slate-800 dark:text-slate-100">
                {isCompact ? '관련 링크' : '5. 관련 링크'}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {hasGithubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs font-medium text-slate-800 hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-500/50"
                  >
                    <Github className="h-3.5 w-3.5" />
                    {project.extraGithubUrls?.length ? 'GitHub (클라이언트)' : 'GitHub'}
                    <ExternalLink className="h-3 w-3 opacity-60" />
                  </a>
                )}

                {project.extraGithubUrls?.map((repo) => (
                  <a
                    key={repo.url}
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs font-medium text-slate-800 hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-500/50"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub ({repo.label})
                    <ExternalLink className="h-3 w-3 opacity-60" />
                  </a>
                ))}

                {hasYoutubeUrl && (
                  <a
                    href={project.youtubeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs font-medium text-slate-800 hover:border-rose-300 hover:text-rose-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    <Play className="h-3.5 w-3.5 text-rose-500" />
                    시연 영상 (YouTube)
                    <ExternalLink className="h-3 w-3 opacity-60" />
                  </a>
                )}

                {hasNotionUrl && (
                  <a
                    href={project.notionUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs font-medium text-slate-800 hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Notion 상세 페이지
                    <ExternalLink className="h-3 w-3 opacity-60" />
                  </a>
                )}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Original-Size Lightbox Overlay */}
      {activeLightboxItem && safeLightboxIndex >= 0 && (
        <div
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-slate-950/90 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="스크린샷 원본 확대 보기"
          onClick={(e) => {
            e.stopPropagation();
            setLightboxUrl(null);
          }}
        >
          <div
            className="relative flex max-h-full max-w-full flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex w-full items-center justify-between gap-4 text-slate-200">
              <span className="font-mono text-xs font-semibold">
                {project.title} · {safeLightboxIndex + 1} / {validInlineImages.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxUrl(null)}
                aria-label="원본 보기 닫기"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-700 bg-slate-900 text-slate-200 transition-colors hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex items-center justify-center">
              <img
                src={activeLightboxItem.url}
                alt={activeLightboxItem.caption || `${project.title} 원본 스크린샷`}
                className="max-h-[80vh] max-w-[92vw] rounded-lg border border-slate-700 bg-slate-950 object-contain shadow-2xl"
              />

              {validInlineImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      const prevIdx =
                        safeLightboxIndex <= 0
                          ? validInlineImages.length - 1
                          : safeLightboxIndex - 1;
                      setLightboxUrl(validInlineImages[prevIdx]?.url ?? null);
                    }}
                    aria-label="이전 스크린샷"
                    className="absolute top-1/2 left-2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-slate-600 bg-slate-900/85 text-white shadow-lg transition-colors hover:bg-slate-800"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const nextIdx =
                        safeLightboxIndex >= validInlineImages.length - 1
                          ? 0
                          : safeLightboxIndex + 1;
                      setLightboxUrl(validInlineImages[nextIdx]?.url ?? null);
                    }}
                    aria-label="다음 스크린샷"
                    className="absolute top-1/2 right-2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-slate-600 bg-slate-900/85 text-white shadow-lg transition-colors hover:bg-slate-800"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {activeLightboxItem.caption && (
              <p className="max-w-3xl text-center text-sm font-medium text-slate-100">
                {activeLightboxItem.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
