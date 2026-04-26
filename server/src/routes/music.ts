import { Router } from 'express';
import { generateMusic } from '../services/minimax.js';
import { musicRateLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.use(musicRateLimiter);

interface GenerateBody {
  prompt: string;
  lyrics?: string;
  isInstrumental: boolean;
  audioSetting?: {
    sample_rate?: number;
    bitrate?: number;
    format?: string;
  };
}

router.post('/generate', async (req, res, next) => {
  try {
    const { prompt, lyrics, isInstrumental, audioSetting } = req.body as GenerateBody;
    console.log('[Music Route] Received:', { prompt, lyricsLength: lyrics?.length, isInstrumental, audioSetting });

    if (!prompt || typeof prompt !== 'string') {
      res.status(400).json({
        success: false,
        error: 'prompt 参数必填',
        code: 400,
      });
      return;
    }

    if (prompt.length > 2000) {
      res.status(400).json({
        success: false,
        error: 'prompt 长度不能超过 2000 字符',
        code: 400,
      });
      return;
    }

    const lyricsToSend = (!isInstrumental && (!lyrics || lyrics.trim().length === 0))
      ? undefined
      : (lyrics || undefined);

    if (!isInstrumental && lyricsToSend && lyricsToSend.length > 3500) {
      res.status(400).json({
        success: false,
        error: '歌词长度不能超过 3500 字符',
        code: 400,
      });
      return;
    }

    console.log('[Music Route] Sending to MiniMax:', {
      prompt,
      lyrics: lyricsToSend,
      isInstrumental,
      lyricsOptimizer: !lyricsToSend,
    });

    const result = await generateMusic({
      prompt,
      lyrics: isInstrumental ? undefined : lyricsToSend,
      isInstrumental: Boolean(isInstrumental),
      audioSetting,
      lyricsOptimizer: !lyricsToSend,
    });

    if (!result) {
      res.status(500).json({
        success: false,
        error: '生成失败，未返回有效数据',
        code: 500,
      });
      return;
    }

    res.json({
      success: true,
      data: {
        audioUrl: result.audioUrl,
        duration: result.duration,
        sampleRate: result.sampleRate,
        format: result.format,
      },
    });
  } catch (err) {
    next(err);
  }
});

export default router;
