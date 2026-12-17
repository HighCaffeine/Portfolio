import { useMemo, useState } from 'react';
import { AdditionalProjectsSection } from './components/AdditionalProjectsSection';
import { CoreProjectsSection } from './components/CoreProjectsSection';
import { DeepDiveSection } from './components/DeepDiveSection';
import { MobileHeader } from './components/MobileHeader';
import { OverviewStackSection } from './components/OverviewStackSection';
import { PrintPortfolioView } from './components/PrintPortfolioView';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { Sidebar } from './components/Sidebar';
import { PROFILE, SECTION_NAV } from './data/portfolioData';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';
import type { ProjectItem } from './types/portfolio';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const sectionIds = useMemo(() => SECTION_NAV.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      {/* Screen Layout (Hidden during print/PDF export) */}
      <div className="min-h-screen bg-[#FAFAFA] text-slate-900 transition-colors print:hidden dark:bg-[#0B0F17] dark:text-slate-100">
        {/* Desktop Fixed Left Sidebar (288px) */}
        <Sidebar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
          onPrint={handlePrint}
        />

        {/* Right Main Scroll Area (Full width on mobile) */}
        <div className="lg:pl-72">
          {/* Mobile Header + Summary */}
          <MobileHeader
            activeSection={activeSection}
            theme={theme}
            onToggleTheme={toggleTheme}
            onPrint={handlePrint}
          />

          <main className="mx-auto max-w-5xl px-4 py-8 sm:px-8 lg:px-10 lg:py-12">
            <OverviewStackSection onSelectProject={setSelectedProject} />
            <CoreProjectsSection onSelectProject={setSelectedProject} />
            <DeepDiveSection />
            <AdditionalProjectsSection onSelectProject={setSelectedProject} />

            <footer className="mt-16 border-t border-slate-200 pt-6 pb-8 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono">
                  {PROFILE.name} ({PROFILE.handle}) · {PROFILE.role}
                </p>
                <p className="font-mono">
                  Vite · React · TypeScript · Tailwind CSS
                </p>
              </div>
            </footer>
          </main>
        </div>

        {/* Project Detail Slide-Over Modal */}
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>

      {/* Dedicated A4 Print / PDF Document View (Rendered only when printing) */}
      <PrintPortfolioView />
    </>
  );
}

export default App;
