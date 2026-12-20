import {
  Database,
  Globe,
  Heart,
  Lock,
  MessageSquareText,
  Monitor,
  Sparkles,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  THEME_PRESETS,
  type GuestbookEntry,
  type LayoutMode,
  type ThemeKey,
} from '../types';

interface PreviewAndDbPanelProps {
  theme: ThemeKey;
  radius: number;
  title: string;
  layout: LayoutMode;
  likes: number;
  likePulseKey: number;
  guestbook: GuestbookEntry[];
}

export function PreviewAndDbPanel({
  theme,
  radius,
  title,
  layout,
  likes,
  likePulseKey,
  guestbook,
}: PreviewAndDbPanelProps) {
  const preset = THEME_PRESETS[theme];
  const [displayLikes, setDisplayLikes] = useState(likes);

  // Smooth count-up animation when likes changes
  useEffect(() => {
    if (displayLikes === likes) return;
    const start = displayLikes;
    const diff = likes - start;
    const duration = 260;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayLikes(Math.round(start + diff * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [likes, displayLikes]);

  const isHorizontal = layout === 'horizontal';

  return (
    <div className="flex h-full w-[55%] flex-col gap-3 overflow-hidden">
      {/* 1. 실시간 렌더링 미리보기 (브라우저 목업 프레임) */}
      <div
        data-tour="browser-preview"
        className="flex flex-[1.25] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
      >
        {/* Browser Chrome Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="h-3.5 w-3.5 rounded-full bg-rose-400" />
            <span className="h-3.5 w-3.5 rounded-full bg-amber-400" />
            <span className="h-3.5 w-3.5 rounded-full bg-emerald-400" />
          </div>

          <div className="flex w-1/2 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-500 shadow-2xs">
            <Lock className="h-3.5 w-3.5 text-emerald-600" />
            <span className="truncate font-mono">
              https://codeon.hs.kr/web-booth
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600">
            <Monitor className="h-4 w-4 text-blue-600" />
            <span>실시간 미리보기</span>
          </div>
        </div>

        {/* Browser Viewport */}
        <div
          className={`flex flex-1 items-center justify-center p-6 transition-colors duration-150 ${
            theme === 'dark' ? 'bg-slate-950' : 'bg-slate-100/80'
          }`}
        >
          {/* Live Styled Website Card */}
          <div
            style={{ borderRadius: `${radius}px` }}
            className={`w-full max-w-2xl border p-6 shadow-xl transition-all duration-150 ${
              preset.cardBgClass
            } ${preset.borderClass} ${
              isHorizontal
                ? 'flex flex-row items-center gap-6 text-left'
                : 'flex flex-col items-center gap-4 text-center'
            }`}
          >
            {/* Visual Thumbnail / Graphic Box */}
            <div
              style={{ borderRadius: `${Math.max(radius - 4, 4)}px` }}
              className={`flex shrink-0 flex-col items-center justify-center text-white shadow-md transition-all duration-150 ${
                preset.accentBgClass
              } ${isHorizontal ? 'h-40 w-44' : 'h-24 w-full'}`}
            >
              <Globe className="h-10 w-10 mb-1.5 opacity-95" />
              <span className="text-sm font-extrabold tracking-wide uppercase">
                CODE:ON WEB
              </span>
            </div>

            {/* Card Content */}
            <div
              className={`flex flex-1 flex-col ${
                isHorizontal ? 'items-start' : 'items-center'
              }`}
            >
              <span
                className={`mb-2 inline-flex items-center gap-1 rounded-full border px-3 py-0.5 text-xs font-bold ${preset.badgeClass}`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                코드온 동아리 진로 체험
              </span>

              <h3
                className={`text-2xl font-extrabold leading-tight tracking-tight break-keep transition-colors duration-150 ${preset.cardTextClass}`}
              >
                {title.trim() || '제목을 입력해 주세요'}
              </h3>

              <p
                className={`mt-2 text-sm leading-relaxed font-medium break-keep ${preset.subTextClass}`}
              >
                내가 바꾼 스타일과 레이아웃이 브라우저 화면에 즉시 반영됩니다.
              </p>

              <div
                className={`mt-4 flex flex-wrap items-center gap-3 ${
                  isHorizontal ? 'justify-start' : 'justify-center'
                }`}
              >
                <span
                  style={{ borderRadius: `${Math.min(radius, 16)}px` }}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-bold shadow-xs transition-all duration-150 ${preset.buttonClass}`}
                >
                  <span>웹 개발 체험 중</span>
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 text-sm font-bold ${preset.accentTextClass}`}
                >
                  <Heart className="h-4 w-4 fill-current" />
                  <span>좋아요 {displayLikes}개</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. 가상 백엔드 DB 현황판 (하단 배치) */}
      <div
        data-tour="db-panel"
        className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="mb-3.5 flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              <Database className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900">
              가상 백엔드 DB 현황판
            </h2>
          </div>

          {/* Total Likes Counter */}
          <div
            key={likePulseKey}
            className="animate-pop-bump flex items-center gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 shadow-2xs"
          >
            <Heart className="h-5 w-5 fill-rose-500 text-rose-500" />
            <span className="text-sm font-bold text-rose-700">총 좋아요</span>
            <span className="font-mono text-2xl font-black text-rose-600 tabular-nums">
              {displayLikes}
            </span>
          </div>
        </div>

        {/* Guestbook List */}
        <div className="flex flex-1 flex-col overflow-hidden">
          <div className="mb-2.5 flex items-center justify-between text-sm font-bold text-slate-500">
            <span className="flex items-center gap-1.5">
              <MessageSquareText className="h-4 w-4 text-emerald-600" />
              방명록 목록
            </span>
            <span className="rounded-md bg-slate-100 px-2.5 py-0.5 font-mono text-xs text-slate-600">
              총 {guestbook.length}건
            </span>
          </div>

          {guestbook.length === 0 ? (
            <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/50 text-sm font-medium text-slate-400">
              아직 등록된 방명록이 없습니다. 왼쪽에서 첫 방명록을 남겨보세요!
            </div>
          ) : (
            <ul className="custom-scrollbar flex-1 space-y-2 overflow-y-auto pr-1">
              {guestbook.map((entry, idx) => (
                <li
                  key={entry.id}
                  className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-2.5 transition-all ${
                    idx === 0 && !entry.isInitial
                      ? 'animate-slide-in-top border-emerald-200 bg-emerald-50/70'
                      : 'border-slate-200/80 bg-slate-50/70'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-xs font-bold ${
                        entry.isInitial
                          ? 'bg-slate-200 text-slate-600'
                          : 'bg-emerald-600 text-white'
                      }`}
                    >
                      {entry.isInitial ? 'SAMPLE' : 'NEW'}
                    </span>
                    <p className="truncate text-base font-semibold text-slate-800">
                      {entry.message}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-xs font-medium text-slate-400">
                    {entry.timestamp}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
