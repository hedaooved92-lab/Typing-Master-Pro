import { createAudio } from '@pillowfort/web-kit/audio';

export class SoundManager {
  private audio = createAudio({
    bgmVolume: 0.22,
    sfxVolume: 0.45,
    muteStorageKey: 'typing_master_pro_muted',
  });
  private sfxEnabled = true;
  private ambientEnabled = false;
  private bgmLoaded = false;
  private unlocked = false;

  async init(): Promise<void> {
    try {
      const res = await this.audio.load({
        ambient: 'assets/audio/focus_ambient.mp3',
      });
      this.bgmLoaded = res.loaded.includes('ambient');
    } catch {
      this.bgmLoaded = false;
    }
  }

  unlock(): void {
    if (this.unlocked) return;
    this.unlocked = true;
    this.audio.unlock();
    if (this.ambientEnabled && this.bgmLoaded) {
      this.audio.playBgm('ambient', { loop: true, volume: 0.22, fadeMs: 600 });
    }
  }

  setSfxEnabled(enabled: boolean): void {
    this.sfxEnabled = enabled;
  }

  setAmbientEnabled(enabled: boolean): void {
    this.ambientEnabled = enabled;
    if (!this.unlocked) return;
    if (enabled && this.bgmLoaded) {
      this.audio.playBgm('ambient', { loop: true, volume: 0.22, fadeMs: 500 });
    } else {
      this.audio.stopBgm(400);
    }
  }

  playKeyClick(isSpace = false): void {
    if (!this.sfxEnabled) return;
    this.unlock();
    const ctx = this.audio.context;
    const bus = this.audio.sfxGain;
    if (!ctx || !bus) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    const baseFreq = isSpace ? 190 : 320 + Math.random() * 45;
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.032);

    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

    osc.connect(gain);
    gain.connect(bus);
    osc.start(now);
    osc.stop(now + 0.04);
  }

  playError(): void {
    if (!this.sfxEnabled) return;
    this.unlock();
    const ctx = this.audio.context;
    const bus = this.audio.sfxGain;
    if (!ctx || !bus) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(165, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.09);

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

    osc.connect(gain);
    gain.connect(bus);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  playComplete(): void {
    if (!this.sfxEnabled) return;
    this.unlock();
    const ctx = this.audio.context;
    const bus = this.audio.sfxGain;
    if (!ctx || !bus) return;

    const notes = [523.25, 659.25, 783.99, 1046.5];
    const now = ctx.currentTime;
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = now + idx * 0.075;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.16, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.28);
      osc.connect(gain);
      gain.connect(bus);
      osc.start(start);
      osc.stop(start + 0.3);
    });
  }

  dispose(): void {
    this.audio.dispose();
  }
}
