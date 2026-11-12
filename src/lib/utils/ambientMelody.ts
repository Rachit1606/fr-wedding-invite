/**
 * Pure Web Audio API Indian classical-inspired ambient synthesizer (Raag Bhupali).
 * Provides zero-dependency background music when no custom MP3 file is configured.
 */
export class AmbientWeddingMelody {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private stepTimer: number | null = null;
  private droneOsc1: OscillatorNode | null = null;
  private droneOsc2: OscillatorNode | null = null;
  private isRunning = false;
  private stepIndex = 0;

  // Raag Bhupali notes in Hz (Sa, Re, Ga, Pa, Dha, high Sa)
  private readonly phraseHz = [
    261.63, // Sa (C4)
    293.66, // Re (D4)
    329.63, // Ga (E4)
    392.0, // Pa (G4)
    440.0, // Dha (A4)
    523.25, // Sa' (C5)
    440.0, // Dha
    392.0, // Pa
    329.63, // Ga
    293.66, // Re
    329.63, // Ga
    261.63, // Sa
  ];

  start(): boolean {
    if (typeof window === "undefined") {
      return false;
    }
    if (this.isRunning) {
      return true;
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioCtx) {
      return false;
    }

    try {
      const ctx = new AudioCtx();
      if (ctx.state === "suspended") {
        void ctx.resume();
      }

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.16, ctx.currentTime + 1.2);
      master.connect(ctx.destination);

      // Gentle Tanpura drone (Sa + Pa)
      const droneGain = ctx.createGain();
      droneGain.gain.setValueAtTime(0.16, ctx.currentTime);
      droneGain.connect(master);

      const oscSa = ctx.createOscillator();
      oscSa.type = "sine";
      oscSa.frequency.setValueAtTime(130.81, ctx.currentTime); // C3
      oscSa.connect(droneGain);
      oscSa.start();

      const oscPa = ctx.createOscillator();
      oscPa.type = "triangle";
      oscPa.frequency.setValueAtTime(196.0, ctx.currentTime); // G3
      const paGain = ctx.createGain();
      paGain.gain.setValueAtTime(0.08, ctx.currentTime);
      oscPa.connect(paGain);
      paGain.connect(master);
      oscPa.start();

      this.ctx = ctx;
      this.masterGain = master;
      this.droneOsc1 = oscSa;
      this.droneOsc2 = oscPa;
      this.isRunning = true;

      this.playPluck(this.phraseHz[0] ?? 261.63);
      this.stepIndex = 1;

      this.stepTimer = window.setInterval(() => {
        if (!this.isRunning) {
          return;
        }
        const note = this.phraseHz[this.stepIndex % this.phraseHz.length];
        if (note) {
          this.playPluck(note);
        }
        this.stepIndex += 1;
      }, 950);

      return true;
    } catch {
      this.stop();
      return false;
    }
  }

  private playPluck(freqHz: number) {
    if (!this.ctx || !this.masterGain) {
      return;
    }
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freqHz, now);

    harmonic.type = "triangle";
    harmonic.frequency.setValueAtTime(freqHz * 2, now);

    const harmonicGain = this.ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.18, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(0.28, now + 0.04);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);

    osc.connect(noteGain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 1.55);
    harmonic.stop(now + 1.55);
  }

  stop() {
    this.isRunning = false;
    if (this.stepTimer !== null) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }

    try {
      this.droneOsc1?.stop();
      this.droneOsc2?.stop();
    } catch {
      // Ignore already-stopped oscillators
    }
    this.droneOsc1 = null;
    this.droneOsc2 = null;

    if (this.ctx) {
      void this.ctx.close().catch(() => undefined);
      this.ctx = null;
    }
    this.masterGain = null;
  }
}
