/**
 * Simple Web Audio synthesizer that maps light values to sound.
 *
 * Light intensity controls oscillator frequency and filter cutoff:
 * - Dark (0): Low frequency (80Hz), closed filter
 * - Bright (1): High frequency (800Hz), open filter
 */
export class LightSynth {
  private ctx: AudioContext | null = null;
  private oscillator: OscillatorNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private gain: GainNode | null = null;
  private isPlaying = false;

  private readonly FREQ_MIN = 80;
  private readonly FREQ_MAX = 800;
  private readonly FILTER_MIN = 200;
  private readonly FILTER_MAX = 4000;

  async start(): Promise<void> {
    if (this.isPlaying) return;

    this.ctx = new AudioContext();

    this.oscillator = this.ctx.createOscillator();
    this.oscillator.type = 'sawtooth';
    this.oscillator.frequency.value = this.FREQ_MIN;

    this.filter = this.ctx.createBiquadFilter();
    this.filter.type = 'lowpass';
    this.filter.frequency.value = this.FILTER_MIN;
    this.filter.Q.value = 2;

    this.gain = this.ctx.createGain();
    this.gain.gain.value = 0.3;

    this.oscillator.connect(this.filter);
    this.filter.connect(this.gain);
    this.gain.connect(this.ctx.destination);

    this.oscillator.start();
    this.isPlaying = true;
  }

  stop(): void {
    this.oscillator?.stop();
    this.ctx?.close();
    this.isPlaying = false;
    this.ctx = null;
    this.oscillator = null;
    this.filter = null;
    this.gain = null;
  }

  update(normalized: number): void {
    if (!this.ctx || !this.oscillator || !this.filter) return;

    const now = this.ctx.currentTime;
    const smoothing = 0.05;

    const freq = this.FREQ_MIN + normalized * (this.FREQ_MAX - this.FREQ_MIN);
    const filterFreq =
      this.FILTER_MIN + normalized * (this.FILTER_MAX - this.FILTER_MIN);

    this.oscillator.frequency.linearRampToValueAtTime(freq, now + smoothing);
    this.filter.frequency.linearRampToValueAtTime(filterFreq, now + smoothing);
  }
}
