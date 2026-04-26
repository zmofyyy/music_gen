import { useState, useCallback } from 'react';
import type { GenerationStatus, GenerateResponse } from '../types';
import { buildPrompt, parseLyrics, estimatePromptLength, MAX_PROMPT_LENGTH, MAX_LYRICS_LENGTH } from '../lib/promptOptimizer';
import { generateMusic } from '../lib/api';

interface UseMusicGenerateOptions {
  onSuccess?: (audioUrl: string) => void;
  onError?: (message: string) => void;
}

export function useMusicGenerate(options: UseMusicGenerateOptions = {}) {
  const [status, setStatus] = useState<GenerationStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [promptLength, setPromptLength] = useState(0);
  const [lyricsLength, setLyricsLength] = useState(0);
  const updatePromptLength = useCallback((prompt: string) => {
    setPromptLength(estimatePromptLength(prompt));
  }, []);

  const updateLyricsLength = useCallback((lyrics: string) => {
    setLyricsLength(lyrics.length);
  }, []);

  const generate = useCallback(
    async (params: {
      prompt?: string;
      genre: string;
      mood: string;
      instrument?: string;
      scene?: string;
      lyrics?: string;
      isInstrumental: boolean;
    }) => {
      const { prompt: autoPrompt, genre, mood, instrument, scene, lyrics, isInstrumental } = params;

      const finalPrompt = autoPrompt || buildPrompt({ genre, mood, instrument, scene });

      if (estimatePromptLength(finalPrompt) > MAX_PROMPT_LENGTH) {
        setError('生成的提示词过长，请减少选择');
        setStatus('error');
        options.onError?.('生成的提示词过长');
        return;
      }

      if (!isInstrumental && lyrics) {
        const parsedLyrics = parseLyrics(lyrics);
        if (parsedLyrics.length > MAX_LYRICS_LENGTH) {
          setError('歌词过长，请精简');
          setStatus('error');
          options.onError?.('歌词过长');
          return;
        }
      }

      setStatus('generating');
      setError(null);
      setAudioUrl(null);

      try {
        const lyricsToSend = isInstrumental
          ? undefined
          : (lyrics && lyrics.trim() ? parseLyrics(lyrics) : undefined);

        console.log('[DEBUG] generate called:', {
          finalPrompt,
          lyrics: lyricsToSend,
          isInstrumental,
          rawLyrics: lyrics,
        });

        const response: GenerateResponse = await generateMusic({
          prompt: finalPrompt,
          lyrics: lyricsToSend,
          isInstrumental,
        });

        if (response.success && response.data?.audioUrl) {
          setAudioUrl(response.data.audioUrl);
          setStatus('success');
          options.onSuccess?.(response.data.audioUrl);
        } else {
          const errMsg = response.error || '生成失败';
          setError(errMsg);
          setStatus('error');
          options.onError?.(errMsg);
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : '未知错误';
        setError(message);
        setStatus('error');
        options.onError?.(message);
      }
    },
    [options]
  );

  const reset = useCallback(() => {
    setStatus('idle');
    setError(null);
    setAudioUrl(null);
    setPromptLength(0);
    setLyricsLength(0);
  }, []);

  return {
    status,
    error,
    audioUrl,
    promptLength,
    lyricsLength,
    generate,
    reset,
    updatePromptLength,
    updateLyricsLength,
  };
}
