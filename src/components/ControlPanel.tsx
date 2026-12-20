import {
  Code,
  Columns2,
  Heart,
  LayoutGrid,
  Palette,
  Rows2,
  Send,
  Server,
  SlidersHorizontal,
  Type,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import {
  THEME_PRESETS,
  type LayoutMode,
  type ThemeKey,
} from '../types';

interface ControlPanelProps {
  theme: ThemeKey;
  onThemeChange: (theme: ThemeKey) => void;
  radius: number;
  onRadiusChange: (radius: number) => void;
  title: string;
  onTitleChange: (title: string) => void;
  layout: LayoutMode;
  onLayoutChange: (layout: LayoutMode) => void;
  onLike: () => void;
  onSendGuestbook: (message: string) => void;
}

const THEME_LIST = Object.values(THEME_PRESETS);

export function ControlPanel({
  theme,
  onThemeChange,
  radius,
  onRadiusChange,
  title,
  onTitleChange,
  layout,
  onLayoutChange,
  onLike,
  onSendGuestbook,
}: ControlPanelProps) {
  const [guestbookInput, setGuestbookInput] = useState('');
  const currentPreset = THEME_PRESETS[theme];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = guestbookInput.trim();
    if (!trimmed) return;
    onSendGuestbook(trimmed);
    setGuestbookInput('');
  };

  return (
    <div className="flex h-full w-[45%] flex-col gap-4 overflow-hidden">
      {/* 1. Frontend 실시간 스타일 조작기 */}
      <div className="flex flex-1 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm overflow-hidden">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-3.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
            <Palette className="h-5 w-5" />
          </div>
          <h2 className="text-xl font-extrabold text-slate-900">
            Frontend 실시간 스타일 조작기
          </h2>
        </div>

        <div data-tour="frontend-controls" className="my-3 flex flex-col gap-4">
          {/* 테마 컬러 선택 */}
          <div>
            <label className="mb-2 flex items-center gap-1.5 text-sm font-bold text-slate-700">
              <Palette className="h-4 w-4 text-slate-400" />
              테마 컬러
            </label>
            <div className="grid grid-cols-5 gap-2.5">
              {THEME_LIST.map((preset) => {
                const active = theme === preset.key;
                return (
                  <button
                    key={preset.key}
                    type="button"
                    onClick={() => onThemeChange(preset.key)}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border-2 px-2 py-2.5 text-sm font-bold transition-all duration-150 cursor-pointer ${
                      active
                        ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    <span
                      className={`h-3.5 w-3.5 rounded-full border border-white/40 ${preset.swatchClass}`}
                    />
                    <span>{preset.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 모서리 둥글기 + 레이아웃 배치 (2열) */}
          <div className="grid grid-cols-2 gap-4">
            {/* 카드 모서리 둥글기 */}
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3.5">
              <div className="mb-2.5 flex items-center justify-between">
                <label
                  htmlFor="radius-slider"
                  className="flex items-center gap-1.5 text-sm font-bold text-slate-700"
                >
                  <SlidersHorizontal className="h-4 w-4 text-slate-400" />
                  모서리 둥글기
                </label>
                <span className="rounded-md bg-blue-600 px-2 py-0.5 font-mono text-sm font-bold text-white">
                  {radius}px
                </span>
              </div>
              <input
                id="radius-slider"
                type="range"
                min={0}
                max={32}
                step={1}
                value={radius}
                onChange={(e) => onRadiusChange(Number(e.target.value))}
                className="h-2.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-600"
              />
            </div>

            {/* 레이아웃 배치 토글 */}
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3.5">
              <label className="mb-2.5 flex items-center gap-1.5 text-sm font-bold text-slate-700">
                <LayoutGrid className="h-4 w-4 text-slate-400" />
                레이아웃 배치
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onLayoutChange('horizontal')}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-sm font-bold transition-all duration-150 cursor-pointer ${
                    layout === 'horizontal'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Columns2 className="h-4 w-4" />
                  <span>가로형</span>
                </button>
                <button
                  type="button"
                  onClick={() => onLayoutChange('vertical')}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-sm font-bold transition-all duration-150 cursor-pointer ${
                    layout === 'vertical'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Rows2 className="h-4 w-4" />
                  <span>세로형</span>
                </button>
              </div>
            </div>
          </div>

          {/* 제목 텍스트 변경 */}
          <div>
            <label
              htmlFor="title-input"
              className="mb-2 flex items-center gap-1.5 text-sm font-bold text-slate-700"
            >
              <Type className="h-4 w-4 text-slate-400" />
              제목 텍스트
            </label>
            <input
              id="title-input"
              type="text"
              value={title}
              maxLength={40}
              onChange={(e) => onTitleChange(e.target.value)}
              placeholder="제목을 입력하면 오른쪽 화면이 즉시 바뀝니다"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-semibold text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all"
            />
          </div>
        </div>

        {/* 실시간 코드 뷰어 박스 */}
        <div
          data-tour="code-viewer"
          className="rounded-xl bg-slate-900 px-4 py-3 text-slate-100"
        >
          <div className="mb-1 flex items-center gap-1.5 font-mono text-xs font-semibold text-sky-400">
            <Code className="h-3.5 w-3.5" />
            <span>실시간 CSS / HTML</span>
          </div>
          <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-200">
            <code>
              <span className="text-pink-400">.card</span> {'{ '}
              <span className="text-sky-300">border-radius</span>:{' '}
              <span className="text-amber-300">{radius}px</span>;{' '}
              <span className="text-sky-300">background</span>:{' '}
              <span className="text-emerald-300">{currentPreset.hexBg}</span>;{' '}
              <span className="text-sky-300">flex-direction</span>:{' '}
              <span className="text-amber-300">
                {layout === 'horizontal' ? 'row' : 'column'}
              </span>
              ; {'}\n'}
              <span className="text-slate-400">&lt;h1&gt;</span>
              <span className="text-white">{title || '제목을 입력하세요'}</span>
              <span className="text-slate-400">&lt;/h1&gt;</span>
            </code>
          </pre>
        </div>
      </div>

      {/* 2. Backend API 통신 체험기 */}
      <div
        data-tour="backend-controls"
        className="shrink-0 rounded-2xl border border-emerald-200/90 bg-white p-5 shadow-sm"
      >
        <div className="mb-3.5 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
            <Server className="h-5 w-5" />
          </div>
          <h2 className="text-xl font-extrabold text-slate-900">
            Backend API 통신 체험기
          </h2>
        </div>

        <div className="flex items-center gap-3">
          {/* 좋아요 누르기 버튼 */}
          <button
            type="button"
            onClick={onLike}
            className="flex shrink-0 items-center gap-2 rounded-xl bg-rose-500 px-5 py-3 text-base font-extrabold text-white shadow-sm transition-all duration-150 hover:bg-rose-600 active:scale-95 cursor-pointer"
          >
            <Heart className="h-5 w-5 fill-white" />
            <span>좋아요!</span>
          </button>

          {/* 한 줄 방명록 입력창 + [전송] 버튼 */}
          <form onSubmit={handleSubmit} className="flex flex-1 items-center gap-2">
            <input
              type="text"
              value={guestbookInput}
              maxLength={60}
              onChange={(e) => setGuestbookInput(e.target.value)}
              placeholder="한 줄 방명록을 입력해 보세요!"
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-base font-medium text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:outline-none transition-all"
            />
            <button
              type="submit"
              disabled={!guestbookInput.trim()}
              className="flex shrink-0 items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-3 text-base font-extrabold text-white shadow-sm transition-all duration-150 hover:bg-emerald-700 active:scale-95 disabled:cursor-not-allowed disabled:bg-slate-300 cursor-pointer"
            >
              <Send className="h-5 w-5" />
              <span>전송</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
