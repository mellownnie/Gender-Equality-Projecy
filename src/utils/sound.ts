// Gentle Web Audio API chimes (sound is disabled by default and only plays when user enables it)

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playTone(
  enabled: boolean,
  type: 'click' | 'success' | 'badge' | 'gentle-miss'
) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  const playNote = (freq: number, startOffset: number, duration: number, gainPeak = 0.06) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + startOffset);
    gain.gain.setValueAtTime(0.001, now + startOffset);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + startOffset + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + startOffset);
    osc.stop(now + startOffset + duration + 0.02);
  };

  if (type === 'click') {
    playNote(520, 0, 0.06, 0.03);
  } else if (type === 'success') {
    playNote(523.25, 0, 0.12, 0.05);
    playNote(659.25, 0.08, 0.16, 0.06);
  } else if (type === 'badge') {
    playNote(523.25, 0, 0.12, 0.05);
    playNote(659.25, 0.09, 0.12, 0.05);
    playNote(783.99, 0.18, 0.22, 0.07);
  } else if (type === 'gentle-miss') {
    playNote(330, 0, 0.14, 0.04);
  }
}
