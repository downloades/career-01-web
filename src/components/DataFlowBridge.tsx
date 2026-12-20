import { ArrowRight, CheckCircle2 } from 'lucide-react';

export interface ApiTransmission {
  id: number;
  endpoint: '/api/guestbook' | '/api/likes';
  active: boolean;
}

interface DataFlowBridgeProps {
  transmission: ApiTransmission | null;
}

export function DataFlowBridge({ transmission }: DataFlowBridgeProps) {
  const isActive = Boolean(transmission?.active);

  return (
    <div className="relative flex w-20 shrink-0 flex-col items-center justify-center select-none">
      {/* Subtle vertical divider */}
      <div className="h-full w-px bg-slate-200/80" />

      {/* Horizontal connection bridge aligned with Backend / DB area */}
      <div
        data-tour="data-bridge"
        className="pointer-events-none absolute bottom-14 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center"
      >
        {/* Status Badge: only pops up brightly when active */}
        <div
          className={`mb-2.5 flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 font-mono text-xs font-extrabold shadow-lg transition-all duration-200 ${
            isActive
              ? 'scale-100 border-emerald-400 bg-emerald-600 text-white opacity-100 shadow-emerald-500/30'
              : 'scale-90 border-transparent bg-transparent text-transparent opacity-0 shadow-none'
          }`}
        >
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-200" />
          <span>
            {transmission ? `[POST ${transmission.endpoint} 200 OK]` : ''}
          </span>
        </div>

        {/* Horizontal track with flying glowing packet */}
        <div className="relative flex h-6 w-14 items-center justify-center">
          <div
            className={`h-1 w-full rounded-full transition-colors duration-200 ${
              isActive ? 'bg-emerald-400' : 'bg-slate-300'
            }`}
          />
          <ArrowRight
            className={`absolute -right-2 h-4 w-4 transition-colors duration-200 ${
              isActive ? 'text-emerald-600' : 'text-slate-400'
            }`}
          />

          {/* Glowing packet dot */}
          {transmission && isActive && (
            <span
              key={transmission.id}
              className="animate-packet-fly absolute top-1/2 h-4 w-4 rounded-full bg-emerald-400 shadow-[0_0_14px_4px_rgba(16,185,129,0.85)] ring-2 ring-white"
            />
          )}
        </div>
      </div>
    </div>
  );
}
