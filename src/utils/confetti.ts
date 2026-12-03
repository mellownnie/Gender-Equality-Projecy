import confetti from 'canvas-confetti';

export function triggerConfetti(intensity: 'small' | 'celebration' = 'small') {
  if (typeof window === 'undefined') return;
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  try {
    confetti({
      particleCount: intensity === 'celebration' ? 95 : 36,
      spread: intensity === 'celebration' ? 80 : 55,
      origin: { y: 0.65 },
      colors: ['#6C4AB6', '#CBB8F5', '#FFF4D6', '#FF9F91', '#F2B85B'],
      disableForReducedMotion: true,
    });
  } catch {
    // Ignore confetti errors safely
  }
}
