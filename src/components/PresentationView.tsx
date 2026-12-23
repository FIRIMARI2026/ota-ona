import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  FileDown,
  Maximize2,
  MessageSquareText,
  Minimize2,
} from 'lucide-react';
import {
  buildPassportFields,
  EXPECTED_OUTCOMES,
  GOAL_TASKS,
  KPI_ROWS,
  MAIN_GOAL,
  MECHANISM_STAGES,
  ProjectMeta,
  RELEVANCE_POINTS,
  RISK_ITEMS,
  ROADMAP_PHASES,
  SLIDES,
} from '../data/projectData';
import { VisualFrame } from './SchematicVisuals';

interface PresentationViewProps {
  meta: ProjectMeta;
  onExportPptx: () => void;
  exportingPptx: boolean;
}

export function PresentationView({
  meta,
  onExportPptx,
  exportingPptx,
}: PresentationViewProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showNotes, setShowNotes] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const stageContainerRef = useRef<HTMLDivElement>(null);

  const activeSlide = SLIDES[activeIndex];
  const passportFields = buildPassportFields(meta);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        setActiveIndex((prev) => Math.min(SLIDES.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        setActiveIndex((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    const el = stageContainerRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fallback ignored in restricted iframe sandboxes
    }
  };

  const renderSlideBody = (slideId: number) => {
    switch (slideId) {
      case 1:
        return (
          <div className="grid h-full grid-cols-1 items-stretch gap-5 bg-gradient-to-br from-[#0F2942] via-[#133252] to-[#1E3A8A] p-5 text-white sm:gap-6 sm:p-8 lg:grid-cols-12 lg:p-10">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-xs font-medium tracking-wide text-sky-300">
                  Loyiha taqdimoti · 8 slayd
                </p>
                <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-white sm:mt-4 sm:text-4xl lg:text-[2.6rem]">
                  {meta.title}
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-sky-100/90 sm:mt-4 sm:text-base">
                  {meta.subtitle}
                </p>
              </div>
              <div className="mt-6 border-t border-sky-300/25 pt-3.5 text-xs text-sky-200 sm:mt-8 sm:pt-4 sm:text-sm">
                <p className="font-medium text-white">{meta.organization}</p>
                <p className="mt-1">
                  {meta.author} · {meta.duration} · {meta.academicYear}
                </p>
              </div>
            </div>
            <div className="flex items-center lg:col-span-6">
              <VisualFrame
                visualKey="cover"
                className="w-full"
                aspectClassName="aspect-[16/10]"
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="grid h-full grid-cols-1 gap-4 p-4 sm:gap-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <tbody>
                    {passportFields.slice(0, 8).map((field, idx) => (
                      <tr
                        key={field.label}
                        className={`flex flex-col border-b border-slate-100 last:border-b-0 sm:table-row ${
                          idx % 2 === 0 ? 'bg-sky-50/45' : 'bg-white'
                        }`}
                      >
                        <th className="px-3.5 pb-0.5 pt-2.5 font-semibold text-navy-900 sm:w-2/5 sm:py-2.5">
                          {field.label}
                        </th>
                        <td className="px-3.5 pb-2.5 pt-0.5 text-slate-700 sm:py-2.5">
                          {field.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <VisualFrame visualKey="passport" aspectClassName="aspect-[16/9]" />
              <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-4">
                <p className="text-xs font-semibold text-royal-800">Kutilayotgan bosh natija</p>
                <p className="mt-1.5 text-sm leading-relaxed text-navy-900">
                  Ota-onalar faol ishtirokini <span className="font-semibold tabular-nums">42%</span> dan{' '}
                  <span className="font-semibold tabular-nums text-azure-600">80%</span> gacha oshirish
                  va davomatni <span className="font-semibold tabular-nums">96%+</span> darajada
                  barqarorlashtirish.
                </p>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="grid h-full grid-cols-1 items-start gap-4 p-4 sm:gap-6 sm:p-8 lg:grid-cols-12">
            <div className="flex flex-col gap-3.5 sm:gap-4 lg:col-span-5">
              <VisualFrame visualKey="relevance" aspectClassName="aspect-[16/9]" />
              <p className="text-sm leading-relaxed text-slate-700">
                Amaliyotda maktab va oila aloqasi ko‘pincha muammo yuzaga kelgandagina boshlanadi.
                Maqsadimiz — kechikuvchi e’lonlardan uzluksiz va tizimli hamkorlikka o‘tish.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:gap-3 lg:col-span-7">
              {RELEVANCE_POINTS.map((pt) => (
                <div
                  key={pt.code}
                  className="rounded-lg border border-slate-200 bg-white px-3.5 py-3 sm:px-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-navy-900">
                      <span className="mr-2 font-mono text-xs text-azure-600">{pt.code}</span>
                      {pt.title}
                    </h3>
                    <span className="text-xs font-medium text-royal-800">{pt.metric}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                    {pt.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="flex h-full flex-col gap-4 p-4 sm:gap-5 sm:p-8">
            <div className="rounded-lg border border-sky-200 bg-sky-50/80 px-4 py-3 sm:px-5 sm:py-3.5">
              <p className="text-xs font-semibold text-azure-600">Bosh maqsad</p>
              <p className="mt-1 text-sm font-medium leading-relaxed text-navy-900 sm:text-[15px]">
                {MAIN_GOAL}
              </p>
            </div>
            <div className="grid flex-1 grid-cols-1 items-center gap-4 sm:gap-6 lg:grid-cols-12">
              <div className="divide-y divide-slate-200/80 lg:col-span-7">
                {GOAL_TASKS.map((t) => (
                  <div key={t.number} className="grid grid-cols-[2rem_1fr] gap-2 py-2.5 first:pt-0">
                    <span className="font-mono text-sm font-semibold text-azure-600 tabular-nums">
                      {t.number}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-navy-900">{t.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{t.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="lg:col-span-5">
                <VisualFrame visualKey="goals" aspectClassName="aspect-[16/10]" />
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="flex h-full flex-col justify-between gap-4 p-4 sm:p-8">
            <div className="mx-auto w-full max-w-2xl">
              <VisualFrame visualKey="mechanism" aspectClassName="aspect-[16/9] sm:aspect-[16/6]" />
            </div>
            <div className="grid grid-cols-1 gap-3.5 sm:gap-4 md:grid-cols-3">
              {MECHANISM_STAGES.map((stage, idx) => (
                <div
                  key={stage.stageNumber}
                  className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-4"
                >
                  <div>
                    <div
                      className={`mb-2 inline-block text-xs font-semibold ${
                        idx === 0
                          ? 'text-royal-800'
                          : idx === 1
                          ? 'text-azure-600'
                          : 'text-navy-900'
                      }`}
                    >
                      {stage.stageNumber} · {stage.subtitle}
                    </div>
                    <h3 className="text-base font-bold text-navy-900">{stage.title}</h3>
                    <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-600">
                      {stage.actions.slice(0, 3).map((act) => (
                        <li key={act} className="flex gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sky-500" />
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="mt-3 border-t border-slate-100 pt-2 text-[11px] font-medium text-azure-600">
                    {stage.frequency}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      case 6:
        return (
          <div className="grid h-full grid-cols-1 items-start gap-4 p-4 sm:gap-5 sm:p-8 lg:grid-cols-12">
            {/* Mobile KPI Cards */}
            <div className="grid grid-cols-1 gap-2.5 md:hidden">
              {KPI_ROWS.map((row) => (
                <div
                  key={row.indicator}
                  className="rounded-lg border border-slate-200 bg-white p-3.5"
                >
                  <p className="text-sm font-semibold leading-snug text-navy-900">
                    {row.indicator}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                    <span className="text-slate-500">
                      Boshlang‘ich:{' '}
                      <strong className="font-mono text-slate-700 tabular-nums">
                        {row.baseline}
                      </strong>
                    </span>
                    <span className="text-slate-500">
                      Maqsad:{' '}
                      <strong className="font-mono text-azure-600 tabular-nums">{row.target}</strong>
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] text-slate-500">
                    {row.frequency} · {row.owner}
                  </p>
                </div>
              ))}
            </div>

            {/* Desktop KPI Table */}
            <div className="hidden overflow-x-auto rounded-lg border border-slate-200 bg-white md:block lg:col-span-8">
              <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-royal-800 text-white">
                    <th className="px-3 py-2.5 font-semibold">KPI ko‘rsatkichi</th>
                    <th className="px-2.5 py-2.5 text-center font-semibold">Boshlang‘ich</th>
                    <th className="px-2.5 py-2.5 text-center font-semibold">Maqsad</th>
                    <th className="px-2.5 py-2.5 font-semibold">Davriylik</th>
                    <th className="px-2.5 py-2.5 font-semibold">Mas’ul</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {KPI_ROWS.map((row, idx) => (
                    <tr key={row.indicator} className={idx % 2 === 1 ? 'bg-sky-50/40' : 'bg-white'}>
                      <td className="px-3 py-2 font-medium text-navy-900">{row.indicator}</td>
                      <td className="px-2.5 py-2 text-center font-mono text-slate-600 tabular-nums">
                        {row.baseline}
                      </td>
                      <td className="px-2.5 py-2 text-center font-mono font-semibold text-azure-600 tabular-nums">
                        {row.target}
                      </td>
                      <td className="px-2.5 py-2 text-slate-600">{row.frequency}</td>
                      <td className="px-2.5 py-2 text-slate-600">{row.owner}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex flex-col gap-3.5 lg:col-span-4">
              <VisualFrame visualKey="kpi" aspectClassName="aspect-[16/10]" />
              <div className="rounded-lg border border-sky-200 bg-sky-50/60 p-4 text-xs leading-relaxed text-slate-700">
                <p className="font-semibold text-navy-900">Monitoring tamoyili</p>
                <p className="mt-1.5">
                  Haftalik dashboard yangilanishi, oylik 3 savolli anonim so‘rovnoma va choraklik
                  taqqoslama tahlil orqali qarorlar faktga tayanadi.
                </p>
              </div>
            </div>
          </div>
        );

      case 7:
        return (
          <div className="flex h-full flex-col gap-4 p-4 sm:p-8">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
              {EXPECTED_OUTCOMES.map((o) => (
                <div
                  key={o.label}
                  className="rounded-lg border border-sky-200/90 bg-sky-50/60 px-3 py-2.5 text-center"
                >
                  <p className="font-mono text-base font-bold text-royal-800 tabular-nums sm:text-xl">
                    {o.value}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-700 sm:text-xs">{o.label}</p>
                </div>
              ))}
            </div>
            <div className="grid flex-1 grid-cols-1 items-start gap-4 sm:gap-5 lg:grid-cols-12">
              {/* Mobile Risk Cards */}
              <div className="grid grid-cols-1 gap-2.5 md:hidden">
                {RISK_ITEMS.map((r) => (
                  <div
                    key={r.risk}
                    className="rounded-lg border border-slate-200 bg-white p-3.5 text-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-semibold text-navy-900">{r.risk}</p>
                      <span
                        className={`shrink-0 font-semibold ${
                          r.level === 'Yuqori'
                            ? 'text-amber-700'
                            : r.level === 'O‘rta'
                            ? 'text-azure-600'
                            : 'text-teal-700'
                        }`}
                      >
                        {r.level}
                      </span>
                    </div>
                    <p className="mt-1.5 leading-relaxed text-slate-600">{r.mitigation}</p>
                  </div>
                ))}
              </div>

              {/* Desktop Risk Table */}
              <div className="hidden overflow-x-auto rounded-lg border border-slate-200 bg-white md:block lg:col-span-7">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="bg-navy-900 text-white">
                      <th className="px-3 py-2 font-semibold">Xavf</th>
                      <th className="px-2.5 py-2 font-semibold">Daraja</th>
                      <th className="px-3 py-2 font-semibold">Kamaytirish chorasi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {RISK_ITEMS.map((r, idx) => (
                      <tr key={r.risk} className={idx % 2 === 1 ? 'bg-sky-50/40' : 'bg-white'}>
                        <td className="px-3 py-2 font-medium text-navy-900">{r.risk}</td>
                        <td className="px-2.5 py-2 font-semibold whitespace-nowrap">
                          <span
                            className={
                              r.level === 'Yuqori'
                                ? 'text-amber-700'
                                : r.level === 'O‘rta'
                                ? 'text-azure-600'
                                : 'text-teal-700'
                            }
                          >
                            {r.level}
                          </span>
                        </td>
                        <td className="px-3 py-2 text-slate-600">{r.mitigation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="lg:col-span-5">
                <VisualFrame visualKey="risks" aspectClassName="aspect-[16/10]" />
              </div>
            </div>
          </div>
        );

      case 8:
        return (
          <div className="flex h-full flex-col justify-between gap-4 p-4 sm:p-8">
            <div className="mx-auto w-full max-w-2xl">
              <VisualFrame visualKey="roadmap" aspectClassName="aspect-[16/9] sm:aspect-[16/6]" />
            </div>
            <div className="grid grid-cols-1 gap-3.5 sm:gap-4 md:grid-cols-3">
              {ROADMAP_PHASES.map((phase, idx) => (
                <div
                  key={phase.month}
                  className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-4"
                >
                  <div>
                    <p
                      className={`text-xs font-semibold ${
                        idx === 0
                          ? 'text-azure-600'
                          : idx === 1
                          ? 'text-royal-800'
                          : 'text-navy-900'
                      }`}
                    >
                      {phase.month}
                    </p>
                    <h3 className="mt-0.5 text-sm font-bold text-navy-900">{phase.title}</h3>
                    <ul className="mt-2 space-y-1.5 text-xs leading-snug text-slate-600 sm:text-[11.5px]">
                      {phase.milestones.map((ms) => (
                        <li key={ms} className="flex gap-1.5">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sky-500" />
                          <span>{ms}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="mt-3 border-t border-slate-100 pt-2 text-[11px] font-medium text-royal-800">
                    {phase.checkpoint}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section aria-label="8 slaydli taqdimot" className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5 text-sm text-slate-600">
          <span className="font-mono font-semibold text-navy-900 tabular-nums whitespace-nowrap">
            {activeSlide.code}
          </span>
          <span aria-hidden="true">·</span>
          <span className="truncate font-medium text-navy-900">{activeSlide.title}</span>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:flex sm:items-center">
          <button
            type="button"
            onClick={() => setShowNotes((prev) => !prev)}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 transition-colors hover:border-sky-300 hover:text-navy-900 whitespace-nowrap sm:min-h-[38px] sm:px-3 cursor-pointer"
          >
            <MessageSquareText className="h-3.5 w-3.5 shrink-0" />
            <span className="sm:hidden">{showNotes ? 'Yashirish' : 'Izoh'}</span>
            <span className="hidden sm:inline">
              {showNotes ? 'Izohni yashirish' : 'Ma’ruzachi izohi'}
            </span>
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 transition-colors hover:border-sky-300 hover:text-navy-900 whitespace-nowrap sm:min-h-[38px] sm:px-3 cursor-pointer"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="h-3.5 w-3.5 shrink-0" />
                <span>Chiqish</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5 shrink-0" />
                <span className="sm:hidden">Ekran</span>
                <span className="hidden sm:inline">To‘liq ekran</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={onExportPptx}
            disabled={exportingPptx}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-royal-800 px-2.5 text-xs font-medium text-white transition-colors hover:bg-navy-900 disabled:opacity-60 whitespace-nowrap sm:min-h-[38px] sm:px-3.5 cursor-pointer"
          >
            <FileDown className="h-3.5 w-3.5 shrink-0" />
            <span className="sm:hidden">{exportingPptx ? 'Kutib…' : 'PPTX'}</span>
            <span className="hidden sm:inline">
              {exportingPptx ? 'Tayyorlanmoqda…' : 'PPTX yuklash'}
            </span>
          </button>
        </div>
      </div>

      {/* Main 16:9 Slide Stage */}
      <div
        ref={stageContainerRef}
        className={`flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm ${
          isFullscreen ? 'justify-center bg-[#091B2E] p-4' : ''
        }`}
      >
        <div
          className={`flex flex-col bg-[#F8FBFE] ${
            isFullscreen ? 'mx-auto w-full max-w-[1280px] rounded-xl overflow-hidden shadow-2xl' : ''
          }`}
        >
          {/* Slide Header (hidden on cover slide 1) */}
          {activeSlide.id !== 1 && (
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3.5 sm:px-8 sm:py-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-azure-600">{activeSlide.kicker}</p>
                <h2 className="truncate text-lg font-bold tracking-tight text-navy-900 sm:text-2xl">
                  {activeSlide.title}
                </h2>
              </div>
              <span className="font-mono text-xs font-medium text-slate-500 tabular-nums whitespace-nowrap shrink-0">
                {activeSlide.code}
              </span>
            </div>
          )}

          {/* Slide Canvas */}
          <div className="flex-1 lg:min-h-[520px]">{renderSlideBody(activeSlide.id)}</div>

          {/* Slide Footer Navigation */}
          <div className="flex items-center justify-between border-t border-slate-200 bg-white px-3 py-2.5 sm:px-6">
            <span className="hidden text-xs text-slate-500 sm:inline">
              {meta.title} · {meta.academicYear}
            </span>
            <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-end">
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                disabled={activeIndex === 0}
                className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-medium text-navy-900 transition-colors hover:bg-sky-50 disabled:opacity-40 whitespace-nowrap sm:min-h-[38px] sm:px-3 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                Oldingi
              </button>
              <span className="px-2 font-mono text-xs text-slate-600 tabular-nums">
                {activeIndex + 1} / {SLIDES.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => Math.min(SLIDES.length - 1, prev + 1))}
                disabled={activeIndex === SLIDES.length - 1}
                className="inline-flex min-h-[44px] items-center gap-1 rounded-lg bg-azure-600 px-3.5 text-xs font-medium text-white transition-colors hover:bg-royal-800 disabled:opacity-40 whitespace-nowrap sm:min-h-[38px] sm:px-3 cursor-pointer"
              >
                Keyingi
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Thumbnail Strip */}
      <div
        className="thin-scroll flex gap-2.5 overflow-x-auto pb-1.5"
        role="tablist"
        aria-label="Slaydlar ro‘yxati"
      >
        {SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(idx)}
              className={`flex min-w-[146px] max-w-[170px] flex-col rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                isActive
                  ? 'border-azure-600 bg-sky-50/80 ring-1 ring-azure-600/30'
                  : 'border-slate-200 bg-white hover:border-sky-300'
              }`}
            >
              <div className="mb-2 flex items-center justify-between text-[11px]">
                <span
                  className={`font-mono font-semibold tabular-nums ${
                    isActive ? 'text-azure-600' : 'text-slate-500'
                  }`}
                >
                  {String(slide.id).padStart(2, '0')}
                </span>
                <span className="text-slate-500 truncate">{slide.kicker}</span>
              </div>
              <p className="line-clamp-2 text-xs font-semibold leading-snug text-navy-900">
                {slide.title}
              </p>
            </button>
          );
        })}
      </div>

      {/* Speaker Notes */}
      {showNotes && (
        <div className="rounded-xl border border-slate-200 bg-white px-5 py-4">
          <p className="text-xs font-semibold text-azure-600">
            Ma’ruzachi izohi · {activeSlide.code}
          </p>
          <p className="mt-1.5 max-w-[82ch] text-sm leading-relaxed text-slate-700">
            {activeSlide.speakerNotes}
          </p>
        </div>
      )}
    </section>
  );
}
