import { DEEP_DIVES } from '../data/portfolioData';
import { DeepDiveDiagrams } from './DeepDiveDiagrams';

export function DeepDiveSection() {
  return (
    <section id="deep-dive" className="scroll-mt-20 pt-16 sm:pt-20 lg:scroll-mt-10">
      <div className="border-b border-slate-200 pb-3.5 dark:border-slate-800">
        <h2 className="border-l-[3px] border-blue-600 pl-3 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:border-sky-400 dark:text-slate-50">
          핵심 구조 정리
        </h2>
        <p className="mt-1.5 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          분산 서버 인증, 원형 버퍼, 거래 트랜잭션, 비동기 병렬 처리의 핵심 동작 흐름을 정리했습니다
        </p>
      </div>

      {/* 1-Column Wide Cards with Left Visual / Right Details Split */}
      <div className="mt-6 space-y-6">
        {DEEP_DIVES.map((item, idx) => (
          <article
            key={item.id}
            className="print-card overflow-hidden rounded-xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-[#111827]"
          >
            <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-[1.18fr_1fr] lg:items-center">
              {/* Left Column: Diagram & Optional Log */}
              <div className="min-w-0 max-w-full space-y-3">
                <div className="eng-grid-bg w-full max-w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-50 p-2.5 sm:flex sm:h-52 sm:items-center sm:justify-center sm:p-4 dark:border-slate-800 dark:bg-[#0B0F17]">
                  <DeepDiveDiagrams diagramId={item.diagramId} />
                </div>

                {item.logSnippet && (
                  <div className="min-w-0 max-w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-900 p-3 font-mono text-xs leading-relaxed text-slate-100 sm:p-3.5 print:border-slate-300 print:bg-slate-100 print:text-slate-900 dark:border-slate-700 dark:bg-[#070B12]">
                    <div className="mb-1.5 border-l-2 border-emerald-400 pl-2 text-xs font-semibold tracking-wider text-emerald-400 print:border-emerald-700 print:text-emerald-700">
                      실행 검증 로그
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
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded border border-slate-300 bg-slate-100 px-1.5 py-0.5 font-mono text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-mono text-xs font-bold tracking-wide text-blue-600 dark:text-sky-400">
                      {item.tag}
                    </span>
                  </div>
                  <span className="rounded border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {item.projectRef}
                  </span>
                </div>

                <h3 className="mt-2.5 text-lg font-bold leading-snug text-slate-900 sm:text-xl dark:text-slate-50">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {item.summary}
                </p>

                <ul className="mt-3 space-y-1.5 border-t border-slate-100 pt-3 text-sm leading-relaxed text-slate-700 dark:border-slate-800/80 dark:text-slate-300">
                  {item.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="select-none font-mono font-bold text-slate-400 dark:text-slate-500"
                      >
                        •
                      </span>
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
