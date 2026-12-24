import { useState } from 'react';
import { FileDown, FileText, Presentation } from 'lucide-react';
import {
  DEFAULT_PROJECT_META,
  EXPECTED_OUTCOMES,
  ProjectMeta,
} from './data/projectData';
import { PresentationView } from './components/PresentationView';
import { DocumentView } from './components/DocumentView';
import { ExportPanel } from './components/ExportPanel';
import { WorkshopSection } from './components/WorkshopSection';
import { VisualFrame } from './components/SchematicVisuals';
import { exportPresentationToPptx, exportProjectToDocx } from './utils/exportHelpers';

export default function App() {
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

  const scrollToId = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#FBF5EE] text-[#241262]">
      {/* Top Bar — Strict 3-zone contract */}
      <header className="sticky top-0 z-30 border-b border-[#EFE3D5] bg-[#FBF5EE]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-[1340px] items-center justify-between gap-3 px-4 sm:h-16 sm:gap-8 sm:px-8">
          <a
            href="#bosh-sahifa"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="truncate text-[15px] font-extrabold tracking-tight text-[#241262] whitespace-nowrap sm:text-lg"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Ota-ona hamkorligi
          </a>

          <nav className="hidden items-center gap-7 text-sm font-semibold text-[#463C6B] md:flex">
            <button
              type="button"
              onClick={() => scrollToId('trening')}
              className="border-b-2 border-transparent py-1 transition-colors hover:border-[#7C3AED] hover:text-[#241262] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Seminar-trening
            </button>
            <button
              type="button"
              onClick={() => scrollToId('taqdimot')}
              className="border-b-2 border-transparent py-1 transition-colors hover:border-[#F45B69] hover:text-[#241262] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Taqdimot
            </button>
            <button
              type="button"
              onClick={() => scrollToId('loyiha-ishi')}
              className="border-b-2 border-transparent py-1 transition-colors hover:border-[#0DB8A0] hover:text-[#241262] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Loyiha ishi
            </button>
            <button
              type="button"
              onClick={() => scrollToId('eksport')}
              className="border-b-2 border-transparent py-1 transition-colors hover:border-[#F6C13F] hover:text-[#241262] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Yuklab olish
            </button>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={handleExportPptx}
              disabled={exportingPptx}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#241262] px-3 text-xs font-bold text-white transition-colors hover:bg-[#7C3AED] disabled:opacity-60 whitespace-nowrap shrink-0 sm:px-4 cursor-pointer"
            >
              <FileDown className="h-3.5 w-3.5" />
              {exportingPptx ? 'Yuklanmoqda…' : 'PPTX yuklash'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Grand Multi-Section Site */}
      <main
        id="bosh-sahifa"
        className="mx-auto max-w-[1340px] space-y-12 px-4 pb-16 pt-5 sm:space-y-16 sm:px-8 sm:pt-8"
      >
        {/* SIGNATURE HERO BAND (Deep Indigo + Vibrant Geometric Circles!) */}
        <section className="relative overflow-hidden rounded-3xl bg-[#241262] p-6 text-white shadow-[0_24px_60px_rgba(36,18,98,0.18)] sm:p-10 lg:p-14">
          {/* Oversized playful signature circles inspired by user's deck */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#7C3AED] sm:h-96 sm:w-96"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-48 w-48 rounded-full bg-[#0DB8A0] sm:h-72 sm:w-72"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 right-6 h-56 w-56 rounded-full bg-[#F45B69]/95 sm:h-80 sm:w-80"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-16 right-[38%] hidden h-20 w-20 rounded-full bg-[#F6C13F] lg:block"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-block rounded-xl bg-[#F6C13F] px-4 py-1.5 text-xs font-extrabold tracking-wide text-[#241262] sm:text-sm">
                SEMINAR-TRENING · LOYIHA ISHI · 8 SLAYD
              </div>

              <h1 className="mt-5 text-[2rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
                {meta.title}
              </h1>

              <p className="mt-4 max-w-[58ch] text-sm leading-relaxed text-[#E7E1FC] sm:text-lg">
                {meta.subtitle}
              </p>

              <p className="mt-4 text-xs text-[#D5C9F7] sm:text-sm">
                {meta.organization} · {meta.author} · {meta.academicYear}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={() => scrollToId('taqdimot')}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#F6C13F] px-6 text-sm font-extrabold text-[#241262] transition-transform hover:-translate-y-0.5 sm:w-auto whitespace-nowrap cursor-pointer"
                >
                  <Presentation className="h-4 w-4 shrink-0" />
                  Taqdimotni ochish (8 slayd)
                </button>
                <button
                  type="button"
                  onClick={handleExportDocx}
                  disabled={exportingDocx}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20 disabled:opacity-60 sm:w-auto whitespace-nowrap cursor-pointer"
                >
                  <FileText className="h-4 w-4 shrink-0" />
                  {exportingDocx ? 'Tayyorlanmoqda…' : 'Loyiha ishini yuklash (DOCX)'}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <VisualFrame
                visualKey="cover"
                aspectClassName="aspect-[16/10]"
                className="overflow-hidden rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </section>

        {/* Mobile Quick Jump Bar */}
        <nav
          aria-label="Sayt bo‘limlari"
          className="thin-scroll flex gap-2 overflow-x-auto pb-1 md:hidden"
        >
          {[
            { id: 'trening', label: 'Seminar-trening' },
            { id: 'taqdimot', label: '8 slayd taqdimot' },
            { id: 'loyiha-ishi', label: 'Loyiha ishi' },
            { id: 'eksport', label: 'Yuklab olish' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToId(item.id)}
              className="inline-flex min-h-[40px] shrink-0 items-center rounded-lg border border-[#E5D9CA] bg-white px-3.5 text-xs font-bold text-[#241262] whitespace-nowrap cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Feedback Banner */}
        {feedback && (
          <div
            role="status"
            className={`rounded-xl border px-4 py-3 text-sm font-semibold ${
              feedback.kind === 'success'
                ? 'border-[#0DB8A0] bg-[#E8FAF7] text-[#0F5D51]'
                : 'border-[#F45B69] bg-[#FFF0F1] text-[#9B1C2B]'
            }`}
          >
            {feedback.text}
          </div>
        )}

        {/* 4-Column Vibrant Target Summary Strip */}
        <section
          aria-label="Asosiy maqsadli ko‘rsatkichlar"
          className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4"
        >
          {EXPECTED_OUTCOMES.map((item, idx) => {
            const barClass =
              idx === 0
                ? 'bg-[#7C3AED]'
                : idx === 1
                ? 'bg-[#0DB8A0]'
                : idx === 2
                ? 'bg-[#F45B69]'
                : 'bg-[#F6C13F]';
            return (
              <div
                key={item.label}
                className="rounded-2xl bg-white p-5 shadow-[0_6px_24px_rgba(36,18,98,0.05)]"
              >
                <div className={`h-2 w-12 rounded-full ${barClass}`} />
                <p className="mt-4 font-mono text-2xl font-extrabold text-[#241262] tabular-nums sm:text-3xl">
                  {item.value}
                </p>
                <p className="mt-1 text-sm font-bold text-[#241262]">{item.label}</p>
                <p className="mt-1 text-xs leading-snug text-[#463C6B]">{item.description}</p>
              </div>
            );
          })}
        </section>

        {/* SECTION 1: INTERACTIVE SEMINAR-TRENING, TIMER, SIMULATOR & 30-DAY PLAN */}
        <section id="trening" className="scroll-mt-20">
          <WorkshopSection />
        </section>

        {/* SECTION 2: 8-SLIDE PRESENTATION STUDIO (WITH WPS/KEYNOTE LEFT RAIL) */}
        <section
          id="taqdimot"
          className="scroll-mt-20 space-y-6 rounded-3xl border border-[#EFE3D5] bg-white p-4 shadow-[0_8px_30px_rgba(36,18,98,0.05)] sm:p-8 lg:p-10"
        >
          <div className="flex flex-col gap-2 border-b border-[#EFE3D5] pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold text-[#F45B69]">Taqdimot studiyasi</p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#241262] sm:text-4xl">
                8 slaydli interaktiv taqdimot
              </h2>
            </div>
            <p className="max-w-md text-xs text-[#6B5F8F] sm:text-right sm:text-sm">
              Chap paneldan yoki strelka tugmalari (← / →) bilan slaydlarni boshqaring.
            </p>
          </div>

          <PresentationView
            meta={meta}
            onExportPptx={handleExportPptx}
            exportingPptx={exportingPptx}
          />
        </section>

        {/* SECTION 3: FULL 7-SECTION PROJECT DOCUMENT */}
        <section id="loyiha-ishi" className="scroll-mt-20 space-y-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold text-[#0DB8A0]">To‘liq yozma hujjat</p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#241262] sm:text-4xl">
                7 bo‘limli loyiha ishi
              </h2>
            </div>
            <button
              type="button"
              onClick={handleExportDocx}
              disabled={exportingDocx}
              className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-[#0DB8A0] px-4 text-xs font-bold text-white transition-colors hover:bg-[#099783] disabled:opacity-60 sm:w-auto whitespace-nowrap cursor-pointer"
            >
              <FileDown className="h-4 w-4" />
              {exportingDocx ? 'Tayyorlanmoqda…' : 'DOCX yuklab olish'}
            </button>
          </div>

          <DocumentView
            meta={meta}
            onExportDocx={handleExportDocx}
            exportingDocx={exportingDocx}
          />
        </section>

        {/* SECTION 4: CUSTOMIZATION, 8-VISUAL GALLERY & DOWNLOAD HUB */}
        <section id="eksport" className="scroll-mt-20 space-y-6">
          <div>
            <p className="text-xs font-bold text-[#7C3AED]">Moslashtirish va eksport</p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#241262] sm:text-4xl">
              Hujjatlarni o‘zingizga moslab yuklab oling
            </h2>
          </div>

          <ExportPanel
            meta={meta}
            onChangeMeta={setMeta}
            onExportDocx={handleExportDocx}
            onExportPptx={handleExportPptx}
            exportingDocx={exportingDocx}
            exportingPptx={exportingPptx}
          />
        </section>
      </main>

      {/* Bold Deep Indigo Footer */}
      <footer className="bg-[#241262] text-white">
        <div className="mx-auto flex max-w-[1340px] flex-col items-start justify-between gap-5 px-4 py-8 text-sm sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="font-extrabold tracking-tight text-white">{meta.title}</p>
            <p className="mt-1 text-xs text-[#D5C9F7]">
              {meta.organization} · {meta.author} · {meta.academicYear}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleExportDocx}
              className="inline-flex min-h-[40px] items-center rounded-lg border border-white/25 bg-white/10 px-4 text-xs font-semibold text-white hover:bg-white/20 cursor-pointer"
            >
              DOCX yuklash
            </button>
            <button
              type="button"
              onClick={handleExportPptx}
              className="inline-flex min-h-[40px] items-center rounded-lg bg-[#F6C13F] px-4 text-xs font-extrabold text-[#241262] hover:bg-[#fcd268] cursor-pointer"
            >
              PPTX yuklash
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
