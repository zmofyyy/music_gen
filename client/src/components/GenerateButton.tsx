import type { GenerationStatus } from '../types';

interface GenerateButtonProps {
  status: GenerationStatus;
  error: string | null;
  canGenerate: boolean;
  onClick: () => void;
  onRetry: () => void;
}

function formatStatus(status: GenerationStatus, error: string | null): { text: string; loading: boolean } {
  switch (status) {
    case 'idle':
      return { text: '🎵 生成音乐', loading: false };
    case 'generating':
      return { text: '🎧 生成中...', loading: true };
    case 'success':
      return { text: '✅ 生成成功', loading: false };
    case 'error':
      return { text: error || '❌ 生成失败', loading: false };
    default:
      return { text: '🎵 生成音乐', loading: false };
  }
}

export function GenerateButton({
  status,
  error,
  canGenerate,
  onClick,
  onRetry,
}: GenerateButtonProps) {
  const { text, loading } = formatStatus(status, error);
  const isDisabled = status === 'generating' || (!canGenerate && status === 'idle');

  return (
    <div style={{ marginTop: 16 }}>
      {status === 'error' ? (
        <button className="btn-primary" onClick={onRetry} style={{ width: '100%' }}>
          🔄 重试
        </button>
      ) : (
        <button
          className="btn-primary"
          onClick={onClick}
          disabled={isDisabled}
          style={{ width: '100%', fontSize: 16 }}
        >
          {loading ? (
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <span
                style={{
                  display: 'inline-block',
                  width: 16,
                  height: 16,
                  border: '2px solid rgba(255,255,255,0.3)',
                  borderTopColor: 'white',
                  borderRadius: '50%',
                  animation: 'spin 0.8s linear infinite',
                }}
              />
              {text}
            </span>
          ) : (
            text
          )}
        </button>
      )}

      {!canGenerate && status === 'idle' && (
        <div
          style={{
            marginTop: 8,
            fontSize: 12,
            color: '#f59e0b',
            textAlign: 'center',
          }}
        >
          请至少选择流派和情绪
        </div>
      )}

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
