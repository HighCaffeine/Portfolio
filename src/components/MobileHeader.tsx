import { Award, FileDown, Github, Mail, Moon, Sun, Terminal } from 'lucide-react';
import { PROFILE, SECTION_NAV } from '../data/portfolioData';
import type { Theme } from '../hooks/useTheme';

interface MobileHeaderProps {
  activeSection: string;
  theme: Theme;
  onToggleTheme: () => void;
  onPrint: () => void;
}

export function MobileHeader({
  activeSection,
  theme,
  onToggleTheme,
  onPrint,
}: MobileHeaderProps) {
  return (
    <>
      {/* Sticky Top Bar (Mobile/Tablet only) */}
      <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur lg:hidden dark:border-slate-800 dark:bg-[#0F1522]/95">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-blue-600 dark:text-sky-400" />
            <span className="text-sm font-bold text-slate-900 dark:text-slate-50">
              {PROFILE.name}
            </span>
            <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
              @{PROFILE.handle}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              aria-label={theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
            <button
              type="button"
              onClick={onPrint}
              className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-white dark:bg-sky-500 dark:text-slate-950"
            >
              <FileDown className="h-3.5 w-3.5" />
              PDF 저장
            </button>
          </div>
        </div>

        {/* Horizontal Section Quick Nav */}
        <nav
          aria-label="모바일 섹션 목차"
          className="flex gap-1.5 overflow-x-auto border-t border-slate-100 px-4 py-2 dark:border-slate-800/80"
        >
          {SECTION_NAV.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white dark:bg-sky-500 dark:text-slate-950'
                    : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {item.shortLabel}
              </a>
            );
          })}
        </nav>
      </header>

      {/* Mobile Profile Summary + Print Header (Visible on <lg and always in Print) */}
      <section className="print-card border-b border-slate-200 bg-white px-4 py-6 lg:hidden print:block print:border-b-2 print:border-slate-300 print:px-0 print:py-4 dark:border-slate-800 dark:bg-[#0F1522]">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="flex items-baseline gap-2">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
                  {PROFILE.name}
                </h1>
                <span className="font-mono text-xs font-semibold text-blue-600 dark:text-sky-400">
                  @{PROFILE.handle} · {PROFILE.role}
                </span>
              </div>
              <p className="mt-1.5 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
                {PROFILE.positioning}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 font-mono text-xs text-slate-700 dark:text-slate-300">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-blue-600"
              >
                <Github className="h-3.5 w-3.5" />
                {PROFILE.githubUrl.replace('https://', '')}
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 hover:text-blue-600"
              >
                <Mail className="h-3.5 w-3.5" />
                {PROFILE.email}
              </a>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3.5 dark:border-emerald-500/30 dark:bg-emerald-500/10">
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300">
                <Award className="h-3.5 w-3.5" />
                수상 경력 ({PROFILE.award.date})
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                {PROFILE.award.title} {PROFILE.award.prize}
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/50">
              <p className="font-mono text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
                Education &amp; Profile
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {PROFILE.education.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
