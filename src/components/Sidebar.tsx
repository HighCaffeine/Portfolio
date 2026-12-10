import {
  Award,
  BookOpen,
  ExternalLink,
  FileDown,
  Github,
  GraduationCap,
  Mail,
  Moon,
  Sun,
  Terminal,
} from 'lucide-react';
import { PROFILE, SECTION_NAV } from '../data/portfolioData';
import type { Theme } from '../hooks/useTheme';

interface SidebarProps {
  activeSection: string;
  theme: Theme;
  onToggleTheme: () => void;
  onPrint: () => void;
}

export function Sidebar({ activeSection, theme, onToggleTheme, onPrint }: SidebarProps) {
  const hasNotionUrl = Boolean(PROFILE.notionUrl.trim());

  return (
    <aside className="no-print hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:w-72 lg:flex-col lg:border-r lg:border-slate-200 lg:bg-white dark:lg:border-slate-800 dark:lg:bg-[#0F1522]">
      <div className="flex-1 overflow-y-auto px-5 py-6">
        {/* Status Pill */}
        <div className="inline-flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-mono text-xs font-semibold tracking-tight text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
          {PROFILE.statusBadge}
        </div>

        {/* Name & Positioning */}
        <div className="mt-4">
          <div className="flex items-baseline gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              {PROFILE.name}
            </h1>
            <span className="font-mono text-xs font-semibold text-blue-600 dark:text-sky-400">
              @{PROFILE.handle}
            </span>
          </div>
          <p className="mt-1.5 flex items-center gap-1.5 font-mono text-xs font-semibold text-slate-700 dark:text-slate-300">
            <Terminal className="h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-sky-400" />
            {PROFILE.role}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {PROFILE.positioning}
          </p>
        </div>

        {/* Awards Highlight Badge */}
        <div className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50/70 p-3.5 dark:border-emerald-500/30 dark:bg-emerald-500/10">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-wide text-emerald-700 dark:text-emerald-300">
              <Award className="h-3.5 w-3.5" />
              AWARDS
            </span>
          </div>
          <ul className="mt-2 divide-y divide-emerald-200/70 dark:divide-emerald-500/20">
            {PROFILE.awards.map((award) => (
              <li key={`${award.title}-${award.date}`} className="py-2 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                  <span>{award.prize}</span>
                  <span className="shrink-0 opacity-85">{award.date}</span>
                </div>
                <p className="mt-0.5 text-xs font-semibold leading-snug text-slate-900 dark:text-slate-100">
                  {award.title}
                </p>
                {award.project && (
                  <p className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                    프로젝트: {award.project}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Education & Military */}
        <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
          <h2 className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <GraduationCap className="h-3.5 w-3.5" />
            Education &amp; Profile
          </h2>
          <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {PROFILE.education.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact & Links */}
        <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Links &amp; Contact
          </h2>
          <div className="mt-2.5 space-y-2 text-xs">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-md border border-slate-200 bg-slate-50/80 px-3 py-2 font-mono text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50/60 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:border-sky-500/40 dark:hover:text-sky-300"
            >
              <span className="inline-flex items-center gap-2 truncate">
                <Github className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">github.com/HighCaffeine</span>
              </span>
              <ExternalLink className="h-3 w-3 shrink-0 opacity-60" />
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center justify-between rounded-md border border-slate-200 bg-slate-50/80 px-3 py-2 font-mono text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50/60 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:border-sky-500/40 dark:hover:text-sky-300"
            >
              <span className="inline-flex items-center gap-2 truncate">
                <Mail className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{PROFILE.email}</span>
              </span>
            </a>

            {hasNotionUrl && (
              <a
                href={PROFILE.notionUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-md border border-slate-200 bg-slate-50/80 px-3 py-2 font-mono text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50/60 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:border-sky-500/40 dark:hover:text-sky-300"
              >
                <span className="inline-flex items-center gap-2">
                  <BookOpen className="h-3.5 w-3.5 shrink-0" />
                  Notion 상세 문서
                </span>
                <ExternalLink className="h-3 w-3 shrink-0 opacity-60" />
              </a>
            )}
          </div>
        </div>

        {/* Section Table of Contents */}
        <nav
          aria-label="섹션 목차"
          className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800"
        >
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Contents
          </h2>
          <ul className="mt-2.5 space-y-1">
            {SECTION_NAV.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`flex items-center rounded-md border-l-2 px-3 py-1.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border-blue-600 bg-blue-50/80 text-blue-700 dark:border-sky-400 dark:bg-sky-500/10 dark:text-sky-300'
                        : 'border-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-slate-100'
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Bottom Action Bar */}
      <div className="border-t border-slate-200 bg-slate-50/90 px-5 py-3.5 dark:border-slate-800 dark:bg-[#0B0F17]/90">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center justify-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            aria-label={theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400" />
                Light
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-slate-600" />
                Dark
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onPrint}
            title="상세 모달(아키텍처·트러블슈팅)과 다이어그램을 모두 펼친 A4 전체 포트폴리오로 인쇄/저장합니다"
            className="inline-flex items-center justify-center gap-1.5 rounded-md bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-600 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            <FileDown className="h-3.5 w-3.5" />
            PDF 저장
          </button>
        </div>
        <p className="mt-2 text-center font-mono text-[10.5px] leading-tight text-slate-500 dark:text-slate-400">
          PDF 저장 시 상세 아키텍처·트러블슈팅이 전체 포함됩니다
        </p>
      </div>
    </aside>
  );
}
