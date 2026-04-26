import { useState, useEffect, useCallback } from 'react';
import { StyleSelector } from './components/StyleSelector';
import { LyricInput } from './components/LyricInput';
import { MusicPlayer } from './components/MusicPlayer';
import { GenerateButton } from './components/GenerateButton';
import { PromptPreview } from './components/PromptPreview';
import { useMusicGenerate } from './hooks/useMusicGenerate';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { buildPrompt } from './lib/promptOptimizer';

export default function App() {
  const [genre, setGenre] = useState('');
  const [mood, setMood] = useState('');
  const [instrument, setInstrument] = useState('');
  const [scene, setScene] = useState('');
  const [lyrics, setLyrics] = useState('');
  const [isInstrumental, setIsInstrumental] = useState(false);
  const [customPrompt, setCustomPrompt] = useState('');

  const {
    status,
    error,
    generate,
    reset,
    updateLyricsLength,
  } = useMusicGenerate({
    onSuccess: (url) => {
      loadAudio(url);
    },
    onError: () => {},
  });

  const {
    playerState,
    loadAudio,
    toggle,
    seek,
    setVolume,
    download,
  } = useAudioPlayer();

  useEffect(() => {
    updateLyricsLength(lyrics);
  }, [lyrics, updateLyricsLength]);

  const effectivePrompt = customPrompt.trim() || buildPrompt({ genre, mood, instrument, scene });

  const handleGenerate = useCallback(() => {
    if (status === 'error') {
      reset();
    }
    generate({
      prompt: effectivePrompt,
      genre,
      mood,
      instrument: instrument || undefined,
      scene: scene || undefined,
      lyrics,
      isInstrumental,
    });
  }, [effectivePrompt, genre, mood, instrument, scene, lyrics, isInstrumental, generate, reset, status]);

  const canGenerate = genre !== '' && mood !== '';

  return (
    <div
      style={{
        minHeight: '100vh',
        padding: '32px 16px',
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <header style={{ textAlign: 'center', marginBottom: 32 }}>
          <h1
            style={{
              fontSize: 28,
              fontWeight: 800,
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: 8,
            }}
          >
            🎵 AI 音乐生成器
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: 14 }}>
            选择风格、情绪和场景，AI 将为你创作独特的音乐
          </p>
        </header>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 20,
          }}
        >
          <div>
            <StyleSelector
              selectedGenre={genre}
              selectedMood={mood}
              selectedInstrument={instrument}
              selectedScene={scene}
              onGenreChange={setGenre}
              onMoodChange={setMood}
              onInstrumentChange={setInstrument}
              onSceneChange={setScene}
            />
          </div>

          <div>
            <LyricInput
              value={lyrics}
              onChange={setLyrics}
              isInstrumental={isInstrumental}
              onInstrumentalChange={setIsInstrumental}
              lyricsLength={lyrics.length}
            />

            <PromptPreview
              input={{ genre, mood, instrument, scene }}
              lyrics={lyrics}
              isInstrumental={isInstrumental}
              customPrompt={customPrompt}
              onCustomPromptChange={setCustomPrompt}
            />

            <GenerateButton
              status={status}
              error={error}
              canGenerate={canGenerate}
              onClick={handleGenerate}
              onRetry={handleGenerate}
            />

            <MusicPlayer
              playerState={playerState}
              onToggle={toggle}
              onSeek={seek}
              onVolumeChange={setVolume}
              onDownload={download}
            />
          </div>
        </div>

        <footer
          style={{
            marginTop: 40,
            textAlign: 'center',
            color: 'var(--color-text-secondary)',
            fontSize: 12,
          }}
        >
          由 MiniMax 提供 AI 能力支持
        </footer>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .main-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
