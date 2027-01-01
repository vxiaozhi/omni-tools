import { asNumber, asText, fail, ok } from "./helpers";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "./types";

export type AudioOperation =
  | "tone"
  | "noise"
  | "binaural"
  | "metronome"
  | "chord"
  | "sweep"
  | "dtmf";

const SAMPLE_RATE = 22_050;

function writeAscii(view: DataView, offset: number, value: string): void {
  for (let index = 0; index < value.length; index++) view.setUint8(offset + index, value.charCodeAt(index));
}

function toBase64(bytes: Uint8Array): string {
  let binary = "";
  const step = 0x8000;
  for (let offset = 0; offset < bytes.length; offset += step) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + step));
  }
  return btoa(binary);
}

function encodeWav(channels: number[][], sampleRate = SAMPLE_RATE): Uint8Array {
  const channelCount = channels.length;
  const frameCount = channels[0]?.length ?? 0;
  const bytesPerSample = 2;
  const dataLength = frameCount * channelCount * bytesPerSample;
  const buffer = new ArrayBuffer(44 + dataLength);
  const view = new DataView(buffer);
  writeAscii(view, 0, "RIFF");
  view.setUint32(4, 36 + dataLength, true);
  writeAscii(view, 8, "WAVE");
  writeAscii(view, 12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, channelCount, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * channelCount * bytesPerSample, true);
  view.setUint16(32, channelCount * bytesPerSample, true);
  view.setUint16(34, 16, true);
  writeAscii(view, 36, "data");
  view.setUint32(40, dataLength, true);
  let offset = 44;
  for (let frame = 0; frame < frameCount; frame++) {
    for (let channel = 0; channel < channelCount; channel++) {
      const sample = Math.max(-1, Math.min(1, channels[channel][frame] ?? 0));
      view.setInt16(offset, Math.round(sample * 32767), true);
      offset += bytesPerSample;
    }
  }
  return new Uint8Array(buffer);
}

function waveform(type: string, phase: number): number {
  const cycle = phase / (Math.PI * 2);
  if (type === "square") return Math.sin(phase) >= 0 ? 1 : -1;
  if (type === "triangle") return 4 * Math.abs(cycle - Math.floor(cycle + 0.5)) - 1;
  if (type === "saw") return 2 * (cycle - Math.floor(cycle + 0.5));
  return Math.sin(phase);
}

function clampNumber(values: Record<string, FieldValue>, id: string, fallback: number, min: number, max: number): number {
  const value = asNumber(values[id]);
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

function generateTone(frequency: number, duration: number, volume: number, wave: string): number[][] {
  const samples = Math.floor(duration * SAMPLE_RATE);
  return [
    Array.from({ length: samples }, (_, index) => {
      const envelope = Math.min(1, index / 120) * Math.min(1, (samples - index) / 400);
      return waveform(wave, (2 * Math.PI * frequency * index) / SAMPLE_RATE) * volume * envelope;
    })
  ];
}

const DTMF: Record<string, [number, number]> = {
  "1": [697, 1209], "2": [697, 1336], "3": [697, 1477],
  "4": [770, 1209], "5": [770, 1336], "6": [770, 1477],
  "7": [852, 1209], "8": [852, 1336], "9": [852, 1477],
  "*": [941, 1209], "0": [941, 1336], "#": [941, 1477]
};

export function createAudioSpec(operation: AudioOperation, fields: FieldSpec[]): ToolSpec {
  const run = (values: Record<string, FieldValue>, locale: Locale = "en") => {
    try {
      const duration = clampNumber(values, "duration", 1.5, 0.1, 8);
      const volume = clampNumber(values, "volume", 0.35, 0.01, 1);
      let channels: number[][];
      let channelsCount = 1;
      if (operation === "tone") {
        channels = generateTone(
          clampNumber(values, "frequency", 440, 20, 18000),
          duration,
          volume,
          asText(values.wave) || "sine"
        );
      } else if (operation === "noise") {
        let seed = (Date.now() ^ Math.floor(Math.random() * 0xffffffff)) || 1;
        const samples = Math.floor(duration * SAMPLE_RATE);
        const data = new Float32Array(samples);
        for (let index = 0; index < samples; index++) {
          seed ^= seed << 13;
          seed ^= seed >>> 17;
          seed ^= seed << 5;
          data[index] = (((seed >>> 0) / 0xffffffff) * 2 - 1) * volume;
        }
        channels = [Array.from(data)];
      } else if (operation === "binaural") {
        channelsCount = 2;
        const left = clampNumber(values, "leftFrequency", 440, 40, 1500);
        const right = clampNumber(values, "rightFrequency", 448, 40, 1500);
        channels = [
          ...generateTone(left, duration, volume, "sine"),
          ...generateTone(right, duration, volume, "sine")
        ];
      } else if (operation === "metronome") {
        const bpm = clampNumber(values, "bpm", 120, 30, 300);
        const beats = Math.max(1, Math.min(64, Math.round(clampNumber(values, "beats", 8, 1, 64))));
        const total = Math.ceil((60 / bpm) * beats * SAMPLE_RATE);
        const data = new Float32Array(total);
        const accentEvery = Math.max(1, Math.round(clampNumber(values, "accentEvery", 4, 1, 16)));
        for (let beat = 0; beat < beats; beat++) {
          const start = Math.round(beat * (60 / bpm) * SAMPLE_RATE);
          const frequency = beat % accentEvery === 0 ? 1320 : 880;
          for (let index = 0; index < 1800 && start + index < total; index++) {
            data[start + index] += Math.sin((2 * Math.PI * frequency * index) / SAMPLE_RATE) * volume * Math.exp(-index / 360);
          }
        }
        channels = [Array.from(data)];
      } else if (operation === "chord") {
        const root = clampNumber(values, "root", 261.63, 50, 1500);
        const type = asText(values.type) || "major";
        const ratios = type === "minor" ? [1, 1.1892, 1.4983] : type === "dominant7" ? [1, 1.2599, 1.4983, 1.7818] : [1, 1.2599, 1.4983];
        const samples = Math.floor(duration * SAMPLE_RATE);
        const data = new Float32Array(samples);
        for (let index = 0; index < samples; index++) {
          const envelope = Math.min(1, index / 600) * Math.min(1, (samples - index) / 2400);
          const value = ratios.reduce((sum, ratio) => sum + Math.sin((2 * Math.PI * root * ratio * index) / SAMPLE_RATE), 0);
          data[index] = (value / ratios.length) * volume * envelope;
        }
        channels = [Array.from(data)];
      } else if (operation === "sweep") {
        const start = clampNumber(values, "startFrequency", 220, 20, 18000);
        const end = clampNumber(values, "endFrequency", 1760, 20, 18000);
        const samples = Math.floor(duration * SAMPLE_RATE);
        const data = new Float32Array(samples);
        let phase = 0;
        for (let index = 0; index < samples; index++) {
          const ratio = index / Math.max(1, samples - 1);
          const frequency = start * (end / start) ** ratio;
          phase += (2 * Math.PI * frequency) / SAMPLE_RATE;
          data[index] = Math.sin(phase) * volume * Math.min(1, index / 200) * Math.min(1, (samples - index) / 500);
        }
        channels = [Array.from(data)];
      } else {
        const key = DTMF[asText(values.digit) || "5"] ?? DTMF["5"];
        const frameDuration = clampNumber(values, "duration", 0.35, 0.1, 2);
        channels = generateTone(key[0], frameDuration, volume * 0.5, "sine");
        const second = generateTone(key[1], frameDuration, volume * 0.5, "sine")[0];
        const mixed = channels[0].map((sample, index) => sample + (second[index] ?? 0));
        channels = [mixed];
      }
      const wav = encodeWav(channels);
      const base64 = toBase64(wav);
      const dataUrl = `data:audio/wav;base64,${base64}`;
      const seconds = channels[0].length / SAMPLE_RATE;
      return ok(
        [
          { label: { en: "Duration", zh: "时长" }, value: `${seconds.toFixed(2)} s`, mono: true },
          { label: { en: "Sample rate", zh: "采样率" }, value: `${SAMPLE_RATE} Hz`, mono: true },
          { label: { en: "Channels", zh: "声道" }, value: String(channelsCount), mono: true },
          { label: { en: "File size", zh: "文件大小" }, value: `${wav.byteLength} bytes`, mono: true }
        ],
        {
          image: {
            src: dataUrl,
            base64,
            filename: `omnitools-${operation}.wav`,
            mimeType: "audio/wav"
          },
          notice: {
            en: "Audio is generated locally and can be downloaded without playback.",
            zh: "音频已在本地生成，可直接下载。"
          }
        }
      );
    } catch (error) {
      return fail(
        error instanceof Error ? error.message : "Unable to generate audio",
        error instanceof Error ? error.message : "无法生成音频"
      );
    }
  };
  return {
    fields,
    run,
    regenerate: true,
    resultTitle: { en: "Generated audio", zh: "生成音频" }
  };
}
