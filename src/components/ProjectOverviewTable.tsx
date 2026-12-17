import { ArrowUpRight, Table2 } from 'lucide-react';
import { ALL_PROJECTS, PROJECT_OVERVIEW_ROWS } from '../data/portfolioData';
import type { ProjectItem, ProjectOverviewRow } from '../types/portfolio';

interface ProjectOverviewTableProps {
  mode: 'screen' | 'print';
  onSelectProject?: (project: ProjectItem) => void;
}

function getStatusBadgeClass(row: ProjectOverviewRow, isPrint: boolean): string {
  if (row.isRepresentative) {
    return isPrint
      ? 'border-blue-300 bg-blue-50 text-blue-700'
      : 'border-blue-200 bg-blue-50 text-blue-700 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300';
  }
  if (row.hasAward) {
    return isPrint
      ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
      : 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300';
  }
  if (row.statusOutcome === '종료') {
    return isPrint
      ? 'border-slate-300 bg-slate-100 text-slate-600'
      : 'border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400';
  }
  return isPrint
    ? 'border-slate-300 bg-slate-50 text-slate-700'
    : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300';
}

export function ProjectOverviewTable({ mode, onSelectProject }: ProjectOverviewTableProps) {
  const isPrint = mode === 'print';

  const handleRowSelect = (projectId: string) => {
    if (!onSelectProject) return;
    const found = ALL_PROJECTS.find((item) => item.id === projectId);
    if (found) {
      onSelectProject(found);
    }
  };

  if (isPrint) {
    return (
      <div className="print-avoid-break mt-2.5 overflow-hidden rounded-lg border border-slate-300 bg-white">
        <div className="flex items-center justify-between border-b border-slate-300 bg-slate-100 px-3 py-1.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900">
            <Table2 className="h-3.5 w-3.5 text-blue-700" />
            전체 프로젝트 일람
          </span>
          <span className="font-mono text-[10px] text-slate-600">중요도순 10개</span>
        </div>

        <table className="w-full border-collapse text-left text-[10px] leading-[1.32]">
          <thead>
            <tr className="border-b border-slate-300 bg-slate-50 text-slate-700">
              <th className="px-2 py-1 font-bold">프로젝트명</th>
              <th className="px-2 py-1 font-bold whitespace-nowrap">구분</th>
              <th className="px-2 py-1 font-bold whitespace-nowrap">기간</th>
              <th className="px-2 py-1 font-bold">담당 역할</th>
              <th className="px-2 py-1 font-bold">주요 기술</th>
              <th className="px-2 py-1 font-bold whitespace-nowrap">상태/성과</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {PROJECT_OVERVIEW_ROWS.map((row) => (
              <tr key={row.projectId} className="print-avoid-break">
                <td className="px-2 py-1 font-bold text-slate-900">{row.title}</td>
                <td className="px-2 py-1 whitespace-nowrap text-slate-700">{row.category}</td>
                <td className="px-2 py-1 font-mono text-[9.5px] whitespace-nowrap text-slate-700">
                  {row.period}
                </td>
                <td className="px-2 py-1 text-slate-800">{row.role}</td>
                <td className="px-2 py-1 font-mono text-[9.5px] text-slate-800">{row.tech}</td>
                <td className="px-2 py-1 whitespace-nowrap">
                  <span
                    className={`inline-block rounded border px-1.5 py-0.5 font-mono text-[9px] font-semibold ${getStatusBadgeClass(
                      row,
                      true
                    )}`}
                  >
                    {row.statusOutcome}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div
      id="project-list"
      className="print-card mt-6 scroll-mt-20 overflow-hidden rounded-xl border border-slate-200 bg-white lg:scroll-mt-10 dark:border-slate-800 dark:bg-[#111827]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex items-center gap-2">
          <Table2 className="h-4 w-4 text-blue-600 dark:text-sky-400" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            전체 프로젝트 일람
          </h3>
        </div>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          중요도순 10개 · 행 클릭 시 상세 보기
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-400">
              <th className="px-4 py-2.5">프로젝트명</th>
              <th className="px-3 py-2.5 whitespace-nowrap">구분</th>
              <th className="px-3 py-2.5 whitespace-nowrap">기간</th>
              <th className="px-3 py-2.5">담당 역할</th>
              <th className="px-3 py-2.5">주요 기술</th>
              <th className="px-4 py-2.5 whitespace-nowrap">상태/성과</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {PROJECT_OVERVIEW_ROWS.map((row) => (
              <tr
                key={row.projectId}
                tabIndex={0}
                role="button"
                aria-label={`${row.title} 상세 보기`}
                onClick={() => handleRowSelect(row.projectId)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleRowSelect(row.projectId);
                  }
                }}
                className="group cursor-pointer transition-colors hover:bg-blue-50/70 focus-visible:bg-blue-50/80 focus-visible:outline-none dark:hover:bg-sky-500/10 dark:focus-visible:bg-sky-500/10"
              >
                <td className="px-4 py-3 font-semibold text-slate-900 transition-colors group-hover:text-blue-600 dark:text-slate-100 dark:group-hover:text-sky-400">
                  <span className="inline-flex items-center gap-1">
                    <span>{row.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-45 transition-opacity group-hover:opacity-100" />
                  </span>
                </td>
                <td className="px-3 py-3 text-xs whitespace-nowrap text-slate-700 dark:text-slate-300">
                  {row.category}
                </td>
                <td className="px-3 py-3 font-mono text-xs whitespace-nowrap text-slate-600 dark:text-slate-400">
                  {row.period}
                </td>
                <td className="px-3 py-3 text-xs text-slate-700 dark:text-slate-300">
                  {row.role}
                </td>
                <td className="px-3 py-3 font-mono text-xs text-slate-700 dark:text-slate-300">
                  {row.tech}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <span
                    className={`inline-block rounded border px-2 py-0.5 font-mono text-xs font-semibold ${getStatusBadgeClass(
                      row,
                      false
                    )}`}
                  >
                    {row.statusOutcome}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
