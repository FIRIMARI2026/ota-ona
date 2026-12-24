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

const STAGE_BAR_COLORS = ['bg-[#7C3AED]', 'bg-[#F45B69]', 'bg-[#0DB8A0]'];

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
          <div className="relative grid h-full grid-cols-1 items-stretch gap-5 overflow-hidden bg-[#241262] p-5 text-white sm:gap-6 sm:p-8 lg:grid-cols-12 lg:p-10">
            {/* Signature decorative geometric circles inspired by reference deck */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#7C3AED] opacity-90 sm:h-64 sm:w-64"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-14 h-36 w-36 rounded-full bg-[#0DB8A0] opacity-90 sm:h-48 sm:w-48"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-10 right-16 hidden h-16 w-16 rounded-full bg-[#F6C13F] lg:block"
            />

            <div className="relative z-10 flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="inline-block rounded-lg bg-[#F6C13F] px-3 py-1 text-xs font-extrabold text-[#241262]">
                  LOYIHA TAQDIMOTI · 8 SLAYD
                </p>
                <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.45rem]">
                  {meta.title}
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#E3DCFA] sm:mt-4 sm:text-[15px]">
                  {meta.subtitle}
                </p>
              </div>
              <div className="mt-6 border-t border-white/20 pt-3.5 text-xs text-[#D5C9F7] sm:mt-8 sm:pt-4 sm:text-sm">
                <p className="font-semibold text-white">{meta.organization}</p>
                <p className="mt-1">
                  {meta.author} · {meta.duration} · {meta.academicYear}
                </p>
              </div>
            </div>

            <div className="relative z-10 flex items-center lg:col-span-6">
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
          <div className="grid h-full grid-cols-1 gap-4 p-4 sm:gap-6 sm:p-7 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-xl border border-[#EFE3D5] bg-white shadow-sm">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <tbody>
                    {passportFields.slice(0, 8).map((field, idx) => (
                      <tr
                        key={field.label}
                        className={`flex flex-col border-b border-[#F3E9DE] last:border-b-0 sm:table-row ${
                          idx % 2 === 0 ? 'bg-[#FBF8F4]' : 'bg-white'
                        }`}
                      >
                        <th className="px-3.5 pb-0.5 pt-2.5 font-bold text-[#241262] sm:w-2/5 sm:py-2.5">
                          {field.label}
                        </th>
                        <td className="px-3.5 pb-2.5 pt-0.5 text-[#463C6B] sm:py-2.5">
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
              <div className="rounded-xl bg-[#241262] p-4 text-white">
                <div className="h-1.5 w-10 rounded-full bg-[#F6C13F]" />
                <p className="mt-2.5 text-xs font-semibold text-[#F6C13F]">
                  Kutilayotgan bosh natija
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#F2EEFC]">
                  Ota-onalar faol ishtirokini <span className="font-bold tabular-nums">42%</span> dan{' '}
                  <span className="font-bold text-[#0DB8A0] tabular-nums">80%</span> gacha oshirish
                  va davomatni <span className="font-bold tabular-nums">96%+</span> darajada
                  barqarorlashtirish.
                </p>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="grid h-full grid-cols-1 items-start gap-4 p-4 sm:gap-6 sm:p-7 lg:grid-cols-12">
            <div className="flex flex-col gap-3.5 sm:gap-4 lg:col-span-5">
              <VisualFrame visualKey="relevance" aspectClassName="aspect-[16/9]" />
              <div className="rounded-xl bg-[#7C3AED] px-4 py-3.5 text-white">
                <p className="text-xs font-semibold leading-relaxed sm:text-sm">
                  Maqsad — muammo yuzaga kelgandan keyin emas, undan oldin muloqot qiladigan tizim
                  yaratish.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:gap-3 lg:col-span-7">
              {RELEVANCE_POINTS.map((pt, idx) => (
                <div
                  key={pt.code}
                  className="rounded-xl bg-white px-4 py-3 shadow-[0_4px_16px_rgba(36,18,98,0.04)]"
                >
                  <div
                    className={`mb-2 h-1.5 w-10 rounded-full ${
                      STAGE_BAR_COLORS[idx % STAGE_BAR_COLORS.length]
                    }`}
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#241262]">
                      <span className="mr-2 font-mono text-xs text-[#7C3AED]">{pt.code}</span>
                      {pt.title}
                    </h3>
                    <span className="text-xs font-semibold text-[#F45B69]">{pt.metric}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#463C6B] sm:text-[13px]">
                    {pt.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="flex h-full flex-col gap-4 p-4 sm:gap-5 sm:p-7">
            <div className="rounded-xl bg-[#241262] px-5 py-3.5 text-white">
              <p className="text-xs font-semibold text-[#F6C13F]">Bosh maqsad</p>
              <p className="mt-1 text-sm font-medium leading-relaxed sm:text-[15px]">{MAIN_GOAL}</p>
            </div>
            <div className="grid flex-1 grid-cols-1 items-center gap-4 sm:gap-6 lg:grid-cols-12">
              <div className="divide-y divide-[#EFE3D5] lg:col-span-7">
                {GOAL_TASKS.map((t, idx) => (
                  <div key={t.number} className="grid grid-cols-[2rem_1fr] gap-2 py-2.5 first:pt-0">
                    <span
                      className={`font-mono text-sm font-bold tabular-nums ${
                        idx % 3 === 0
                          ? 'text-[#7C3AED]'
                          : idx % 3 === 1
                          ? 'text-[#F45B69]'
                          : 'text-[#0DB8A0]'
                      }`}
                    >
                      {t.number}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#241262]">{t.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#463C6B]">{t.detail}</p>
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
          <div className="flex h-full flex-col justify-between gap-4 p-4 sm:p-7">
            <div className="mx-auto w-full max-w-2xl">
              <VisualFrame visualKey="mechanism" aspectClassName="aspect-[16/9] sm:aspect-[16/6]" />
            </div>
            <div className="grid grid-cols-1 gap-3.5 sm:gap-4 md:grid-cols-3">
              {MECHANISM_STAGES.map((stage, idx) => (
                <div
                  key={stage.stageNumber}
                  className="flex flex-col justify-between rounded-xl bg-white p-4 shadow-[0_4px_18px_rgba(36,18,98,0.05)]"
                >
                  <div>
                    <div className={`mb-3 h-2 w-12 rounded-full ${STAGE_BAR_COLORS[idx]}`} />
                    <div className="text-xs font-semibold text-[#6B5F8F]">
                      {stage.stageNumber} · {stage.subtitle}
                    </div>
                    <h3 className="mt-0.5 text-base font-bold text-[#241262]">{stage.title}</h3>
                    <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#463C6B]">
                      {stage.actions.slice(0, 3).map((act) => (
                        <li key={act} className="flex gap-2">
                          <span
                            className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${STAGE_BAR_COLORS[idx]}`}
                          />
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="mt-3 border-t border-[#F3E9DE] pt-2 text-[11px] font-semibold text-[#241262]">
                    {stage.frequency}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      case 6:
        return (
          <div className="grid h-full grid-cols-1 items-start gap-4 p-4 sm:gap-5 sm:p-7 lg:grid-cols-12">
            {/* Mobile KPI Cards */}
            <div className="grid grid-cols-1 gap-2.5 md:hidden">
              {KPI_ROWS.map((row) => (
                <div key={row.indicator} className="rounded-xl bg-white p-3.5 shadow-sm">
                  <p className="text-sm font-bold leading-snug text-[#241262]">{row.indicator}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                    <span className="text-[#6B5F8F]">
                      Boshlang‘ich:{' '}
                      <strong className="font-mono text-[#241262] tabular-nums">
                        {row.baseline}
                      </strong>
                    </span>
                    <span className="text-[#6B5F8F]">
                      Maqsad:{' '}
                      <strong className="font-mono text-[#0DB8A0] tabular-nums">{row.target}</strong>
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#6B5F8F]">
                    {row.frequency} · {row.owner}
                  </p>
                </div>
              ))}
            </div>

            {/* Desktop KPI Table */}
            <div className="hidden overflow-x-auto rounded-xl border border-[#EFE3D5] bg-white shadow-sm md:block lg:col-span-8">
              <table className="w-full min-w-[500px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-[#241262] text-white">
                    <th className="px-3 py-2.5 font-semibold">KPI ko‘rsatkichi</th>
                    <th className="px-2.5 py-2.5 text-center font-semibold">Boshlang‘ich</th>
                    <th className="px-2.5 py-2.5 text-center font-semibold">Maqsad</th>
                    <th className="px-2.5 py-2.5 font-semibold">Davriylik</th>
                    <th className="px-2.5 py-2.5 font-semibold">Mas’ul</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3E9DE]">
                  {KPI_ROWS.map((row, idx) => (
                    <tr key={row.indicator} className={idx % 2 === 1 ? 'bg-[#FBF8F4]' : 'bg-white'}>
                      <td className="px-3 py-2 font-semibold text-[#241262]">{row.indicator}</td>
                      <td className="px-2.5 py-2 text-center font-mono text-[#6B5F8F] tabular-nums">
                        {row.baseline}
                      </td>
                      <td className="px-2.5 py-2 text-center font-mono font-bold text-[#0F9E8B] tabular-nums">
                        {row.target}
                      </td>
                      <td className="px-2.5 py-2 text-[#463C6B]">{row.frequency}</td>
                      <td className="px-2.5 py-2 text-[#463C6B]">{row.owner}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex flex-col gap-3.5 lg:col-span-4">
              <VisualFrame visualKey="kpi" aspectClassName="aspect-[16/10]" />
              <div className="rounded-xl bg-[#F6C13F] p-4 text-xs leading-relaxed text-[#241262]">
                <p className="font-extrabold">Monitoring tamoyili</p>
                <p className="mt-1">
                  Haftalik dashboard yangilanishi, oylik 3 savolli anonim so‘rovnoma va choraklik
                  taqqoslama tahlil.
                </p>
              </div>
            </div>
          </div>
        );

      case 7:
        return (
          <div className="flex h-full flex-col gap-4 p-4 sm:p-7">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
              {EXPECTED_OUTCOMES.map((o, idx) => (
                <div
                  key={o.label}
                  className={`rounded-xl px-3 py-2.5 text-center text-white ${
                    idx === 0
                      ? 'bg-[#7C3AED]'
                      : idx === 1
                      ? 'bg-[#0DB8A0]'
                      : idx === 2
                      ? 'bg-[#F45B69]'
                      : 'bg-[#241262]'
                  }`}
                >
                  <p className="font-mono text-base font-extrabold tabular-nums sm:text-xl">
                    {o.value}
                  </p>
                  <p className="mt-0.5 text-[11px] opacity-95 sm:text-xs">{o.label}</p>
                </div>
              ))}
            </div>
            <div className="grid flex-1 grid-cols-1 items-start gap-4 sm:gap-5 lg:grid-cols-12">
              {/* Mobile Risk Cards */}
              <div className="grid grid-cols-1 gap-2.5 md:hidden">
                {RISK_ITEMS.map((r) => (
                  <div key={r.risk} className="rounded-xl bg-white p-3.5 text-xs shadow-sm">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-bold text-[#241262]">{r.risk}</p>
                      <span
                        className={`shrink-0 font-bold ${
                          r.level === 'Yuqori'
                            ? 'text-[#F45B69]'
                            : r.level === 'O‘rta'
                            ? 'text-[#7C3AED]'
                            : 'text-[#0DB8A0]'
                        }`}
                      >
                        {r.level}
                      </span>
                    </div>
                    <p className="mt-1.5 leading-relaxed text-[#463C6B]">{r.mitigation}</p>
                  </div>
                ))}
              </div>

              {/* Desktop Risk Table */}
              <div className="hidden overflow-x-auto rounded-xl border border-[#EFE3D5] bg-white shadow-sm md:block lg:col-span-7">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="bg-[#241262] text-white">
                      <th className="px-3 py-2 font-semibold">Xavf</th>
                      <th className="px-2.5 py-2 font-semibold">Daraja</th>
                      <th className="px-3 py-2 font-semibold">Kamaytirish chorasi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3E9DE]">
                    {RISK_ITEMS.map((r, idx) => (
                      <tr key={r.risk} className={idx % 2 === 1 ? 'bg-[#FBF8F4]' : 'bg-white'}>
                        <td className="px-3 py-2 font-semibold text-[#241262]">{r.risk}</td>
                        <td className="px-2.5 py-2 font-bold whitespace-nowrap">
                          <span
                            className={
                              r.level === 'Yuqori'
                                ? 'text-[#F45B69]'
                                : r.level === 'O‘rta'
                                ? 'text-[#7C3AED]'
                                : 'text-[#0F9E8B]'
                            }
                          >
                            {r.level}
                          </span>
                        </td>
                        <td className="px-3 py-2 text-[#463C6B]">{r.mitigation}</td>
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
          <div className="flex h-full flex-col justify-between gap-4 p-4 sm:p-7">
            <div className="mx-auto w-full max-w-2xl">
              <VisualFrame visualKey="roadmap" aspectClassName="aspect-[16/9] sm:aspect-[16/6]" />
            </div>
            <div className="grid grid-cols-1 gap-3.5 sm:gap-4 md:grid-cols-3">
              {ROADMAP_PHASES.map((phase, idx) => (
                <div
                  key={phase.month}
                  className="flex flex-col justify-between rounded-xl bg-white p-4 shadow-[0_4px_18px_rgba(36,18,98,0.05)]"
                >
                  <div>
                    <div className={`mb-2.5 h-2 w-12 rounded-full ${STAGE_BAR_COLORS[idx]}`} />
                    <p className="font-mono text-xs font-bold text-[#7C3AED]">{phase.month}</p>
                    <h3 className="mt-0.5 text-sm font-bold text-[#241262]">{phase.title}</h3>
                    <ul className="mt-2 space-y-1.5 text-xs leading-snug text-[#463C6B] sm:text-[11.5px]">
                      {phase.milestones.map((ms) => (
                        <li key={ms} className="flex gap-1.5">
                          <span
                            className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${STAGE_BAR_COLORS[idx]}`}
                          />
                          <span>{ms}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="mt-3 border-t border-[#F3E9DE] pt-2 text-[11px] font-semibold text-[#241262]">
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
    <section aria-label="8 slaydli taqdimot studiyasi" className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5 text-sm text-[#463C6B]">
          <span className="font-mono font-bold text-[#241262] tabular-nums whitespace-nowrap">
            {activeSlide.code}
          </span>
          <span aria-hidden="true">·</span>
          <span className="truncate font-semibold text-[#241262]">{activeSlide.title}</span>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:flex sm:items-center">
          <button
            type="button"
            onClick={() => setShowNotes((prev) => !prev)}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-[#E5D9CA] bg-white px-2.5 text-xs font-medium text-[#241262] transition-colors hover:border-[#7C3AED] whitespace-nowrap sm:min-h-[38px] sm:px-3 cursor-pointer"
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
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-[#E5D9CA] bg-white px-2.5 text-xs font-medium text-[#241262] transition-colors hover:border-[#7C3AED] whitespace-nowrap sm:min-h-[38px] sm:px-3 cursor-pointer"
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
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-[#241262] px-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#7C3AED] disabled:opacity-60 whitespace-nowrap sm:min-h-[38px] sm:px-3.5 cursor-pointer"
          >
            <FileDown className="h-3.5 w-3.5 shrink-0" />
            <span className="sm:hidden">{exportingPptx ? 'Kutib…' : 'PPTX'}</span>
            <span className="hidden sm:inline">
              {exportingPptx ? 'Tayyorlanmoqda…' : 'PPTX yuklash'}
            </span>
          </button>
        </div>
      </div>

      {/* Studio Layout: Left Slide Rail (Desktop, like WPS/Keynote!) + Active Stage */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Desktop Left Slide Rail */}
        <aside
          role="tablist"
          aria-label="Slaydlar paneli"
          className="thin-scroll hidden max-h-[650px] flex-col gap-2.5 overflow-y-auto rounded-2xl border border-[#EFE3D5] bg-white p-3 lg:col-span-3 lg:flex"
        >
          {SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            const accentColor =
              idx === 0
                ? 'bg-[#241262] text-white'
                : idx % 3 === 1
                ? 'bg-[#7C3AED] text-white'
                : idx % 3 === 2
                ? 'bg-[#F45B69] text-white'
                : 'bg-[#0DB8A0] text-white';
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`group flex w-full items-start gap-2.5 rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                  isActive
                    ? 'border-[#F45B69] bg-[#FBF5EE] ring-2 ring-[#F45B69]/25'
                    : 'border-[#F1E8DD] bg-white hover:border-[#C9BDD8]'
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-[11px] font-bold tabular-nums ${
                    isActive ? accentColor : 'bg-[#F3E9DE] text-[#241262]'
                  }`}
                >
                  {String(slide.id).padStart(2, '0')}
                </span>
                <div className="min-w-0 flex-1">
                  <div
                    className={`mb-1.5 rounded-md p-2 ${
                      slide.id === 1 ? 'bg-[#241262] text-white' : 'border border-[#EFE3D5] bg-[#FBF5EE]'
                    }`}
                  >
                    <p className="truncate text-[10px] font-bold leading-tight">{slide.title}</p>
                    <div className="mt-1.5 flex gap-1">
                      <span className="h-1 w-5 rounded-full bg-[#7C3AED]" />
                      <span className="h-1 w-4 rounded-full bg-[#F45B69]" />
                      <span className="h-1 w-4 rounded-full bg-[#0DB8A0]" />
                    </div>
                  </div>
                  <p className="truncate text-[11px] font-medium text-[#6B5F8F]">{slide.kicker}</p>
                </div>
              </button>
            );
          })}
        </aside>

        {/* Main Active Slide Stage */}
        <div
          ref={stageContainerRef}
          className={`flex flex-col overflow-hidden rounded-2xl border border-[#EFE3D5] bg-[#FBF5EE] shadow-[0_12px_36px_rgba(36,18,98,0.08)] lg:col-span-9 ${
            isFullscreen ? 'justify-center bg-[#180C42] p-4' : ''
          }`}
        >
          <div
            className={`flex h-full flex-col bg-[#FBF5EE] ${
              isFullscreen ? 'mx-auto w-full max-w-[1280px] overflow-hidden rounded-xl shadow-2xl' : ''
            }`}
          >
            {/* Slide Header (hidden on cover slide 1) */}
            {activeSlide.id !== 1 && (
              <div className="relative flex items-center justify-between gap-3 overflow-hidden border-b border-[#EFE3D5] bg-[#FBF5EE] px-4 py-3.5 sm:px-7 sm:py-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full bg-[#F6C13F]/75"
                />
                <div className="relative min-w-0">
                  <p className="text-xs font-bold text-[#7C3AED]">{activeSlide.kicker}</p>
                  <h2 className="truncate text-lg font-extrabold tracking-tight text-[#241262] sm:text-2xl">
                    {activeSlide.title}
                  </h2>
                </div>
                <span className="relative font-mono text-xs font-semibold text-[#463C6B] tabular-nums whitespace-nowrap shrink-0">
                  {activeSlide.code}
                </span>
              </div>
            )}

            {/* Slide Body */}
            <div className="flex-1 lg:min-h-[490px]">{renderSlideBody(activeSlide.id)}</div>

            {/* Slide Navigation Footer */}
            <div className="flex items-center justify-between border-t border-[#EFE3D5] bg-white px-3 py-2.5 sm:px-6">
              <span className="hidden text-xs text-[#6B5F8F] sm:inline">
                {meta.title} · {meta.academicYear}
              </span>
              <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-end">
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                  disabled={activeIndex === 0}
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-[#E5D9CA] bg-white px-3.5 text-xs font-semibold text-[#241262] transition-colors hover:bg-[#FBF5EE] disabled:opacity-40 whitespace-nowrap sm:min-h-[38px] sm:px-3 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Oldingi
                </button>
                <span className="px-2 font-mono text-xs font-semibold text-[#241262] tabular-nums">
                  {activeIndex + 1} / {SLIDES.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => Math.min(SLIDES.length - 1, prev + 1))}
                  disabled={activeIndex === SLIDES.length - 1}
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-lg bg-[#7C3AED] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#241262] disabled:opacity-40 whitespace-nowrap sm:min-h-[38px] sm:px-3 cursor-pointer"
                >
                  Keyingi
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Horizontal Slide Jumper */}
      <div
        className="thin-scroll flex gap-2.5 overflow-x-auto pb-1.5 lg:hidden"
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
              className={`flex min-w-[144px] max-w-[168px] flex-col rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                isActive
                  ? 'border-[#F45B69] bg-white ring-2 ring-[#F45B69]/25'
                  : 'border-[#EFE3D5] bg-white'
              }`}
            >
              <div className="mb-1.5 flex items-center justify-between text-[11px]">
                <span
                  className={`font-mono font-bold tabular-nums ${
                    isActive ? 'text-[#F45B69]' : 'text-[#6B5F8F]'
                  }`}
                >
                  {String(slide.id).padStart(2, '0')}
                </span>
                <span className="truncate text-[#6B5F8F]">{slide.kicker}</span>
              </div>
              <p className="line-clamp-2 text-xs font-bold leading-snug text-[#241262]">
                {slide.title}
              </p>
            </button>
          );
        })}
      </div>

      {/* Speaker Notes */}
      {showNotes && (
        <div className="rounded-2xl border border-[#EFE3D5] bg-white px-5 py-4 shadow-sm">
          <p className="text-xs font-bold text-[#7C3AED]">
            Ma’ruzachi izohi · {activeSlide.code}
          </p>
          <p className="mt-1.5 max-w-[82ch] text-sm leading-relaxed text-[#463C6B]">
            {activeSlide.speakerNotes}
          </p>
        </div>
      )}
    </section>
  );
}
