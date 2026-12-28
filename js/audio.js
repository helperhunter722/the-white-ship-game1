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
    this.musicMuted = saved.musicMuted;
    this.sfxMuted = saved.sfxMuted;

    this.currentAmbience = null;
    this.currentAmbienceId = null;
    this.sfxCache = new Map();
    this.unlocked = false;
  }

  _loadSettings() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          musicVolume: typeof parsed.musicVolume === "number" ? parsed.musicVolume : 0.35,
          sfxVolume: typeof parsed.sfxVolume === "number" ? parsed.sfxVolume : 0.65,
          musicMuted: Boolean(parsed.musicMuted),
          sfxMuted: Boolean(parsed.sfxMuted),
        };
      }
    } catch (_) {
      // Ignore storage errors in restricted contexts.
    }
    return { musicVolume: 0.35, sfxVolume: 0.65, musicMuted: false, sfxMuted: false };
  }

  _saveSettings() {
    try {
      localStorage.setItem(
        this.storageKey,
        JSON.stringify({
          musicVolume: this.musicVolume,
          sfxVolume: this.sfxVolume,
          musicMuted: this.musicMuted,
          sfxMuted: this.sfxMuted,
        })
      );
    } catch (_) {
      // Ignore storage errors.
    }
  }

  unlock() {
    this.unlocked = true;
    if (this.currentAmbience && this.currentAmbience.paused && !this.musicMuted && this.musicVolume > 0) {
      this.currentAmbience.play().catch(() => {});
    }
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

  playAmbience(soundId) {
    if (!soundId || !this.soundMap[soundId]) return;
    if (this.currentAmbienceId === soundId && this.currentAmbience) {
      this.currentAmbience.volume = this.musicMuted ? 0 : this.musicVolume;
      if (this.unlocked && !this.musicMuted && this.musicVolume > 0 && this.currentAmbience.paused) {
        this.currentAmbience.play().catch(() => {});
      }
      return;
    }

    this.stopAmbience();
    const audio = new Audio(this.soundMap[soundId]);
    audio.loop = true;
    audio.volume = this.musicMuted ? 0 : this.musicVolume;
    this.currentAmbience = audio;
    this.currentAmbienceId = soundId;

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
}

window.AudioManager = AudioManager;
