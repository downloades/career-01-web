import { ArrowRight, Code2, Database, Palette, Server, Sparkles } from 'lucide-react';

interface StartScreenProps {
  onStart: (withTour: boolean) => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="relative flex h-screen w-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 px-6 text-white select-none">
      {/* Subtle decorative background glows */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl" />

      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center">
        {/* Top Booth Badge */}
        <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-blue-400/30 bg-blue-500/15 px-5 py-2 text-sm font-bold text-blue-200 backdrop-blur-sm">
          <Code2 className="h-4 w-4 text-blue-400" />
          <span>코드온 진로 체험관 · PC 1. 웹 개발자</span>
        </div>

        {/* Hero Title */}
        <h1 className="mb-4 text-4xl font-black tracking-tight text-white sm:text-5xl md:text-6xl break-keep">
          나만의 웹페이지를{' '}
          <span className="bg-gradient-to-r from-sky-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent">
            직접 만들어 보세요!
          </span>
        </h1>

        <p className="mb-10 max-w-2xl text-base leading-relaxed font-medium text-slate-300 sm:text-lg break-keep">
          사용자가 보는 화면(<span className="font-bold text-sky-300">Frontend</span>)을
          꾸미고, 데이터를 처리하는 서버(<span className="font-bold text-emerald-300">Backend</span>)와
          통신하며 웹 개발자의 일을 직접 체험해 볼 수 있습니다.
        </p>

        {/* 3-Step Overview Cards */}
        <div className="mb-10 grid w-full grid-cols-1 gap-4 sm:grid-cols-3 text-left">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/20 text-sky-400">
              <Palette className="h-5 w-5" />
            </div>
            <div className="mb-1 flex items-center gap-2">
              <span className="rounded-md bg-blue-500/20 px-2 py-0.5 font-mono text-xs font-bold text-sky-300">
                STEP 1
              </span>
              <h2 className="text-base font-extrabold text-white">화면 디자인</h2>
            </div>
            <p className="text-sm leading-snug text-slate-300 break-keep">
              테마 색상, 모서리 둥글기, 배치와 제목을 바꾸며 실시간 코드 변화를 확인해요.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
              <Server className="h-5 w-5" />
            </div>
            <div className="mb-1 flex items-center gap-2">
              <span className="rounded-md bg-emerald-500/20 px-2 py-0.5 font-mono text-xs font-bold text-emerald-300">
                STEP 2
              </span>
              <h2 className="text-base font-extrabold text-white">API 데이터 전송</h2>
            </div>
            <p className="text-sm leading-snug text-slate-300 break-keep">
              좋아요와 한 줄 방명록을 눌러 서버로 데이터가 날아가는 과정을 체험해요.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/20 text-violet-400">
              <Database className="h-5 w-5" />
            </div>
            <div className="mb-1 flex items-center gap-2">
              <span className="rounded-md bg-violet-500/20 px-2 py-0.5 font-mono text-xs font-bold text-violet-300">
                STEP 3
              </span>
              <h2 className="text-base font-extrabold text-white">결과 &amp; DB 확인</h2>
            </div>
            <p className="text-sm leading-snug text-slate-300 break-keep">
              브라우저 미리보기와 가상 백엔드 DB 현황판에 즉시 반영된 결과를 봐요.
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => onStart(true)}
            className="group flex items-center gap-3 rounded-2xl bg-gradient-to-r from-blue-500 via-sky-500 to-emerald-500 px-10 py-4 text-xl font-black text-slate-950 shadow-xl shadow-blue-500/25 transition-all duration-150 hover:scale-[1.03] hover:brightness-110 active:scale-95 cursor-pointer"
          >
            <Sparkles className="h-6 w-6" />
            <span>체험 시작하기</span>
            <ArrowRight className="h-6 w-6 transition-transform duration-150 group-hover:translate-x-1" />
          </button>

          <button
            type="button"
            onClick={() => onStart(false)}
            className="text-sm font-semibold text-slate-400 underline-offset-4 hover:text-slate-200 hover:underline cursor-pointer"
          >
            화면 안내 건너뛰고 바로 시작하기
          </button>
        </div>
      </div>
    </div>
  );
}
