import { FileDown } from 'lucide-react';
import {
  buildPassportFields,
  EXPECTED_OUTCOMES,
  GOAL_TASKS,
  KPI_ROWS,
  MAIN_GOAL,
  MECHANISM_INTRO,
  MECHANISM_STAGES,
  PROJECT_SECTIONS,
  ProjectMeta,
  RELEVANCE_INTRO,
  RELEVANCE_POINTS,
  RISK_ITEMS,
  ROADMAP_PHASES,
} from '../data/projectData';
import { VisualFrame } from './SchematicVisuals';

interface DocumentViewProps {
  meta: ProjectMeta;
  onExportDocx: () => void;
  exportingDocx: boolean;
}

export function DocumentView({
  meta,
  onExportDocx,
  exportingDocx,
}: DocumentViewProps) {
  const passportFields = buildPassportFields(meta);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left Sticky Chapter Index */}
      <aside className="hidden lg:col-span-3 lg:block">
        <div className="sticky top-24 space-y-6 rounded-xl border border-slate-200 bg-white p-5">
          <div>
            <p className="text-xs font-semibold text-azure-600">Mundarija</p>
            <nav className="mt-3 space-y-1">
              {PROJECT_SECTIONS.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="flex items-baseline gap-2.5 rounded-md px-2 py-1.5 text-sm text-slate-600 transition-colors hover:bg-sky-50 hover:text-navy-900"
                >
                  <span className="font-mono text-xs text-azure-600 tabular-nums">
                    {sec.number}.
                  </span>
                  <span className="leading-snug">{sec.label}</span>
                </a>
              ))}
            </nav>
          </div>
          <div className="border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onExportDocx}
              disabled={exportingDocx}
              className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-royal-800 px-4 text-xs font-medium text-white transition-colors hover:bg-navy-900 disabled:opacity-60 whitespace-nowrap cursor-pointer"
            >
              <FileDown className="h-4 w-4" />
              {exportingDocx ? 'Tayyorlanmoqda…' : 'DOCX yuklab olish'}
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Horizontal Chapter Jumper */}
      <nav
        aria-label="Bo‘limlarga tezkor o‘tish"
        className="thin-scroll flex gap-2 overflow-x-auto pb-1 lg:hidden"
      >
        {PROJECT_SECTIONS.map((sec) => (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 whitespace-nowrap hover:border-sky-300 hover:text-navy-900"
          >
            <span className="font-mono text-azure-600 tabular-nums">{sec.number}.</span>
            <span>{sec.label}</span>
          </a>
        ))}
      </nav>

      {/* Main Long-Form Editorial Document */}
      <article className="space-y-8 rounded-2xl border border-slate-200 bg-white p-4 sm:space-y-10 sm:p-8 lg:col-span-9 lg:p-10">
        {/* Document Header / Cover Summary */}
        <header className="border-b border-slate-200 pb-6 sm:pb-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-semibold text-azure-600">
              Loyiha ishi · {meta.academicYear}
            </p>
            <button
              type="button"
              onClick={onExportDocx}
              disabled={exportingDocx}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-royal-800 px-3.5 text-xs font-medium text-white transition-colors hover:bg-navy-900 disabled:opacity-60 whitespace-nowrap lg:hidden cursor-pointer"
            >
              <FileDown className="h-3.5 w-3.5" />
              {exportingDocx ? 'Tayyorlanmoqda…' : 'DOCX yuklash'}
            </button>
          </div>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            {meta.title}
          </h2>
          <p className="mt-3 max-w-[70ch] text-base leading-relaxed text-slate-600">
            {meta.subtitle}
          </p>
          <p className="mt-4 text-xs text-slate-500">
            {meta.organization} · {meta.author} · {meta.duration}
          </p>

          <VisualFrame visualKey="cover" showCaption className="mt-7" />
        </header>

        {/* 1. Loyiha pasporti */}
        <section id="sec-1" className="scroll-mt-24 space-y-5">
          <h3 className="text-2xl font-bold text-navy-900">
            <span className="mr-2 font-mono text-lg text-azure-600">1.</span>
            Loyiha pasporti
          </h3>
          <p className="max-w-[72ch] text-[15px] leading-relaxed text-slate-700">
            Loyiha pasporti tashabbusning boshqaruv doirasi, maqsadli auditoriyasi, asosiy amaliy
            mexanizmi va kutilayotgan bosh natijasini yagona tuzilmada jamlaydi.
          </p>

          <div className="overflow-hidden rounded-xl border border-slate-200">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="hidden sm:table-header-group">
                <tr className="bg-royal-800 text-white">
                  <th className="w-1/3 px-4 py-3 font-semibold">Ko‘rsatkich</th>
                  <th className="px-4 py-3 font-semibold">Mazmuni</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {passportFields.map((field, idx) => (
                  <tr
                    key={field.label}
                    className={`flex flex-col sm:table-row ${
                      idx % 2 === 1 ? 'bg-sky-50/40' : 'bg-white'
                    }`}
                  >
                    <th className="px-4 pb-0.5 pt-3 align-top text-xs font-semibold text-navy-900 sm:py-3 sm:text-sm">
                      {field.label}
                    </th>
                    <td className="px-4 pb-3 pt-0.5 text-sm text-slate-700 sm:py-3">
                      {field.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <VisualFrame visualKey="passport" showCaption />
        </section>

        {/* 2. Dolzarbligi */}
        <section id="sec-2" className="scroll-mt-24 space-y-5 border-t border-slate-200 pt-10">
          <h3 className="text-2xl font-bold text-navy-900">
            <span className="mr-2 font-mono text-lg text-azure-600">2.</span>
            Dolzarbligi
          </h3>
          <p className="max-w-[72ch] text-[15px] leading-relaxed text-slate-700">
            {RELEVANCE_INTRO}
          </p>

          <VisualFrame visualKey="relevance" showCaption />

          <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
            {RELEVANCE_POINTS.map((pt) => (
              <div key={pt.code} className="rounded-xl border border-slate-200 bg-sky-50/35 p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-azure-600">{pt.code}</span>
                  <span className="text-xs font-medium text-royal-800">{pt.metric}</span>
                </div>
                <h4 className="mt-2 text-base font-bold text-navy-900">{pt.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{pt.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Maqsad va vazifalar */}
        <section id="sec-3" className="scroll-mt-24 space-y-5 border-t border-slate-200 pt-10">
          <h3 className="text-2xl font-bold text-navy-900">
            <span className="mr-2 font-mono text-lg text-azure-600">3.</span>
            Maqsad va vazifalar
          </h3>

          <div className="rounded-xl border border-sky-200 bg-sky-50/80 p-5">
            <p className="text-xs font-semibold text-azure-600">Bosh maqsad</p>
            <p className="mt-1.5 max-w-[72ch] text-base font-medium leading-relaxed text-navy-900">
              {MAIN_GOAL}
            </p>
          </div>

          <VisualFrame visualKey="goals" showCaption />

          {/* Mobile Goal Cards */}
          <div className="grid grid-cols-1 gap-3 md:hidden">
            {GOAL_TASKS.map((task) => (
              <div key={task.number} className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="font-mono text-xs font-semibold text-azure-600 tabular-nums">
                  {task.number}
                </p>
                <h4 className="mt-1 text-sm font-bold text-navy-900">{task.title}</h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{task.detail}</p>
                <p className="mt-2 border-t border-slate-100 pt-2 text-xs font-medium text-royal-800">
                  {task.deliverable}
                </p>
              </div>
            ))}
          </div>

          {/* Desktop Goal Table */}
          <div className="hidden overflow-x-auto rounded-xl border border-slate-200 md:block">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-royal-800 text-white">
                  <th className="w-12 px-4 py-3 font-semibold">№</th>
                  <th className="w-1/4 px-4 py-3 font-semibold">Vazifa</th>
                  <th className="px-4 py-3 font-semibold">Amalga oshirish mazmuni</th>
                  <th className="w-1/4 px-4 py-3 font-semibold">Natija</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {GOAL_TASKS.map((task, idx) => (
                  <tr key={task.number} className={idx % 2 === 1 ? 'bg-sky-50/40' : 'bg-white'}>
                    <td className="px-4 py-3 align-top font-mono text-xs font-semibold text-azure-600 tabular-nums">
                      {task.number}
                    </td>
                    <td className="px-4 py-3 align-top font-semibold text-navy-900">
                      {task.title}
                    </td>
                    <td className="px-4 py-3 text-slate-700">{task.detail}</td>
                    <td className="px-4 py-3 align-top text-xs font-medium text-royal-800">
                      {task.deliverable}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. 3 bosqichli amaliy mexanizm */}
        <section id="sec-4" className="scroll-mt-24 space-y-6 border-t border-slate-200 pt-10">
          <h3 className="text-2xl font-bold text-navy-900">
            <span className="mr-2 font-mono text-lg text-azure-600">4.</span>
            3 bosqichli amaliy mexanizm
          </h3>
          <p className="max-w-[72ch] text-[15px] leading-relaxed text-slate-700">
            {MECHANISM_INTRO}
          </p>

          <VisualFrame visualKey="mechanism" showCaption />

          <div className="space-y-5">
            {MECHANISM_STAGES.map((stage) => (
              <div
                key={stage.stageNumber}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-lg font-bold text-navy-900">
                    <span className="mr-2 text-azure-600">{stage.stageNumber}:</span>
                    {stage.title}
                  </h4>
                  <span className="text-xs font-medium text-slate-500">{stage.frequency}</span>
                </div>
                <p className="mt-1 text-sm font-medium text-royal-800">{stage.subtitle}</p>
                <p className="mt-2.5 max-w-[74ch] text-sm leading-relaxed text-slate-700">
                  {stage.summary}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  {stage.actions.map((act) => (
                    <li key={act} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-600">
                  <span className="font-semibold text-navy-900">Qo‘llaniladigan vositalar:</span>{' '}
                  {stage.tools}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. KPI jadvali */}
        <section id="sec-5" className="scroll-mt-24 space-y-5 border-t border-slate-200 pt-10">
          <h3 className="text-2xl font-bold text-navy-900">
            <span className="mr-2 font-mono text-lg text-azure-600">5.</span>
            KPI jadvali
          </h3>
          <p className="max-w-[72ch] text-[15px] leading-relaxed text-slate-700">
            Samaradorlikni ob’ektiv baholash uchun boshlang‘ich holat (baseline), 3 oylik maqsadli
            qiymat, o‘lchash davriyligi, mas’ul shaxs va hisoblash formulasi belgilangan.
          </p>

          <VisualFrame visualKey="kpi" showCaption />

          {/* Mobile KPI Cards */}
          <div className="grid grid-cols-1 gap-3 md:hidden">
            {KPI_ROWS.map((row) => (
              <div key={row.indicator} className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-sm font-semibold leading-snug text-navy-900">{row.indicator}</p>
                <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1 text-xs">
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
                <p className="mt-1.5 text-xs text-slate-600">
                  {row.frequency} · {row.owner}
                </p>
                <p className="mt-1.5 border-t border-slate-100 pt-1.5 text-[11px] text-slate-500">
                  {row.formula}
                </p>
              </div>
            ))}
          </div>

          {/* Desktop KPI Table */}
          <div className="hidden overflow-x-auto rounded-xl border border-slate-200 md:block">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-royal-800 text-white">
                  <th className="px-4 py-3 font-semibold">KPI ko‘rsatkichi</th>
                  <th className="px-3 py-3 text-center font-semibold">Boshlang‘ich</th>
                  <th className="px-3 py-3 text-center font-semibold">Maqsad</th>
                  <th className="px-3 py-3 font-semibold">Davriylik</th>
                  <th className="px-3 py-3 font-semibold">Mas’ul</th>
                  <th className="px-3 py-3 font-semibold">Formula</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {KPI_ROWS.map((row, idx) => (
                  <tr key={row.indicator} className={idx % 2 === 1 ? 'bg-sky-50/40' : 'bg-white'}>
                    <td className="px-4 py-3 font-medium text-navy-900">{row.indicator}</td>
                    <td className="px-3 py-3 text-center font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                      {row.baseline}
                    </td>
                    <td className="px-3 py-3 text-center font-mono text-xs font-semibold text-azure-600 tabular-nums whitespace-nowrap">
                      {row.target}
                    </td>
                    <td className="px-3 py-3 text-xs text-slate-700 whitespace-nowrap">
                      {row.frequency}
                    </td>
                    <td className="px-3 py-3 text-xs text-slate-700">{row.owner}</td>
                    <td className="px-3 py-3 text-xs text-slate-600">{row.formula}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 6. Natijalar va xavflar */}
        <section id="sec-6" className="scroll-mt-24 space-y-6 border-t border-slate-200 pt-10">
          <h3 className="text-2xl font-bold text-navy-900">
            <span className="mr-2 font-mono text-lg text-azure-600">6.</span>
            Natijalar va xavflar
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EXPECTED_OUTCOMES.map((outcome) => (
              <div
                key={outcome.label}
                className="rounded-xl border border-sky-200 bg-sky-50/60 p-4"
              >
                <p className="font-mono text-2xl font-bold text-royal-800 tabular-nums">
                  {outcome.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-navy-900">{outcome.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{outcome.description}</p>
              </div>
            ))}
          </div>

          <VisualFrame visualKey="risks" showCaption />

          {/* Mobile Risk Cards */}
          <div className="grid grid-cols-1 gap-3 md:hidden">
            {RISK_ITEMS.map((item) => (
              <div key={item.risk} className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-navy-900">{item.risk}</p>
                  <span
                    className={`shrink-0 text-xs font-semibold ${
                      item.level === 'Yuqori'
                        ? 'text-amber-700'
                        : item.level === 'O‘rta'
                        ? 'text-azure-600'
                        : 'text-teal-700'
                    }`}
                  >
                    {item.level}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  <strong className="text-navy-900">Ta’siri:</strong> {item.impact}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">
                  <strong className="text-navy-900">Chora:</strong> {item.mitigation}
                </p>
                <p className="mt-2 border-t border-slate-100 pt-1.5 text-[11px] text-slate-500">
                  Mas’ul: {item.owner}
                </p>
              </div>
            ))}
          </div>

          {/* Desktop Risk Table */}
          <div className="hidden overflow-x-auto rounded-xl border border-slate-200 md:block">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-navy-900 text-white">
                  <th className="px-4 py-3 font-semibold">Xavf</th>
                  <th className="px-3 py-3 font-semibold">Daraja</th>
                  <th className="px-3 py-3 font-semibold">Ehtimoliy ta’sir</th>
                  <th className="px-4 py-3 font-semibold">Kamaytirish chorasi</th>
                  <th className="px-3 py-3 font-semibold">Mas’ul</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {RISK_ITEMS.map((item, idx) => (
                  <tr key={item.risk} className={idx % 2 === 1 ? 'bg-sky-50/40' : 'bg-white'}>
                    <td className="px-4 py-3 font-medium text-navy-900">{item.risk}</td>
                    <td className="px-3 py-3 text-xs font-semibold whitespace-nowrap">
                      <span
                        className={
                          item.level === 'Yuqori'
                            ? 'text-amber-700'
                            : item.level === 'O‘rta'
                            ? 'text-azure-600'
                            : 'text-teal-700'
                        }
                      >
                        {item.level}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-xs text-slate-600">{item.impact}</td>
                    <td className="px-4 py-3 text-xs text-slate-700">{item.mitigation}</td>
                    <td className="px-3 py-3 text-xs text-slate-700">{item.owner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 7. 1–3 oylik yo‘l xaritasi */}
        <section id="sec-7" className="scroll-mt-24 space-y-6 border-t border-slate-200 pt-10">
          <h3 className="text-2xl font-bold text-navy-900">
            <span className="mr-2 font-mono text-lg text-azure-600">7.</span>
            1–3 oylik yo‘l xaritasi
          </h3>
          <p className="max-w-[72ch] text-[15px] leading-relaxed text-slate-700">
            Loyiha 12 hafta (3 oy) ichida uch bosqichda amalga oshiriladi. Har bir oy yakunida
            hujjatlashtirilgan natija va aniq nazorat nuqtasi baholanadi.
          </p>

          <VisualFrame visualKey="roadmap" showCaption />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {ROADMAP_PHASES.map((phase) => (
              <div
                key={phase.month}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
              >
                <div>
                  <p className="font-mono text-xs font-semibold text-azure-600">{phase.month}</p>
                  <h4 className="mt-1 text-base font-bold text-navy-900">{phase.title}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{phase.focus}</p>
                  <ul className="mt-4 space-y-2 text-xs leading-relaxed text-slate-700">
                    {phase.milestones.map((ms) => (
                      <li key={ms} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                        <span>{ms}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5 space-y-2 border-t border-slate-100 pt-3 text-xs">
                  <p className="text-slate-600">
                    <span className="font-semibold text-navy-900">Natija:</span> {phase.deliverable}
                  </p>
                  <p className="rounded-md bg-sky-50 px-2.5 py-2 font-medium text-royal-800">
                    {phase.checkpoint}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Closing Download Strip */}
        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-8">
          <p className="max-w-lg text-sm leading-relaxed text-slate-600">
            Ushbu loyiha ishini barcha jadval, sxema va illyustratsiyalar bilan tahrirlashga qulay
            DOCX formatida yuklab olishingiz mumkin.
          </p>
          <button
            type="button"
            onClick={onExportDocx}
            disabled={exportingDocx}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-royal-800 px-5 text-sm font-medium text-white transition-colors hover:bg-navy-900 disabled:opacity-60 whitespace-nowrap cursor-pointer"
          >
            <FileDown className="h-4 w-4" />
            {exportingDocx ? 'Tayyorlanmoqda…' : 'DOCX faylini yuklab olish'}
          </button>
        </footer>
      </article>
    </div>
  );
}
