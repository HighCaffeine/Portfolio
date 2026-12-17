import { Compass, Layers, TrendingUp } from 'lucide-react';
import { ENGINEERING_NOTES, TECH_STACKS } from '../data/portfolioData';
import type { ProjectItem } from '../types/portfolio';
import { ProjectOverviewTable } from './ProjectOverviewTable';

interface OverviewStackSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function OverviewStackSection({ onSelectProject }: OverviewStackSectionProps) {
  const directionNote = ENGINEERING_NOTES[0];
  const transferNote = ENGINEERING_NOTES[1];

  return (
    <section id="overview" className="scroll-mt-20 lg:scroll-mt-10">
      {/* 1. 개발 방향 */}
      {directionNote && (
        <article className="print-card rounded-xl border border-slate-200 bg-white p-6 transition-colors dark:border-slate-800 dark:bg-[#111827]">
          <h2 className="flex items-center gap-2 text-lg font-bold leading-snug text-slate-900 dark:text-slate-50">
            <Compass className="h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
            <span>{directionNote.title}</span>
          </h2>

          <p className="mt-2.5 text-[15px] font-medium leading-[1.75] text-slate-800 dark:text-slate-100">
            {directionNote.lead}
          </p>

          <ul className="mt-3.5 space-y-2.5 border-t border-slate-100 pt-3.5 dark:border-slate-800/80">
            {directionNote.bullets.map((bullet) => (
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
        </article>
      )}

      {/* 2. 전체 프로젝트 일람표 */}
      <ProjectOverviewTable mode="screen" onSelectProject={onSelectProject} />

      {/* 3. 보유 기술 */}
      <div
        id="tech-stack"
        className="print-card mt-6 scroll-mt-20 overflow-hidden rounded-xl border border-slate-200 bg-white lg:scroll-mt-10 dark:border-slate-800 dark:bg-[#111827]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-blue-600 dark:text-sky-400" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              보유 기술
            </h3>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            분야 · 기술 · 적용 내용
          </span>
        </div>

        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {TECH_STACKS.map((group) => (
            <div
              key={group.category}
              className="grid gap-4 px-5 py-5 md:grid-cols-[225px_1fr]"
            >
              <div>
                <span className="inline-block rounded border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-xs font-semibold tracking-wide text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {group.badge}
                </span>
                <p className="mt-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                  {group.category}
                </p>
              </div>

              <div className="space-y-3">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className="grid gap-1 lg:grid-cols-[265px_1fr] lg:items-baseline lg:gap-4"
                  >
                    <span className="font-mono text-sm font-semibold text-blue-700 dark:text-sky-400">
                      {item.name}
                    </span>
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {item.evidence}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. 앞선 경험을 다음 작업으로 이어간 과정 */}
      {transferNote && (
        <article className="print-card mt-6 rounded-xl border border-slate-200 bg-white p-6 transition-colors dark:border-slate-800 dark:bg-[#111827]">
          <h3 className="flex items-center gap-2 text-base font-bold leading-snug text-slate-900 dark:text-slate-50">
            <TrendingUp className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span>{transferNote.title}</span>
          </h3>

          <p className="mt-2.5 text-[15px] font-medium leading-[1.75] text-slate-800 dark:text-slate-100">
            {transferNote.lead}
          </p>

          <ul className="mt-3.5 space-y-2.5 border-t border-slate-100 pt-3.5 dark:border-slate-800/80">
            {transferNote.bullets.map((bullet) => (
              <li
                key={bullet.keyword}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                <span>
                  <strong className="font-semibold text-slate-900 dark:text-slate-100">
                    {bullet.keyword}:
                  </strong>{' '}
                  {bullet.text}
                </span>
              </li>
            ))}
          </ul>
        </article>
      )}
    </section>
  );
}
