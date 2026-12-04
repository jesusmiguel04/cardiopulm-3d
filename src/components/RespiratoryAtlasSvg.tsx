import React from 'react';
import { AtlasViewMode, PathologyVisualId } from '../types/atlas';

interface RespiratoryAtlasSvgProps {
  viewMode: AtlasViewMode;
  pathology: PathologyVisualId;
  breathPhase: number;
  selectedId: string | null;
  hoveredId: string | null;
  quizHighlightId: string | null;
  quizHighlightType: 'correct' | 'wrong' | null;
  showAirFlow: boolean;
  onSelectStructure: (id: string) => void;
  onHoverStructure: (id: string | null) => void;
}

export const RespiratoryAtlasSvg: React.FC<RespiratoryAtlasSvgProps> = ({
  viewMode,
  pathology,
  breathPhase,
  selectedId,
  hoveredId,
  quizHighlightId,
  quizHighlightType,
  showAirFlow,
  onSelectStructure,
  onHoverStructure,
}) => {
  const isCutaway = viewMode === 'corte' || viewMode === 'flujo' || pathology === 'asma' || pathology === 'epoc_bronquitis';
  const isFlowActive = viewMode === 'flujo' || showAirFlow;
  const showPathologyOverlay = viewMode === 'patologia' || pathology !== 'normal';

  const isAsthma = showPathologyOverlay && pathology === 'asma';
  const isBronchitis = showPathologyOverlay && pathology === 'epoc_bronquitis';
  const isEmphysema = showPathologyOverlay && pathology === 'epoc_enfisema';
  const isPneumonia = showPathologyOverlay && pathology === 'neumonia';
  const isTb = showPathologyOverlay && pathology === 'tuberculosis';

  // Smooth breathing motion (0..1 -> inhale/exhale)
  const breathSine = (1 - Math.cos(breathPhase * Math.PI * 2)) * 0.5;
  const lungExpand = isEmphysema ? 1.035 + breathSine * 0.015 : 0.99 + breathSine * 0.032;
  const diaphragmDrop = (isEmphysema ? 12 : 0) + breathSine * 11;

  const getHighlightProps = (id: string) => {
    const isSel = selectedId === id;
    const isHov = hoveredId === id;
    const isQuizTarget = quizHighlightId === id;

    let filter: string | undefined;
    if (isQuizTarget) {
      filter = quizHighlightType === 'correct' ? 'url(#resp-glow-emerald)' : 'url(#resp-glow-amber)';
    } else if (isSel) {
      filter = 'url(#resp-glow-sky)';
    } else if (isHov) {
      filter = 'url(#resp-glow-soft)';
    }

    return {
      className: 'cursor-pointer transition-opacity duration-150',
      onClick: (e: React.MouseEvent) => {
        e.stopPropagation();
        onSelectStructure(id);
      },
      onMouseEnter: () => onHoverStructure(id),
      onMouseLeave: () => onHoverStructure(null),
      style: filter ? { filter } : undefined,
    };
  };

  const strokeFor = (id: string, fallback: string, baseWidth = 1.5) => {
    if (quizHighlightId === id) {
      return {
        stroke: quizHighlightType === 'correct' ? '#34d399' : '#fbbf24',
        strokeWidth: baseWidth + 2,
      };
    }
    if (selectedId === id) return { stroke: '#38bdf8', strokeWidth: baseWidth + 1.8 };
    if (hoveredId === id) return { stroke: '#7dd3fc', strokeWidth: baseWidth + 1.1 };
    return { stroke: fallback, strokeWidth: baseWidth };
  };

  const lungFillBase = isEmphysema ? '#d4c3c8' : '#d57c8c';
  const lungFillDeep = isEmphysema ? '#9e8d95' : '#9d4354';
  const airwayWallColor = isAsthma || isBronchitis ? '#e11d48' : '#e4b4a8';
  const bronchusWidthScale = isAsthma ? 0.65 : isBronchitis ? 1.25 : 1;

  return (
    <svg
      viewBox="0 0 980 780"
      className="w-full h-full select-none"
      role="img"
      aria-label="Atlas anatómico interactivo de pulmones y vías aéreas"
    >
      <defs>
        <pattern id="resp-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path
            d="M 32 0 L 0 0 0 32"
            fill="none"
            stroke="rgba(148,163,184,0.045)"
            strokeWidth="1"
          />
        </pattern>

        <pattern id="lung-lobules" width="16" height="16" patternUnits="userSpaceOnUse">
          <path
            d="M 0 8 L 8 0 L 16 8 L 8 16 Z"
            fill="none"
            stroke="rgba(255,220,225,0.12)"
            strokeWidth="0.9"
          />
        </pattern>

        <linearGradient id="grad-lung" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor={lungFillBase} />
          <stop offset="100%" stopColor={lungFillDeep} />
        </linearGradient>

        <linearGradient id="grad-mucosa" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c06c7a" />
          <stop offset="100%" stopColor="#7a3242" />
        </linearGradient>

        <linearGradient id="grad-cartilage" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="50%" stopColor="#dbeafe" />
          <stop offset="100%" stopColor="#60a5fa" />
        </linearGradient>

        <linearGradient id="grad-diaphragm" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#be4b5f" />
          <stop offset="100%" stopColor="#6b1d2f" />
        </linearGradient>

        <filter id="resp-glow-sky" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#38bdf8" floodOpacity="0.9" />
        </filter>
        <filter id="resp-glow-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#7dd3fc" floodOpacity="0.65" />
        </filter>
        <filter id="resp-glow-emerald" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#34d399" floodOpacity="0.95" />
        </filter>
        <filter id="resp-glow-amber" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#fbbf24" floodOpacity="0.95" />
        </filter>
      </defs>

      <rect width="980" height="780" fill="#0b1118" />
      <rect width="980" height="780" fill="url(#resp-grid)" />

      {/* Section subtitles (quiet editorial markers, zero overlap) */}
      <text x="42" y="34" fill="rgba(148,163,184,0.65)" fontSize="11" fontWeight="600">
        Vías Aéreas Superiores (Corte Sagital)
      </text>
      <text x="692" y="34" fill="rgba(148,163,184,0.65)" fontSize="11" fontWeight="600">
        Zona Respiratoria y Alvéolo (Ampliado)
      </text>
      <text x="42" y="756" fill="rgba(148,163,184,0.45)" fontSize="11" fontFamily="monospace">
        Pulmón derecho (3 lóbulos)
      </text>
      <text x="632" y="756" fill="rgba(148,163,184,0.45)" fontSize="11" fontFamily="monospace">
        Pulmón izquierdo (2 lóbulos · Escotadura y Língula)
      </text>

      {/* ==================== 1. UPPER AIRWAYS (SAGITTAL CUTAWAY) ==================== */}
      <g>
        {/* Craniofacial Sagittal Silhouette Frame */}
        <path
          d="M 118 42 C 165 26, 285 26, 365 56 C 392 92, 396 175, 386 258 L 315 258 C 312 225, 294 205, 260 198 L 138 198 C 118 188, 108 170, 122 152 L 96 138 C 88 130, 92 114, 108 98 L 118 42 Z"
          fill="rgba(30,41,59,0.45)"
          stroke="rgba(148,163,184,0.28)"
          strokeWidth="1.5"
          pointerEvents="none"
        />

        {/* Paranasal Sinuses (Frontal & Sphenoidal) */}
        <g {...getHighlightProps('senos_paranasales')}>
          <path
            d="M 142 46 C 164 42, 182 54, 174 68 C 162 72, 146 66, 142 46 Z"
            fill="#1e293b"
            {...strokeFor('senos_paranasales', '#93c5fd', 1.4)}
          />
          <path
            d="M 278 52 C 304 46, 326 60, 320 82 C 302 90, 276 80, 278 52 Z"
            fill="#1e293b"
            {...strokeFor('senos_paranasales', '#93c5fd', 1.4)}
          />
        </g>

        {/* Nasal Chamber Backdrop + Hard/Soft Palate */}
        <path
          d="M 114 134 C 138 92, 200 72, 274 82 L 296 108 L 288 136 L 146 138 Z"
          fill="url(#grad-mucosa)"
          opacity={0.78}
          pointerEvents="none"
        />
        {/* Hard & Soft Palate separating nasal & oral cavities */}
        <path
          d="M 146 142 L 268 142 Q 294 148 308 164"
          fill="none"
          stroke="#fda4af"
          strokeWidth="6"
          strokeLinecap="round"
          pointerEvents="none"
        />

        {/* Narinas, Vibrisas & Vestíbulo Nasal */}
        <g {...getHighlightProps('narinas_vestibulo')}>
          <path
            d="M 102 128 C 106 108, 126 102, 140 116 L 138 138 L 106 138 Z"
            fill="rgba(225,29,72,0.45)"
            {...strokeFor('narinas_vestibulo', '#fda4af', 1.5)}
          />
          {/* Vibrissae (protective nasal hairs) */}
          {[
            'M 110 135 L 116 125',
            'M 116 135 L 122 124',
            'M 122 135 L 128 125',
            'M 128 135 L 132 126',
          ].map((d, i) => (
            <path key={i} d={d} stroke="#fde68a" strokeWidth="1.2" strokeLinecap="round" />
          ))}
        </g>

        {/* Nasal Septum (anterior translucent plane) */}
        <path
          d="M 142 98 C 166 86, 198 86, 212 104 L 204 134 L 144 134 Z"
          fill="rgba(186,230,253,0.22)"
          {...strokeFor('tabique_nasal', '#7dd3fc', 1.4)}
          strokeDasharray="4 2"
          {...getHighlightProps('tabique_nasal')}
        />

        {/* Nasal Conchae (Superior, Middle, Inferior) & Meatuses + Ciliated Mucosa */}
        <g {...getHighlightProps('cornetes_meatos')}>
          <path
            d="M 188 86 Q 225 78 262 88 Q 248 97 204 95 Z"
            fill="#be4b63"
            {...strokeFor('cornetes_meatos', '#fda4af', 1.3)}
          />
          <path
            d="M 176 104 Q 222 95 268 106 Q 248 117 190 114 Z"
            fill="#be4b63"
            {...strokeFor('cornetes_meatos', '#fda4af', 1.3)}
          />
          <path
            d="M 164 122 Q 218 115 270 124 Q 246 134 176 132 Z"
            fill="#be4b63"
            {...strokeFor('cornetes_meatos', '#fda4af', 1.3)}
          />
        </g>

        {/* Choanae (Posterior Nasal Apertures) */}
        <path
          d="M 278 86 L 298 106 L 288 136 L 274 132 Z"
          fill="rgba(56,189,248,0.26)"
          {...strokeFor('coanas', '#38bdf8', 1.6)}
          {...getHighlightProps('coanas')}
        />

        {/* Pharynx: Nasopharynx, Oropharynx & Laryngopharynx */}
        <g {...getHighlightProps('faringe')}>
          {/* Nasopharynx */}
          <path
            d="M 294 84 C 334 86, 360 106, 360 142 L 314 148 L 296 134 Z"
            fill="#882c42"
            {...strokeFor('faringe', '#fda4af', 1.4)}
          />
          {/* Eustachian tube ostium in nasopharynx */}
          <circle cx="326" cy="112" r="4.5" fill="#1e293b" stroke="#fda4af" strokeWidth="1" />
          {/* Oropharynx */}
          <path
            d="M 314 148 L 360 142 L 362 198 L 320 198 Z"
            fill="#7a2539"
            {...strokeFor('faringe', '#fda4af', 1.4)}
          />
          {/* Laryngopharynx */}
          <path
            d="M 320 198 L 362 198 L 364 252 L 342 252 Z"
            fill="#681e30"
            {...strokeFor('faringe', '#fda4af', 1.4)}
          />
        </g>

        {/* Larynx: Epiglottis, Thyroid, Cricoid, Arytenoid, Vocal Cords & Glottis */}
        <g {...getHighlightProps('laringe')}>
          {/* Curved conduit joining into midline trachea */}
          <path
            d="M 320 202 C 322 254, 412 262, 466 276 L 506 276 C 470 236, 366 244, 362 202 Z"
            fill="#9d4354"
            {...strokeFor('laringe', '#fda4af', 1.5)}
          />
          {/* Epiglottis leaf */}
          <path
            d="M 318 212 Q 326 184 338 192 Q 336 212 328 226 Z"
            fill="url(#grad-cartilage)"
            stroke="#bae6fd"
            strokeWidth="1.2"
          />
          {/* Thyroid cartilage */}
          <path
            d="M 314 218 L 348 224 L 346 250 L 316 242 Z"
            fill="url(#grad-cartilage)"
            opacity={0.85}
            stroke="#7dd3fc"
            strokeWidth="1.3"
          />
          {/* Arytenoid cartilage + Vocal folds / Glottis */}
          <polygon points="354,234 362,226 364,238" fill="#bae6fd" />
          <line x1="330" y1="234" x2="358" y2="236" stroke="#f8fafc" strokeWidth="2.5" strokeLinecap="round" />
          {/* Cricoid complete ring */}
          <rect
            x="332"
            y="252"
            width="42"
            height="10"
            rx="4"
            fill="url(#grad-cartilage)"
            stroke="#7dd3fc"
            strokeWidth="1.2"
          />
        </g>
      </g>

      {/* ==================== 2. PLEURAE, LUNGS & DIAPHRAGM ==================== */}
      <g>
        {/* ---- DIAPHRAGM (Animating dome below lungs) ---- */}
        <g
          transform={`translate(0, ${diaphragmDrop})`}
          {...getHighlightProps('diafragma')}
        >
          <path
            d="M 192 668 C 254 612, 368 614, 452 642 C 474 646, 496 646, 518 642 C 602 618, 718 620, 780 676 L 780 698 C 708 656, 594 654, 486 672 C 378 652, 264 652, 192 692 Z"
            fill="url(#grad-diaphragm)"
            {...strokeFor('diafragma', '#fda4af', 1.8)}
          />
          {/* Central tendinous leaflet */}
          <path
            d="M 412 638 Q 486 626 558 640 Q 486 658 412 638 Z"
            fill="rgba(226,232,240,0.42)"
            pointerEvents="none"
          />
        </g>

        {/* ---- RIGHT PLEURAL SAC (Parietal + Cavity + Visceral) ---- */}
        {/* Parietal Pleura Right */}
        <path
          d="M 382 288 C 304 286, 224 348, 206 472 C 194 558, 196 632, 212 666 C 282 628, 362 624, 414 636 C 424 548, 424 388, 382 288 Z"
          fill="rgba(56,189,248,0.06)"
          {...strokeFor('pleura_parietal', '#7dd3fc', 2.2)}
          {...getHighlightProps('pleura_parietal')}
        />
        {/* Pleural Cavity Right */}
        <path
          d="M 378 296 C 306 294, 232 354, 214 472 C 204 552, 206 616, 220 648 C 284 616, 358 614, 408 626 C 416 544, 416 390, 378 296 Z"
          fill="rgba(14,165,233,0.10)"
          {...strokeFor('cavidad_pleural', 'rgba(56,189,248,0.45)', 4)}
          {...getHighlightProps('cavidad_pleural')}
        />

        {/* ---- LEFT PLEURAL SAC ---- */}
        <path
          d="M 590 292 C 668 290, 748 352, 766 474 C 778 560, 776 638, 760 674 C 692 634, 608 628, 558 640 C 562 595, 586 558, 614 522 C 602 442, 568 386, 590 292 Z"
          fill="rgba(56,189,248,0.06)"
          {...strokeFor('pleura_parietal', '#7dd3fc', 2.2)}
          {...getHighlightProps('pleura_parietal')}
        />
        <path
          d="M 594 300 C 666 298, 740 358, 758 476 C 768 556, 766 620, 752 656 C 688 620, 610 618, 564 628 C 568 588, 592 552, 620 518 C 608 442, 574 390, 594 300 Z"
          fill="rgba(14,165,233,0.10)"
          {...strokeFor('cavidad_pleural', 'rgba(56,189,248,0.45)', 4)}
          {...getHighlightProps('cavidad_pleural')}
        />

        {/* ---- BREATHING LUNGS PARENCHYMA GROUP ---- */}
        <g
          transform={`translate(486, 480) scale(${lungExpand}) translate(-486, -480)`}
        >
          {/* RIGHT LUNG (3 Lobes + Horizontal & Oblique Fissures) */}
          <g {...getHighlightProps('pulmon_derecho')} opacity={isCutaway ? 0.56 : 0.94}>
            {/* Superior Lobe */}
            <path
              d="M 374 304 C 314 306, 248 362, 230 444 L 404 446 C 406 392, 396 334, 374 304 Z"
              fill="url(#grad-lung)"
              {...strokeFor('pulmon_derecho', '#fda4af', 1.6)}
            />
            {/* Middle Lobe */}
            <path
              d="M 230 448 C 222 496, 218 548, 224 584 L 386 520 L 404 450 Z"
              fill="url(#grad-lung)"
              {...strokeFor('pulmon_derecho', '#fda4af', 1.6)}
            />
            {/* Inferior Lobe */}
            <path
              d="M 224 588 C 226 614, 232 630, 238 638 C 296 612, 358 608, 404 618 L 402 456 L 386 522 Z"
              fill="url(#grad-lung)"
              {...strokeFor('pulmon_derecho', '#fda4af', 1.6)}
            />
            {/* Lobular surface texture */}
            <path
              d="M 374 304 C 314 306, 248 362, 230 444 C 216 516, 220 606, 238 638 C 296 612, 358 608, 404 618 C 408 530, 406 382, 374 304 Z"
              fill="url(#lung-lobules)"
              pointerEvents="none"
            />
            {/* Explicit Horizontal & Oblique Fissure lines */}
            <path d="M 230 446 L 404 448" stroke="#4c0519" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M 224 586 L 398 468" stroke="#4c0519" strokeWidth="2.8" strokeLinecap="round" />
          </g>

          {/* Visceral Pleura Right Contour */}
          <path
            d="M 374 304 C 314 306, 248 362, 230 444 C 216 516, 220 606, 238 638 C 296 612, 358 608, 404 618 C 408 530, 406 382, 374 304 Z"
            fill="none"
            {...strokeFor('pleura_visceral', '#bae6fd', 2.2)}
            {...getHighlightProps('pleura_visceral')}
          />

          {/* LEFT LUNG (2 Lobes + Oblique Fissure + Cardiac Notch + Lingula) */}
          <g {...getHighlightProps('pulmon_izquierdo')} opacity={isCutaway ? 0.56 : 0.94}>
            {/* Left Superior Lobe (includes Cardiac Notch & tongue-like Lingula!) */}
            <path
              d="M 596 306 C 656 308, 722 364, 742 448 C 722 462, 682 486, 616 522 L 584 568 C 568 586, 558 602, 578 608 C 588 576, 614 552, 628 530 C 600 502, 576 476, 566 436 C 564 384, 578 334, 596 306 Z"
              fill="url(#grad-lung)"
              {...strokeFor('pulmon_izquierdo', '#fda4af', 1.6)}
            />
            {/* Left Inferior Lobe */}
            <path
              d="M 742 452 C 756 520, 754 606, 738 644 C 680 614, 620 612, 576 620 L 622 524 C 684 488, 724 464, 742 452 Z"
              fill="url(#grad-lung)"
              {...strokeFor('pulmon_izquierdo', '#fda4af', 1.6)}
            />
            {/* Lobular texture */}
            <path
              d="M 596 306 C 656 308, 722 364, 742 448 C 756 520, 754 606, 738 644 C 680 614, 620 612, 576 620 C 578 582, 612 552, 628 530 C 600 502, 576 476, 566 436 C 564 384, 578 334, 596 306 Z"
              fill="url(#lung-lobules)"
              pointerEvents="none"
            />
            {/* Oblique Fissure Left */}
            <path d="M 618 522 L 742 450" stroke="#4c0519" strokeWidth="2.8" strokeLinecap="round" />
          </g>

          {/* Visceral Pleura Left Contour */}
          <path
            d="M 596 306 C 656 308, 722 364, 742 448 C 756 520, 754 606, 738 644 C 680 614, 620 612, 576 620 C 578 582, 612 552, 628 530 C 600 502, 576 476, 566 436 C 564 384, 578 334, 596 306 Z"
            fill="none"
            {...strokeFor('pleura_visceral', '#bae6fd', 2.2)}
            {...getHighlightProps('pleura_visceral')}
          />

          {/* ---- PATHOLOGY OVERLAYS ON LUNGS ---- */}
          {isEmphysema && (
            <g pointerEvents="none">
              {[
                [272, 368, 18],
                [252, 424, 15],
                [676, 364, 20],
                [704, 434, 16],
                [714, 568, 17],
              ].map(([bx, by, br], idx) => (
                <circle
                  key={idx}
                  cx={bx}
                  cy={by}
                  r={br}
                  fill="rgba(241,245,249,0.42)"
                  stroke="#e2e8f0"
                  strokeWidth="1.5"
                />
              ))}
            </g>
          )}

          {isPneumonia && (
            <path
              d="M 244 544 C 242 590, 260 620, 314 614 C 356 608, 378 586, 382 544 C 354 514, 272 518, 244 544 Z"
              fill="rgba(217,119,6,0.68)"
              stroke="#fbbf24"
              strokeWidth="2"
              strokeDasharray="4 3"
              pointerEvents="none"
            />
          )}

          {isTb && (
            <g pointerEvents="none">
              <circle
                cx="346"
                cy="346"
                r="24"
                fill="rgba(250,204,21,0.34)"
                stroke="#fde047"
                strokeWidth="3"
              />
              <circle
                cx="346"
                cy="346"
                r="11"
                fill="#451a03"
                stroke="#fef08a"
                strokeWidth="1.5"
              />
            </g>
          )}
        </g>
      </g>

      {/* ==================== 3. LOWER AIRWAYS & BRONCHIAL TREE ==================== */}
      <g>
        {/* Trachea tube + Posterior Tracheal Muscle + 11 C-Shaped Cartilage Rings */}
        <g {...getHighlightProps('traquea')}>
          <rect
            x="466"
            y="272"
            width="40"
            height="130"
            fill={airwayWallColor}
            {...strokeFor('traquea', '#fda4af', 1.4)}
          />
          {/* Trachealis muscle (posterior fibromuscular band) */}
          <rect x="481" y="274" width="10" height="124" fill="rgba(136,19,55,0.42)" />
          {/* C-Shaped cartilage rings */}
          {[280, 291, 302, 313, 324, 335, 346, 357, 368, 379, 390].map((ry) => (
            <rect
              key={ry}
              x="463"
              y={ry}
              width="46"
              height="6"
              rx="3"
              fill="url(#grad-cartilage)"
              stroke="#60a5fa"
              strokeWidth="0.9"
            />
          ))}
        </g>

        {/* Carina Ridge */}
        <path
          d="M 466 402 L 506 402 L 494 422 L 486 414 L 478 422 Z"
          fill="url(#grad-cartilage)"
          {...strokeFor('carina', '#7dd3fc', 1.5)}
          {...getHighlightProps('carina')}
        />

        {/* Right Main Bronchus (wider, steeper) */}
        <path
          d="M 478 412 L 422 444 L 410 426 L 466 398 Z"
          fill={airwayWallColor}
          {...strokeFor('bronquio_derecho', '#fda4af', 1.5)}
          {...getHighlightProps('bronquio_derecho')}
        />

        {/* Left Main Bronchus (narrower, more horizontal) */}
        <path
          d="M 494 412 L 568 440 L 576 424 L 506 398 Z"
          fill={airwayWallColor}
          {...strokeFor('bronquio_izquierdo', '#fda4af', 1.5)}
          {...getHighlightProps('bronquio_izquierdo')}
        />

        {/* Lobar Bronchi (3 Right, 2 Left) */}
        <g {...getHighlightProps('bronquios_lobares')}>
          {[
            'M 416 435 C 392 414, 374 396, 360 378',
            'M 416 438 C 384 446, 360 458, 338 470',
            'M 418 442 C 394 476, 378 512, 364 544',
            'M 572 432 C 600 410, 622 394, 640 378',
            'M 572 436 C 604 468, 622 504, 636 544',
          ].map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              {...strokeFor('bronquios_lobares', airwayWallColor, 9 * bronchusWidthScale)}
              strokeLinecap="round"
            />
          ))}
        </g>

        {/* Segmental Bronchi */}
        <g {...getHighlightProps('bronquios_segmentarios')}>
          {[
            'M 360 378 C 344 358, 330 346, 314 338',
            'M 360 378 C 334 382, 312 390, 294 404',
            'M 338 470 C 312 468, 288 472, 268 484',
            'M 338 470 C 322 492, 306 510, 288 526',
            'M 364 544 C 344 568, 326 588, 306 602',
            'M 364 544 C 378 574, 382 594, 384 612',
            'M 640 378 C 660 356, 676 344, 694 338',
            'M 640 378 C 668 386, 690 398, 708 416',
            'M 636 544 C 664 558, 692 574, 712 592',
            'M 636 544 C 618 568, 608 584, 598 598',
          ].map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              {...strokeFor('bronquios_segmentarios', airwayWallColor, 5.2 * bronchusWidthScale)}
              strokeLinecap="round"
            />
          ))}
        </g>

        {/* Bronchioles (Smooth muscle, no cartilage) */}
        <g {...getHighlightProps('bronquiolos')}>
          {[
            'M 314 338 L 288 326',
            'M 294 404 L 266 414',
            'M 268 484 L 244 494',
            'M 288 526 L 260 546',
            'M 306 602 L 278 614',
            'M 694 338 L 716 328',
            'M 708 416 L 730 426',
            'M 712 592 L 732 612',
          ].map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              {...strokeFor('bronquiolos', isAsthma ? '#fb7185' : '#f1c2b8', 3.2 * bronchusWidthScale)}
              strokeLinecap="round"
            />
          ))}
        </g>

        {/* Terminal Bronchioles (End of conducting zone, connecting to Magnified Lens) */}
        <g {...getHighlightProps('bronquiolos_terminales')}>
          <path
            d="M 636 544 C 646 522, 654 504, 668 492"
            fill="none"
            {...strokeFor('bronquiolos_terminales', '#38bdf8', 3.4)}
            strokeLinecap="round"
          />
          <circle cx="668" cy="492" r="7" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" strokeWidth="1.5" />
          {/* Callout dashed connector from terminal bronchiole to magnified alveolus panel */}
          <path
            d="M 672 486 C 722 418, 742 365, 742 316"
            fill="none"
            stroke="rgba(56,189,248,0.55)"
            strokeWidth="1.4"
            strokeDasharray="4 4"
            pointerEvents="none"
          />
        </g>
      </g>

      {/* ==================== 4. MAGNIFIED RESPIRATORY ZONE & ALVEOLUS ==================== */}
      <g>
        {/* Framed Magnified Microscope Callout */}
        <rect
          x="690"
          y="44"
          width="268"
          height="268"
          rx="14"
          fill="#0f1722"
          stroke="#28394e"
          strokeWidth="1.5"
        />

        {/* Respiratory Bronchiole & Alveolar Duct/Sac */}
        <g {...getHighlightProps('bronquiolo_respiratorio')}>
          <path
            d="M 706 106 L 758 122 C 774 128, 788 124, 804 114"
            fill="none"
            {...strokeFor('bronquiolo_respiratorio', '#e2a39b', 18)}
            strokeLinecap="round"
          />
          <path
            d="M 706 106 L 758 122 C 774 128, 788 124, 804 114"
            fill="none"
            stroke="#1f0b12"
            strokeWidth="11"
            strokeLinecap="round"
          />
        </g>

        {/* Alveolar Cluster & Type I Pneumocytes */}
        <g {...getHighlightProps('alveolo_neumocito_1')}>
          {/* Main Alveolus & adjacent sacs */}
          <path
            d="M 800 108 C 822 72, 886 72, 910 112 C 932 146, 922 206, 876 226 C 836 244, 784 222, 774 176 C 768 148, 782 124, 800 108 Z"
            fill="rgba(251,113,133,0.16)"
            {...strokeFor('alveolo_neumocito_1', '#fda4af', 3)}
          />
          {/* Secondary upper alveolar sac */}
          <circle
            cx="774"
            cy="198"
            r="26"
            fill="rgba(251,113,133,0.12)"
            stroke="#fda4af"
            strokeWidth="2.2"
          />
          {/* Interalveolar septum (broken if Emphysema!) */}
          {!isEmphysema ? (
            <line
              x1="788"
              y1="176"
              x2="800"
              y2="212"
              stroke="#fda4af"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          ) : (
            <line
              x1="788"
              y1="176"
              x2="794"
              y2="194"
              stroke="#fca5a5"
              strokeWidth="2"
              strokeDasharray="3 4"
            />
          )}
          {/* Pneumonia alveolar exudate fill */}
          {isPneumonia && (
            <path
              d="M 778 168 Q 848 160 914 172 C 906 208, 868 230, 826 226 C 794 220, 778 196, 778 168 Z"
              fill="rgba(217,119,6,0.52)"
              pointerEvents="none"
            />
          )}
        </g>

        {/* Type II Pneumocytes (Emerald cuboidal cells secreting surfactant) */}
        <g {...getHighlightProps('neumocito_2_surfactante')}>
          <rect
            x="795"
            y="196"
            width="18"
            height="14"
            rx="4"
            fill="#10b981"
            {...strokeFor('neumocito_2_surfactante', '#a7f3d0', 1.4)}
          />
          <rect
            x="882"
            y="90"
            width="16"
            height="13"
            rx="4"
            fill="#10b981"
            {...strokeFor('neumocito_2_surfactante', '#a7f3d0', 1.4)}
          />
          {/* Surfactant lining hint */}
          <path
            d="M 812 92 C 858 78, 906 106, 912 152"
            fill="none"
            stroke="rgba(52,211,153,0.45)"
            strokeWidth="2"
            strokeDasharray="3 3"
          />
        </g>

        {/* Alveolar Macrophage (Dust cell inside lumen) */}
        <g {...getHighlightProps('macrofago_alveolar')}>
          <path
            d="M 836 154 C 846 144, 862 150, 860 164 C 864 178, 848 186, 836 178 C 824 174, 826 158, 836 154 Z"
            fill="#f59e0b"
            {...strokeFor('macrofago_alveolar', '#fde68a', 1.6)}
          />
          <circle cx="846" cy="164" r="4.5" fill="#78350f" />
        </g>

        {/* Pulmonary Capillary Network (Deoxy blue -> Oxy red wrapping alveolus) */}
        <g {...getHighlightProps('red_capilar_alveolar')}>
          <path
            d="M 738 258 C 774 260, 822 248, 864 236"
            fill="none"
            {...strokeFor('red_capilar_alveolar', '#3b82f6', 7.5)}
            strokeLinecap="round"
          />
          <path
            d="M 864 236 C 912 220, 938 176, 932 126 C 928 96, 904 72, 874 68"
            fill="none"
            {...strokeFor('red_capilar_alveolar', '#ef4444', 7.5)}
            strokeLinecap="round"
          />
          {/* RBCs inside capillary */}
          {[
            [776, 256, '#93c5fd'],
            [826, 246, '#c4b5fd'],
            [882, 226, '#fca5a5'],
            [924, 178, '#fecaca'],
            [922, 114, '#fecaca'],
          ].map(([rx, ry, col], i) => (
            <ellipse
              key={i}
              cx={rx as number}
              cy={ry as number}
              rx="4.5"
              ry="3"
              fill={col as string}
              pointerEvents="none"
            />
          ))}
        </g>
      </g>

      {/* ==================== 5. ANIMATED AIRFLOW PARTICLES ==================== */}
      {isFlowActive && (
        <g pointerEvents="none">
          {[0, 0.25, 0.5, 0.75].map((offset) => {
            const raw = (breathPhase + offset) % 1;
            // First half inspiration (inward), second half expiration (outward)
            const t = raw < 0.5 ? raw * 2 : (1 - raw) * 2;
            let ax = 112;
            let ay = 124;
            if (t < 0.35) {
              const k = t / 0.35;
              ax = 112 + k * 230;
              ay = 124 + k * 42;
            } else if (t < 0.65) {
              const k = (t - 0.35) / 0.3;
              ax = 342 + k * 144;
              ay = 166 + k * 170;
            } else {
              const k = (t - 0.65) / 0.35;
              ax = 486 + (offset % 0.5 === 0 ? -1 : 1) * k * 145;
              ay = 336 + k * 155;
            }
            return (
              <circle
                key={`air-${offset}`}
                cx={ax}
                cy={ay}
                r="4.5"
                fill={raw < 0.5 ? '#5eead4' : '#cbd5e1'}
                opacity={0.85}
              />
            );
          })}
        </g>
      )}
    </svg>
  );
};
