import { useState } from 'react';
import { ArrowUpRight, Award, BookOpen, Github, Play } from 'lucide-react';
import { ADDITIONAL_PROJECTS, ARCHIVE_FILTERS } from '../data/portfolioData';
import type { ArchiveCategory, ProjectItem } from '../types/portfolio';
import { ProjectThumbnail } from './ProjectThumbnail';

interface AdditionalProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function AdditionalProjectsSection({
  onSelectProject,
}: AdditionalProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ArchiveCategory>('all');

  const visibleProjects =
    activeFilter === 'all'
      ? ADDITIONAL_PROJECTS
      : ADDITIONAL_PROJECTS.filter(
          (project) =>
            project.category === activeFilter ||
            Boolean(project.additionalCategories?.includes(activeFilter))
        );

  return (
    <section
      id="additional-projects"
      className="scroll-mt-20 pt-16 sm:pt-20 lg:scroll-mt-10"
    >
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-3.5 sm:flex-row sm:items-end sm:justify-between dark:border-slate-800">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-50">
            Additional Projects &amp; Automation
          </h2>
          <p className="mt-1.5 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
            산학 협업 수상작부터 DevOps·운영 자동화, 데이터 파이프라인, Technical Audio·TA 확장 프로젝트까지 모았습니다
          </p>
        </div>

        {/* Filter Tabs */}
        <div
          className="no-print flex flex-wrap gap-1.5"
          role="tablist"
          aria-label="프로젝트 카테고리 필터"
        >
          {ARCHIVE_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(filter.id)}
                className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  isSelected
                    ? 'border-blue-600 bg-blue-600 text-white dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact 2-Column Grid */}
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {visibleProjects.map((project) => {
          const primaryThumbnail = project.thumbnail.trim();
          const hasNotionUrl = Boolean(project.notionUrl.trim());

          return (
            <article
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="print-card group flex cursor-pointer flex-col rounded-xl border border-slate-200 bg-white p-5 transition-all hover:border-blue-300 hover:shadow-sm dark:border-slate-800 dark:bg-[#111827] dark:hover:border-sky-500/50"
            >
              {/* Clean Header Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800/80">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-0.5 font-mono text-xs font-semibold ${
                      project.category === 'award'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300'
                        : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {project.category === 'award' && <Award className="h-3.5 w-3.5" />}
                    {project.categoryLabel}
                  </span>
                  {project.awardLabel && (
                    <span className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
                      <Award className="h-3 w-3 shrink-0" />
                      <span>{project.awardLabel}</span>
                    </span>
                  )}
                </div>
                <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
                  {project.period} ({project.status.split(' · ')[0]})
                </span>
              </div>

              <ProjectThumbnail
                title={project.title}
                thumbnail={primaryThumbnail}
                previewVariant={project.previewVariant}
                className="mt-3.5"
              />

              <h3 className="mt-3.5 text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-blue-600 dark:text-slate-50 dark:group-hover:text-sky-400">
                {project.title}
              </h3>
              <p className="mt-1 text-xs font-semibold text-slate-600 dark:text-slate-400">
                {project.role}
              </p>

              {/* Concise 2-3 Line Summary */}
              <p className="mt-3 text-[15px] leading-[1.7] text-slate-700 dark:text-slate-300">
                {project.summary}
              </p>

              {/* Clean Inline Highlights */}
              <div className="mt-3.5 flex flex-wrap gap-x-4 gap-y-1.5">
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

              <div
                className="no-print mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs dark:border-slate-800/80"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:underline dark:text-sky-400"
                  >
                    상세 보기
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  {project.githubUrl.trim() && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  )}
                  {project.youtubeUrl.trim() && (
                    <a
                      href={project.youtubeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100"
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
                      className="inline-flex items-center gap-1 font-mono text-xs text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Notion
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
