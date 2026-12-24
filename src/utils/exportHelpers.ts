import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  Header,
  HeadingLevel,
  ImageRun,
  Packer,
  PageBreak,
  PageNumber,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableLayoutType,
  TableRow,
  TextRun,
  VerticalAlign,
  WidthType,
} from 'docx';
import PptxGenJS from 'pptxgenjs';
import {
  buildPassportFields,
  EXPECTED_OUTCOMES,
  FIGURE_META,
  GENERATED_IMAGES,
  GOAL_TASKS,
  KPI_ROWS,
  MAIN_GOAL,
  MECHANISM_INTRO,
  MECHANISM_STAGES,
  ProjectMeta,
  RELEVANCE_INTRO,
  RELEVANCE_POINTS,
  RISK_ITEMS,
  ROADMAP_PHASES,
  SLIDES,
  VisualKey,
} from '../data/projectData';
import {
  getOutcomesRisksSchematicSvgString,
  getPassportSchematicSvgString,
} from '../components/SchematicVisuals';

interface LoadedAsset {
  dataUrl: string;
  bytes: Uint8Array;
  type: 'jpg' | 'png';
  width: number;
  height: number;
}

const FONT_DOC = 'Calibri';

function base64ToUint8Array(base64: string): Uint8Array {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

async function svgStringToPngAsset(svgMarkup: string, width = 1280, height = 720): Promise<LoadedAsset> {
  return new Promise((resolve, reject) => {
    const svgBlob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(url);
          reject(new Error('Canvas context unavailable'));
          return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/png');
        const base64 = dataUrl.split(',')[1] || '';
        URL.revokeObjectURL(url);
        resolve({
          dataUrl,
          bytes: base64ToUint8Array(base64),
          type: 'png',
          width,
          height,
        });
      } catch (err) {
        URL.revokeObjectURL(url);
        reject(err);
      }
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

async function loadVisualAsset(key: VisualKey): Promise<LoadedAsset | null> {
  try {
    if (key === 'passport') {
      return await svgStringToPngAsset(getPassportSchematicSvgString(), 1280, 720);
    }
    if (key === 'risks') {
      return await svgStringToPngAsset(getOutcomesRisksSchematicSvgString(), 1280, 720);
    }
    const url = GENERATED_IMAGES[key];
    if (!url) return null;
    const response = await fetch(url);
    if (!response.ok) return null;
    const buffer = await response.arrayBuffer();
    const base64 = arrayBufferToBase64(buffer);
    const contentType = response.headers.get('content-type') || '';
    const isPng = contentType.includes('png') || url.toLowerCase().endsWith('.png');
    const mime = isPng ? 'image/png' : 'image/jpeg';
    return {
      dataUrl: `data:${mime};base64,${base64}`,
      bytes: new Uint8Array(buffer),
      type: isPng ? 'png' : 'jpg',
      width: 1280,
      height: 720,
    };
  } catch {
    return null;
  }
}

async function loadAllVisualAssets(): Promise<Record<VisualKey, LoadedAsset | null>> {
  const keys: VisualKey[] = [
    'cover',
    'passport',
    'relevance',
    'goals',
    'mechanism',
    'kpi',
    'risks',
    'roadmap',
  ];
  const entries = await Promise.all(keys.map(async (k) => [k, await loadVisualAsset(k)] as const));
  return Object.fromEntries(entries) as Record<VisualKey, LoadedAsset | null>;
}

function triggerBlobDownload(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

// ---------- DOCX EXPORTER ----------

const docxThinBorder = { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' };
const docxBlueBorder = { style: BorderStyle.SINGLE, size: 6, color: '241262' };
const docxTableBorders = {
  top: docxThinBorder,
  bottom: docxThinBorder,
  left: docxThinBorder,
  right: docxThinBorder,
  insideHorizontal: docxThinBorder,
  insideVertical: docxThinBorder,
};

function makeSectionHeading(num: string, title: string): Paragraph {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 320, after: 140 },
    border: {
      bottom: { style: BorderStyle.SINGLE, size: 12, color: 'F6C13F', space: 4 },
    },
    children: [
      new TextRun({
        text: `${num}. `,
        font: FONT_DOC,
        bold: true,
        size: 32,
        color: '7C3AED',
      }),
      new TextRun({
        text: title,
        font: FONT_DOC,
        bold: true,
        size: 32,
        color: '241262',
      }),
    ],
  });
}

function makeBodyParagraph(text: string, spacingAfter = 120): Paragraph {
  return new Paragraph({
    spacing: { after: spacingAfter, line: 300 },
    children: [
      new TextRun({
        text,
        font: FONT_DOC,
        size: 22,
        color: '1E293B',
      }),
    ],
  });
}

function makeBullet(text: string): Paragraph {
  return new Paragraph({
    bullet: { level: 0 },
    spacing: { after: 70, line: 270 },
    children: [
      new TextRun({
        text,
        font: FONT_DOC,
        size: 21,
        color: '1E293B',
      }),
    ],
  });
}

function makeImageBlocks(asset: LoadedAsset | null, visualKey: VisualKey, widthPx = 600): Paragraph[] {
  if (!asset) return [];
  const meta = FIGURE_META[visualKey];
  const heightPx = Math.round((widthPx * 9) / 16);
  return [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 140, after: 60 },
      children: [
        new ImageRun({
          type: asset.type,
          data: asset.bytes,
          transformation: { width: widthPx, height: heightPx },
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 180 },
      children: [
        new TextRun({
          text: `${meta.num}. ${meta.caption}`,
          font: FONT_DOC,
          italics: true,
          size: 18,
          color: '475569',
        }),
      ],
    }),
  ];
}

function makeHeaderCell(text: string, widthPct: number): TableCell {
  return new TableCell({
    width: { size: widthPct, type: WidthType.PERCENTAGE },
    shading: { type: ShadingType.CLEAR, color: 'auto', fill: '241262' },
    verticalAlign: VerticalAlign.CENTER,
    margins: { top: 100, bottom: 100, left: 120, right: 120 },
    children: [
      new Paragraph({
        children: [
          new TextRun({
            text,
            font: FONT_DOC,
            bold: true,
            size: 20,
            color: 'FFFFFF',
          }),
        ],
      }),
    ],
  });
}

function makeBodyCell(
  text: string,
  widthPct: number,
  options?: { bold?: boolean; fill?: string; color?: string; align?: (typeof AlignmentType)[keyof typeof AlignmentType] }
): TableCell {
  return new TableCell({
    width: { size: widthPct, type: WidthType.PERCENTAGE },
    shading: options?.fill ? { type: ShadingType.CLEAR, color: 'auto', fill: options.fill } : undefined,
    verticalAlign: VerticalAlign.TOP,
    margins: { top: 90, bottom: 90, left: 120, right: 120 },
    children: [
      new Paragraph({
        alignment: options?.align || AlignmentType.LEFT,
        spacing: { line: 250 },
        children: [
          new TextRun({
            text,
            font: FONT_DOC,
            bold: options?.bold || false,
            size: 20,
            color: options?.color || '1E293B',
          }),
        ],
      }),
    ],
  });
}

export async function exportProjectToDocx(meta: ProjectMeta): Promise<void> {
  const assets = await loadAllVisualAssets();
  const passportFields = buildPassportFields(meta);

  const coverChildren: Array<Paragraph | Table> = [
    new Paragraph({
      spacing: { before: 280, after: 120 },
      children: [
        new TextRun({
          text: meta.organization.toUpperCase(),
          font: FONT_DOC,
          bold: true,
          size: 20,
          color: '7C3AED',
          characterSpacing: 30,
        }),
      ],
    }),
    new Paragraph({
      spacing: { before: 220, after: 140 },
      children: [
        new TextRun({
          text: 'LOYIHA ISHI',
          font: FONT_DOC,
          bold: true,
          size: 22,
          color: '241262',
          characterSpacing: 40,
        }),
      ],
    }),
    new Paragraph({
      spacing: { after: 180, line: 340 },
      border: {
        bottom: { style: BorderStyle.SINGLE, size: 18, color: 'F6C13F', space: 10 },
      },
      children: [
        new TextRun({
          text: meta.title,
          font: FONT_DOC,
          bold: true,
          size: 52,
          color: '241262',
        }),
      ],
    }),
    new Paragraph({
      spacing: { before: 160, after: 280, line: 310 },
      children: [
        new TextRun({
          text: meta.subtitle,
          font: FONT_DOC,
          size: 24,
          color: '334155',
        }),
      ],
    }),
    ...makeImageBlocks(assets.cover, 'cover', 610),
    new Paragraph({ spacing: { before: 260, after: 80 } }),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      layout: TableLayoutType.FIXED,
      borders: {
        top: docxBlueBorder,
        bottom: docxBlueBorder,
        left: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
        right: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
        insideHorizontal: docxThinBorder,
        insideVertical: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
      },
      rows: [
        new TableRow({
          children: [
            makeBodyCell('Mas’ul ijrochi:', 30, { bold: true, color: '241262', fill: 'FBF8F4' }),
            makeBodyCell(meta.author, 70, { fill: 'FBF8F4' }),
          ],
        }),
        new TableRow({
          children: [
            makeBodyCell('Amalga oshirish muddati:', 30, { bold: true, color: '241262' }),
            makeBodyCell(meta.duration, 70),
          ],
        }),
        new TableRow({
          children: [
            makeBodyCell('O‘quv yili:', 30, { bold: true, color: '241262', fill: 'FBF8F4' }),
            makeBodyCell(meta.academicYear, 70, { fill: 'FBF8F4' }),
          ],
        }),
      ],
    }),
    new Paragraph({ children: [new PageBreak()] }),
  ];

  // Section 1: Loyiha pasporti
  const section1: Array<Paragraph | Table> = [
    makeSectionHeading('1', 'Loyiha pasporti'),
    makeBodyParagraph(
      'Loyiha pasporti uning boshqaruv doirasi, maqsadli guruhi, asosiy amaliy mexanizmi va kutilayotgan natijalarini yagona ko‘rinishda jamlaydi.'
    ),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      layout: TableLayoutType.FIXED,
      borders: docxTableBorders,
      rows: [
        new TableRow({
          children: [makeHeaderCell('Ko‘rsatkich', 34), makeHeaderCell('Mazmuni', 66)],
        }),
        ...passportFields.map(
          (f, idx) =>
            new TableRow({
              children: [
                makeBodyCell(f.label, 34, {
                  bold: true,
                  color: '241262',
                  fill: idx % 2 === 1 ? 'FBF8F4' : 'FFFFFF',
                }),
                makeBodyCell(f.value, 66, {
                  fill: idx % 2 === 1 ? 'FBF8F4' : 'FFFFFF',
                }),
              ],
            })
        ),
      ],
    }),
    ...makeImageBlocks(assets.passport, 'passport', 560),
    new Paragraph({ children: [new PageBreak()] }),
  ];

  // Section 2: Dolzarbligi
  const section2: Array<Paragraph | Table> = [
    makeSectionHeading('2', 'Dolzarbligi'),
    makeBodyParagraph(RELEVANCE_INTRO),
    ...makeImageBlocks(assets.relevance, 'relevance', 580),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      layout: TableLayoutType.FIXED,
      borders: docxTableBorders,
      rows: [
        new TableRow({
          children: [
            makeHeaderCell('№', 8),
            makeHeaderCell('Asosiy muammo', 28),
            makeHeaderCell('Tavsifi', 44),
            makeHeaderCell('Hozirgi holat', 20),
          ],
        }),
        ...RELEVANCE_POINTS.map(
          (pt, idx) =>
            new TableRow({
              children: [
                makeBodyCell(pt.code, 8, {
                  bold: true,
                  color: '7C3AED',
                  fill: idx % 2 === 1 ? 'FBF8F4' : 'FFFFFF',
                }),
                makeBodyCell(pt.title, 28, {
                  bold: true,
                  color: '241262',
                  fill: idx % 2 === 1 ? 'FBF8F4' : 'FFFFFF',
                }),
                makeBodyCell(pt.description, 44, {
                  fill: idx % 2 === 1 ? 'FBF8F4' : 'FFFFFF',
                }),
                makeBodyCell(pt.metric, 20, {
                  bold: true,
                  color: '241262',
                  fill: idx % 2 === 1 ? 'FBF8F4' : 'FFFFFF',
                }),
              ],
            })
        ),
      ],
    }),
    new Paragraph({ children: [new PageBreak()] }),
  ];

  // Section 3: Maqsad va vazifalar
  const section3: Array<Paragraph | Table> = [
    makeSectionHeading('3', 'Maqsad va vazifalar'),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      layout: TableLayoutType.FIXED,
      borders: {
        top: docxBlueBorder,
        bottom: docxBlueBorder,
        left: docxBlueBorder,
        right: docxBlueBorder,
      },
      rows: [
        new TableRow({
          children: [
            makeBodyCell(`Bosh maqsad: ${MAIN_GOAL}`, 100, {
              bold: true,
              color: '241262',
              fill: 'F3E9DE',
            }),
          ],
        }),
      ],
    }),
    new Paragraph({ spacing: { after: 100 } }),
    ...makeImageBlocks(assets.goals, 'goals', 560),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      layout: TableLayoutType.FIXED,
      borders: docxTableBorders,
      rows: [
        new TableRow({
          children: [
            makeHeaderCell('№', 8),
            makeHeaderCell('Vazifa', 28),
            makeHeaderCell('Amalga oshirish mazmuni', 42),
            makeHeaderCell('Kutilayotgan hujjat / natija', 22),
          ],
        }),
        ...GOAL_TASKS.map(
          (t, idx) =>
            new TableRow({
              children: [
                makeBodyCell(t.number, 8, {
                  bold: true,
                  color: '7C3AED',
                  fill: idx % 2 === 1 ? 'FBF8F4' : 'FFFFFF',
                }),
                makeBodyCell(t.title, 28, {
                  bold: true,
                  color: '241262',
                  fill: idx % 2 === 1 ? 'FBF8F4' : 'FFFFFF',
                }),
                makeBodyCell(t.detail, 42, { fill: idx % 2 === 1 ? 'FBF8F4' : 'FFFFFF' }),
                makeBodyCell(t.deliverable, 22, {
                  color: '241262',
                  fill: idx % 2 === 1 ? 'FBF8F4' : 'FFFFFF',
                }),
              ],
            })
        ),
      ],
    }),
    new Paragraph({ children: [new PageBreak()] }),
  ];

  // Section 4: 3 bosqichli amaliy mexanizm
  const section4: Array<Paragraph | Table> = [
    makeSectionHeading('4', '3 bosqichli amaliy mexanizm'),
    makeBodyParagraph(MECHANISM_INTRO),
    ...makeImageBlocks(assets.mechanism, 'mechanism', 600),
    ...MECHANISM_STAGES.flatMap((stage) => [
      new Paragraph({
        spacing: { before: 180, after: 60 },
        children: [
          new TextRun({
            text: `${stage.stageNumber}: ${stage.title} — `,
            font: FONT_DOC,
            bold: true,
            size: 25,
            color: '241262',
          }),
          new TextRun({
            text: stage.subtitle,
            font: FONT_DOC,
            italics: true,
            size: 23,
            color: '7C3AED',
          }),
        ],
      }),
      makeBodyParagraph(stage.summary, 80),
      ...stage.actions.map((act) => makeBullet(act)),
      new Paragraph({
        spacing: { before: 40, after: 120 },
        children: [
          new TextRun({ text: 'Vositalar: ', font: FONT_DOC, bold: true, size: 20, color: '241262' }),
          new TextRun({ text: `${stage.tools}  ·  `, font: FONT_DOC, size: 20, color: '475569' }),
          new TextRun({ text: 'Davriylik: ', font: FONT_DOC, bold: true, size: 20, color: '241262' }),
          new TextRun({ text: stage.frequency, font: FONT_DOC, size: 20, color: '475569' }),
        ],
      }),
    ]),
    new Paragraph({ children: [new PageBreak()] }),
  ];

  // Section 5: KPI jadvali
  const section5: Array<Paragraph | Table> = [
    makeSectionHeading('5', 'KPI jadvali'),
    makeBodyParagraph(
      'Quyidagi samaradorlik ko‘rsatkichlari (KPI) loyihaning borishini ob’ektiv kuzatish va 3 oy yakunida erishilgan natijani boshlang‘ich holat (baseline) bilan solishtirish uchun qo‘llaniladi.'
    ),
    ...makeImageBlocks(assets.kpi, 'kpi', 560),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      layout: TableLayoutType.FIXED,
      borders: docxTableBorders,
      rows: [
        new TableRow({
          children: [
            makeHeaderCell('KPI ko‘rsatkichi', 29),
            makeHeaderCell('Boshlang‘ich', 11),
            makeHeaderCell('Maqsad', 11),
            makeHeaderCell('Davriylik', 11),
            makeHeaderCell('Mas’ul', 16),
            makeHeaderCell('Hisoblash formulasi', 22),
          ],
        }),
        ...KPI_ROWS.map(
          (row, idx) =>
            new TableRow({
              children: [
                makeBodyCell(row.indicator, 29, {
                  bold: true,
                  color: '241262',
                  fill: idx % 2 === 1 ? 'FBF8F4' : 'FFFFFF',
                }),
                makeBodyCell(row.baseline, 11, {
                  align: AlignmentType.CENTER,
                  fill: idx % 2 === 1 ? 'FBF8F4' : 'FFFFFF',
                }),
                makeBodyCell(row.target, 11, {
                  bold: true,
                  color: '7C3AED',
                  align: AlignmentType.CENTER,
                  fill: idx % 2 === 1 ? 'FBF8F4' : 'FFFFFF',
                }),
                makeBodyCell(row.frequency, 11, {
                  fill: idx % 2 === 1 ? 'FBF8F4' : 'FFFFFF',
                }),
                makeBodyCell(row.owner, 16, {
                  fill: idx % 2 === 1 ? 'FBF8F4' : 'FFFFFF',
                }),
                makeBodyCell(row.formula, 22, {
                  color: '475569',
                  fill: idx % 2 === 1 ? 'FBF8F4' : 'FFFFFF',
                }),
              ],
            })
        ),
      ],
    }),
    new Paragraph({ children: [new PageBreak()] }),
  ];

  // Section 6: Natijalar va xavflar
  const section6: Array<Paragraph | Table> = [
    makeSectionHeading('6', 'Natijalar va xavflar'),
    new Paragraph({
      spacing: { before: 80, after: 100 },
      children: [
        new TextRun({
          text: 'Kutilayotgan asosiy natijalar',
          font: FONT_DOC,
          bold: true,
          size: 24,
          color: '241262',
        }),
      ],
    }),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      layout: TableLayoutType.FIXED,
      borders: docxTableBorders,
      rows: [
        new TableRow({
          children: EXPECTED_OUTCOMES.map((o) =>
            makeBodyCell(`${o.value}\n${o.label}`, 25, {
              bold: true,
              color: '241262',
              fill: 'FBF8F4',
              align: AlignmentType.CENTER,
            })
          ),
        }),
        new TableRow({
          children: EXPECTED_OUTCOMES.map((o) =>
            makeBodyCell(o.description, 25, {
              color: '334155',
              align: AlignmentType.CENTER,
            })
          ),
        }),
      ],
    }),
    ...makeImageBlocks(assets.risks, 'risks', 560),
    new Paragraph({
      spacing: { before: 120, after: 90 },
      children: [
        new TextRun({
          text: 'Ehtimoliy xavflar va ularni kamaytirish choralari',
          font: FONT_DOC,
          bold: true,
          size: 24,
          color: '241262',
        }),
      ],
    }),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      layout: TableLayoutType.FIXED,
      borders: docxTableBorders,
      rows: [
        new TableRow({
          children: [
            makeHeaderCell('Xavf', 24),
            makeHeaderCell('Daraja', 11),
            makeHeaderCell('Ta’siri', 22),
            makeHeaderCell('Kamaytirish chorasi', 29),
            makeHeaderCell('Mas’ul', 14),
          ],
        }),
        ...RISK_ITEMS.map(
          (r, idx) =>
            new TableRow({
              children: [
                makeBodyCell(r.risk, 24, {
                  bold: true,
                  color: '241262',
                  fill: idx % 2 === 1 ? 'FBF8F4' : 'FFFFFF',
                }),
                makeBodyCell(r.level, 11, {
                  bold: true,
                  color: r.level === 'Yuqori' ? 'B45309' : r.level === 'O‘rta' ? '7C3AED' : '0F766E',
                  fill: idx % 2 === 1 ? 'FBF8F4' : 'FFFFFF',
                }),
                makeBodyCell(r.impact, 22, { fill: idx % 2 === 1 ? 'FBF8F4' : 'FFFFFF' }),
                makeBodyCell(r.mitigation, 29, { fill: idx % 2 === 1 ? 'FBF8F4' : 'FFFFFF' }),
                makeBodyCell(r.owner, 14, { fill: idx % 2 === 1 ? 'FBF8F4' : 'FFFFFF' }),
              ],
            })
        ),
      ],
    }),
    new Paragraph({ children: [new PageBreak()] }),
  ];

  // Section 7: 1–3 oylik yo‘l xaritasi
  const section7: Array<Paragraph | Table> = [
    makeSectionHeading('7', '1–3 oylik yo‘l xaritasi'),
    makeBodyParagraph(
      'Loyiha 12 hafta (3 oy) davomida izchil bosqichlarda amalga oshiriladi. Har bir oy yakunida aniq hujjatli natija va nazorat nuqtasi tekshiriladi.'
    ),
    ...makeImageBlocks(assets.roadmap, 'roadmap', 600),
    ...ROADMAP_PHASES.flatMap((phase) => [
      new Paragraph({
        spacing: { before: 160, after: 60 },
        children: [
          new TextRun({
            text: `${phase.month}: ${phase.title}`,
            font: FONT_DOC,
            bold: true,
            size: 25,
            color: '241262',
          }),
        ],
      }),
      makeBodyParagraph(phase.focus, 70),
      ...phase.milestones.map((ms) => makeBullet(ms)),
      new Paragraph({
        spacing: { before: 40, after: 100 },
        children: [
          new TextRun({ text: 'Asosiy natija: ', font: FONT_DOC, bold: true, size: 20, color: '241262' }),
          new TextRun({ text: phase.deliverable, font: FONT_DOC, size: 20, color: '334155' }),
        ],
      }),
      new Paragraph({
        spacing: { after: 120 },
        shading: { type: ShadingType.CLEAR, color: 'auto', fill: 'F3E9DE' },
        children: [
          new TextRun({ text: 'Nazorat nuqtasi — ', font: FONT_DOC, bold: true, size: 20, color: '7C3AED' }),
          new TextRun({ text: phase.checkpoint, font: FONT_DOC, size: 20, color: '241262' }),
        ],
      }),
    ]),
    new Paragraph({
      spacing: { before: 260, after: 60 },
      border: { top: { style: BorderStyle.SINGLE, size: 6, color: 'CBD5E1', space: 8 } },
      children: [
        new TextRun({
          text: 'Xulosa',
          font: FONT_DOC,
          bold: true,
          size: 24,
          color: '241262',
        }),
      ],
    }),
    makeBodyParagraph(
      'Tezkor axborot, segmentlangan jalb etish va raqamli monitoringni uyg‘unlashtirish maktab va oila o‘rtasidagi hamkorlikni tizimli, samarali va o‘lchanadigan modelga aylantiradi. Ushbu loyiha 3 oy ichida nafaqat ota-onalar ishtirokini oshiradi, balki o‘qituvchi yuklamasini yengillashtirib, o‘quvchilar muvaffaqiyati uchun barqaror muhit yaratadi.'
    ),
  ];

  const doc = new Document({
    styles: {
      default: {
        document: {
          run: { font: FONT_DOC, size: 22, color: '1E293B' },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            margin: { top: 850, right: 850, bottom: 850, left: 850 },
          },
        },
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({
                    text: `${meta.title}  ·  Loyiha ishi`,
                    font: FONT_DOC,
                    size: 17,
                    color: '64748B',
                  }),
                ],
              }),
            ],
          }),
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({
                    text: `${meta.organization}  ·  `,
                    font: FONT_DOC,
                    size: 17,
                    color: '64748B',
                  }),
                  new TextRun({
                    children: [PageNumber.CURRENT],
                    font: FONT_DOC,
                    size: 17,
                    color: '7C3AED',
                  }),
                  new TextRun({
                    text: ' / ',
                    font: FONT_DOC,
                    size: 17,
                    color: '64748B',
                  }),
                  new TextRun({
                    children: [PageNumber.TOTAL_PAGES],
                    font: FONT_DOC,
                    size: 17,
                    color: '64748B',
                  }),
                ],
              }),
            ],
          }),
        },
        children: [
          ...coverChildren,
          ...section1,
          ...section2,
          ...section3,
          ...section4,
          ...section5,
          ...section6,
          ...section7,
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  triggerBlobDownload(blob, 'Ota-onalar_bilan_ishlash_samaradorligi_Loyiha_ishi.docx');
}

// ---------- PPTX EXPORTER (8 SLIDES, 16:9) ----------

const NAVY = '241262';
const ROYAL = '7C3AED';
const AZURE = '0DB8A0';
const SKY = 'F6C13F';
const CORAL = 'F45B69';
const ICE = 'F3E9DE';
const ICE_SOFT = 'FBF8F4';
const SLATE = '463C6B';
const MUTED = '6B5F8F';
const BORDER = 'E5D9CA';
const WHITE = 'FFFFFF';

function addSlideChrome(
  slide: PptxGenJS.Slide,
  kicker: string,
  title: string,
  slideCode: string,
  meta: ProjectMeta
) {
  slide.background = { color: 'FBF5EE' };

  // Subtle decorative gold corner circle
  slide.addShape('ellipse', {
    x: 9.05,
    y: -0.45,
    w: 1.35,
    h: 1.35,
    fill: { color: SKY },
    line: { color: SKY, width: 0 },
  });

  // Top thin accent bar
  slide.addShape('rect', {
    x: 0,
    y: 0,
    w: 10,
    h: 0.08,
    fill: { color: ROYAL },
    line: { color: ROYAL, width: 0 },
  });

  slide.addText(kicker, {
    x: 0.55,
    y: 0.28,
    w: 5,
    h: 0.26,
    fontFace: FONT_DOC,
    fontSize: 10,
    bold: true,
    color: ROYAL,
  });

  slide.addText(title, {
    x: 0.55,
    y: 0.5,
    w: 8.1,
    h: 0.48,
    fontFace: FONT_DOC,
    fontSize: 22,
    bold: true,
    color: NAVY,
  });

  slide.addText(slideCode, {
    x: 8.55,
    y: 0.34,
    w: 0.9,
    h: 0.3,
    fontFace: FONT_DOC,
    fontSize: 10,
    bold: true,
    color: NAVY,
    align: 'right',
  });

  slide.addShape('line', {
    x: 0.55,
    y: 1.03,
    w: 8.9,
    h: 0,
    line: { color: BORDER, width: 0.75 },
  });

  // Footer
  slide.addText(`${meta.title}  ·  ${meta.academicYear}`, {
    x: 0.55,
    y: 5.26,
    w: 7.2,
    h: 0.24,
    fontFace: FONT_DOC,
    fontSize: 8.5,
    color: MUTED,
  });
}

export async function exportPresentationToPptx(meta: ProjectMeta): Promise<void> {
  const assets = await loadAllVisualAssets();
  const passportFields = buildPassportFields(meta);

  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_16x9';
  pptx.author = meta.author;
  pptx.subject = meta.title;
  pptx.title = meta.title;
  pptx.company = meta.organization;

  // SLIDE 1: Cover (Deep Indigo with signature overlapping geometric circles!)
  const s1 = pptx.addSlide();
  s1.background = { color: NAVY };
  s1.addShape('ellipse', {
    x: 6.9,
    y: -1.1,
    w: 3.9,
    h: 3.9,
    fill: { color: ROYAL },
    line: { color: ROYAL, width: 0 },
  });
  s1.addShape('ellipse', {
    x: -0.65,
    y: 4.15,
    w: 2.2,
    h: 2.2,
    fill: { color: AZURE },
    line: { color: AZURE, width: 0 },
  });
  s1.addShape('ellipse', {
    x: 7.55,
    y: 3.85,
    w: 2.9,
    h: 2.9,
    fill: { color: CORAL },
    line: { color: CORAL, width: 0 },
  });
  s1.addShape('rect', {
    x: 0.6,
    y: 0.74,
    w: 2.85,
    h: 0.34,
    fill: { color: SKY },
    line: { color: SKY, width: 0 },
    rectRadius: 0.14,
  });
  s1.addText('LOYIHA TAQDIMOTI · 8 SLAYD', {
    x: 0.6,
    y: 0.77,
    w: 2.85,
    h: 0.28,
    fontFace: FONT_DOC,
    fontSize: 9.5,
    bold: true,
    color: NAVY,
    align: 'center',
  });
  s1.addText(meta.title, {
    x: 0.6,
    y: 1.25,
    w: 4.55,
    h: 1.45,
    fontFace: FONT_DOC,
    fontSize: 28,
    bold: true,
    color: WHITE,
    valign: 'top',
  });
  s1.addText(meta.subtitle, {
    x: 0.6,
    y: 2.78,
    w: 4.45,
    h: 1.15,
    fontFace: FONT_DOC,
    fontSize: 11.5,
    color: 'E3DCFA',
    valign: 'top',
  });
  s1.addShape('line', {
    x: 0.6,
    y: 4.2,
    w: 4.2,
    h: 0,
    line: { color: SKY, width: 1.2 },
  });
  s1.addText(`${meta.organization}\n${meta.author}  ·  ${meta.academicYear}`, {
    x: 0.6,
    y: 4.35,
    w: 4.5,
    h: 0.65,
    fontFace: FONT_DOC,
    fontSize: 10,
    color: 'E3DCFA',
  });
  if (assets.cover) {
    s1.addImage({
      data: assets.cover.dataUrl,
      x: 5.25,
      y: 0.95,
      w: 4.25,
      h: 3.45,
      sizing: { type: 'cover', w: 4.25, h: 3.45 },
      rounding: true,
    });
  }
  s1.addNotes(SLIDES[0].speakerNotes);

  // SLIDE 2: Loyiha pasporti
  const s2 = pptx.addSlide();
  addSlideChrome(s2, SLIDES[1].kicker, SLIDES[1].title, SLIDES[1].code, meta);
  const passportRows: PptxGenJS.TableRow[] = passportFields.slice(0, 8).map((f, i) => [
    {
      text: f.label,
      options: {
        bold: true,
        color: NAVY,
        fontSize: 9.5,
        fill: { color: i % 2 === 0 ? ICE_SOFT : WHITE },
        margin: [5, 7, 5, 7],
      },
    },
    {
      text: f.value,
      options: {
        color: SLATE,
        fontSize: 9.5,
        fill: { color: i % 2 === 0 ? ICE_SOFT : WHITE },
        margin: [5, 7, 5, 7],
      },
    },
  ]);
  s2.addTable(passportRows, {
    x: 0.55,
    y: 1.28,
    w: 5.35,
    colW: [1.85, 3.5],
    border: { type: 'solid', pt: 0.5, color: BORDER },
    fontFace: FONT_DOC,
  });
  if (assets.passport) {
    s2.addImage({
      data: assets.passport.dataUrl,
      x: 6.1,
      y: 1.35,
      w: 3.35,
      h: 2.15,
    });
  }
  s2.addShape('rect', {
    x: 6.1,
    y: 3.68,
    w: 3.35,
    h: 1.25,
    fill: { color: ICE },
    line: { color: 'BAE6FD', width: 0.75 },
    rectRadius: 0.08,
  });
  s2.addText('Kutilayotgan bosh natija', {
    x: 6.26,
    y: 3.82,
    w: 3.0,
    h: 0.25,
    fontFace: FONT_DOC,
    fontSize: 9.5,
    bold: true,
    color: ROYAL,
  });
  s2.addText(
    'Ota-onalar faol ishtirokini 42% dan 80% gacha oshirish va davomatni 96%+ darajada barqarorlashtirish.',
    {
      x: 6.26,
      y: 4.1,
      w: 3.0,
      h: 0.72,
      fontFace: FONT_DOC,
      fontSize: 10,
      color: NAVY,
    }
  );
  s2.addNotes(SLIDES[1].speakerNotes);

  // SLIDE 3: Dolzarbligi
  const s3 = pptx.addSlide();
  addSlideChrome(s3, SLIDES[2].kicker, SLIDES[2].title, SLIDES[2].code, meta);
  if (assets.relevance) {
    s3.addImage({
      data: assets.relevance.dataUrl,
      x: 0.55,
      y: 1.24,
      w: 4.15,
      h: 2.35,
    });
  }
  s3.addText(
    'Amaliyotda maktab va oila muloqoti ko‘pincha muammo paydo bo‘lgandagina boshlanadi. Bu holat o‘zlashtirish va ishonchga salbiy ta’sir ko‘rsatadi.',
    {
      x: 0.55,
      y: 3.78,
      w: 4.15,
      h: 1.1,
      fontFace: FONT_DOC,
      fontSize: 10.5,
      color: SLATE,
    }
  );
  RELEVANCE_POINTS.forEach((pt, idx) => {
    const y = 1.24 + idx * 0.96;
    s3.addShape('rect', {
      x: 4.95,
      y,
      w: 4.5,
      h: 0.84,
      fill: { color: WHITE },
      line: { color: BORDER, width: 0.6 },
      rectRadius: 0.06,
    });
    s3.addText(`${pt.code}  ·  ${pt.title}`, {
      x: 5.12,
      y: y + 0.09,
      w: 3.1,
      h: 0.25,
      fontFace: FONT_DOC,
      fontSize: 10.5,
      bold: true,
      color: ROYAL,
    });
    s3.addText(pt.metric, {
      x: 8.15,
      y: y + 0.09,
      w: 1.18,
      h: 0.25,
      fontFace: FONT_DOC,
      fontSize: 8.2,
      bold: true,
      color: AZURE,
      align: 'right',
    });
    s3.addText(pt.description, {
      x: 5.12,
      y: y + 0.34,
      w: 4.15,
      h: 0.44,
      fontFace: FONT_DOC,
      fontSize: 8.8,
      color: SLATE,
    });
  });
  s3.addNotes(SLIDES[2].speakerNotes);

  // SLIDE 4: Maqsad va vazifalar
  const s4 = pptx.addSlide();
  addSlideChrome(s4, SLIDES[3].kicker, SLIDES[3].title, SLIDES[3].code, meta);
  s4.addShape('rect', {
    x: 0.55,
    y: 1.22,
    w: 8.9,
    h: 0.72,
    fill: { color: ICE },
    line: { color: 'BAE6FD', width: 0.75 },
    rectRadius: 0.06,
  });
  s4.addText(`Bosh maqsad: ${MAIN_GOAL}`, {
    x: 0.72,
    y: 1.32,
    w: 8.56,
    h: 0.52,
    fontFace: FONT_DOC,
    fontSize: 10.5,
    bold: true,
    color: NAVY,
    valign: 'middle',
  });
  GOAL_TASKS.forEach((task, idx) => {
    const y = 2.1 + idx * 0.6;
    s4.addText(`${task.number}.`, {
      x: 0.55,
      y,
      w: 0.38,
      h: 0.46,
      fontFace: FONT_DOC,
      fontSize: 12,
      bold: true,
      color: AZURE,
    });
    s4.addText(task.title, {
      x: 0.92,
      y,
      w: 4.3,
      h: 0.24,
      fontFace: FONT_DOC,
      fontSize: 10.5,
      bold: true,
      color: NAVY,
    });
    s4.addText(task.detail, {
      x: 0.92,
      y: y + 0.22,
      w: 4.35,
      h: 0.34,
      fontFace: FONT_DOC,
      fontSize: 8.4,
      color: SLATE,
    });
  });
  if (assets.goals) {
    s4.addImage({
      data: assets.goals.dataUrl,
      x: 5.5,
      y: 2.25,
      w: 3.95,
      h: 2.45,
    });
  }
  s4.addNotes(SLIDES[3].speakerNotes);

  // SLIDE 5: 3 bosqichli amaliy mexanizm
  const s5 = pptx.addSlide();
  addSlideChrome(s5, SLIDES[4].kicker, SLIDES[4].title, SLIDES[4].code, meta);
  if (assets.mechanism) {
    s5.addImage({
      data: assets.mechanism.dataUrl,
      x: 1.55,
      y: 1.15,
      w: 6.9,
      h: 1.72,
      sizing: { type: 'contain', w: 6.9, h: 1.72 },
    });
  }
  MECHANISM_STAGES.forEach((st, idx) => {
    const x = 0.55 + idx * 3.04;
    s5.addShape('rect', {
      x,
      y: 2.98,
      w: 2.82,
      h: 2.1,
      fill: { color: WHITE },
      line: { color: BORDER, width: 0.75 },
      rectRadius: 0.08,
    });
    s5.addShape('rect', {
      x,
      y: 2.98,
      w: 2.82,
      h: 0.36,
      fill: { color: idx === 0 ? ROYAL : idx === 1 ? AZURE : NAVY },
      line: { color: 'FFFFFF', width: 0 },
    });
    s5.addText(`${st.stageNumber}  ·  ${st.title}`, {
      x: x + 0.12,
      y: 3.02,
      w: 2.58,
      h: 0.28,
      fontFace: FONT_DOC,
      fontSize: 10,
      bold: true,
      color: WHITE,
    });
    const bullets = st.actions.slice(0, 3).map((a) => `• ${a}`).join('\n');
    s5.addText(bullets, {
      x: x + 0.12,
      y: 3.42,
      w: 2.58,
      h: 1.28,
      fontFace: FONT_DOC,
      fontSize: 8.3,
      color: SLATE,
      valign: 'top',
    });
    s5.addText(st.frequency, {
      x: x + 0.12,
      y: 4.76,
      w: 2.58,
      h: 0.24,
      fontFace: FONT_DOC,
      fontSize: 7.8,
      bold: true,
      color: AZURE,
    });
  });
  s5.addNotes(SLIDES[4].speakerNotes);

  // SLIDE 6: KPI jadvali
  const s6 = pptx.addSlide();
  addSlideChrome(s6, SLIDES[5].kicker, SLIDES[5].title, SLIDES[5].code, meta);
  const kpiHeader: PptxGenJS.TableRow = [
    { text: 'KPI ko‘rsatkichi', options: { bold: true, color: WHITE, fill: { color: ROYAL }, fontSize: 9.2 } },
    { text: 'Boshlang‘ich', options: { bold: true, color: WHITE, fill: { color: ROYAL }, fontSize: 9.2, align: 'center' } },
    { text: 'Maqsad', options: { bold: true, color: WHITE, fill: { color: ROYAL }, fontSize: 9.2, align: 'center' } },
    { text: 'Davriylik', options: { bold: true, color: WHITE, fill: { color: ROYAL }, fontSize: 9.2, align: 'center' } },
    { text: 'Mas’ul', options: { bold: true, color: WHITE, fill: { color: ROYAL }, fontSize: 9.2 } },
  ];
  const kpiBody: PptxGenJS.TableRow[] = KPI_ROWS.map((r, i) => [
    {
      text: r.indicator,
      options: { color: NAVY, bold: true, fontSize: 8.7, fill: { color: i % 2 === 1 ? ICE_SOFT : WHITE } },
    },
    {
      text: r.baseline,
      options: { color: MUTED, fontSize: 9, align: 'center', fill: { color: i % 2 === 1 ? ICE_SOFT : WHITE } },
    },
    {
      text: r.target,
      options: { color: AZURE, bold: true, fontSize: 9.2, align: 'center', fill: { color: i % 2 === 1 ? ICE_SOFT : WHITE } },
    },
    {
      text: r.frequency,
      options: { color: SLATE, fontSize: 8.7, align: 'center', fill: { color: i % 2 === 1 ? ICE_SOFT : WHITE } },
    },
    {
      text: r.owner,
      options: { color: SLATE, fontSize: 8.5, fill: { color: i % 2 === 1 ? ICE_SOFT : WHITE } },
    },
  ]);
  s6.addTable([kpiHeader, ...kpiBody], {
    x: 0.55,
    y: 1.24,
    w: 6.25,
    colW: [2.48, 0.9, 0.88, 0.86, 1.13],
    border: { type: 'solid', pt: 0.5, color: BORDER },
    fontFace: FONT_DOC,
  });
  if (assets.kpi) {
    s6.addImage({
      data: assets.kpi.dataUrl,
      x: 6.98,
      y: 1.32,
      w: 2.47,
      h: 1.65,
    });
  }
  s6.addShape('rect', {
    x: 6.98,
    y: 3.16,
    w: 2.47,
    h: 1.4,
    fill: { color: ICE_SOFT },
    line: { color: 'BAE6FD', width: 0.75 },
    rectRadius: 0.08,
  });
  s6.addText('Kuzatuv tamoyili', {
    x: 7.12,
    y: 3.28,
    w: 2.2,
    h: 0.25,
    fontFace: FONT_DOC,
    fontSize: 9.5,
    bold: true,
    color: ROYAL,
  });
  s6.addText(
    '• Haftalik dashboard yangilanishi\n• Oylik 3 savolli anonim so‘rovnoma\n• Choraklik baseline taqqoslanishi',
    {
      x: 7.12,
      y: 3.58,
      w: 2.2,
      h: 0.88,
      fontFace: FONT_DOC,
      fontSize: 8.8,
      color: SLATE,
    }
  );
  s6.addNotes(SLIDES[5].speakerNotes);

  // SLIDE 7: Natijalar va xavflar
  const s7 = pptx.addSlide();
  addSlideChrome(s7, SLIDES[6].kicker, SLIDES[6].title, SLIDES[6].code, meta);
  EXPECTED_OUTCOMES.forEach((o, i) => {
    const x = 0.55 + i * 2.27;
    s7.addShape('rect', {
      x,
      y: 1.22,
      w: 2.1,
      h: 0.86,
      fill: { color: ICE_SOFT },
      line: { color: 'BAE6FD', width: 0.75 },
      rectRadius: 0.06,
    });
    s7.addText(o.value, {
      x: x + 0.1,
      y: 1.3,
      w: 1.9,
      h: 0.34,
      fontFace: FONT_DOC,
      fontSize: 16,
      bold: true,
      color: ROYAL,
      align: 'center',
    });
    s7.addText(o.label, {
      x: x + 0.1,
      y: 1.66,
      w: 1.9,
      h: 0.26,
      fontFace: FONT_DOC,
      fontSize: 8.8,
      color: SLATE,
      align: 'center',
    });
  });

  const riskHeader: PptxGenJS.TableRow = [
    { text: 'Xavf', options: { bold: true, color: WHITE, fill: { color: NAVY }, fontSize: 8.8 } },
    { text: 'Daraja', options: { bold: true, color: WHITE, fill: { color: NAVY }, fontSize: 8.8, align: 'center' } },
    { text: 'Kamaytirish chorasi', options: { bold: true, color: WHITE, fill: { color: NAVY }, fontSize: 8.8 } },
  ];
  const riskBody: PptxGenJS.TableRow[] = RISK_ITEMS.map((r, i) => [
    {
      text: r.risk,
      options: { color: NAVY, bold: true, fontSize: 8.2, fill: { color: i % 2 === 1 ? ICE_SOFT : WHITE } },
    },
    {
      text: r.level,
      options: {
        bold: true,
        color: r.level === 'Yuqori' ? 'B45309' : r.level === 'O‘rta' ? AZURE : '0F766E',
        fontSize: 8.2,
        align: 'center',
        fill: { color: i % 2 === 1 ? ICE_SOFT : WHITE },
      },
    },
    {
      text: r.mitigation,
      options: { color: SLATE, fontSize: 8.1, fill: { color: i % 2 === 1 ? ICE_SOFT : WHITE } },
    },
  ]);
  s7.addTable([riskHeader, ...riskBody], {
    x: 0.55,
    y: 2.28,
    w: 5.75,
    colW: [1.85, 0.72, 3.18],
    border: { type: 'solid', pt: 0.5, color: BORDER },
    fontFace: FONT_DOC,
  });
  if (assets.risks) {
    s7.addImage({
      data: assets.risks.dataUrl,
      x: 6.48,
      y: 2.38,
      w: 2.97,
      h: 1.95,
    });
  }
  s7.addNotes(SLIDES[6].speakerNotes);

  // SLIDE 8: 1–3 oylik yo‘l xaritasi
  const s8 = pptx.addSlide();
  addSlideChrome(s8, SLIDES[7].kicker, SLIDES[7].title, SLIDES[7].code, meta);
  if (assets.roadmap) {
    s8.addImage({
      data: assets.roadmap.dataUrl,
      x: 1.35,
      y: 1.15,
      w: 7.3,
      h: 1.75,
      sizing: { type: 'contain', w: 7.3, h: 1.75 },
    });
  }
  ROADMAP_PHASES.forEach((ph, idx) => {
    const x = 0.55 + idx * 3.04;
    s8.addShape('rect', {
      x,
      y: 3.0,
      w: 2.82,
      h: 2.08,
      fill: { color: WHITE },
      line: { color: BORDER, width: 0.75 },
      rectRadius: 0.08,
    });
    s8.addShape('rect', {
      x,
      y: 3.0,
      w: 2.82,
      h: 0.36,
      fill: { color: idx === 0 ? AZURE : idx === 1 ? ROYAL : NAVY },
      line: { color: 'FFFFFF', width: 0 },
    });
    s8.addText(`${ph.month}  ·  ${ph.title}`, {
      x: x + 0.1,
      y: 3.04,
      w: 2.62,
      h: 0.28,
      fontFace: FONT_DOC,
      fontSize: 9.2,
      bold: true,
      color: WHITE,
    });
    s8.addText(ph.milestones.map((m) => `• ${m}`).join('\n'), {
      x: x + 0.1,
      y: 3.42,
      w: 2.62,
      h: 1.12,
      fontFace: FONT_DOC,
      fontSize: 7.4,
      color: SLATE,
      valign: 'top',
    });
    s8.addText(ph.checkpoint, {
      x: x + 0.1,
      y: 4.58,
      w: 2.62,
      h: 0.44,
      fontFace: FONT_DOC,
      fontSize: 7.4,
      bold: true,
      color: AZURE,
      valign: 'bottom',
    });
  });
  s8.addNotes(SLIDES[7].speakerNotes);

  await pptx.writeFile({
    fileName: 'Ota-onalar_bilan_ishlash_samaradorligi_Taqdimot.pptx',
  });
}
