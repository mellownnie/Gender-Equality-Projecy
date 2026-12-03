import { useEffect, useState } from 'react';

export function CursorGlow() {
  const [pos, setPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: -200,
    y: -200,
    visible: false,
  });

  useEffect(() => {
    const finePointer = window.matchMedia?.('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY, visible: true });
    };
    const handleLeave = () => {
      setPos((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  if (!pos.visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 hidden lg:block overflow-hidden"
    >
      <div
        className="w-64 h-64 rounded-full blur-3xl opacity-20 dark:opacity-25 transition-transform duration-75"
        style={{
          background:
            'radial-gradient(circle, rgba(108,74,182,0.55) 0%, rgba(255,159,145,0.3) 60%, transparent 100%)',
          transform: `translate3d(${pos.x - 128}px, ${pos.y - 128}px, 0)`,
        }}
      />
    </div>
  );
}
