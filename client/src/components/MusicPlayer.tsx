import type { PlayerState } from '../types';

interface MusicPlayerProps {
  playerState: PlayerState;
  onToggle: () => void;
  onSeek: (time: number) => void;
  onVolumeChange: (volume: number) => void;
  onDownload: () => void;
}

function formatTime(seconds: number): string {
  if (isNaN(seconds) || seconds === 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function MusicPlayer({
  playerState,
  onToggle,
  onSeek,
  onVolumeChange,
  onDownload,
}: MusicPlayerProps) {
  const { status, currentTime, duration, volume, audioUrl } = playerState;

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    onSeek(ratio * duration);
  };

  return (
    <div
      className="card"
      style={{
        padding: 20,
        marginTop: 16,
      }}
    >
      <div
        style={{
          fontSize: 13,
          color: 'var(--color-text-secondary)',
          marginBottom: 12,
          fontWeight: 600,
        }}
      >
        🎧 音乐播放器
      </div>

      {status === 'idle' && !audioUrl ? (
        <div
          style={{
            padding: 32,
            textAlign: 'center',
            color: 'var(--color-text-secondary)',
            fontSize: 13,
          }}
        >
          选择风格并生成音乐后，在这里播放
        </div>
      ) : (
        <>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              marginBottom: 12,
            }}
          >
            <button
              onClick={onToggle}
              style={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-accent) 100%)',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 20,
                color: 'white',
                flexShrink: 0,
              }}
            >
              {status === 'loading' ? (
                <span
                  style={{
                    display: 'inline-block',
                    width: 18,
                    height: 18,
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderTopColor: 'white',
                    borderRadius: '50%',
                    animation: 'spin 0.8s linear infinite',
                  }}
                />
              ) : status === 'playing' ? (
                '⏸'
              ) : (
                '▶'
              )}
            </button>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  height: 6,
                  background: 'var(--color-border)',
                  borderRadius: 3,
                  cursor: 'pointer',
                  position: 'relative',
                }}
                onClick={handleProgressClick}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    height: '100%',
                    width: `${progressPercent}%`,
                    background: 'linear-gradient(90deg, var(--color-primary), var(--color-accent))',
                    borderRadius: 3,
                    transition: 'width 0.1s linear',
                  }}
                />
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 12,
                  color: 'var(--color-text-secondary)',
                  marginTop: 4,
                }}
              >
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <span style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>🔊</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
              style={{
                flex: 1,
                height: 4,
                accentColor: 'var(--color-accent)',
              }}
            />
            <button
              onClick={onDownload}
              style={{
                background: 'var(--color-bg-card-hover)',
                border: '1px solid var(--color-border)',
                borderRadius: 6,
                padding: '6px 14px',
                fontSize: 12,
                color: 'var(--color-text-primary)',
                cursor: 'pointer',
              }}
            >
              ⬇️ 下载
            </button>
          </div>
        </>
      )}

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
