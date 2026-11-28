import { useMemo, useState } from 'react';
import { AdditionalProjectsSection } from './components/AdditionalProjectsSection';
import { CoreProjectsSection } from './components/CoreProjectsSection';
import { DeepDiveSection } from './components/DeepDiveSection';
import { MobileHeader } from './components/MobileHeader';
import { OverviewStackSection } from './components/OverviewStackSection';
import { PrintDossierSection } from './components/PrintDossierSection';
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
    <div className="min-h-screen bg-[#FAFAFA] text-slate-900 transition-colors dark:bg-[#0B0F17] dark:text-slate-100">
      {/* Desktop Fixed Left Sidebar (288px) */}
      <Sidebar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        onPrint={handlePrint}
      />

      {/* Right Main Scroll Area (Full width on mobile & print) */}
      <div className="print-reset-layout lg:pl-72">
        {/* Mobile Header + Print Profile Header */}
        <MobileHeader
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
          onPrint={handlePrint}
        />

        <main className="mx-auto max-w-5xl px-4 py-8 sm:px-8 lg:px-10 lg:py-12 print:max-w-none print:px-0 print:py-4">
          <OverviewStackSection />
          <CoreProjectsSection onSelectProject={setSelectedProject} />
          <DeepDiveSection />
          <AdditionalProjectsSection onSelectProject={setSelectedProject} />
          <PrintDossierSection />

          <footer className="mt-16 border-t border-slate-200 pt-6 pb-8 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400 print:mt-8 print:pb-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono">
                {PROFILE.name} ({PROFILE.handle}) · {PROFILE.role}
              </p>
              <p className="font-mono">
                Built with Vite · React · TypeScript · Tailwind CSS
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
  );
}

export default App;
