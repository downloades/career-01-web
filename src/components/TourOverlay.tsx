import {
  ChevronLeft,
  ChevronRight,
  Compass,
  LayoutGrid,
  Play,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useId, useState } from 'react';

export interface TourStep {
  id: string;
  target: string;
  number: number;
  title: string;
  shortDesc: string;
  detailDesc: string;
  badgeColor: string;
  accentHex: string;
  borderColor: string;
}

const TOUR_STEPS: TourStep[] = [
  {
    id: 'frontend-controls',
    target: 'frontend-controls',
    number: 1,
    title: 'Frontend 스타일 조작기',
    shortDesc: '색상·둥글기·배치·제목을 바꾸면 화면이 즉시 변해요',
    detailDesc:
      '사용자가 직접 보고 만지는 화면(Frontend)을 꾸미는 컨트롤러입니다. 테마 컬러, 모서리 둥글기, 가로/세로 배치, 제목을 마음대로 바꿔보세요.',
    badgeColor: 'bg-blue-600 text-white',
    accentHex: '#3b82f6',
    borderColor: 'border-blue-400',
  },
  {
    id: 'code-viewer',
    target: 'code-viewer',
    number: 2,
    title: '실시간 CSS / HTML 코드',
    shortDesc: '내가 바꾼 디자인이 실제 웹 코드로 어떻게 써지는지 보여줘요',
    detailDesc:
      '위에서 디자인을 바꿀 때마다 실제 브라우저가 읽는 CSS 스타일 속성과 HTML 태그가 실시간으로 어떻게 변하는지 확인할 수 있습니다.',
    badgeColor: 'bg-sky-500 text-white',
    accentHex: '#38bdf8',
    borderColor: 'border-sky-400',
  },
  {
    id: 'backend-controls',
    target: 'backend-controls',
    number: 3,
    title: 'Backend API 통신 체험기',
    shortDesc: '좋아요·방명록을 눌러 서버(Backend)로 데이터를 보내요',
    detailDesc:
      '버튼을 누르거나 방명록을 전송하면 화면(Frontend)에서 서버(Backend)로 데이터를 저장해 달라고 요청(API 호출)을 보냅니다.',
    badgeColor: 'bg-emerald-600 text-white',
    accentHex: '#10b981',
    borderColor: 'border-emerald-400',
  },
  {
    id: 'data-bridge',
    target: 'data-bridge',
    number: 4,
    title: 'API 데이터 전송 브리지',
    shortDesc: '프론트엔드에서 백엔드로 데이터가 날아가는 통로예요',
    detailDesc:
      '좋아요나 방명록을 전송할 때 요청 패킷이 서버로 날아가고, [200 OK] 성공 응답이 돌아오는 네트워크 통신 과정을 시각적으로 보여줍니다.',
    badgeColor: 'bg-teal-600 text-white',
    accentHex: '#14b8a6',
    borderColor: 'border-teal-400',
  },
  {
    id: 'browser-preview',
    target: 'browser-preview',
    number: 5,
    title: '실시간 브라우저 미리보기',
    shortDesc: '왼쪽에서 바꾼 스타일이 실제 웹사이트처럼 바로 반영돼요',
    detailDesc:
      '웹 개발자가 작성한 HTML과 CSS가 실제 인터넷 브라우저(크롬 등) 화면에 어떻게 렌더링되는지 실시간으로 미리 보는 공간입니다.',
    badgeColor: 'bg-indigo-600 text-white',
    accentHex: '#6366f1',
    borderColor: 'border-indigo-400',
  },
  {
    id: 'db-panel',
    target: 'db-panel',
    number: 6,
    title: '가상 백엔드 DB 현황판',
    shortDesc: '서버에 저장된 총 좋아요 수와 방명록 목록을 보여줘요',
    detailDesc:
      'API를 통해 전달된 데이터가 데이터베이스(DB)에 차곡차곡 저장되고, 저장된 결과가 화면에 다시 표시되는 모습을 확인할 수 있습니다.',
    badgeColor: 'bg-violet-600 text-white',
    accentHex: '#8b5cf6',
    borderColor: 'border-violet-400',
  },
  {
    id: 'reset-btn',
    target: 'reset-btn',
    number: 7,
    title: '처음으로 (Reset)',
    shortDesc: '체험을 마쳤거나 처음부터 다시 하고 싶을 때 눌러요',
    detailDesc:
      '모든 디자인 설정과 좋아요·방명록 데이터를 초기 상태로 되돌리고, 다음 체험자를 위해 화면 안내를 다시 띄워줍니다.',
    badgeColor: 'bg-rose-500 text-white',
    accentHex: '#f43f5e',
    borderColor: 'border-rose-400',
  },
];

interface RectBox {
  left: number;
  top: number;
  width: number;
  height: number;
  right: number;
  bottom: number;
}

interface CalloutGeometry {
  cardLeft: number;
  cardTop: number;
  cardWidth: number;
  arrowStartX: number;
  arrowStartY: number;
  arrowEndX: number;
  arrowEndY: number;
  curveCtrlX: number;
  curveCtrlY: number;
}

interface TourOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function computeAllModeGeometry(
  stepId: string,
  rect: RectBox,
  allRects: Record<string, RectBox>,
  vw: number,
  vh: number,
): CalloutGeometry {
  const cardWidth = 236;
  const approxCardHeight = 84;
  const margin = 12;

  let cardLeft = rect.left;
  let cardTop = rect.top;
  let arrowStartX = rect.left;
  let arrowStartY = rect.top;
  let arrowEndX = rect.left + rect.width / 2;
  let arrowEndY = rect.top + rect.height / 2;
  let curveCtrlX = arrowStartX;
  let curveCtrlY = arrowStartY;

  const bridgeRect = allRects['data-bridge'];
  const bridgeCenterX = bridgeRect
    ? bridgeRect.left + bridgeRect.width / 2
    : vw * 0.46;

  switch (stepId) {
    case 'reset-btn': {
      cardLeft = clamp(rect.right - cardWidth, margin, vw - cardWidth - margin);
      cardTop = clamp(rect.bottom + 18, 74, vh - approxCardHeight - margin);
      arrowStartX = cardLeft + cardWidth * 0.65;
      arrowStartY = cardTop;
      arrowEndX = rect.left + rect.width * 0.55;
      arrowEndY = rect.bottom + 6;
      curveCtrlX = arrowStartX + 12;
      curveCtrlY = (arrowStartY + arrowEndY) / 2;
      break;
    }
    case 'frontend-controls': {
      cardLeft = clamp(rect.left + 12, margin, vw - cardWidth - margin);
      cardTop = clamp(rect.top - 102, 74, vh - approxCardHeight - margin);
      arrowStartX = cardLeft + cardWidth * 0.55;
      arrowStartY = cardTop + approxCardHeight - 4;
      arrowEndX = rect.left + rect.width * 0.38;
      arrowEndY = rect.top + 8;
      curveCtrlX = arrowStartX + 18;
      curveCtrlY = (arrowStartY + arrowEndY) / 2;
      break;
    }
    case 'code-viewer': {
      const bridgeTop = bridgeRect ? bridgeRect.top : vh * 0.8;
      cardLeft = clamp(bridgeCenterX - cardWidth / 2, margin, vw - cardWidth - margin);
      cardTop = clamp(
        Math.min(rect.top - 86, bridgeTop - 216),
        74,
        vh - approxCardHeight - margin,
      );
      arrowStartX = cardLeft + 10;
      arrowStartY = cardTop + approxCardHeight - 10;
      arrowEndX = rect.right + 6;
      arrowEndY = rect.top + rect.height * 0.45;
      curveCtrlX = (arrowStartX + arrowEndX) / 2;
      curveCtrlY = arrowStartY + 12;
      break;
    }
    case 'backend-controls': {
      cardLeft = clamp(rect.left + 12, margin, vw - cardWidth - margin);
      cardTop = clamp(rect.top - 94, 74, vh - approxCardHeight - margin);
      arrowStartX = cardLeft + cardWidth * 0.5;
      arrowStartY = cardTop + approxCardHeight - 4;
      arrowEndX = rect.left + rect.width * 0.35;
      arrowEndY = rect.top + 4;
      curveCtrlX = arrowStartX - 16;
      curveCtrlY = (arrowStartY + arrowEndY) / 2;
      break;
    }
    case 'data-bridge': {
      cardLeft = clamp(bridgeCenterX - cardWidth / 2, margin, vw - cardWidth - margin);
      cardTop = clamp(rect.top - 114, 74, vh - approxCardHeight - margin);
      arrowStartX = cardLeft + cardWidth / 2;
      arrowStartY = cardTop + approxCardHeight - 4;
      arrowEndX = rect.left + rect.width / 2;
      arrowEndY = rect.top - 6;
      curveCtrlX = arrowStartX + 14;
      curveCtrlY = (arrowStartY + arrowEndY) / 2;
      break;
    }
    case 'browser-preview': {
      cardLeft = clamp(rect.left + 20, margin, vw - cardWidth - margin);
      cardTop = clamp(rect.top - 102, 74, vh - approxCardHeight - margin);
      arrowStartX = cardLeft + cardWidth * 0.5;
      arrowStartY = cardTop + approxCardHeight - 4;
      arrowEndX = rect.left + rect.width * 0.32;
      arrowEndY = rect.top + 10;
      curveCtrlX = arrowStartX + 16;
      curveCtrlY = (arrowStartY + arrowEndY) / 2;
      break;
    }
    case 'db-panel': {
      cardLeft = clamp(rect.right - cardWidth - 16, margin, vw - cardWidth - margin);
      cardTop = clamp(rect.top - 94, 74, vh - approxCardHeight - margin);
      arrowStartX = cardLeft + cardWidth * 0.55;
      arrowStartY = cardTop + approxCardHeight - 4;
      arrowEndX = rect.right - rect.width * 0.25;
      arrowEndY = rect.top + 6;
      curveCtrlX = arrowStartX + 18;
      curveCtrlY = (arrowStartY + arrowEndY) / 2;
      break;
    }
    default:
      break;
  }

  return {
    cardLeft,
    cardTop,
    cardWidth,
    arrowStartX,
    arrowStartY,
    arrowEndX,
    arrowEndY,
    curveCtrlX,
    curveCtrlY,
  };
}

function computeStepModeGeometry(
  rect: RectBox,
  vw: number,
  vh: number,
): CalloutGeometry {
  const cardWidth = 340;
  const approxCardHeight = 176;
  const margin = 20;
  const gap = 28;

  // Prefer placing below, then above, then left, then right
  const spaceBelow = vh - rect.bottom;
  const spaceAbove = rect.top;
  const spaceLeft = rect.left;

  let cardLeft = clamp(
    rect.left + rect.width / 2 - cardWidth / 2,
    margin,
    vw - cardWidth - margin,
  );
  let cardTop = margin;
  let arrowStartX = cardLeft + cardWidth / 2;
  let arrowStartY = cardTop;
  let arrowEndX = rect.left + rect.width / 2;
  let arrowEndY = rect.top + rect.height / 2;

  if (spaceBelow >= approxCardHeight + gap + margin) {
    cardTop = rect.bottom + gap;
    arrowStartX = cardLeft + cardWidth / 2;
    arrowStartY = cardTop;
    arrowEndX = rect.left + rect.width / 2;
    arrowEndY = rect.bottom + 6;
  } else if (spaceAbove >= approxCardHeight + gap + 64) {
    cardTop = rect.top - approxCardHeight - gap;
    arrowStartX = cardLeft + cardWidth / 2;
    arrowStartY = cardTop + approxCardHeight;
    arrowEndX = rect.left + rect.width / 2;
    arrowEndY = rect.top - 6;
  } else if (spaceLeft >= cardWidth + gap + margin) {
    cardLeft = rect.left - cardWidth - gap;
    cardTop = clamp(
      rect.top + rect.height / 2 - approxCardHeight / 2,
      76,
      vh - approxCardHeight - margin,
    );
    arrowStartX = cardLeft + cardWidth;
    arrowStartY = cardTop + approxCardHeight / 2;
    arrowEndX = rect.left - 6;
    arrowEndY = rect.top + rect.height / 2;
  } else {
    cardLeft = clamp(rect.right + gap, margin, vw - cardWidth - margin);
    cardTop = clamp(
      rect.top + rect.height / 2 - approxCardHeight / 2,
      76,
      vh - approxCardHeight - margin,
    );
    arrowStartX = cardLeft;
    arrowStartY = cardTop + approxCardHeight / 2;
    arrowEndX = rect.right + 6;
    arrowEndY = rect.top + rect.height / 2;
  }

  return {
    cardLeft,
    cardTop,
    cardWidth,
    arrowStartX,
    arrowStartY,
    arrowEndX,
    arrowEndY,
    curveCtrlX: (arrowStartX + arrowEndX) / 2 + 16,
    curveCtrlY: (arrowStartY + arrowEndY) / 2 - 16,
  };
}

export function TourOverlay({ isOpen, onClose }: TourOverlayProps) {
  const maskId = useId();
  const [mode, setMode] = useState<'all' | 'step'>('step');
  const [stepIndex, setStepIndex] = useState(0);
  const [rects, setRects] = useState<Record<string, RectBox>>({});
  const [viewport, setViewport] = useState({ width: 1280, height: 800 });

  const measureTargets = useCallback(() => {
    const nextRects: Record<string, RectBox> = {};
    for (const step of TOUR_STEPS) {
      const el = document.querySelector(`[data-tour="${step.target}"]`);
      if (el) {
        const r = el.getBoundingClientRect();
        nextRects[step.id] = {
          left: r.left,
          top: r.top,
          width: r.width,
          height: r.height,
          right: r.right,
          bottom: r.bottom,
        };
      }
    }
    setRects(nextRects);
    setViewport({ width: window.innerWidth, height: window.innerHeight });
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const frame = requestAnimationFrame(measureTargets);
    window.addEventListener('resize', measureTargets);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', measureTargets);
    };
  }, [isOpen, measureTargets]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (mode === 'step' && e.key === 'ArrowRight') {
        setStepIndex((prev) => (prev + 1) % TOUR_STEPS.length);
      } else if (mode === 'step' && e.key === 'ArrowLeft') {
        setStepIndex((prev) => (prev - 1 + TOUR_STEPS.length) % TOUR_STEPS.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, mode, onClose]);

  if (!isOpen) return null;

  const visibleSteps =
    mode === 'all' ? TOUR_STEPS : [TOUR_STEPS[stepIndex]];

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden select-none"
      role="dialog"
      aria-modal="true"
      aria-label="화면 구성 안내"
    >
      {/* Dimmed backdrop with SVG spotlight cutouts */}
      <svg
        className="pointer-events-auto fixed inset-0 h-full w-full"
        width={viewport.width}
        height={viewport.height}
        onClick={onClose}
      >
        <defs>
          <mask id={maskId}>
            <rect
              x="0"
              y="0"
              width={viewport.width}
              height={viewport.height}
              fill="white"
            />
            {visibleSteps.map((step) => {
              const r = rects[step.id];
              if (!r) return null;
              const pad = step.id === 'data-bridge' ? 10 : 6;
              return (
                <rect
                  key={step.id}
                  x={r.left - pad}
                  y={r.top - pad}
                  width={r.width + pad * 2}
                  height={r.height + pad * 2}
                  rx="14"
                  ry="14"
                  fill="black"
                />
              );
            })}
          </mask>

          {TOUR_STEPS.map((step) => (
            <marker
              key={`marker-${step.id}`}
              id={`arrow-${step.id}`}
              viewBox="0 0 12 12"
              refX="9"
              refY="6"
              markerWidth="8"
              markerHeight="8"
              orient="auto-start-reverse"
            >
              <path d="M 1 1 L 11 6 L 1 11 z" fill={step.accentHex} />
            </marker>
          ))}
        </defs>

        {/* Darkened Overlay */}
        <rect
          x="0"
          y="0"
          width={viewport.width}
          height={viewport.height}
          fill="rgba(15, 23, 42, 0.72)"
          mask={`url(#${maskId})`}
        />

        {/* Highlight borders + Curved Arrows */}
        {visibleSteps.map((step) => {
          const r = rects[step.id];
          if (!r) return null;
          const pad = step.id === 'data-bridge' ? 10 : 6;
          const geom =
            mode === 'all'
              ? computeAllModeGeometry(
                  step.id,
                  r,
                  rects,
                  viewport.width,
                  viewport.height,
                )
              : computeStepModeGeometry(r, viewport.width, viewport.height);

          const pathD = `M ${geom.arrowStartX} ${geom.arrowStartY} Q ${geom.curveCtrlX} ${geom.curveCtrlY} ${geom.arrowEndX} ${geom.arrowEndY}`;

          return (
            <g key={`arrow-group-${step.id}`} className="pointer-events-none">
              <rect
                x={r.left - pad}
                y={r.top - pad}
                width={r.width + pad * 2}
                height={r.height + pad * 2}
                rx="14"
                ry="14"
                fill="none"
                stroke={step.accentHex}
                strokeWidth={mode === 'step' ? 3 : 2.5}
                strokeDasharray={mode === 'all' ? '6 4' : undefined}
              />
              <path
                d={pathD}
                fill="none"
                stroke="rgba(15, 23, 42, 0.65)"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d={pathD}
                fill="none"
                stroke={step.accentHex}
                strokeWidth="2.75"
                strokeLinecap="round"
                markerEnd={`url(#arrow-${step.id})`}
              />
              <circle
                cx={geom.arrowStartX}
                cy={geom.arrowStartY}
                r="4"
                fill={step.accentHex}
                stroke="white"
                strokeWidth="1.5"
              />
            </g>
          );
        })}
      </svg>

      {/* Top Floating Control Bar */}
      <div
        className="pointer-events-auto fixed top-3 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-2xl border border-slate-700/80 bg-slate-900/95 px-3.5 py-2 text-white shadow-2xl backdrop-blur-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 pr-2 border-r border-slate-700">
          <Compass className="h-4 w-4 text-sky-400" />
          <span className="text-xs font-extrabold tracking-tight text-slate-100">
            화면 구성 안내
          </span>
        </div>

        <button
          type="button"
          onClick={() => setMode('all')}
          className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
            mode === 'all'
              ? 'bg-blue-600 text-white'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <LayoutGrid className="h-3.5 w-3.5" />
          <span>한눈에 보기</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setMode('step');
            setStepIndex(0);
          }}
          className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
            mode === 'step'
              ? 'bg-blue-600 text-white'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <Play className="h-3.5 w-3.5" />
          <span>하나씩 보기</span>
        </button>

        <button
          type="button"
          onClick={onClose}
          className="ml-1 flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-1.5 text-xs font-extrabold text-slate-950 shadow-sm transition-all hover:bg-emerald-400 active:scale-95 cursor-pointer"
        >
          <span>체험 시작하기</span>
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Callout Cards */}
      {mode === 'all'
        ? visibleSteps.map((step) => {
            const r = rects[step.id];
            if (!r) return null;
            const geom = computeAllModeGeometry(
              step.id,
              r,
              rects,
              viewport.width,
              viewport.height,
            );
            return (
              <button
                key={`card-${step.id}`}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setStepIndex(step.number - 1);
                  setMode('step');
                }}
                style={{
                  left: `${geom.cardLeft}px`,
                  top: `${geom.cardTop}px`,
                  width: `${geom.cardWidth}px`,
                }}
                className={`pointer-events-auto fixed z-50 rounded-xl border-2 ${step.borderColor} bg-white/95 p-2.5 text-left shadow-xl backdrop-blur-sm transition-transform duration-150 hover:scale-[1.03] cursor-pointer`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-black ${step.badgeColor}`}
                  >
                    {step.number}
                  </span>
                  <span className="truncate text-xs font-extrabold text-slate-900">
                    {step.title}
                  </span>
                </div>
                <p className="text-[11px] leading-snug font-medium text-slate-600 break-keep">
                  {step.shortDesc}
                </p>
              </button>
            );
          })
        : (() => {
            const step = TOUR_STEPS[stepIndex];
            const r = rects[step.id];
            if (!r) return null;
            const geom = computeStepModeGeometry(
              r,
              viewport.width,
              viewport.height,
            );
            return (
              <div
                onClick={(e) => e.stopPropagation()}
                style={{
                  left: `${geom.cardLeft}px`,
                  top: `${geom.cardTop}px`,
                  width: `${geom.cardWidth}px`,
                }}
                className={`pointer-events-auto fixed z-50 rounded-2xl border-2 ${step.borderColor} bg-white p-4 shadow-2xl`}
              >
                <div className="mb-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-black ${step.badgeColor}`}
                    >
                      {step.number}
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900">
                      {step.title}
                    </h3>
                  </div>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-bold text-slate-500">
                    {stepIndex + 1} / {TOUR_STEPS.length}
                  </span>
                </div>

                <p className="mb-4 text-sm leading-relaxed font-medium text-slate-600 break-keep">
                  {step.detailDesc}
                </p>

                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setStepIndex(
                        (prev) => (prev - 1 + TOUR_STEPS.length) % TOUR_STEPS.length,
                      )
                    }
                    className="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>이전</span>
                  </button>

                  {stepIndex < TOUR_STEPS.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setStepIndex((prev) => prev + 1)}
                      className="flex items-center gap-1 rounded-xl bg-blue-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-blue-700 cursor-pointer"
                    >
                      <span>다음</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={onClose}
                      className="flex items-center gap-1 rounded-xl bg-emerald-600 px-4 py-1.5 text-xs font-extrabold text-white hover:bg-emerald-700 cursor-pointer"
                    >
                      <span>체험 시작하기</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })()}
    </div>
  );
}
