/**
 * AudioManager handles looping chapter ambience and one-shot story sound effects.
 * Settings persist in localStorage and gracefully handle browser autoplay rules.
 */
class AudioManager {
  constructor(soundMap) {
    this.soundMap = soundMap;
    this.storageKey = "whiteShipAudioSettings_v1";

    const saved = this._loadSettings();
    this.musicVolume = saved.musicVolume;
    this.sfxVolume = saved.sfxVolume;
    this.voiceVolume = saved.voiceVolume;
    this.musicMuted = saved.musicMuted;
    this.sfxMuted = saved.sfxMuted;
    this.voiceMuted = saved.voiceMuted;

    this.currentAmbience = null;
    this.currentAmbienceId = null;
    this.currentAmbienceSrc = null;
    this.currentVoice = null;
    this.sfxCache = new Map();
    this.failedSfx = new Set();
    this.audioCtx = null;
    this.paperNoiseBuffer = null;
    this.unlocked = false;
  }

  _loadSettings() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          musicVolume: typeof parsed.musicVolume === "number" ? parsed.musicVolume : 0.24,
          sfxVolume: typeof parsed.sfxVolume === "number" ? parsed.sfxVolume : 0.65,
          voiceVolume: typeof parsed.voiceVolume === "number" ? parsed.voiceVolume : 0.85,
          musicMuted: Boolean(parsed.musicMuted),
          sfxMuted: Boolean(parsed.sfxMuted),
          voiceMuted: Boolean(parsed.voiceMuted),
        };
      }
    } catch (_) {
      // Ignore storage errors in restricted contexts.
    }
    return {
      musicVolume: 0.24,
      sfxVolume: 0.65,
      voiceVolume: 0.85,
      musicMuted: false,
      sfxMuted: false,
      voiceMuted: false,
    };
  }

  _saveSettings() {
    try {
      localStorage.setItem(
        this.storageKey,
        JSON.stringify({
          musicVolume: this.musicVolume,
          sfxVolume: this.sfxVolume,
          voiceVolume: this.voiceVolume,
          musicMuted: this.musicMuted,
          sfxMuted: this.sfxMuted,
          voiceMuted: this.voiceMuted,
        })
      );
    } catch (_) {
      // Ignore storage errors.
    }
  }

  unlock() {
    this.unlocked = true;
    this._ensureAudioCtx();
    if (this.currentAmbience && this.currentAmbience.paused && !this.musicMuted && this.musicVolume > 0) {
      this.currentAmbience.play().catch(() => {});
    }
  }

  _ensureAudioCtx() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.audioCtx) {
      try {
        this.audioCtx = new AudioCtx();
      } catch (_) {
        return null;
      }
    }
    if (this.audioCtx.state === "suspended") {
      this.audioCtx.resume().catch(() => {});
    }
    if (!this.paperNoiseBuffer && this.audioCtx) {
      const len = Math.floor(this.audioCtx.sampleRate * 0.45);
      const buf = this.audioCtx.createBuffer(1, len, this.audioCtx.sampleRate);
      const data = buf.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        // Light pink-ish smoothing so it sounds like dry paper instead of harsh static
        data[i] = (lastOut + 0.35 * white) / 1.35;
        lastOut = data[i];
      }
      this.paperNoiseBuffer = buf;
    }
    return this.audioCtx;
  }

  setMusicVolume(value) {
    this.musicVolume = Math.max(0, Math.min(1, value));
    if (this.currentAmbience) {
      this.currentAmbience.volume = this.musicMuted ? 0 : this.musicVolume;
    }
    this._saveSettings();
  }

  setSfxVolume(value) {
    this.sfxVolume = Math.max(0, Math.min(1, value));
    this._saveSettings();
  }

  setMusicMuted(muted) {
    this.musicMuted = Boolean(muted);
    if (this.currentAmbience) {
      this.currentAmbience.volume = this.musicMuted ? 0 : this.musicVolume;
      if (!this.musicMuted && this.unlocked && this.musicVolume > 0) {
        this.currentAmbience.play().catch(() => {});
      }
    }
    this._saveSettings();
  }

  setSfxMuted(muted) {
    this.sfxMuted = Boolean(muted);
    this._saveSettings();
  }

  setVoiceVolume(value) {
    this.voiceVolume = Math.max(0, Math.min(1, value));
    if (this.currentVoice) {
      this.currentVoice.volume = this.voiceMuted ? 0 : this.voiceVolume;
    }
    this._saveSettings();
  }

  setVoiceMuted(muted) {
    this.voiceMuted = Boolean(muted);
    if (this.currentVoice) {
      this.currentVoice.volume = this.voiceMuted ? 0 : this.voiceVolume;
    }
    this._saveSettings();
  }

  /**
   * Ready-to-use narration / speaking voice playback helper for future recordings.
   */
  playVoice(soundId) {
    this.stopVoice();
    if (this.voiceMuted || this.voiceVolume <= 0 || !soundId || !this.soundMap[soundId]) return;
    const voice = new Audio(this.soundMap[soundId]);
    voice.volume = this.voiceVolume;
    this.currentVoice = voice;
    if (this.unlocked) {
      voice.play().catch(() => {});
    }
  }

  stopVoice() {
    if (this.currentVoice) {
      this.currentVoice.pause();
      this.currentVoice.currentTime = 0;
      this.currentVoice = null;
    }
  }

  playAmbience(soundId) {
    if (!soundId || !this.soundMap[soundId]) return;
    const src = this.soundMap[soundId];
    if ((this.currentAmbienceId === soundId || this.currentAmbienceSrc === src) && this.currentAmbience) {
      this.currentAmbienceId = soundId;
      this.currentAmbience.volume = this.musicMuted ? 0 : this.musicVolume;
      if (this.unlocked && !this.musicMuted && this.musicVolume > 0 && this.currentAmbience.paused) {
        this.currentAmbience.play().catch(() => {});
      }
      return;
    }

    this.stopAmbience();
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = this.musicMuted ? 0 : this.musicVolume;
    this.currentAmbience = audio;
    this.currentAmbienceId = soundId;
    this.currentAmbienceSrc = src;

    if (this.unlocked && !this.musicMuted && this.musicVolume > 0) {
      audio.play().catch(() => {});
    }
  }

  stopAmbience() {
    if (this.currentAmbience) {
      this.currentAmbience.pause();
      this.currentAmbience.currentTime = 0;
      this.currentAmbience = null;
      this.currentAmbienceId = null;
      this.currentAmbienceSrc = null;
    }
  }

  playSfx(soundId) {
    if (this.sfxMuted || this.sfxVolume <= 0 || !soundId || !this.soundMap[soundId]) return;
    let audio = this.sfxCache.get(soundId);
    if (!audio) {
      audio = new Audio(this.soundMap[soundId]);
      this.sfxCache.set(soundId, audio);
    }
    try {
      audio.currentTime = 0;
      audio.volume = this.sfxVolume;
      audio.play().catch(() => {});
    } catch (_) {
      // Ignore playback race conditions.
    }
  }

  /**
   * Zero-latency page turn sound.
   * Uses a real audio file if soundMap[soundId] exists and loads cleanly;
   * otherwise synthesizes a soft, realistic two-stage paper rustle via Web Audio.
   */
  playPageTurn(soundId = "page_turn") {
    if (this.sfxMuted || this.sfxVolume <= 0) return;

    const src = soundId && this.soundMap ? this.soundMap[soundId] : null;
    if (src && !this.failedSfx.has(soundId)) {
      let audio = this.sfxCache.get(soundId);
      if (!audio) {
        audio = new Audio(src);
        audio.preload = "auto";
        audio.addEventListener("error", () => {
          this.failedSfx.add(soundId);
        });
        this.sfxCache.set(soundId, audio);
      }
      try {
        audio.currentTime = 0;
        audio.volume = this.sfxVolume;
        const p = audio.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => {
            this.failedSfx.add(soundId);
            this._synthPaperTurn();
          });
        }
        return;
      } catch (_) {
        this.failedSfx.add(soundId);
      }
    }

    this._synthPaperTurn();
  }

  _synthPaperTurn() {
    const ctx = this._ensureAudioCtx();
    if (!ctx || !this.paperNoiseBuffer) return;

    const now = ctx.currentTime;
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(this.sfxVolume * 0.48, now);
    masterGain.connect(ctx.destination);

    // Phase 1: Soft page lift & brush across the air
    const src1 = ctx.createBufferSource();
    src1.buffer = this.paperNoiseBuffer;

    const filter1 = ctx.createBiquadFilter();
    filter1.type = "bandpass";
    filter1.Q.setValueAtTime(1.15, now);
    filter1.frequency.setValueAtTime(1050, now);
    filter1.frequency.exponentialRampToValueAtTime(2450, now + 0.14);
    filter1.frequency.exponentialRampToValueAtTime(1150, now + 0.30);

    const env1 = ctx.createGain();
    env1.gain.setValueAtTime(0.0001, now);
    env1.gain.linearRampToValueAtTime(0.85, now + 0.055);
    env1.gain.exponentialRampToValueAtTime(0.28, now + 0.18);
    env1.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);

    src1.connect(filter1);
    filter1.connect(env1);
    env1.connect(masterGain);

    src1.start(now, Math.random() * 0.08, 0.36);

    // Phase 2: Subtle paper settle tap at the end of the turn
    const src2 = ctx.createBufferSource();
    src2.buffer = this.paperNoiseBuffer;

    const filter2 = ctx.createBiquadFilter();
    filter2.type = "lowpass";
    filter2.frequency.setValueAtTime(920, now + 0.22);

    const env2 = ctx.createGain();
    env2.gain.setValueAtTime(0.0001, now + 0.21);
    env2.gain.linearRampToValueAtTime(0.22, now + 0.24);
    env2.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);

    src2.connect(filter2);
    filter2.connect(env2);
    env2.connect(masterGain);

    src2.start(now + 0.21, 0.04, 0.18);
  }

  /**
   * Deeper, heavier hardcover open/close sound ("tok" feel).
   * Uses a real audio file if soundMap[soundId] exists and loads cleanly;
   * otherwise synthesizes a low hardcover thump + spine creak + soft brush.
   */
  playCoverTurn(soundId = "cover_open", isClosing = false) {
    if (this.sfxMuted || this.sfxVolume <= 0) return;

    const src = soundId && this.soundMap ? this.soundMap[soundId] : null;
    if (src && !this.failedSfx.has(soundId)) {
      let audio = this.sfxCache.get(soundId);
      if (!audio) {
        audio = new Audio(src);
        audio.preload = "auto";
        audio.addEventListener("error", () => {
          this.failedSfx.add(soundId);
        });
        this.sfxCache.set(soundId, audio);
      }
      try {
        audio.currentTime = 0;
        audio.volume = this.sfxVolume;
        const p = audio.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => {
            this.failedSfx.add(soundId);
            this._synthCoverTurn(isClosing);
          });
        }
        return;
      } catch (_) {
        this.failedSfx.add(soundId);
      }
    }

    this._synthCoverTurn(isClosing);
  }

  _synthCoverTurn(isClosing = false) {
    const ctx = this._ensureAudioCtx();
    if (!ctx || !this.paperNoiseBuffer) return;

    const now = ctx.currentTime;
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(this.sfxVolume * 0.68, now);
    masterGain.connect(ctx.destination);

    // 1. Low, warm hardcover body thump ("tok")
    const osc = ctx.createOscillator();
    osc.type = "triangle";
    const startFreq = isClosing ? 132 : 108;
    const endFreq = isClosing ? 52 : 46;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + (isClosing ? 0.14 : 0.19));

    const thumpGain = ctx.createGain();
    thumpGain.gain.setValueAtTime(0.0001, now);
    thumpGain.gain.linearRampToValueAtTime(isClosing ? 0.72 : 0.56, now + 0.015);
    thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + (isClosing ? 0.20 : 0.25));

    osc.connect(thumpGain);
    thumpGain.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.26);

    // 2. Heavy cloth-board brush / spine creak
    const noise = ctx.createBufferSource();
    noise.buffer = this.paperNoiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(isClosing ? 520 : 680, now);
    filter.frequency.exponentialRampToValueAtTime(isClosing ? 320 : 420, now + 0.34);

    const brushGain = ctx.createGain();
    brushGain.gain.setValueAtTime(0.0001, now);
    brushGain.gain.linearRampToValueAtTime(0.45, now + 0.045);
    brushGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);

    noise.connect(filter);
    filter.connect(brushGain);
    brushGain.connect(masterGain);
    noise.start(now, 0.02, 0.38);

    // 3. Soft settling knock at the end when closing
    if (isClosing) {
      const knockOsc = ctx.createOscillator();
      knockOsc.type = "sine";
      knockOsc.frequency.setValueAtTime(92, now + 0.24);
      knockOsc.frequency.exponentialRampToValueAtTime(42, now + 0.34);

      const knockGain = ctx.createGain();
      knockGain.gain.setValueAtTime(0.0001, now + 0.23);
      knockGain.gain.linearRampToValueAtTime(0.48, now + 0.25);
      knockGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);

      knockOsc.connect(knockGain);
      knockGain.connect(masterGain);
      knockOsc.start(now + 0.23);
      knockOsc.stop(now + 0.38);
    }
  }

  /**
   * Soft, tactile UI click for interactive presentation tabs and note accordions.
   */
  playUiClick(soundId = "ui_click") {
    if (this.sfxMuted || this.sfxVolume <= 0) return;

    const src = soundId && this.soundMap ? this.soundMap[soundId] : null;
    if (src && !this.failedSfx.has(soundId)) {
      this.playSfx(soundId);
      return;
    }

    const ctx = this._ensureAudioCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const jitter = 0.94 + Math.random() * 0.12;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(520 * jitter, now);
    osc.frequency.exponentialRampToValueAtTime(260 * jitter, now + 0.045);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(this.sfxVolume * 0.16, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  /**
   * Light airy tick for top navigation links, filter pills, and theme switches.
   */
  playNavTick() {
    if (this.sfxMuted || this.sfxVolume <= 0) return;
    const ctx = this._ensureAudioCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const jitter = 0.95 + Math.random() * 0.1;
    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(640 * jitter, now);
    osc.frequency.exponentialRampToValueAtTime(380 * jitter, now + 0.036);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(this.sfxVolume * 0.11, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.042);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  /**
   * Gentle soft pop for opening or closing modals (Settings, Glossary, Share, Spoiler).
   */
  playModalCue(isOpen = true) {
    if (this.sfxMuted || this.sfxVolume <= 0) return;
    const ctx = this._ensureAudioCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    if (isOpen) {
      osc.frequency.setValueAtTime(330, now);
      osc.frequency.exponentialRampToValueAtTime(495, now + 0.075);
    } else {
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(290, now + 0.065);
    }

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(this.sfxVolume * 0.13, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  /**
   * Light, crisp slide transition cue for Presentation Next / Previous / dots.
   */
  playSlideTurn(soundId = "slide_turn") {
    if (this.sfxMuted || this.sfxVolume <= 0) return;

    const src = soundId && this.soundMap ? this.soundMap[soundId] : null;
    if (src && !this.failedSfx.has(soundId)) {
      this.playSfx(soundId);
      return;
    }

    const ctx = this._ensureAudioCtx();
    if (!ctx || !this.paperNoiseBuffer) return;

    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(this.sfxVolume * 0.28, now);
    master.connect(ctx.destination);

    // Subtle soft air swipe
    const srcBuf = ctx.createBufferSource();
    srcBuf.buffer = this.paperNoiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.setValueAtTime(1.4, now);
    filter.frequency.setValueAtTime(900, now);
    filter.frequency.exponentialRampToValueAtTime(1850, now + 0.11);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.55, now + 0.03);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

    srcBuf.connect(filter);
    filter.connect(env);
    env.connect(master);
    srcBuf.start(now, 0.03, 0.18);

    // Delicate wooden tick at onset
    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.04);

    const tickGain = ctx.createGain();
    tickGain.gain.setValueAtTime(0.0001, now);
    tickGain.gain.linearRampToValueAtTime(0.28, now + 0.005);
    tickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

    osc.connect(tickGain);
    tickGain.connect(master);
    osc.start(now);
    osc.stop(now + 0.05);
  }
}

window.AudioManager = AudioManager;
