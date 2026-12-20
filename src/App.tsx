import { useCallback, useEffect, useRef, useState } from 'react';
import { ControlPanel } from './components/ControlPanel';
import { DataFlowBridge, type ApiTransmission } from './components/DataFlowBridge';
import { GuideBanner } from './components/GuideBanner';
import { Header } from './components/Header';
import { PreviewAndDbPanel } from './components/PreviewAndDbPanel';
import { StartScreen } from './components/StartScreen';
import { TourOverlay } from './components/TourOverlay';
import {
  DEFAULT_LAYOUT,
  DEFAULT_LIKES,
  DEFAULT_RADIUS,
  DEFAULT_THEME,
  DEFAULT_TITLE,
  INITIAL_GUESTBOOK,
  STORAGE_KEYS,
  type GuestbookEntry,
  type LayoutMode,
  type ThemeKey,
} from './types';

function loadInitialLikes(): number {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LIKES);
    if (raw !== null) {
      const parsed = Number(raw);
      if (!Number.isNaN(parsed) && parsed >= 0) return parsed;
    }
  } catch {
    // Ignore storage errors in restricted environments
  }
  return DEFAULT_LIKES;
}

function loadInitialGuestbook(): GuestbookEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.GUESTBOOK);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch {
    // Ignore storage errors
  }
  return INITIAL_GUESTBOOK;
}

function formatTimeNow(): string {
  const now = new Date();
  return now.toLocaleTimeString('ko-KR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

const IDLE_TIMEOUT_MS = 60_000;

export function App() {
  const [theme, setTheme] = useState<ThemeKey>(DEFAULT_THEME);
  const [radius, setRadius] = useState<number>(DEFAULT_RADIUS);
  const [title, setTitle] = useState<string>(DEFAULT_TITLE);
  const [layout, setLayout] = useState<LayoutMode>(DEFAULT_LAYOUT);

  const [likes, setLikes] = useState<number>(loadInitialLikes);
  const [likePulseKey, setLikePulseKey] = useState<number>(0);
  const [guestbook, setGuestbook] = useState<GuestbookEntry[]>(loadInitialGuestbook);
  const [resetCount, setResetCount] = useState<number>(0);
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [showTour, setShowTour] = useState<boolean>(true);

  const [transmission, setTransmission] = useState<ApiTransmission | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.LIKES, String(likes));
    } catch {
      // Ignore storage errors
    }
  }, [likes]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.GUESTBOOK, JSON.stringify(guestbook));
    } catch {
      // Ignore storage errors
    }
  }, [guestbook]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const triggerTransmission = (endpoint: '/api/guestbook' | '/api/likes') => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    const id = Date.now();
    setTransmission({ id, endpoint, active: true });
    timerRef.current = window.setTimeout(() => {
      setTransmission((prev) => (prev?.id === id ? { ...prev, active: false } : prev));
    }, 1500);
  };

  const handleLike = () => {
    setLikes((prev) => prev + 1);
    setLikePulseKey((prev) => prev + 1);
    triggerTransmission('/api/likes');
  };

  const handleSendGuestbook = (message: string) => {
    const newEntry: GuestbookEntry = {
      id: `entry-${Date.now()}`,
      message,
      timestamp: formatTimeNow(),
      isInitial: false,
    };
    setGuestbook((prev) => [newEntry, ...prev]);
    triggerTransmission('/api/guestbook');
  };

  const handleReset = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setTheme(DEFAULT_THEME);
    setRadius(DEFAULT_RADIUS);
    setTitle(DEFAULT_TITLE);
    setLayout(DEFAULT_LAYOUT);
    setLikes(DEFAULT_LIKES);
    setLikePulseKey((prev) => prev + 1);
    setGuestbook(INITIAL_GUESTBOOK);
    setResetCount((prev) => prev + 1);
    setTransmission(null);
    setHasStarted(false);
    setShowTour(true);
    try {
      localStorage.setItem(STORAGE_KEYS.LIKES, String(DEFAULT_LIKES));
      localStorage.setItem(STORAGE_KEYS.GUESTBOOK, JSON.stringify(INITIAL_GUESTBOOK));
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Auto-reset after 60 seconds of inactivity
  useEffect(() => {
    let idleTimerId = window.setTimeout(handleReset, IDLE_TIMEOUT_MS);

    const resetIdleTimer = () => {
      window.clearTimeout(idleTimerId);
      idleTimerId = window.setTimeout(handleReset, IDLE_TIMEOUT_MS);
    };

    const activityEvents: (keyof WindowEventMap)[] = [
      'pointerdown',
      'mousemove',
      'keydown',
      'input',
      'touchstart',
      'wheel',
    ];

    for (const eventName of activityEvents) {
      window.addEventListener(eventName, resetIdleTimer, { passive: true });
    }

    return () => {
      window.clearTimeout(idleTimerId);
      for (const eventName of activityEvents) {
        window.removeEventListener(eventName, resetIdleTimer);
      }
    };
  }, [handleReset]);

  const handleStart = (withTour: boolean) => {
    setHasStarted(true);
    setShowTour(withTour);
  };

  if (!hasStarted) {
    return <StartScreen onStart={handleStart} />;
  }

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-slate-50 text-slate-900">
      <Header onReset={handleReset} onOpenTour={() => setShowTour(true)} />
      <GuideBanner />

      {/* Main Content Area: Left 45% / Central Data Bridge / Right 55% */}
      <main className="flex flex-1 items-stretch overflow-hidden px-8 py-4">
        <ControlPanel
          key={resetCount}
          theme={theme}
          onThemeChange={setTheme}
          radius={radius}
          onRadiusChange={setRadius}
          title={title}
          onTitleChange={setTitle}
          layout={layout}
          onLayoutChange={setLayout}
          onLike={handleLike}
          onSendGuestbook={handleSendGuestbook}
        />

        <DataFlowBridge transmission={transmission} />

        <PreviewAndDbPanel
          theme={theme}
          radius={radius}
          title={title}
          layout={layout}
          likes={likes}
          likePulseKey={likePulseKey}
          guestbook={guestbook}
        />
      </main>

      {showTour && <TourOverlay isOpen={showTour} onClose={() => setShowTour(false)} />}
    </div>
  );
}

export default App;
