import { MAX_LYRICS_LENGTH } from '../lib/promptOptimizer';

interface LyricInputProps {
  value: string;
  onChange: (value: string) => void;
  isInstrumental: boolean;
  onInstrumentalChange: (value: boolean) => void;
  lyricsLength: number;
}

export function LyricInput({
  value,
  onChange,
  isInstrumental,
  onInstrumentalChange,
  lyricsLength,
}: LyricInputProps) {
  const isOverLimit = lyricsLength > MAX_LYRICS_LENGTH;

  return (
    <div className="card" style={{ padding: 20 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 12,
        }}
      >
        <span style={{ fontSize: 14, fontWeight: 600 }}>📝 歌词输入</span>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={isInstrumental}
            onChange={(e) => onInstrumentalChange(e.target.checked)}
            style={{ width: 16, height: 16, cursor: 'pointer' }}
          />
          <span style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>纯音乐</span>
        </label>
      </div>

      {!isInstrumental && (
        <>
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={`输入歌词，每行一句。\n支持结构标签：[Verse]、[Chorus]、[Pre Chorus]、[Bridge] 等\n示例：\n[Verse]\n街灯微亮晚风轻抚\n影子拉长独自漫步\n\n[Chorus]\n推开木门香气弥漫`}
            style={{
              width: '100%',
              minHeight: 180,
              fontSize: 13,
              lineHeight: 1.6,
            }}
          />
          <div
            style={{
              marginTop: 6,
              fontSize: 12,
              color: isOverLimit ? '#ef4444' : 'var(--color-text-secondary)',
              textAlign: 'right',
            }}
          >
            {lyricsLength} / {MAX_LYRICS_LENGTH}
          </div>
        </>
      )}

      {isInstrumental && (
        <div
          style={{
            padding: 20,
            textAlign: 'center',
            color: 'var(--color-text-secondary)',
            fontSize: 13,
            border: '1px dashed var(--color-border)',
            borderRadius: 8,
          }}
        >
          纯音乐模式，无需输入歌词
        </div>
      )}
    </div>
  );
}
