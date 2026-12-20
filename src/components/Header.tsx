import { Code2, HelpCircle, RotateCcw } from 'lucide-react';

interface HeaderProps {
  onReset: () => void;
  onOpenTour: () => void;
}

export function Header({ onReset, onOpenTour }: HeaderProps) {
  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-8 py-3.5 shadow-xs shrink-0">
      {/* Left: Logo & Current Booth Badge */}
      <div className="flex items-center gap-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
            <Code2 className="h-6 w-6" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-slate-900">
            코드온 진로 체험관
          </span>
        </div>
        <span className="rounded-full border border-blue-200 bg-blue-50 px-4 py-1 text-sm font-bold text-blue-700">
          PC 1. 웹 개발자 (Frontend &amp; Backend)
        </span>
      </div>

      {/* Right: Guide & Reset Buttons */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenTour}
          className="flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-bold text-blue-700 transition-all duration-150 hover:bg-blue-100 active:scale-95 cursor-pointer"
        >
          <HelpCircle className="h-4 w-4" />
          <span>화면 안내</span>
        </button>

        <button
          type="button"
          data-tour="reset-btn"
          onClick={onReset}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-500 to-orange-500 px-5 py-2.5 text-base font-bold text-white shadow-sm transition-all duration-150 hover:from-red-600 hover:to-orange-600 active:scale-95 cursor-pointer"
        >
          <RotateCcw className="h-5 w-5" />
          <span>처음으로 (Reset)</span>
        </button>
      </div>
    </header>
  );
}
