import { Compass, Layers, TrendingUp } from 'lucide-react';
import { ENGINEERING_NOTES, TECH_STACKS } from '../data/portfolioData';

export function OverviewStackSection() {
  return (
    <section id="overview" className="scroll-mt-20 lg:scroll-mt-10">
      <div className="border-b border-slate-200 pb-3.5 dark:border-slate-800">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-50">
          Overview &amp; Stack
        </h2>
        <p className="mt-1.5 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          엔지니어링 설계 철학과 시행착오 극복 사례, 그리고 핵심 기술 스택을 선택한 근거를 정리했습니다
        </p>
      </div>

      {/* Engineering Notes */}
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {ENGINEERING_NOTES.map((note, idx) => (
          <article
            key={note.id}
            className="print-card rounded-xl border border-slate-200 bg-white p-6 transition-colors dark:border-slate-800 dark:bg-[#111827]"
          >
            <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wide text-blue-600 dark:text-sky-400">
              {idx === 0 ? (
                <Compass className="h-4 w-4 shrink-0" />
              ) : (
                <TrendingUp className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              )}
              <span
                className={
                  idx === 1 ? 'text-emerald-700 dark:text-emerald-400' : undefined
                }
              >
                {note.label}
              </span>
            </div>

            <h3 className="mt-2.5 text-base font-bold leading-snug text-slate-900 dark:text-slate-50">
              {note.title}
            </h3>

            <p className="mt-2.5 text-[15px] font-medium leading-[1.75] text-slate-800 dark:text-slate-100">
              {note.lead}
            </p>

            <ul className="mt-3.5 space-y-2.5 border-t border-slate-100 pt-3.5 dark:border-slate-800/80">
              {note.bullets.map((bullet) => (
                <li
                  key={bullet.keyword}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                >
                  <span
                    className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                      idx === 0
                        ? 'bg-blue-600 dark:bg-sky-400'
                        : 'bg-emerald-600 dark:bg-emerald-400'
                    }`}
                  />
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
        ))}
      </div>

      {/* Core Tech Stack Table */}
      <div className="print-card mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#111827]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-blue-600 dark:text-sky-400" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Core Technology Stack
            </h3>
          </div>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
            Domain · Stack · Production Evidence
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
    </section>
  );
}
