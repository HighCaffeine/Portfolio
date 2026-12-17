import { ArrowUpRight, BookOpen, Github, Play } from 'lucide-react';
import { CORE_PROJECTS } from '../data/portfolioData';
import type { ProjectItem } from '../types/portfolio';
import { ProjectThumbnail } from './ProjectThumbnail';

interface CoreProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function CoreProjectsSection({ onSelectProject }: CoreProjectsSectionProps) {
  return (
    <section id="core-projects" className="scroll-mt-20 pt-16 sm:pt-20 lg:scroll-mt-10">
      <div className="border-b border-slate-200 pb-3.5 dark:border-slate-800">
        <h2 className="border-l-[3px] border-blue-600 pl-3 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:border-sky-400 dark:text-slate-50">
          주요 서버·시스템 프로젝트
        </h2>
        <p className="mt-1.5 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          C++ IOCP 비동기 서버, Redis 트랜잭션, 실시간 패킷 처리와 멀티스레드 병렬 처리를 구현한 프로젝트입니다
        </p>
      </div>

      <div className="mt-6 space-y-7">
        {CORE_PROJECTS.map((project, idx) => {
          const hasNotionUrl = Boolean(project.notionUrl.trim());
          const primaryThumbnail = project.thumbnail.trim();

          return (
            <article
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="print-card group cursor-pointer overflow-hidden rounded-xl border border-slate-200 bg-white p-4 transition-all hover:border-blue-300 hover:shadow-sm sm:p-6 dark:border-slate-800 dark:bg-[#111827] dark:hover:border-sky-500/50"
            >
              {/* Top Metadata */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-slate-300 bg-slate-100 px-2 py-0.5 font-mono text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  {project.isRepresentative && (
                    <span className="inline-flex items-center rounded-md border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-xs font-bold text-blue-700 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300">
                      대표작
                    </span>
                  )}
                  <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
                    {project.categoryLabel}
                  </span>
                  <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
                    {project.period} ({project.status})
                  </span>
                </div>
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {project.role}
                </span>
              </div>

              {/* Body Grid */}
              <div className="mt-4 grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-start">
                <div className="min-w-0 max-w-full">
                  <h3 className="text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-blue-600 sm:text-xl dark:text-slate-50 dark:group-hover:text-sky-400">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-400">
                    {project.subtitle}
                  </p>

                  {/* Compressed Core Tech Tags (4~5) */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-xs font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* 1-Line Core Summary */}
                  <p className="mt-4 text-[15px] font-medium leading-[1.75] text-slate-800 dark:text-slate-100">
                    {project.oneLiner ?? project.summary}
                  </p>

                  {/* 3 Scannable Key Bullets */}
                  {project.keyBullets && project.keyBullets.length > 0 && (
                    <ul className="mt-3 space-y-2">
                      {project.keyBullets.map((bullet) => (
                        <li
                          key={bullet.keyword}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-sky-400" />
                          <span>
                            <strong className="font-semibold text-slate-900 dark:text-slate-100">
                              {bullet.keyword}:
                            </strong>{' '}
                            {bullet.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="min-w-0 max-w-full space-y-3">
                  <ProjectThumbnail
                    title={project.title}
                    thumbnail={primaryThumbnail}
                    previewVariant={project.previewVariant}
                  />

                  {/* Clean Inline Metric Strip (Max 3) */}
                  <div className="rounded-lg border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900/60">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                      {project.metrics.slice(0, 3).map((metric) => (
                        <span
                          key={metric}
                          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                          {metric}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Bar */}
              <div
                className="no-print mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800/80"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-600 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                >
                  상세 아키텍처 · 트러블슈팅
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>

                {project.githubUrl.trim() && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-2 font-mono text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Github className="h-3.5 w-3.5" />
                    {project.extraGithubUrls?.length ? 'GitHub (클라이언트)' : 'GitHub'}
                  </a>
                )}

                {project.extraGithubUrls?.map((repo) => (
                  <a
                    key={repo.url}
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-2 font-mono text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub ({repo.label})
                  </a>
                ))}

                {project.youtubeUrl.trim() && (
                  <a
                    href={project.youtubeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-2 font-mono text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Play className="h-3.5 w-3.5 text-rose-500" />
                    YouTube
                  </a>
                )}

                {hasNotionUrl && (
                  <a
                    href={project.notionUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-2 font-mono text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Notion
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
