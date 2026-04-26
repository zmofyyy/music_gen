import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

interface AudioSetting {
  sample_rate?: number;
  bitrate?: number;
  format?: string;
}

interface GenerateParams {
  prompt: string;
  lyrics?: string;
  isInstrumental: boolean;
  audioSetting?: AudioSetting;
  lyricsOptimizer?: boolean;
}

interface MiniMaxError {
  base_resp: {
    status_code: number;
    status_msg: string;
  };
}

const ERROR_MAP: Record<number, string> = {
  1002: '请求过于频繁，请稍后再试',
  1004: '账号鉴权失败，请检查 API Key',
  1008: '账户余额不足',
  1026: '内容涉及敏感信息',
  2013: '参数异常，请检查输入',
  2049: '无效的 API Key',
};

export function getErrorMessage(code: number): string {
  return ERROR_MAP[code] || `未知错误 (code: ${code})`;
}

export async function generateMusic(params: GenerateParams): Promise<{
  audioUrl: string;
  duration: number;
  sampleRate: number;
  format: string;
} | null> {
  const apiKey = process.env.MINIMAX_API_KEY;
  const baseUrl = process.env.MINIMAX_BASE_URL || 'https://api.minimaxi.com';

  if (!apiKey) {
    throw new Error('MINIMAX_API_KEY 未配置');
  }

  const requestBody: Record<string, unknown> = {
    model: 'music-2.6',
    prompt: params.prompt,
    is_instrumental: params.isInstrumental,
    output_format: 'url',
    stream: false,
    aigc_watermark: false,
  };

  if (!params.isInstrumental && params.lyrics) {
    requestBody.lyrics = params.lyrics;
    requestBody.lyrics_optimizer = Boolean(params.lyricsOptimizer);
  } else if (!params.isInstrumental && params.lyricsOptimizer) {
    requestBody.lyrics_optimizer = true;
  }

  if (params.audioSetting) {
    requestBody.audio_setting = {
      sample_rate: params.audioSetting.sample_rate || 44100,
      bitrate: params.audioSetting.bitrate || 256000,
      format: params.audioSetting.format || 'mp3',
    };
  } else {
    requestBody.audio_setting = {
      sample_rate: 44100,
      bitrate: 256000,
      format: 'mp3',
    };
  }

  try {
    console.log('[MiniMax] Request:', JSON.stringify(requestBody, null, 2));
    const response = await axios.post(
      `${baseUrl}/v1/music_generation`,
      requestBody,
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        timeout: 120_000,
        validateStatus: () => true,
      }
    );

    console.log('[MiniMax] Response status:', response.status);
    console.log('[MiniMax] Response data:', JSON.stringify(response.data, null, 2));

    const data = response.data as {
      data?: {
        audio?: string;
        status?: number;
      };
      base_resp?: {
        status_code: number;
        status_msg: string;
      };
      extra_info?: {
        music_duration?: number;
        music_sample_rate?: number;
        bitrate?: number;
        music_channel?: number;
      };
    };

    if (data.base_resp && data.base_resp.status_code !== 0) {
      const msg = getErrorMessage(data.base_resp.status_code);
      throw new Error(msg);
    }

    if (!data.data) {
      throw new Error('MiniMax 返回数据格式异常');
    }

    if (data.data.status !== 2) {
      throw new Error('音乐生成中，请稍后查询');
    }

    if (!data.data.audio) {
      throw new Error('未返回音频数据');
    }

    return {
      audioUrl: data.data.audio,
      duration: data.extra_info?.music_duration || 0,
      sampleRate: data.extra_info?.music_sample_rate || 44100,
      format: 'mp3',
    };
  } catch (err) {
    if (axios.isAxiosError(err)) {
      if (err.response?.data?.base_resp?.status_code) {
        const code = err.response.data.base_resp.status_code;
        throw new Error(getErrorMessage(code));
      }
      if (err.code === 'ECONNABORTED') {
        throw new Error('请求超时，请重试');
      }
    }
    throw err;
  }
}
