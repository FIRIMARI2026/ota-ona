import { useState } from 'react';
import { FileDown, FileText, Presentation, SlidersHorizontal } from 'lucide-react';
import {
  DEFAULT_PROJECT_META,
  EXPECTED_OUTCOMES,
  ProjectMeta,
} from './data/projectData';
import { PresentationView } from './components/PresentationView';
import { DocumentView } from './components/DocumentView';
import { ExportPanel } from './components/ExportPanel';
import { VisualFrame } from './components/SchematicVisuals';
import { exportPresentationToPptx, exportProjectToDocx } from './utils/exportHelpers';

type WorkspaceTab = 'presentation' | 'document' | 'export';

export default function App() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('presentation');
  const [meta, setMeta] = useState<ProjectMeta>(DEFAULT_PROJECT_META);
  const [exportingDocx, setExportingDocx] = useState(false);
  const [exportingPptx, setExportingPptx] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'success' | 'error'; text: string } | null>(
    null
  );

  const showToast = (kind: 'success' | 'error', text: string) => {
    setFeedback({ kind, text });
    window.setTimeout(() => {
      setFeedback((curr) => (curr?.text === text ? null : curr));
    }, 4500);
  };

  const handleExportDocx = async () => {
    try {
      setExportingDocx(true);
      await exportProjectToDocx(meta);
      showToast('success', 'DOCX loyiha ishi fayli muvaffaqiyatli yuklab olindi.');
    } catch {
      showToast('error', 'DOCX faylini yaratishda xatolik yuz berdi. Qayta urinib ko‘ring.');
    } finally {
      setExportingDocx(false);
    }
  };

  const handleExportPptx = async () => {
    try {
      setExportingPptx(true);
      await exportPresentationToPptx(meta);
      showToast('success', 'PPTX taqdimot fayli muvaffaqiyatli yuklab olindi.');
    } catch {
      showToast('error', 'PPTX faylini yaratishda xatolik yuz berdi. Qayta urinib ko‘ring.');
    } finally {
      setExportingPptx(false);
    }
  };

  const jumpToTab = (tab: WorkspaceTab) => {
    setActiveTab(tab);
    const workspaceEl = document.getElementById('ish-maydoni');
    if (workspaceEl) {
      workspaceEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F9FC] text-navy-900">
      {/* Top Bar — Strict 3-zone contract */}
      <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-3 px-4 sm:h-16 sm:gap-8 sm:px-8">
          <a
            href="#bosh-sahifa"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="truncate text-[15px] font-bold tracking-tight text-navy-900 whitespace-nowrap sm:text-lg"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Ota-ona hamkorligi
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <button
              type="button"
              onClick={() => jumpToTab('presentation')}
              className="border-b-2 border-transparent py-1 transition-colors hover:border-sky-400 hover:text-navy-900 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Taqdimot
            </button>
            <button
              type="button"
              onClick={() => jumpToTab('document')}
              className="border-b-2 border-transparent py-1 transition-colors hover:border-sky-400 hover:text-navy-900 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Loyiha ishi
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('export');
                window.setTimeout(() => {
                  document.getElementById('illyustratsiyalar')?.scrollIntoView({
                    behavior: 'smooth',
                  });
                }, 80);
              }}
              className="border-b-2 border-transparent py-1 transition-colors hover:border-sky-400 hover:text-navy-900 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Illyustratsiyalar
            </button>
            <button
              type="button"
              onClick={() => jumpToTab('export')}
              className="border-b-2 border-transparent py-1 transition-colors hover:border-sky-400 hover:text-navy-900 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Yuklab olish
            </button>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={handleExportPptx}
              disabled={exportingPptx}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-royal-800 px-3 text-xs font-semibold text-white transition-colors hover:bg-navy-900 disabled:opacity-60 whitespace-nowrap shrink-0 sm:px-4 cursor-pointer"
            >
              <FileDown className="h-3.5 w-3.5" />
              {exportingPptx ? 'Yuklanmoqda…' : 'PPTX yuklash'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="bosh-sahifa" className="mx-auto max-w-[1280px] px-4 pb-14 pt-6 sm:px-8 sm:pb-16 sm:pt-10">
        {/* Hero Split */}
        <section className="grid grid-cols-1 items-stretch gap-6 pb-6 sm:gap-8 sm:pb-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-semibold text-azure-600">
                Loyiha ishi va 8 slaydli taqdimot · {meta.academicYear}
              </p>
              <h1 className="mt-2.5 text-[1.75rem] font-extrabold leading-[1.15] tracking-tight text-navy-900 sm:mt-3 sm:text-4xl lg:text-5xl">
                {meta.title}
              </h1>
              <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-slate-600 sm:mt-4 sm:text-base">
                {meta.subtitle}
              </p>
              <p className="mt-2.5 text-xs text-slate-500 sm:mt-3">
                {meta.organization} · {meta.author} · {meta.duration}
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <button
                type="button"
                onClick={handleExportPptx}
                disabled={exportingPptx}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-royal-800 px-5 text-sm font-semibold text-white transition-colors hover:bg-navy-900 disabled:opacity-60 whitespace-nowrap sm:w-auto cursor-pointer"
              >
                <Presentation className="h-4 w-4 shrink-0" />
                {exportingPptx ? 'Tayyorlanmoqda…' : 'Taqdimotni yuklash (PPTX)'}
              </button>
              <button
                type="button"
                onClick={handleExportDocx}
                disabled={exportingDocx}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-sky-300 bg-white px-5 text-sm font-semibold text-royal-800 transition-colors hover:bg-sky-50 disabled:opacity-60 whitespace-nowrap sm:w-auto cursor-pointer"
              >
                <FileText className="h-4 w-4 shrink-0" />
                {exportingDocx ? 'Tayyorlanmoqda…' : 'Loyiha ishini yuklash (DOCX)'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <VisualFrame
              visualKey="cover"
              aspectClassName="aspect-[16/10] lg:h-full lg:aspect-auto"
              className="h-full"
            />
          </div>
        </section>

        {/* Full-Width 4-Column Target Summary Strip (seamless 2x2 on phone, 4x1 on desktop) */}
        <section
          aria-label="Asosiy maqsadli ko‘rsatkichlar"
          className="mb-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:mb-10 sm:grid-cols-4"
        >
          {EXPECTED_OUTCOMES.map((item) => (
            <div key={item.label} className="bg-white px-4 py-3.5 sm:px-5 sm:py-4">
              <p className="font-mono text-lg font-bold text-royal-800 tabular-nums sm:text-2xl">
                {item.value}
              </p>
              <p className="mt-1 text-xs font-semibold text-navy-900 sm:text-sm">{item.label}</p>
              <p className="mt-0.5 text-[11px] leading-snug text-slate-600 sm:text-xs">
                {item.description}
              </p>
            </div>
          ))}
        </section>

        {/* Interactive Feedback Banner */}
        {feedback && (
          <div
            role="status"
            className={`mb-6 rounded-xl border px-4 py-3 text-sm font-medium ${
              feedback.kind === 'success'
                ? 'border-sky-300 bg-sky-50 text-navy-900'
                : 'border-amber-300 bg-amber-50 text-amber-900'
            }`}
          >
            {feedback.text}
          </div>
        )}

        {/* Workspace Segmented Controls */}
        <div id="ish-maydoni" className="scroll-mt-16 sm:scroll-mt-20">
          <div className="mb-5 flex flex-col gap-3 border-b border-slate-200 pb-4 sm:mb-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div
              role="tablist"
              aria-label="Ko‘rish rejimi"
              className="grid w-full grid-cols-3 rounded-xl border border-slate-200 bg-white p-1 sm:inline-flex sm:w-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'presentation'}
                onClick={() => setActiveTab('presentation')}
                className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-semibold transition-colors whitespace-nowrap sm:min-h-[38px] sm:gap-2 sm:px-4 cursor-pointer ${
                  activeTab === 'presentation'
                    ? 'bg-royal-800 text-white'
                    : 'text-slate-600 hover:bg-sky-50 hover:text-navy-900'
                }`}
              >
                <Presentation className="h-3.5 w-3.5 shrink-0" />
                <span className="sm:hidden">Taqdimot</span>
                <span className="hidden sm:inline">Taqdimot (8 slayd)</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'document'}
                onClick={() => setActiveTab('document')}
                className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-semibold transition-colors whitespace-nowrap sm:min-h-[38px] sm:gap-2 sm:px-4 cursor-pointer ${
                  activeTab === 'document'
                    ? 'bg-royal-800 text-white'
                    : 'text-slate-600 hover:bg-sky-50 hover:text-navy-900'
                }`}
              >
                <FileText className="h-3.5 w-3.5 shrink-0" />
                <span className="sm:hidden">Loyiha ishi</span>
                <span className="hidden sm:inline">Loyiha ishi (7 bo‘lim)</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'export'}
                onClick={() => setActiveTab('export')}
                className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-semibold transition-colors whitespace-nowrap sm:min-h-[38px] sm:gap-2 sm:px-4 cursor-pointer ${
                  activeTab === 'export'
                    ? 'bg-royal-800 text-white'
                    : 'text-slate-600 hover:bg-sky-50 hover:text-navy-900'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" />
                <span className="sm:hidden">Eksport</span>
                <span className="hidden sm:inline">Moslashtirish va eksport</span>
              </button>
            </div>

            <p className="hidden text-xs text-slate-500 sm:block">
              Strelka tugmalari (← / →) yordamida slaydlarni almashtirishingiz mumkin.
            </p>
          </div>

          {activeTab === 'presentation' && (
            <PresentationView
              meta={meta}
              onExportPptx={handleExportPptx}
              exportingPptx={exportingPptx}
            />
          )}

          {activeTab === 'document' && (
            <DocumentView
              meta={meta}
              onExportDocx={handleExportDocx}
              exportingDocx={exportingDocx}
            />
          )}

          {activeTab === 'export' && (
            <ExportPanel
              meta={meta}
              onChangeMeta={setMeta}
              onExportDocx={handleExportDocx}
              onExportPptx={handleExportPptx}
              exportingDocx={exportingDocx}
              exportingPptx={exportingPptx}
            />
          )}
        </div>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 py-6 text-xs text-slate-500 sm:px-8">
          <p>
            {meta.title} · {meta.organization}
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={handleExportDocx}
              className="font-medium text-slate-700 underline-offset-4 hover:text-royal-800 hover:underline cursor-pointer"
            >
              DOCX yuklash
            </button>
            <button
              type="button"
              onClick={handleExportPptx}
              className="font-medium text-slate-700 underline-offset-4 hover:text-royal-800 hover:underline cursor-pointer"
            >
              PPTX yuklash
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
