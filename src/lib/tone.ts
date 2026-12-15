// The blips of the easter eggs, synthesised: no audio files.
let audio: AudioContext | undefined;

// Browsers allow sound only after a click, tap or key press; until then everything stays silent.
export function unlock() {
  audio ??= new AudioContext();
  void audio.resume();
}

export function tone(from: number, to: number, seconds: number, volume: number) {
  if (audio?.state !== "running") return;
  const now = audio.currentTime;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.frequency.setValueAtTime(from, now);
  osc.frequency.exponentialRampToValueAtTime(to, now + seconds);
  gain.gain.setValueAtTime(volume, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + seconds);
  osc.connect(gain).connect(audio.destination);
  osc.start(now);
  osc.stop(now + seconds);
}
