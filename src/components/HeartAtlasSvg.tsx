import React from 'react';
import { AtlasViewMode, PathologyVisualId } from '../types/atlas';

interface HeartAtlasSvgProps {
  viewMode: AtlasViewMode;
  pathology: PathologyVisualId;
  cyclePhase: number;
  selectedId: string | null;
  hoveredId: string | null;
  quizHighlightId: string | null;
  quizHighlightType: 'correct' | 'wrong' | null;
  showBloodFlow: boolean;
  showConduction: boolean;
  onSelectStructure: (id: string) => void;
  onHoverStructure: (id: string | null) => void;
}

export const HeartAtlasSvg: React.FC<HeartAtlasSvgProps> = ({
  viewMode,
  pathology,
  cyclePhase,
  selectedId,
  hoveredId,
  quizHighlightId,
  quizHighlightType,
  showBloodFlow,
  showConduction,
  onSelectStructure,
  onHoverStructure,
}) => {
  const isCutaway = viewMode === 'corte' || viewMode === 'flujo' || pathology === 'insuficiencia_cardiaca' || pathology === 'hta' || pathology === 'arritmia';
  const isFlowActive = showBloodFlow || (viewMode === 'flujo' && !showConduction);
  const isConductionVisible = viewMode === 'flujo' || showConduction || pathology === 'arritmia';
  const showPathologyOverlay = viewMode === 'patologia' || pathology !== 'normal';

  // Systole vs diastole biomechanics (0..0.38 systole, 0.38..1.0 diastole)
  const isSystole = cyclePhase < 0.38;
  const isIsovolumetric = cyclePhase < 0.08 || (cyclePhase >= 0.38 && cyclePhase < 0.45);
  const avOpen = !isSystole && cyclePhase >= 0.45 ? 1 : 0.05;
  const semilunarOpen = isSystole && cyclePhase >= 0.08 ? 1 : 0.05;

  const beatScaleAmp = pathology === 'insuficiencia_cardiaca' ? 0.009 : 0.024;
  const beatContract = isSystole && !isIsovolumetric
    ? Math.sin(((cyclePhase - 0.08) / 0.30) * Math.PI)
    : 0;
  const heartPulseScale = 1 - beatContract * beatScaleAmp;

  // Pathology modifiers
  const isHta = showPathologyOverlay && pathology === 'hta';
  const isHf = showPathologyOverlay && pathology === 'insuficiencia_cardiaca';
  const isArrhythmia = showPathologyOverlay && pathology === 'arritmia';
  const isIschemia = showPathologyOverlay && pathology === 'isquemia_iam';

  // Helper for interactive highlighting
  const getHighlightProps = (id: string) => {
    const isSel = selectedId === id;
    const isHov = hoveredId === id;
    const isQuizTarget = quizHighlightId === id;

    let filter: string | undefined;
    let strokeOverride: string | undefined;
    if (isQuizTarget) {
      filter = quizHighlightType === 'correct' ? 'url(#glow-emerald)' : 'url(#glow-amber)';
      strokeOverride = quizHighlightType === 'correct' ? '#34d399' : '#fbbf24';
    } else if (isSel) {
      filter = 'url(#glow-sky)';
      strokeOverride = '#38bdf8';
    } else if (isHov) {
      filter = 'url(#glow-soft)';
      strokeOverride = '#7dd3fc';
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
      'data-highlight-stroke': strokeOverride,
    };
  };

  const strokeFor = (id: string, fallback: string, baseWidth = 1.6) => {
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

  // AV & Semilunar leaflet angles
  const avSpread = avOpen * 16;
  const semiLift = semilunarOpen * 11;

  // Conduction pulse phase windows
  const saGlow = cyclePhase < 0.12 || isArrhythmia ? 1 : 0.35;
  const internodalGlow = (cyclePhase >= 0.05 && cyclePhase < 0.2) || isArrhythmia ? 1 : 0.35;
  const avGlow = (cyclePhase >= 0.15 && cyclePhase < 0.30) || isArrhythmia ? 1 : 0.35;
  const hisGlow = (cyclePhase >= 0.26 && cyclePhase < 0.42) || isArrhythmia ? 1 : 0.35;
  const purkinjeGlow = (cyclePhase >= 0.34 && cyclePhase < 0.56) || isArrhythmia ? 1 : 0.35;

  // Blood flow particles helper (t in 0..1)
  const flowPhase = cyclePhase;

  return (
    <svg
      viewBox="0 0 920 760"
      className="w-full h-full select-none"
      role="img"
      aria-label="Atlas anatómico interactivo del corazón"
    >
      <defs>
        {/* Subtle clinical grid */}
        <pattern id="atlas-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path
            d="M 32 0 L 0 0 0 32"
            fill="none"
            stroke="rgba(148,163,184,0.045)"
            strokeWidth="1"
          />
        </pattern>

        {/* Myocardial striation texture */}
        <pattern
          id="myo-striation"
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(28)"
        >
          <line x1="0" y1="0" x2="0" y2="10" stroke="rgba(255,190,190,0.10)" strokeWidth="1.5" />
          <line x1="5" y1="0" x2="5" y2="10" stroke="rgba(60,10,20,0.22)" strokeWidth="1.2" />
        </pattern>

        {/* Gradients */}
        <linearGradient id="grad-aorta" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="55%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#7f1d1d" />
        </linearGradient>

        <linearGradient id="grad-pulm-art" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="50%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#0c4a6e" />
        </linearGradient>

        <linearGradient id="grad-vena-cava" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1d4ed8" />
          <stop offset="45%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>

        <linearGradient id="grad-pulm-vein" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="100%" stopColor="#be123c" />
        </linearGradient>

        <linearGradient id="grad-myocardium" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#b91c3c" />
          <stop offset="55%" stopColor="#881337" />
          <stop offset="100%" stopColor="#4c0519" />
        </linearGradient>

        <linearGradient id="grad-septum" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#be123c" />
          <stop offset="100%" stopColor="#6b0f26" />
        </linearGradient>

        <linearGradient id="grad-chamber-blue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#172554" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>

        <linearGradient id="grad-chamber-red" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4c0519" />
          <stop offset="100%" stopColor="#1f0711" />
        </linearGradient>

        <linearGradient id="grad-pericardium" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(226,232,240,0.22)" />
          <stop offset="100%" stopColor="rgba(148,163,184,0.08)" />
        </linearGradient>

        {/* Glow filters */}
        <filter id="glow-sky" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#38bdf8" floodOpacity="0.9" />
        </filter>
        <filter id="glow-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#7dd3fc" floodOpacity="0.65" />
        </filter>
        <filter id="glow-emerald" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#34d399" floodOpacity="0.95" />
        </filter>
        <filter id="glow-amber" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#fbbf24" floodOpacity="0.95" />
        </filter>
        <filter id="glow-conduction" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="0" stdDeviation="3.2" floodColor="#facc15" floodOpacity="0.85" />
        </filter>
      </defs>

      {/* Backdrop clinical plate */}
      <rect width="920" height="760" fill="#0b1118" />
      <rect width="920" height="760" fill="url(#atlas-grid)" />

      {/* Subtle anatomical orientation markers (Right vs Left of patient) */}
      <text x="58" y="726" fill="rgba(148,163,184,0.45)" fontSize="11" fontFamily="monospace">
        Lado derecho anatómico
      </text>
      <text x="735" y="726" fill="rgba(148,163,184,0.45)" fontSize="11" fontFamily="monospace">
        Lado izquierdo anatómico
      </text>

      {/* ==================== MAIN HEART GROUP ==================== */}
      <g
        transform={`translate(460, 410) scale(${heartPulseScale}) translate(-460, -410)`}
      >
        {/* 1. PERICARDIAL SAC (Outer Fibrous & Parietal Serous Pericardium + Cavity) */}
        <path
          d="M 272 222 C 212 268, 198 395, 232 492 C 272 595, 425 662, 578 666 C 668 668, 704 612, 682 528 C 658 438, 636 335, 598 258 C 562 204, 342 186, 272 222 Z"
          fill="url(#grad-pericardium)"
          {...strokeFor('pericardio', 'rgba(203,213,225,0.48)', 3.2)}
          strokeDasharray={isCutaway ? '7 4' : undefined}
          {...getHighlightProps('pericardio')}
        />
        {/* Pericardial cavity thin dark rim */}
        <path
          d="M 284 234 C 228 278, 214 396, 246 485 C 284 580, 426 644, 572 648 C 652 650, 684 600, 666 524 C 642 440, 622 342, 586 268 C 552 216, 350 200, 284 234 Z"
          fill="rgba(8,13,20,0.45)"
          stroke="rgba(148,163,184,0.22)"
          strokeWidth="1"
          pointerEvents="none"
        />

        {/* 2. GREAT VESSELS POSTERIOR LAYER (Descending Aorta, Pulmonary Veins, IVC, SVC) */}
        {/* Thoracic Descending Aorta */}
        <path
          d="M 520 170 C 552 250, 540 460, 514 694 L 468 694 C 492 465, 502 255, 476 175 Z"
          fill="url(#grad-aorta)"
          opacity={0.78}
          {...strokeFor('aorta', '#991b1b', 1.4)}
          {...getHighlightProps('aorta')}
        />

        {/* 4 Pulmonary Veins (2 Right passing behind RA, 2 Left entering LA) */}
        <g {...getHighlightProps('venas_pulmonares')}>
          {/* Right superior & inferior pulmonary veins */}
          <path
            d="M 168 252 C 235 256, 320 264, 462 268 L 462 288 C 320 284, 235 276, 168 272 Z"
            fill="url(#grad-pulm-vein)"
            {...strokeFor('venas_pulmonares', '#fb7185', 1.3)}
          />
          <path
            d="M 164 298 C 232 302, 322 308, 462 308 L 462 326 C 322 326, 232 320, 164 316 Z"
            fill="url(#grad-pulm-vein)"
            {...strokeFor('venas_pulmonares', '#fb7185', 1.3)}
          />
          {/* Left superior & inferior pulmonary veins */}
          <path
            d="M 594 260 C 655 252, 704 244, 746 236 L 750 256 C 708 264, 658 272, 596 280 Z"
            fill="url(#grad-pulm-vein)"
            {...strokeFor('venas_pulmonares', '#fb7185', 1.3)}
          />
          <path
            d="M 596 296 C 656 292, 706 290, 748 286 L 750 306 C 708 310, 658 312, 594 316 Z"
            fill="url(#grad-pulm-vein)"
            {...strokeFor('venas_pulmonares', '#fb7185', 1.3)}
          />
        </g>

        {/* Superior Vena Cava (with Brachiocephalic forks) */}
        <g {...getHighlightProps('vena_cava_superior')}>
          <path
            d="M 270 52 L 302 52 L 315 112 L 340 52 L 372 52 L 342 130 L 342 252 L 284 252 L 284 128 Z"
            fill="url(#grad-vena-cava)"
            {...strokeFor('vena_cava_superior', '#60a5fa', 1.4)}
          />
        </g>

        {/* Inferior Vena Cava */}
        <g {...getHighlightProps('vena_cava_inferior')}>
          <path
            d="M 284 415 L 340 415 L 342 632 L 284 632 Z"
            fill="url(#grad-vena-cava)"
            {...strokeFor('vena_cava_inferior', '#60a5fa', 1.4)}
          />
        </g>

        {/* Left & Right Pulmonary Arteries behind aortic arch */}
        <g {...getHighlightProps('tronco_pulmonar')}>
          {/* Right pulmonary artery */}
          <path
            d="M 435 196 C 345 198, 240 202, 168 214 L 172 242 C 242 232, 345 228, 438 226 Z"
            fill="url(#grad-pulm-art)"
            {...strokeFor('tronco_pulmonar', '#38bdf8', 1.4)}
          />
          {/* Left pulmonary artery */}
          <path
            d="M 445 194 C 545 194, 650 198, 738 212 L 734 240 C 646 226, 545 222, 445 222 Z"
            fill="url(#grad-pulm-art)"
            {...strokeFor('tronco_pulmonar', '#38bdf8', 1.4)}
          />
        </g>

        {/* Ascending Aorta + Curved Aortic Arch + 3 Supra-aortic trunks */}
        <g {...getHighlightProps('aorta')}>
          <path
            d="M 454 358 C 446 276, 440 200, 446 150 C 454 96, 526 90, 548 144 C 558 170, 558 210, 552 248 L 512 244 C 516 212, 514 176, 506 160 C 498 144, 486 146, 484 166 C 480 208, 488 278, 496 356 Z"
            fill="url(#grad-aorta)"
            {...strokeFor('aorta', '#fca5a5', 1.6)}
          />
          {/* 3 Supra-aortic branches: Brachiocephalic, Left Common Carotid, Left Subclavian */}
          <path
            d="M 458 124 L 444 48 L 466 48 L 478 118 Z"
            fill="url(#grad-aorta)"
            {...strokeFor('aorta', '#fca5a5', 1.3)}
          />
          <path
            d="M 488 113 L 490 44 L 510 44 L 508 113 Z"
            fill="url(#grad-aorta)"
            {...strokeFor('aorta', '#fca5a5', 1.3)}
          />
          <path
            d="M 518 118 L 538 48 L 558 52 L 536 128 Z"
            fill="url(#grad-aorta)"
            {...strokeFor('aorta', '#fca5a5', 1.3)}
          />
        </g>

        {/* 3. EPICARDIUM & MYOCARDIAL OUTER HEART SILHOUETTE */}
        {/* Outer Heart Silhouette (Epicardium layer clickable rim) */}
        <path
          d="M 290 242 C 236 286, 224 398, 256 482 C 292 574, 434 636, 574 640 C 646 642, 672 595, 654 522 C 632 436, 616 346, 582 274 C 550 226, 358 214, 290 242 Z"
          fill="url(#grad-myocardium)"
          {...strokeFor('epicardio', '#fda4af', 4.5)}
          {...getHighlightProps('epicardio')}
        />
        {/* Striated myocardium layer */}
        <path
          d="M 294 246 C 242 290, 230 398, 260 480 C 296 570, 436 632, 572 636 C 642 638, 666 592, 648 522 C 626 438, 612 350, 578 278 C 546 232, 360 220, 294 246 Z"
          fill="url(#myo-striation)"
          {...strokeFor('miocardio', 'rgba(244,63,94,0.45)', isHta ? 6 : 2)}
          {...getHighlightProps('miocardio')}
        />

        {/* ==================== GENERAL VIEW (SURFACE ANATOMY) ==================== */}
        {!isCutaway && (
          <g>
            {/* Right Atrium & Right Auricle surface */}
            <path
              d="M 284 246 C 246 278, 240 356, 268 416 C 304 422, 352 406, 376 376 C 378 330, 366 276, 344 246 Z"
              fill="#7f1d3a"
              opacity={0.92}
              {...strokeFor('auricula_derecha', '#f43f5e', 1.6)}
              {...getHighlightProps('auricula_derecha')}
            />
            {/* Right Auricle scalloped flap */}
            <path
              d="M 332 252 C 372 248, 412 272, 424 304 C 398 318, 366 312, 344 294 Z"
              fill="#9f1239"
              {...strokeFor('auricula_derecha', '#fda4af', 1.6)}
              {...getHighlightProps('auricula_derecha')}
            />

            {/* Left Auricle peeking beside pulmonary trunk */}
            <path
              d="M 508 262 C 542 254, 588 262, 600 296 C 578 316, 542 320, 514 298 Z"
              fill="#9f1239"
              {...strokeFor('auricula_izquierda', '#fda4af', 1.6)}
              {...getHighlightProps('auricula_izquierda')}
            />

            {/* Pulmonary Trunk anterior surface */}
            <path
              d="M 398 362 C 398 300, 404 236, 424 196 L 464 202 C 446 244, 444 306, 446 364 Z"
              fill="url(#grad-pulm-art)"
              {...strokeFor('tronco_pulmonar', '#7dd3fc', 1.6)}
              {...getHighlightProps('tronco_pulmonar')}
            />

            {/* Surface Ventricular Groove (Anterior IV Sulcus) */}
            <path
              d="M 454 374 C 480 444, 526 534, 578 618"
              fill="none"
              stroke="rgba(45,10,20,0.6)"
              strokeWidth="8"
              strokeLinecap="round"
              pointerEvents="none"
            />
            {/* Clickable RV surface */}
            <path
              d="M 272 418 C 288 518, 396 594, 558 616 C 508 534, 466 448, 448 378 C 392 384, 328 402, 272 418 Z"
              fill="transparent"
              {...getHighlightProps('ventriculo_derecho')}
            />
            {/* Clickable LV surface */}
            <path
              d="M 460 374 C 488 454, 534 540, 584 622 C 646 616, 666 574, 646 508 C 626 438, 610 364, 578 318 C 534 328, 488 350, 460 374 Z"
              fill="transparent"
              {...getHighlightProps('ventriculo_izquierdo')}
            />

            {/* Coronary Vessels on Epicardium */}
            {/* Right Coronary Artery (ACD) */}
            <g {...getHighlightProps('arteria_coronaria_derecha')}>
              <path
                d="M 442 356 C 394 358, 326 378, 286 426 C 272 456, 294 504, 358 552"
                fill="none"
                {...strokeFor('arteria_coronaria_derecha', '#f87171', 5.2)}
                strokeLinecap="round"
              />
              <path
                d="M 314 416 C 338 468, 376 516, 426 558"
                fill="none"
                {...strokeFor('arteria_coronaria_derecha', '#fca5a5', 3)}
                strokeLinecap="round"
              />
            </g>

            {/* Left Coronary Artery (Main -> ADA + Circumflex) */}
            <g {...getHighlightProps('arteria_coronaria_izquierda')}>
              {/* Left main & ADA */}
              <path
                d="M 474 348 C 466 380, 478 416, 514 484 C 542 536, 566 578, 594 614"
                fill="none"
                {...strokeFor('arteria_coronaria_izquierda', '#ef4444', 5.8)}
                strokeLinecap="round"
              />
              {/* Diagonal branches */}
              <path
                d="M 498 452 C 534 468, 568 492, 598 524"
                fill="none"
                {...strokeFor('arteria_coronaria_izquierda', '#fca5a5', 3)}
                strokeLinecap="round"
              />
              <path
                d="M 526 504 C 562 518, 590 542, 616 572"
                fill="none"
                {...strokeFor('arteria_coronaria_izquierda', '#fca5a5', 2.6)}
                strokeLinecap="round"
              />
              {/* Circumflex branch */}
              <path
                d="M 476 356 C 528 342, 586 350, 624 388"
                fill="none"
                {...strokeFor('arteria_coronaria_izquierda', '#f87171', 4.4)}
                strokeLinecap="round"
              />
            </g>

            {/* Great Cardiac Vein / Coronary Sinus path */}
            <g {...getHighlightProps('seno_coronario')}>
              <path
                d="M 576 592 C 546 532, 514 468, 502 414 C 546 374, 594 374, 624 402"
                fill="none"
                {...strokeFor('seno_coronario', '#60a5fa', 3.4)}
                strokeLinecap="round"
              />
            </g>
          </g>
        )}

        {/* ==================== CUTAWAY / SECTIONAL ATLAS VIEW ==================== */}
        {isCutaway && (
          <g>
            {/* Endocardium clickable inner shell */}
            <path
              d="M 304 258 C 254 298, 246 392, 274 472 C 306 554, 434 610, 562 614 C 618 616, 636 582, 622 522 C 602 444, 588 364, 562 292 C 536 246, 364 234, 304 258 Z"
              fill="rgba(255,228,230,0.08)"
              {...strokeFor('endocardio', '#fbcfe8', 3)}
              {...getHighlightProps('endocardio')}
            />

            {/* ---- RIGHT ATRIUM CAVITY ---- */}
            <path
              d="M 272 254 C 246 284, 246 364, 276 410 L 424 398 L 434 254 C 378 242, 312 242, 272 254 Z"
              fill="url(#grad-chamber-blue)"
              {...strokeFor('auricula_derecha', '#38bdf8', 1.6)}
              {...getHighlightProps('auricula_derecha')}
            />
            {/* Crista terminalis & Pectinate muscles inside RA */}
            <path
              d="M 294 258 C 282 294, 282 356, 298 398"
              fill="none"
              stroke="rgba(190,18,60,0.72)"
              strokeWidth="4.5"
              strokeLinecap="round"
              pointerEvents="none"
            />
            {[272, 288, 304, 320, 336, 352, 368].map((py) => (
              <path
                key={py}
                d={`M 292 ${py} C 276 ${py + 4}, 264 ${py + 10}, 256 ${py + 16}`}
                fill="none"
                stroke="rgba(225,29,72,0.55)"
                strokeWidth="2.8"
                strokeLinecap="round"
                pointerEvents="none"
              />
            ))}
            {/* Eustachian valve at IVC ostium */}
            <path
              d="M 292 406 C 308 394, 328 396, 338 408"
              fill="rgba(241,245,249,0.75)"
              stroke="#e2e8f0"
              strokeWidth="1.5"
              {...getHighlightProps('vena_cava_inferior')}
            />
            {/* Coronary Sinus Ostium + Thebesian Valve inside RA */}
            <g {...getHighlightProps('seno_coronario')}>
              <ellipse
                cx="358"
                cy="382"
                rx="11"
                ry="8"
                fill="#1e3a8a"
                {...strokeFor('seno_coronario', '#93c5fd', 1.5)}
              />
              <path
                d="M 350 385 C 356 376, 366 378, 368 386"
                fill="rgba(226,232,240,0.8)"
                stroke="#f8fafc"
                strokeWidth="1.2"
              />
            </g>

            {/* ---- LEFT ATRIUM CAVITY ---- */}
            <path
              d="M 454 254 C 504 246, 558 256, 588 292 C 602 324, 594 366, 574 388 L 464 384 Z"
              fill="url(#grad-chamber-red)"
              {...strokeFor('auricula_izquierda', '#fb7185', 1.6)}
              {...getHighlightProps('auricula_izquierda')}
            />
            {/* 4 Pulmonary vein ostia inside LA */}
            {[
              [488, 280],
              [488, 314],
              [564, 274],
              [572, 308],
            ].map(([ox, oy], idx) => (
              <ellipse
                key={idx}
                cx={ox}
                cy={oy}
                rx="8"
                ry="6"
                fill="#881337"
                stroke="#fda4af"
                strokeWidth="1.2"
                {...getHighlightProps('venas_pulmonares')}
              />
            ))}

            {/* ---- RIGHT VENTRICLE CAVITY ---- */}
            <path
              d={
                isHf
                  ? 'M 272 414 C 266 510, 344 584, 444 598 L 444 416 L 424 388 L 388 388 Z'
                  : 'M 284 416 C 284 504, 356 568, 444 584 L 444 416 L 424 384 L 392 384 Z'
              }
              fill="url(#grad-chamber-blue)"
              {...strokeFor('ventriculo_derecho', '#38bdf8', 1.6)}
              {...getHighlightProps('ventriculo_derecho')}
            />
            {/* Conus Arteriosus (Infundibulum) smooth RV outflow tract */}
            <path
              d="M 384 416 C 392 382, 404 358, 412 342 L 450 342 C 446 368, 442 394, 440 416 Z"
              fill="rgba(30,58,138,0.85)"
              {...strokeFor('cono_arterioso', '#60a5fa', 1.4)}
              {...getHighlightProps('cono_arterioso')}
            />
            {/* Trabeculae carneae in RV apex */}
            {[
              'M 294 468 Q 312 490 304 514',
              'M 314 506 Q 332 528 328 548',
              'M 342 534 Q 362 552 362 568',
            ].map((d, i) => (
              <path
                key={i}
                d={d}
                fill="none"
                stroke="rgba(190,18,60,0.75)"
                strokeWidth="4.5"
                strokeLinecap="round"
                pointerEvents="none"
              />
            ))}
            {/* 3 RV Papillary Muscles (Anterior, Posterior, Septal) */}
            <path d="M 332 544 L 342 486 L 356 548 Z" fill="#be123c" stroke="#fda4af" strokeWidth="1" pointerEvents="none" />
            <path d="M 374 560 L 378 504 L 392 564 Z" fill="#9f1239" stroke="#fda4af" strokeWidth="1" pointerEvents="none" />
            <path d="M 426 516 L 412 478 L 434 494 Z" fill="#9f1239" stroke="#fda4af" strokeWidth="1" pointerEvents="none" />

            {/* Moderator Band (Trabécula Septomarginal) */}
            <path
              d="M 442 522 Q 396 544 350 536"
              fill="none"
              {...strokeFor('banda_moderadora', '#f43f5e', 7.5)}
              strokeLinecap="round"
              {...getHighlightProps('banda_moderadora')}
            />

            {/* ---- LEFT VENTRICLE CAVITY ---- */}
            <path
              d={
                isHta
                  ? 'M 476 414 L 474 584 C 544 590, 588 552, 578 486 C 570 436, 566 404, 560 392 L 486 382 Z'
                  : isHf
                    ? 'M 470 412 L 468 608 C 562 624, 646 576, 628 492 C 612 434, 594 396, 578 388 L 486 378 Z'
                    : 'M 472 412 L 470 594 C 550 606, 616 566, 602 488 C 590 434, 580 398, 568 388 L 486 378 Z'
              }
              fill="url(#grad-chamber-red)"
              {...strokeFor('ventriculo_izquierdo', '#fb7185', 1.6)}
              {...getHighlightProps('ventriculo_izquierdo')}
            />
            {/* Aortic Vestibule smooth outflow tract */}
            <path
              d="M 474 422 C 476 394, 476 372, 472 356 L 506 356 C 508 374, 512 396, 514 422 Z"
              fill="rgba(127,29,29,0.72)"
              {...strokeFor('vestibulo_aortico', '#fca5a5', 1.4)}
              {...getHighlightProps('vestibulo_aortico')}
            />
            {/* 2 Robust LV Papillary Muscles */}
            <path d="M 556 568 L 542 486 L 572 558 Z" fill="#be123c" stroke="#fda4af" strokeWidth="1.2" pointerEvents="none" />
            <path d="M 508 584 L 516 496 L 528 582 Z" fill="#9f1239" stroke="#fda4af" strokeWidth="1.2" pointerEvents="none" />

            {/* ---- THREE SEPTA (EXPLICITLY DISTINCT & CLICKABLE) ---- */}
            {/* 1. Interatrial Septum + Fossa Ovalis */}
            <g {...getHighlightProps('tabique_interauricular')}>
              <path
                d="M 432 254 L 456 254 L 456 362 L 432 362 Z"
                fill="url(#grad-septum)"
                {...strokeFor('tabique_interauricular', '#fda4af', 1.5)}
              />
              {/* Fossa ovalis depression & limbus */}
              <ellipse
                cx="444"
                cy="308"
                rx="9"
                ry="16"
                fill="#881337"
                stroke="#fbcfe8"
                strokeWidth="1.8"
              />
            </g>

            {/* 2. Atrioventricular Septum */}
            <path
              d="M 434 362 L 464 362 L 466 402 L 436 402 Z"
              fill="#e2e8f0"
              opacity={0.78}
              {...strokeFor('tabique_auriculoventricular', '#f8fafc', 1.5)}
              {...getHighlightProps('tabique_auriculoventricular')}
            />

            {/* 3. Interventricular Septum (Membranous superior + Muscular inferior) */}
            <g {...getHighlightProps('tabique_interventricular')}>
              {/* Membranous portion */}
              <path
                d="M 442 402 L 470 402 L 472 440 L 442 440 Z"
                fill="#f1f5f9"
                opacity={0.85}
                {...strokeFor('tabique_interventricular', '#fda4af', 1.4)}
              />
              {/* Muscular portion */}
              <path
                d="M 442 440 L 472 440 L 472 598 C 460 606, 448 604, 442 592 Z"
                fill="url(#grad-septum)"
                {...strokeFor('tabique_interventricular', '#fda4af', 1.6)}
              />
            </g>

            {/* ---- 4 VALVES WITH CHORDAE TENDINEAE & NODULES ---- */}
            {/* Tricuspid Valve + Chordae */}
            <g {...getHighlightProps('valvula_tricuspide')}>
              {/* Annulus */}
              <line
                x1="286"
                y1="408"
                x2="424"
                y2="394"
                stroke="#f8fafc"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {/* Anterior, septal & posterior leaflets */}
              <path
                d={`M 294 407 Q ${330} ${422 + avSpread} ${352 - avSpread * 0.4} ${426 + avSpread}`}
                fill="rgba(248,250,252,0.88)"
                {...strokeFor('valvula_tricuspide', '#e2e8f0', 2.4)}
              />
              <path
                d={`M 418 395 Q ${386} ${414 + avSpread} ${364 + avSpread * 0.4} ${426 + avSpread}`}
                fill="rgba(248,250,252,0.88)"
                {...strokeFor('valvula_tricuspide', '#e2e8f0', 2.4)}
              />
              {/* Chordae tendineae */}
              <line x1={352 - avSpread * 0.4} y1={426 + avSpread} x2="342" y2="486" stroke="#e2e8f0" strokeWidth="1.2" />
              <line x1={364 + avSpread * 0.4} y1={426 + avSpread} x2="378" y2="504" stroke="#e2e8f0" strokeWidth="1.2" />
              <line x1="395" y1={415 + avSpread * 0.6} x2="412" y2="478" stroke="#e2e8f0" strokeWidth="1.2" />
            </g>

            {/* Mitral (Bicuspid) Valve + Chordae */}
            <g {...getHighlightProps('valvula_mitral')}>
              <line
                x1="494"
                y1="382"
                x2="584"
                y2="394"
                stroke="#f8fafc"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {/* Anterior (aortic) leaflet */}
              <path
                d={`M 498 383 Q ${518} ${412 + avSpread} ${532 - avSpread * 0.35} ${424 + avSpread}`}
                fill="rgba(248,250,252,0.9)"
                {...strokeFor('valvula_mitral', '#e2e8f0', 2.5)}
              />
              {/* Posterior (mural) leaflet */}
              <path
                d={`M 580 393 Q ${560} ${414 + avSpread} ${544 + avSpread * 0.35} ${424 + avSpread}`}
                fill="rgba(248,250,252,0.9)"
                {...strokeFor('valvula_mitral', '#e2e8f0', 2.5)}
              />
              {/* Chordae tendineae */}
              <line x1={532 - avSpread * 0.35} y1={424 + avSpread} x2="516" y2="496" stroke="#e2e8f0" strokeWidth="1.3" />
              <line x1={544 + avSpread * 0.35} y1={424 + avSpread} x2="542" y2="486" stroke="#e2e8f0" strokeWidth="1.3" />
            </g>

            {/* Pulmonary Semilunar Valve + Nodules of Morgagni */}
            <g {...getHighlightProps('valvula_pulmonar')}>
              {/* Pulmonary trunk continuation up from valve */}
              <path
                d="M 412 342 C 414 282, 418 228, 434 196 L 466 202 C 452 238, 450 288, 450 342 Z"
                fill="url(#grad-pulm-art)"
                opacity={0.78}
                stroke="#38bdf8"
                strokeWidth="1.4"
              />
              <path
                d={`M 414 342 Q 424 ${330 - semiLift} 431 ${334 - semiLift}`}
                fill="none"
                {...strokeFor('valvula_pulmonar', '#f8fafc', 2.6)}
                strokeLinecap="round"
              />
              <path
                d={`M 449 342 Q 439 ${330 - semiLift} 433 ${334 - semiLift}`}
                fill="none"
                {...strokeFor('valvula_pulmonar', '#f8fafc', 2.6)}
                strokeLinecap="round"
              />
              {/* Nodule of Morgagni */}
              <circle cx="432" cy={334 - semiLift} r="3" fill="#ffffff" stroke="#0284c7" strokeWidth="1" />
            </g>

            {/* Aortic Semilunar Valve + Sinuses of Valsalva + Nodules of Arancio */}
            <g {...getHighlightProps('valvula_aortica')}>
              {/* Sinuses of Valsalva bulges */}
              <path
                d="M 468 358 C 460 346, 464 334, 474 332 M 506 358 C 514 346, 510 334, 500 332"
                fill="none"
                stroke="#fca5a5"
                strokeWidth="2.2"
              />
              <path
                d={`M 472 356 Q 480 ${344 - semiLift} 486 ${348 - semiLift}`}
                fill="none"
                {...strokeFor('valvula_aortica', '#f8fafc', 2.6)}
                strokeLinecap="round"
              />
              <path
                d={`M 504 356 Q 496 ${344 - semiLift} 488 ${348 - semiLift}`}
                fill="none"
                {...strokeFor('valvula_aortica', '#f8fafc', 2.6)}
                strokeLinecap="round"
              />
              {/* Nodule of Arancio */}
              <circle cx="487" cy={348 - semiLift} r="3.2" fill="#ffffff" stroke="#dc2626" strokeWidth="1" />
            </g>

            {/* Coronary Ostia & Proximal Arteries clickable in cutaway */}
            <circle
              cx="464"
              cy="340"
              r="5"
              fill="#f87171"
              stroke="#fee2e2"
              strokeWidth="1.2"
              {...getHighlightProps('arteria_coronaria_derecha')}
            />
            <circle
              cx="508"
              cy="340"
              r="5"
              fill="#f87171"
              stroke="#fee2e2"
              strokeWidth="1.2"
              {...getHighlightProps('arteria_coronaria_izquierda')}
            />
          </g>
        )}

        {/* ==================== ELECTRICAL CONDUCTION SYSTEM ==================== */}
        {isConductionVisible && (
          <g filter="url(#glow-conduction)">
            {/* Internodal tracts & Bachmann's bundle */}
            <g opacity={internodalGlow} {...getHighlightProps('vias_internodales')}>
              <path
                d="M 318 250 C 350 264, 392 308, 424 362"
                fill="none"
                {...strokeFor('vias_internodales', '#facc15', 2.6)}
                strokeDasharray="6 3"
              />
              <path
                d="M 316 254 C 324 316, 364 354, 422 365"
                fill="none"
                {...strokeFor('vias_internodales', '#facc15', 2.4)}
              />
              <path
                d="M 312 252 C 292 324, 336 376, 422 368"
                fill="none"
                {...strokeFor('vias_internodales', '#facc15', 2.2)}
              />
              {/* Bachmann's bundle to LA */}
              <path
                d="M 322 248 C 392 238, 476 254, 540 278"
                fill="none"
                {...strokeFor('vias_internodales', '#fde047', 2.8)}
              />
            </g>

            {/* SA Node */}
            <g opacity={saGlow} {...getHighlightProps('nodo_sa')}>
              <ellipse
                cx="316"
                cy="248"
                rx="13"
                ry="9"
                fill="#facc15"
                {...strokeFor('nodo_sa', '#fef08a', 2)}
              />
            </g>

            {/* AV Node */}
            <g opacity={avGlow} {...getHighlightProps('nodo_av')}>
              <ellipse
                cx="426"
                cy="366"
                rx="11"
                ry="8"
                fill="#f59e0b"
                {...strokeFor('nodo_av', '#fef08a', 2)}
              />
            </g>

            {/* Bundle of His + Right & Left Bundle Branches */}
            <g opacity={hisGlow} {...getHighlightProps('haz_his_purkinje')}>
              <path
                d="M 429 372 L 452 406 L 455 446"
                fill="none"
                {...strokeFor('haz_his_purkinje', '#facc15', 4)}
                strokeLinecap="round"
              />
              {/* Right Bundle Branch descending septum & crossing Moderator Band */}
              <path
                d="M 452 444 L 444 520 Q 394 544 346 534"
                fill="none"
                {...strokeFor('haz_his_purkinje', '#fde047', 2.8)}
                strokeLinecap="round"
              />
              {/* Left Bundle Branch (anterior & posterior fascicles) */}
              <path
                d="M 458 444 L 474 516 L 516 584"
                fill="none"
                {...strokeFor('haz_his_purkinje', '#fde047', 3)}
                strokeLinecap="round"
              />
              <path
                d="M 462 454 C 492 492, 524 522, 558 564"
                fill="none"
                {...strokeFor('haz_his_purkinje', '#fde047', 2.4)}
                strokeLinecap="round"
              />
            </g>

            {/* Subendocardial Purkinje Fibers */}
            <g opacity={purkinjeGlow} {...getHighlightProps('fibras_purkinje')}>
              <path
                d="M 346 534 C 308 518, 290 480, 286 436"
                fill="none"
                {...strokeFor('fibras_purkinje', '#fef08a', 2.4)}
                strokeLinecap="round"
              />
              <path
                d="M 516 584 C 572 592, 608 552, 604 494 C 600 452, 590 422, 578 398"
                fill="none"
                {...strokeFor('fibras_purkinje', '#fef08a', 2.6)}
                strokeLinecap="round"
              />
            </g>

            {/* Clear non-overlapping conduction pathway callout labels */}
            {!isFlowActive && (
              <g pointerEvents="none" fontSize="10.5" fontWeight="600">
                <text x="195" y="246" fill="#fef08a">Nodo SA (60–100)</text>
                <line x1="292" y1="244" x2="305" y2="246" stroke="#facc15" strokeWidth="1" />

                <text x="415" y="228" fill="#fde047">Haz de Bachmann</text>

                <text x="310" y="318" fill="#fde047">Vías internodales</text>

                <text x="316" y="370" fill="#fbbf24">Nodo AV (40–60)</text>

                <text x="466" y="408" fill="#fef08a">Haz de His</text>
                <text x="478" y="482" fill="#fde047">Rama izq. (fascículos)</text>
                <text x="348" y="556" fill="#fde047">Rama der.</text>
                <text x="588" y="534" fill="#fef08a">Purkinje (20–40)</text>
              </g>
            )}
          </g>
        )}

        {/* ==================== BLOOD FLOW PARTICLES ==================== */}
        {isFlowActive && (
          <g pointerEvents="none">
            {/* Deoxygenated (Blue) flow: SVC/IVC -> RA -> RV -> Pulmonary Trunk */}
            {[0, 0.2, 0.4, 0.6, 0.8].map((offset) => {
              const t = (flowPhase + offset) % 1;
              let px = 312;
              let py = 100;
              if (t < 0.28) {
                const k = t / 0.28;
                px = 312 + k * 24;
                py = 100 + k * 210;
              } else if (t < 0.58) {
                const k = (t - 0.28) / 0.30;
                px = 336 + k * 24;
                py = 310 + k * 195;
              } else {
                const k = (t - 0.58) / 0.42;
                px = 360 + k * 72;
                py = 505 - k * 295;
              }
              return (
                <circle
                  key={`deoxy-${offset}`}
                  cx={px}
                  cy={py}
                  r="5.5"
                  fill="#38bdf8"
                  stroke="#e0f2fe"
                  strokeWidth="1.2"
                  opacity={0.9}
                />
              );
            })}

            {/* Oxygenated (Red) flow: Pulm Veins -> LA -> LV -> Aorta */}
            {[0.08, 0.28, 0.48, 0.68, 0.88].map((offset) => {
              const t = (flowPhase + offset) % 1;
              let px = 670;
              let py = 278;
              if (t < 0.25) {
                const k = t / 0.25;
                px = 670 - k * 140;
                py = 278 + k * 34;
              } else if (t < 0.56) {
                const k = (t - 0.25) / 0.31;
                px = 530 + k * 24;
                py = 312 + k * 218;
              } else {
                const k = (t - 0.56) / 0.44;
                px = 554 - k * 78;
                py = 530 - k * 392;
              }
              return (
                <circle
                  key={`oxy-${offset}`}
                  cx={px}
                  cy={py}
                  r="5.5"
                  fill="#fb7185"
                  stroke="#ffe4e6"
                  strokeWidth="1.2"
                  opacity={0.92}
                />
              );
            })}
          </g>
        )}

        {/* ==================== PATHOLOGY VISUAL OVERLAYS ==================== */}
        {isHta && (
          <g pointerEvents="none">
            {/* Concentric thickened LV wall indicator */}
            <path
              d="M 594 388 C 618 450, 628 536, 588 594 C 568 614, 514 618, 472 606"
              fill="none"
              stroke="rgba(251,146,60,0.65)"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <text x="642" y="458" fill="#fdba74" fontSize="11" fontWeight="600">
              Hipertrofia concéntrica VI
            </text>
          </g>
        )}

        {isHf && (
          <g pointerEvents="none">
            <text x="630" y="476" fill="#93c5fd" fontSize="11" fontWeight="600">
              Dilatación biventricular
            </text>
          </g>
        )}

        {isArrhythmia && (
          <g pointerEvents="none">
            {/* Ectopic fibrillation foci around pulmonary vein ostia in LA */}
            {[
              [488, 280],
              [564, 274],
              [572, 308],
            ].map(([fx, fy], idx) => (
              <circle
                key={idx}
                cx={fx}
                cy={fy}
                r={12 + ((cyclePhase * 3 + idx) % 1) * 10}
                fill="none"
                stroke="#facc15"
                strokeWidth="1.8"
                opacity={0.75}
              />
            ))}
          </g>
        )}

        {isIschemia && (
          <g>
            {/* Atherosclerotic occlusive plaque on proximal ADA */}
            <ellipse
              cx="492"
              cy="444"
              rx="10"
              ry="14"
              fill="#facc15"
              stroke="#dc2626"
              strokeWidth="2.5"
              {...getHighlightProps('arterias_coronarias')}
            />
            {/* Ischemic/necrotic territory in anterior LV wall & apex */}
            <path
              d="M 526 510 C 570 518, 608 552, 594 598 C 574 622, 526 616, 506 588 Z"
              fill="rgba(88,28,135,0.62)"
              stroke="#c084fc"
              strokeWidth="2"
              strokeDasharray="4 3"
              {...getHighlightProps('ventriculo_izquierdo')}
            />
          </g>
        )}
      </g>
    </svg>
  );
};
