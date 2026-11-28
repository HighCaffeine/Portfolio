import { useEffect } from 'react';
import {
  BookOpen,
  ExternalLink,
  Github,
  Play,
  Wrench,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { ProjectThumbnail } from './ProjectThumbnail';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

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
          <ProjectThumbnail
            title={project.title}
            thumbnail={project.thumbnail}
            previewVariant={project.previewVariant}
          />

          {/* 1. 개요 및 역할 */}
          <section>
            <h3 className="border-b border-slate-200 pb-2 text-base font-bold text-slate-900 dark:border-slate-800 dark:text-slate-100">
              1. 개요 및 역할
            </h3>
            <div className="mt-3 space-y-2.5 text-[15px] leading-[1.75] text-slate-700 dark:text-slate-300">
              {project.details.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          {/* 2. 기술 선택 근거 */}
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

          {/* 3. 핵심 아키텍처 */}
          <section>
            <h3 className="border-b border-slate-200 pb-2 text-base font-bold text-slate-900 dark:border-slate-800 dark:text-slate-100">
              3. 핵심 아키텍처 및 구현
            </h3>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {project.details.architecture.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-sky-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 4. 트러블슈팅 */}
          {project.details.troubleshooting.length > 0 && (
            <section>
              <h3 className="border-b border-slate-200 pb-2 text-base font-bold text-slate-900 dark:border-slate-800 dark:text-slate-100">
                4. 트러블슈팅 (문제 → 원인 → 해결 → 결과)
              </h3>

              <div className="mt-3 space-y-4">
                {project.details.troubleshooting.map((ts) => (
                  <div
                    key={ts.title}
                    className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111827]"
                  >
                    <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                      <Wrench className="h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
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

          {/* 5. 관련 링크 */}
          {hasAnyLink && (
            <section>
              <h3 className="border-b border-slate-200 pb-2 text-base font-bold text-slate-900 dark:border-slate-800 dark:text-slate-100">
                5. 관련 링크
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
                    {project.extraGithubUrls?.length ? 'GitHub (Client)' : 'GitHub Repository'}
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
    </div>
  );
}
