import { FileDown, FileSpreadsheet, RotateCcw } from 'lucide-react';
import {
  DEFAULT_PROJECT_META,
  FIGURE_META,
  ProjectMeta,
  VisualKey,
} from '../data/projectData';
import { VisualFrame } from './SchematicVisuals';

interface ExportPanelProps {
  meta: ProjectMeta;
  onChangeMeta: (next: ProjectMeta) => void;
  onExportDocx: () => void;
  onExportPptx: () => void;
  exportingDocx: boolean;
  exportingPptx: boolean;
}

const ALL_VISUAL_KEYS: VisualKey[] = [
  'cover',
  'passport',
  'relevance',
  'goals',
  'mechanism',
  'kpi',
  'risks',
  'roadmap',
];

export function ExportPanel({
  meta,
  onChangeMeta,
  onExportDocx,
  onExportPptx,
  exportingDocx,
  exportingPptx,
}: ExportPanelProps) {
  const update = (field: keyof ProjectMeta, value: string) => {
    onChangeMeta({ ...meta, [field]: value });
  };

  return (
    <div className="space-y-10">
      {/* Export Actions & Passport Customization */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold text-navy-900">
                Loyiha pasporti ma’lumotlarini moslashtirish
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Kiritilgan o‘zgarishlar taqdimot, loyiha ishi hamda yuklab olinadigan DOCX va PPTX
                fayllariga avtomatik qo‘llaniladi.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onChangeMeta(DEFAULT_PROJECT_META)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-600 transition-colors hover:border-sky-300 hover:text-navy-900 whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Asl holiga qaytarish
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
            <label className="block sm:col-span-2">
              <span className="text-xs font-semibold text-navy-900">Loyiha nomi</span>
              <input
                type="text"
                value={meta.title}
                onChange={(e) => update('title', e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-200 bg-[#F8FBFE] px-3.5 py-2.5 text-base text-navy-900 outline-none transition-colors focus:border-azure-600 focus:bg-white focus:ring-2 focus:ring-sky-200/70 sm:text-sm"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-navy-900">Muassasa / Maktab nomi</span>
              <input
                type="text"
                value={meta.organization}
                onChange={(e) => update('organization', e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-200 bg-[#F8FBFE] px-3.5 py-2.5 text-base text-navy-900 outline-none transition-colors focus:border-azure-600 focus:bg-white focus:ring-2 focus:ring-sky-200/70 sm:text-sm"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-navy-900">Muallif / Mas’ul ijrochi</span>
              <input
                type="text"
                value={meta.author}
                onChange={(e) => update('author', e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-200 bg-[#F8FBFE] px-3.5 py-2.5 text-base text-navy-900 outline-none transition-colors focus:border-azure-600 focus:bg-white focus:ring-2 focus:ring-sky-200/70 sm:text-sm"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-navy-900">O‘quv yili</span>
              <input
                type="text"
                value={meta.academicYear}
                onChange={(e) => update('academicYear', e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-200 bg-[#F8FBFE] px-3.5 py-2.5 text-base text-navy-900 outline-none transition-colors focus:border-azure-600 focus:bg-white focus:ring-2 focus:ring-sky-200/70 sm:text-sm"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-navy-900">Amalga oshirish muddati</span>
              <input
                type="text"
                value={meta.duration}
                onChange={(e) => update('duration', e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-200 bg-[#F8FBFE] px-3.5 py-2.5 text-base text-navy-900 outline-none transition-colors focus:border-azure-600 focus:bg-white focus:ring-2 focus:ring-sky-200/70 sm:text-sm"
              />
            </label>

            <label className="block sm:col-span-2">
              <span className="text-xs font-semibold text-navy-900">Maqsadli auditoriya</span>
              <input
                type="text"
                value={meta.targetAudience}
                onChange={(e) => update('targetAudience', e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-200 bg-[#F8FBFE] px-3.5 py-2.5 text-base text-navy-900 outline-none transition-colors focus:border-azure-600 focus:bg-white focus:ring-2 focus:ring-sky-200/70 sm:text-sm"
              />
            </label>
          </div>
        </div>

        {/* Download Cards */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          <div className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-2xl bg-[#241262] p-6 text-white">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#7C3AED]/80"
            />
            <div className="relative">
              <p className="text-xs font-bold text-[#F6C13F]">PowerPoint taqdimot · 16:9</p>
              <h3 className="mt-2 text-xl font-extrabold">8 slaydli taqdimot (PPTX)</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#E3DCFA]">
                Titul slayd va 7 ta tarkibiy bo‘lim, noyob binafsha–marjon–zumrad dizayn, rasmlar,
                KPI va xavflar jadvali hamda ma’ruzachi izohlari bilan.
              </p>
            </div>
            <button
              type="button"
              onClick={onExportPptx}
              disabled={exportingPptx}
              className="relative mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#F6C13F] px-5 text-sm font-extrabold text-[#241262] transition-colors hover:bg-[#fcd268] disabled:opacity-60 whitespace-nowrap cursor-pointer"
            >
              <FileSpreadsheet className="h-4 w-4" />
              {exportingPptx ? 'PPTX tayyorlanmoqda…' : 'PPTX faylini yuklab olish'}
            </button>
          </div>

          <div className="flex flex-1 flex-col justify-between rounded-2xl border border-[#EFE3D5] bg-white p-6 shadow-sm">
            <div>
              <div className="h-2 w-12 rounded-full bg-[#0DB8A0]" />
              <p className="mt-3 text-xs font-bold text-[#0F9E8B]">Microsoft Word hujjat · A4</p>
              <h3 className="mt-1.5 text-xl font-extrabold text-[#241262]">
                To‘liq loyiha ishi (DOCX)
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#463C6B]">
                Muqova sahifasi, barcha 7 bo‘lim, 8 ta ichki rasm va sxema, tahrirlashga qulay
                jadvallar, sahifa raqamlari va xulosa qismi bilan tayyor hujjat.
              </p>
            </div>
            <button
              type="button"
              onClick={onExportDocx}
              disabled={exportingDocx}
              className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0DB8A0] px-5 text-sm font-bold text-white transition-colors hover:bg-[#099783] disabled:opacity-60 whitespace-nowrap cursor-pointer"
            >
              <FileDown className="h-4 w-4" />
              {exportingDocx ? 'DOCX tayyorlanmoqda…' : 'DOCX faylini yuklab olish'}
            </button>
          </div>
        </div>
      </div>

      {/* Illustrations Gallery */}
      <section id="illyustratsiyalar" className="scroll-mt-24 space-y-5">
        <div className="border-b border-slate-200 pb-3">
          <h2 className="text-2xl font-bold text-navy-900">
            Illyustratsiyalar va sxemalar galereyasi
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Har bir bo‘lim va slayd uchun ko‘k hamda moviy ranglar uyg‘unligida tayyorlangan matnsiz
            (no-text) vizual materiallar.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ALL_VISUAL_KEYS.map((key) => {
            const metaInfo = FIGURE_META[key];
            return (
              <div key={key} className="rounded-xl border border-slate-200 bg-white p-3">
                <VisualFrame visualKey={key} aspectClassName="aspect-[16/9]" />
                <p className="mt-2.5 text-xs font-semibold text-navy-900">{metaInfo.num}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{metaInfo.caption}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
