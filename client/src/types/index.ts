export interface PromptInput {
  genre: string;
  mood: string;
  instrument?: string;
  scene?: string;
}

export interface GenerateRequest {
  prompt: string;
  lyrics?: string;
  isInstrumental: boolean;
  audioSetting?: AudioSetting;
}

export interface AudioSetting {
  sample_rate: 16000 | 24000 | 32000 | 44100;
  bitrate: 32000 | 64000 | 128000 | 256000;
  format: 'mp3' | 'wav' | 'pcm';
}

export interface GenerateResponse {
  success: boolean;
  data?: {
    audioUrl: string;
    duration: number;
    sampleRate: number;
    format: string;
  };
  error?: string;
  code?: number;
}

export type GenerationStatus = 'idle' | 'generating' | 'success' | 'error';

export interface PlayerState {
  status: 'idle' | 'loading' | 'playing' | 'paused' | 'error';
  currentTime: number;
  duration: number;
  volume: number;
  audioUrl: string | null;
}
