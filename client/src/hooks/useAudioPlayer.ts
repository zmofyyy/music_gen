import { useState, useRef, useCallback, useEffect } from 'react';
import type { PlayerState } from '../types';

const DEFAULT_VOLUME = 0.8;

export function useAudioPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playerState, setPlayerState] = useState<PlayerState>({
    status: 'idle',
    currentTime: 0,
    duration: 0,
    volume: DEFAULT_VOLUME,
    audioUrl: null,
  });

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.volume = DEFAULT_VOLUME;
    }

    const audio = audioRef.current;

    const onTimeUpdate = () => {
      setPlayerState((prev) => ({
        ...prev,
        currentTime: audio.currentTime,
      }));
    };

    const onLoadedMetadata = () => {
      setPlayerState((prev) => ({
        ...prev,
        duration: audio.duration,
        status: 'paused',
      }));
    };

    const onEnded = () => {
      setPlayerState((prev) => ({
        ...prev,
        status: 'idle',
        currentTime: 0,
      }));
    };

    const onError = () => {
      setPlayerState((prev) => ({
        ...prev,
        status: 'error',
      }));
    };

    const onWaiting = () => {
      setPlayerState((prev) => ({
        ...prev,
        status: 'loading',
      }));
    };

    const onCanPlay = () => {
      setPlayerState((prev) => ({
        ...prev,
        status: prev.currentTime > 0 ? 'playing' : 'paused',
      }));
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);
    audio.addEventListener('waiting', onWaiting);
    audio.addEventListener('canplay', onCanPlay);

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
      audio.removeEventListener('waiting', onWaiting);
      audio.removeEventListener('canplay', onCanPlay);
    };
  }, []);

  const loadAudio = useCallback((url: string) => {
    if (!audioRef.current) return;
    audioRef.current.src = url;
    audioRef.current.load();
    setPlayerState((prev) => ({
      ...prev,
      audioUrl: url,
      status: 'loading',
      currentTime: 0,
      duration: 0,
    }));
  }, []);

  const play = useCallback(async () => {
    if (!audioRef.current || !audioRef.current.src) return;
    try {
      await audioRef.current.play();
      setPlayerState((prev) => ({ ...prev, status: 'playing' }));
    } catch {
      setPlayerState((prev) => ({ ...prev, status: 'error' }));
    }
  }, []);

  const pause = useCallback(() => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    setPlayerState((prev) => ({ ...prev, status: 'paused' }));
  }, []);

  const toggle = useCallback(() => {
    if (playerState.status === 'playing') {
      pause();
    } else if (playerState.status === 'paused' || playerState.status === 'idle') {
      play();
    }
  }, [playerState.status, pause, play]);

  const seek = useCallback((time: number) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = time;
    setPlayerState((prev) => ({ ...prev, currentTime: time }));
  }, []);

  const setVolume = useCallback((volume: number) => {
    if (!audioRef.current) return;
    audioRef.current.volume = Math.max(0, Math.min(1, volume));
    setPlayerState((prev) => ({ ...prev, volume }));
  }, []);

  const download = useCallback(() => {
    if (!audioRef.current?.src) return;
    const a = document.createElement('a');
    a.href = audioRef.current.src;
    a.download = 'generated-music.mp3';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }, []);

  return {
    playerState,
    loadAudio,
    play,
    pause,
    toggle,
    seek,
    setVolume,
    download,
  };
}
