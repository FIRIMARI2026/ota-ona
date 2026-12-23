import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { FIGURE_META, GENERATED_IMAGES, VisualKey } from '../data/projectData';

/**
 * Pure no-text vector SVG markup for the Passport schematic (blue & sky-blue palette).
 * Exported as raw string so both React rendering and PNG export for DOCX/PPTX share the exact artwork.
 */
export function getPassportSchematicSvgString(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <defs>
    <linearGradient id="bgP" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F0F9FF"/>
      <stop offset="100%" stop-color="#E0F2FE"/>
    </linearGradient>
    <linearGradient id="blueGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1E3A8A"/>
      <stop offset="100%" stop-color="#0284C7"/>
    </linearGradient>
    <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#0284C7"/>
    </linearGradient>
  </defs>
  <rect width="800" height="450" rx="20" fill="url(#bgP)"/>
  <circle cx="700" cy="80" r="140" fill="#BAE6FD" opacity="0.45"/>
  <circle cx="90" cy="390" r="110" fill="#93C5FD" opacity="0.35"/>

  <!-- Central Passport Dossier -->
  <rect x="260" y="72" width="280" height="306" rx="18" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="2"/>
  <rect x="260" y="72" width="280" height="62" rx="18" fill="url(#blueGrad)"/>
  <rect x="260" y="114" width="280" height="20" fill="url(#blueGrad)"/>

  <!-- Header Emblem -->
  <circle cx="304" cy="103" r="16" fill="#FFFFFF" opacity="0.22"/>
  <path d="M296 105 L304 97 L312 105 L304 111 Z" fill="#FFFFFF"/>
  <rect x="334" y="96" width="128" height="8" rx="4" fill="#FFFFFF" opacity="0.9"/>
  <rect x="334" y="110" width="84" height="6" rx="3" fill="#BAE6FD" opacity="0.9"/>

  <!-- Dossier Structured Rows (No text) -->
  <rect x="292" y="160" width="26" height="26" rx="8" fill="#E0F2FE"/>
  <circle cx="305" cy="173" r="6" fill="#0284C7"/>
  <rect x="332" y="164" width="110" height="7" rx="3.5" fill="#1E3A8A" opacity="0.8"/>
  <rect x="332" y="176" width="166" height="5" rx="2.5" fill="#94A3B8" opacity="0.55"/>

  <rect x="292" y="206" width="26" height="26" rx="8" fill="#E0F2FE"/>
  <rect x="299" y="213" width="12" height="12" rx="3" fill="#1D4ED8"/>
  <rect x="332" y="210" width="90" height="7" rx="3.5" fill="#1E3A8A" opacity="0.8"/>
  <rect x="332" y="222" width="150" height="5" rx="2.5" fill="#94A3B8" opacity="0.55"/>

  <rect x="292" y="252" width="26" height="26" rx="8" fill="#E0F2FE"/>
  <path d="M299 268 L305 258 L311 268 Z" fill="#0EA5E9"/>
  <rect x="332" y="256" width="132" height="7" rx="3.5" fill="#1E3A8A" opacity="0.8"/>
  <rect x="332" y="268" width="142" height="5" rx="2.5" fill="#94A3B8" opacity="0.55"/>

  <!-- Bottom Approval Seal -->
  <rect x="292" y="302" width="120" height="44" rx="10" fill="#F0F9FF" stroke="#BAE6FD" stroke-width="1.5"/>
  <rect x="308" y="317" width="88" height="6" rx="3" fill="#0284C7" opacity="0.7"/>
  <rect x="308" y="329" width="60" height="5" rx="2.5" fill="#38BDF8"/>
  <circle cx="480" cy="324" r="24" fill="url(#skyGrad)"/>
  <path d="M469 324 L477 332 L492 316" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- Connector Paths Left -->
  <path d="M196 155 C230 155, 228 175, 260 175" fill="none" stroke="#38BDF8" stroke-width="2.5" stroke-dasharray="6 5"/>
  <path d="M196 290 C230 290, 228 265, 260 265" fill="none" stroke="#1D4ED8" stroke-width="2.5" stroke-dasharray="6 5"/>

  <!-- Left Top Node (School) -->
  <rect x="64" y="108" width="132" height="94" rx="16" fill="#FFFFFF" stroke="#BAE6FD" stroke-width="2"/>
  <path d="M130 128 L156 144 L156 168 L104 168 L104 144 Z" fill="#1E3A8A"/>
  <rect x="122" y="150" width="16" height="18" fill="#7DD3FC"/>
  <rect x="88" y="179" width="84" height="6" rx="3" fill="#BFDBFE"/>

  <!-- Left Bottom Node (Timeline) -->
  <rect x="64" y="244" width="132" height="94" rx="16" fill="#FFFFFF" stroke="#BAE6FD" stroke-width="2"/>
  <circle cx="130" cy="283" r="22" fill="#E0F2FE" stroke="#0284C7" stroke-width="3"/>
  <path d="M130 271 L130 283 L140 289" fill="none" stroke="#1E3A8A" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="88" y="317" width="84" height="6" rx="3" fill="#BFDBFE"/>

  <!-- Connector Paths Right -->
  <path d="M540 175 C572 175, 570 155, 604 155" fill="none" stroke="#0284C7" stroke-width="2.5" stroke-dasharray="6 5"/>
  <path d="M540 265 C572 265, 570 290, 604 290" fill="none" stroke="#38BDF8" stroke-width="2.5" stroke-dasharray="6 5"/>

  <!-- Right Top Node (People) -->
  <rect x="604" y="108" width="132" height="94" rx="16" fill="#FFFFFF" stroke="#BAE6FD" stroke-width="2"/>
  <circle cx="655" cy="144" r="10" fill="#1E3A8A"/>
  <path d="M639 169 C639 158, 671 158, 671 169" fill="#1E3A8A"/>
  <circle cx="685" cy="146" r="9" fill="#0EA5E9"/>
  <path d="M671 169 C671 160, 699 160, 699 169" fill="#0EA5E9"/>
  <rect x="628" y="179" width="84" height="6" rx="3" fill="#BFDBFE"/>

  <!-- Right Bottom Node (Metrics) -->
  <rect x="604" y="244" width="132" height="94" rx="16" fill="#FFFFFF" stroke="#BAE6FD" stroke-width="2"/>
  <rect x="636" y="286" width="14" height="22" rx="4" fill="#7DD3FC"/>
  <rect x="659" y="274" width="14" height="34" rx="4" fill="#0284C7"/>
  <rect x="682" y="262" width="14" height="46" rx="4" fill="#1E3A8A"/>
  <rect x="628" y="317" width="84" height="6" rx="3" fill="#BFDBFE"/>
</svg>`;
}

/**
 * Pure no-text vector SVG markup for the Outcomes & Risks balance schematic.
 */
export function getOutcomesRisksSchematicSvgString(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <defs>
    <linearGradient id="bgR" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F0F9FF"/>
      <stop offset="100%" stop-color="#E0F2FE"/>
    </linearGradient>
    <linearGradient id="shieldGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1E3A8A"/>
      <stop offset="100%" stop-color="#0284C7"/>
    </linearGradient>
    <linearGradient id="barGrad" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#0284C7"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
  </defs>
  <rect width="800" height="450" rx="20" fill="url(#bgR)"/>
  <circle cx="400" cy="225" r="190" fill="#FFFFFF" opacity="0.55"/>

  <!-- Left Panel: Growth Outcomes -->
  <rect x="62" y="88" width="276" height="274" rx="18" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="2"/>
  <rect x="92" y="120" width="90" height="9" rx="4.5" fill="#1E3A8A" opacity="0.85"/>
  <rect x="92" y="138" width="140" height="6" rx="3" fill="#93C5FD"/>

  <!-- Rising Bars -->
  <rect x="96" y="256" width="34" height="62" rx="8" fill="#BAE6FD"/>
  <rect x="148" y="228" width="34" height="90" rx="8" fill="#7DD3FC"/>
  <rect x="200" y="196" width="34" height="122" rx="8" fill="url(#barGrad)"/>
  <rect x="252" y="164" width="34" height="154" rx="8" fill="#1E3A8A"/>
  <path d="M100 236 L162 204 L216 178 L272 138" fill="none" stroke="#0EA5E9" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <polygon points="279,134 265,134 274,146" fill="#0EA5E9"/>
  <circle cx="100" cy="236" r="5" fill="#FFFFFF" stroke="#0284C7" stroke-width="3"/>
  <circle cx="162" cy="204" r="5" fill="#FFFFFF" stroke="#0284C7" stroke-width="3"/>
  <circle cx="216" cy="178" r="5" fill="#FFFFFF" stroke="#0284C7" stroke-width="3"/>

  <!-- Center Protective Shield Bridge -->
  <path d="M338 225 L462 225" stroke="#7DD3FC" stroke-width="3" stroke-dasharray="6 5"/>
  <path d="M400 132 L456 154 L456 226 C456 266, 430 296, 400 312 C370 296, 344 266, 344 226 L344 154 Z" fill="url(#shieldGrad)"/>
  <path d="M400 148 L442 164 L442 223 C442 254, 422 278, 400 292 C378 278, 358 254, 358 223 L358 164 Z" fill="#FFFFFF" opacity="0.16"/>
  <path d="M379 224 L394 239 L423 206" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- Right Panel: Risk Matrix & Mitigation -->
  <rect x="462" y="88" width="276" height="274" rx="18" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="2"/>
  <rect x="492" y="120" width="90" height="9" rx="4.5" fill="#1E3A8A" opacity="0.85"/>
  <rect x="492" y="138" width="140" height="6" rx="3" fill="#93C5FD"/>

  <!-- Clean 3x3 Abstract Risk Matrix -->
  <rect x="496" y="168" width="60" height="44" rx="8" fill="#E0F2FE"/>
  <rect x="568" y="168" width="60" height="44" rx="8" fill="#7DD3FC"/>
  <rect x="640" y="168" width="60" height="44" rx="8" fill="#0284C7"/>

  <rect x="496" y="222" width="60" height="44" rx="8" fill="#F0F9FF"/>
  <rect x="568" y="222" width="60" height="44" rx="8" fill="#BAE6FD"/>
  <rect x="640" y="222" width="60" height="44" rx="8" fill="#38BDF8"/>

  <rect x="496" y="276" width="60" height="44" rx="8" fill="#F8FAFC"/>
  <rect x="568" y="276" width="60" height="44" rx="8" fill="#E0F2FE"/>
  <rect x="640" y="276" width="60" height="44" rx="8" fill="#93C5FD"/>

  <!-- Mitigation Curve moving from High to Low cell -->
  <path d="M670 190 C630 196, 588 242, 526 298" fill="none" stroke="#1E3A8A" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="670" cy="190" r="8" fill="#FFFFFF" stroke="#1E3A8A" stroke-width="3"/>
  <circle cx="526" cy="298" r="8" fill="#1E3A8A"/>
  <path d="M518 298 L534 298" stroke="#FFFFFF" stroke-width="0"/>
</svg>`;
}

interface VisualFrameProps {
  visualKey: VisualKey;
  className?: string;
  showCaption?: boolean;
  aspectClassName?: string;
}

export function VisualFrame({
  visualKey,
  className = '',
  showCaption = false,
  aspectClassName = 'aspect-[16/9]',
}: VisualFrameProps) {
  const [imgError, setImgError] = useState(false);
  const src = GENERATED_IMAGES[visualKey];
  const meta = FIGURE_META[visualKey];

  const renderContent = () => {
    if (visualKey === 'passport') {
      return (
        <div
          className="h-full w-full [&>svg]:h-full [&>svg]:w-full [&>svg]:object-cover"
          role="img"
          aria-label={meta.alt}
          dangerouslySetInnerHTML={{ __html: getPassportSchematicSvgString() }}
        />
      );
    }

    if (visualKey === 'risks') {
      return (
        <div
          className="h-full w-full [&>svg]:h-full [&>svg]:w-full [&>svg]:object-cover"
          role="img"
          aria-label={meta.alt}
          dangerouslySetInnerHTML={{ __html: getOutcomesRisksSchematicSvgString() }}
        />
      );
    }

    if (src && !imgError) {
      return (
        <img
          src={src}
          alt={meta.alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
      );
    }

    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-ice-50 via-sky-100/70 to-blue-100/80 p-6 text-center text-royal-800">
        <BookOpen className="mb-3 h-10 w-10 text-azure-600 opacity-80" strokeWidth={1.6} />
        <p className="max-w-xs text-sm font-medium text-navy-900">{meta.caption}</p>
      </div>
    );
  };

  return (
    <figure className={className}>
      <div
        className={`relative w-full overflow-hidden rounded-xl border border-sky-200/80 bg-white ${aspectClassName}`}
      >
        {renderContent()}
      </div>
      {showCaption && (
        <figcaption className="mt-2.5 text-xs leading-relaxed text-slate-600">
          <span className="font-semibold text-navy-900">{meta.num}.</span> {meta.caption}
        </figcaption>
      )}
    </figure>
  );
}
