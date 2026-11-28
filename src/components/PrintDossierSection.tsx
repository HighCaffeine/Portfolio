import { ALL_PROJECTS } from '../data/portfolioData';

/**
 * PDF 저장(window.print) 시 모달 안에 접혀 있던 모든 프로젝트의
 * 기술 근거 · 핵심 아키텍처 · 트러블슈팅을 A4 문서 포맷으로 펼쳐 출력하는 전용 섹션
 */
export function PrintDossierSection() {
  return (
    <section className="print-only hidden print:block">
      <div className="print-page-break border-b-2 border-slate-300 pb-2 pt-4">
        <h2 className="text-lg font-bold text-slate-900">
          Appendix — Detailed Project Architecture &amp; Troubleshooting
        </h2>
        <p className="text-xs text-slate-700">
          PDF 제출용 전체 프로젝트 상세 구현 및 트러블슈팅 펼침 기록
        </p>
      </div>

      <div className="mt-4 space-y-5">
        {ALL_PROJECTS.map((project) => (
          <article
            key={project.id}
            className="print-avoid-break rounded-lg border border-slate-300 bg-white p-4"
          >
            <div className="flex items-baseline justify-between gap-2 border-b border-slate-200 pb-1.5">
              <div>
                <h3 className="text-sm font-bold text-slate-900">{project.title}</h3>
                <p className="text-xs text-slate-700">{project.role}</p>
              </div>
              <span className="font-mono text-xs text-slate-600">
                {project.period} ({project.status})
              </span>
            </div>

            {/* Architecture */}
            <div className="mt-2.5">
              <p className="font-mono text-xs font-bold uppercase text-blue-700">
                Core Architecture
              </p>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs leading-relaxed text-slate-700">
                {project.details.architecture.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>

            {/* Troubleshooting */}
            {project.details.troubleshooting.length > 0 && (
              <div className="mt-2.5 space-y-2">
                <p className="font-mono text-xs font-bold uppercase text-emerald-700">
                  Troubleshooting
                </p>
                {project.details.troubleshooting.map((ts) => (
                  <div
                    key={ts.title}
                    className="rounded border border-slate-200 bg-slate-50 p-2.5 text-xs leading-relaxed"
                  >
                    <p className="font-bold text-slate-900">{ts.title}</p>
                    <p className="mt-1 text-slate-700">
                      <strong>문제:</strong> {ts.problem}
                    </p>
                    <p className="text-slate-700">
                      <strong>원인:</strong> {ts.cause}
                    </p>
                    <p className="text-slate-700">
                      <strong>해결:</strong> {ts.solution}
                    </p>
                    <p className="text-slate-900">
                      <strong>결과:</strong> {ts.result}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Links */}
            {(project.githubUrl.trim() ||
              (project.extraGithubUrls && project.extraGithubUrls.length > 0) ||
              project.youtubeUrl.trim() ||
              project.notionUrl.trim()) && (
              <div className="mt-2 flex flex-wrap gap-3 border-t border-slate-200 pt-1.5 font-mono text-xs text-slate-700">
                {project.githubUrl.trim() && <span>GitHub: {project.githubUrl}</span>}
                {project.extraGithubUrls?.map((r) => (
                  <span key={r.url}>
                    {r.label}: {r.url}
                  </span>
                ))}
                {project.youtubeUrl.trim() && <span>YouTube: {project.youtubeUrl}</span>}
                {project.notionUrl.trim() && <span>Notion: {project.notionUrl}</span>}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
