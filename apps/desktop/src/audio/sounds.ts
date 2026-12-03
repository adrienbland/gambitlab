class SoundEngine {
  private ctx: AudioContext | null = null;
  public muted = false;
  public volume = 1;
  private master: GainNode | null = null;

  /** Creating the audio context takes ~100 ms: done on the first click, not during the first move. */
  warmUp(): void {
    const muted = this.muted;
    this.muted = false;
    this.ensureContext();
    this.muted = muted;
  }

  private ensureContext(): AudioContext | null {
    if (this.muted || typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.master = this.ctx.createGain();
        this.master.connect(this.ctx.destination);
      }
    }
    if (this.master) this.master.gain.value = this.volume;
    if (this.ctx && this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private woodTap(atOffsetSec = 0, pitch = 155, gainPeak = 0.28): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t0 = ctx.currentTime + atOffsetSec;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(pitch, t0);
    osc.frequency.exponentialRampToValueAtTime(52, t0 + 0.065);

    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.linearRampToValueAtTime(gainPeak, t0 + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.075);

    osc.connect(gain);
    gain.connect(this.master ?? ctx.destination);
    osc.start(t0);
    osc.stop(t0 + 0.08);
  }

  playMove(): void {
    this.woodTap(0, 165, 0.26);
  }

  playCapture(): void {
    this.woodTap(0, 240, 0.34);
    this.woodTap(0.022, 115, 0.28);
  }

  playCastle(): void {
    this.woodTap(0, 165, 0.24);
    this.woodTap(0.09, 145, 0.22);
  }

  playCheck(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t0 = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(587.33, t0);
    osc.frequency.setValueAtTime(880, t0 + 0.06);

    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.linearRampToValueAtTime(0.18, t0 + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.22);

    osc.connect(gain);
    gain.connect(this.master ?? ctx.destination);
    osc.start(t0);
    osc.stop(t0 + 0.24);
  }

  playGameEnd(victory = true): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = victory ? [523.25, 659.25, 783.99] : [392.0, 349.23, 329.63];
    notes.forEach((freq, idx) => {
      const t0 = ctx.currentTime + idx * 0.09;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.linearRampToValueAtTime(0.16, t0 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.32);
      osc.connect(gain);
      gain.connect(this.master ?? ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.34);
    });
  }
}

export const soundEngine = new SoundEngine();

// Browsers only allow audio after a user gesture: the first click of the session
if (typeof window !== "undefined") {
  window.addEventListener("click", () => soundEngine.warmUp(), { once: true, capture: true });
}
