import { CheckCircle2, TerminalSquare } from 'lucide-react';
import { DEEP_DIVES } from '../data/portfolioData';
import { DeepDiveDiagrams } from './DeepDiveDiagrams';

export function DeepDiveSection() {
  return (
    <section id="deep-dive" className="scroll-mt-20 pt-16 sm:pt-20 lg:scroll-mt-10">
      <div className="border-b border-slate-200 pb-3.5 dark:border-slate-800">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-50">
          Architecture Deep Dive
        </h2>
        <p className="mt-1.5 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          분산 인증, 메모리 재사용, 트랜잭션 원자성과 비동기 병렬 처리의 핵심 동작 구조를 정리했습니다
        </p>
      </div>

      {/* 1-Column Wide Cards with Left Visual / Right Details Split */}
      <div className="mt-6 space-y-6">
        {DEEP_DIVES.map((item) => (
          <article
            key={item.id}
            className="print-card overflow-hidden rounded-xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-[#111827]"
          >
            <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-[1.18fr_1fr] lg:items-center">
              {/* Left Column: Diagram & Optional Log */}
              <div className="min-w-0 max-w-full space-y-3">
                <div className="eng-grid-bg w-full max-w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-50 p-2.5 sm:flex sm:h-56 sm:items-center sm:justify-center sm:p-4 dark:border-slate-800 dark:bg-[#0B0F17]">
                  <DeepDiveDiagrams diagramId={item.diagramId} />
                </div>

                {item.logSnippet && (
                  <div className="min-w-0 max-w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-900 p-3 font-mono text-xs leading-relaxed text-slate-100 sm:p-3.5 print:border-slate-300 print:bg-slate-100 print:text-slate-900 dark:border-slate-700 dark:bg-[#070B12]">
                    <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-400 print:text-emerald-700">
                      <TerminalSquare className="h-3.5 w-3.5 shrink-0" />
                      Runtime Verification Log
                    </div>
                    <div className="space-y-1">
                      {item.logSnippet.map((line) => (
                        <div
                          key={line}
                          className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed"
                        >
                          {line}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Technical Explanation & Checklist */}
              <div className="min-w-0 max-w-full">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold tracking-wide text-blue-600 dark:text-sky-400">
                    {item.tag}
                  </span>
                  <span className="rounded border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {item.projectRef}
                  </span>
                </div>

                <h3 className="mt-2.5 text-lg font-bold leading-snug text-slate-900 sm:text-xl dark:text-slate-50">
                  {item.title}
                </h3>

                <p className="mt-3 text-[15px] leading-[1.75] text-slate-700 dark:text-slate-300">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-700 dark:border-slate-800/80 dark:text-slate-300">
                  {item.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
