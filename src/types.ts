export type ThemeKey = 'blue' | 'emerald' | 'purple' | 'orange' | 'dark';

export type LayoutMode = 'horizontal' | 'vertical';

export interface ThemePreset {
  key: ThemeKey;
  label: string;
  swatchClass: string;
  hexBg: string;
  hexAccent: string;
  cardBgClass: string;
  cardTextClass: string;
  subTextClass: string;
  accentBgClass: string;
  accentTextClass: string;
  badgeClass: string;
  buttonClass: string;
  borderClass: string;
}

export const THEME_PRESETS: Record<ThemeKey, ThemePreset> = {
  blue: {
    key: 'blue',
    label: '블루',
    swatchClass: 'bg-blue-600',
    hexBg: '#eff6ff',
    hexAccent: '#2563eb',
    cardBgClass: 'bg-gradient-to-br from-blue-50 to-white',
    cardTextClass: 'text-slate-900',
    subTextClass: 'text-slate-600',
    accentBgClass: 'bg-blue-600',
    accentTextClass: 'text-blue-600',
    badgeClass: 'bg-blue-100 text-blue-700 border-blue-200',
    buttonClass: 'bg-blue-600 hover:bg-blue-700 text-white',
    borderClass: 'border-blue-200',
  },
  emerald: {
    key: 'emerald',
    label: '에메랄드',
    swatchClass: 'bg-emerald-600',
    hexBg: '#ecfdf5',
    hexAccent: '#059669',
    cardBgClass: 'bg-gradient-to-br from-emerald-50 to-white',
    cardTextClass: 'text-slate-900',
    subTextClass: 'text-slate-600',
    accentBgClass: 'bg-emerald-600',
    accentTextClass: 'text-emerald-600',
    badgeClass: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    buttonClass: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    borderClass: 'border-emerald-200',
  },
  purple: {
    key: 'purple',
    label: '퍼플',
    swatchClass: 'bg-purple-600',
    hexBg: '#faf5ff',
    hexAccent: '#9333ea',
    cardBgClass: 'bg-gradient-to-br from-purple-50 to-white',
    cardTextClass: 'text-slate-900',
    subTextClass: 'text-slate-600',
    accentBgClass: 'bg-purple-600',
    accentTextClass: 'text-purple-600',
    badgeClass: 'bg-purple-100 text-purple-700 border-purple-200',
    buttonClass: 'bg-purple-600 hover:bg-purple-700 text-white',
    borderClass: 'border-purple-200',
  },
  orange: {
    key: 'orange',
    label: '오렌지',
    swatchClass: 'bg-orange-500',
    hexBg: '#fff7ed',
    hexAccent: '#ea580c',
    cardBgClass: 'bg-gradient-to-br from-orange-50 to-white',
    cardTextClass: 'text-slate-900',
    subTextClass: 'text-slate-600',
    accentBgClass: 'bg-orange-500',
    accentTextClass: 'text-orange-600',
    badgeClass: 'bg-orange-100 text-orange-700 border-orange-200',
    buttonClass: 'bg-orange-500 hover:bg-orange-600 text-white',
    borderClass: 'border-orange-200',
  },
  dark: {
    key: 'dark',
    label: '다크모드',
    swatchClass: 'bg-slate-900',
    hexBg: '#0f172a',
    hexAccent: '#38bdf8',
    cardBgClass: 'bg-gradient-to-br from-slate-900 to-slate-800',
    cardTextClass: 'text-white',
    subTextClass: 'text-slate-300',
    accentBgClass: 'bg-sky-500',
    accentTextClass: 'text-sky-400',
    badgeClass: 'bg-sky-500/20 text-sky-300 border-sky-500/30',
    buttonClass: 'bg-sky-500 hover:bg-sky-400 text-slate-950',
    borderClass: 'border-slate-700',
  },
};

export interface GuestbookEntry {
  id: string;
  message: string;
  timestamp: string;
  isInitial?: boolean;
}

export const DEFAULT_TITLE = '환영합니다! 코드온 웹 부스입니다';
export const DEFAULT_THEME: ThemeKey = 'blue';
export const DEFAULT_RADIUS = 16;
export const DEFAULT_LAYOUT: LayoutMode = 'horizontal';
export const DEFAULT_LIKES = 0;

export const INITIAL_GUESTBOOK: GuestbookEntry[] = [];

export const STORAGE_KEYS = {
  LIKES: 'codeon_web_booth_likes',
  GUESTBOOK: 'codeon_web_booth_guestbook',
} as const;
