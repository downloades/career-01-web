import { Sparkles, Terminal } from 'lucide-react';

export function GuideBanner() {
  return (
    <section className="mx-8 mt-4 shrink-0 rounded-2xl border border-blue-200/70 bg-gradient-to-r from-blue-50 via-indigo-50/50 to-slate-50 px-6 py-3.5">
      <div className="flex flex-col gap-1.5 text-base leading-snug text-slate-700">
        <div className="flex items-center gap-3">
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-0.5 text-sm font-bold text-white">
            <Terminal className="h-3.5 w-3.5" />이 직업은?
          </span>
          <p className="font-semibold text-slate-900">
            사용자가 보는 화면(<span className="font-bold text-blue-700">Frontend</span>)과 데이터를 처리하는 서버(<span className="font-bold text-emerald-700">Backend</span>)를 설계합니다.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-0.5 text-sm font-bold text-white">
            <Sparkles className="h-3.5 w-3.5" />
            직접 해보기
          </span>
          <p className="font-medium text-slate-700">
            왼쪽 컨트롤러로 디자인을 바꾸고, 하단 버튼으로 서버에 데이터를 전송해 보세요!
          </p>
        </div>
      </div>
    </section>
  );
}
