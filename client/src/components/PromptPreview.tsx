import { useState } from 'react';
import { buildPrompt } from '../lib/promptOptimizer';
import { MAX_PROMPT_LENGTH } from '../lib/constants';
import type { PromptInput } from '../types';

interface PromptPreviewProps {
  input: PromptInput;
  lyrics: string;
  isInstrumental: boolean;
  customPrompt?: string;
  onCustomPromptChange?: (prompt: string) => void;
}

const PRESET_TAGS = [
  '高质量', '专业制作', '清晰', '细腻', '层次丰富', '动感的', '柔和的',
  '强节奏', '慢节奏', '空灵', '厚实', '穿透力', '温暖', '冷冽',
];

export function PromptPreview({
  input,
  lyrics: _lyrics,
  isInstrumental: _isInstrumental,
  customPrompt,
  onCustomPromptChange,
}: PromptPreviewProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [localPrompt, setLocalPrompt] = useState('');

  const autoPrompt = buildPrompt(input);
  const displayPrompt = customPrompt ?? autoPrompt;
  const isOverLimit = displayPrompt.length > MAX_PROMPT_LENGTH;

  const handleUseCustom = () => {
    setLocalPrompt(displayPrompt);
    setEditing(true);
  };

  const handleConfirmCustom = () => {
    if (onCustomPromptChange) {
      onCustomPromptChange(localPrompt);
    }
    setEditing(false);
  };

  const handleCancelCustom = () => {
    setEditing(false);
    setLocalPrompt('');
  };

  const addTag = (tag: string) => {
    const newPrompt = displayPrompt ? `${displayPrompt},${tag}` : tag;
    if (newPrompt.length <= MAX_PROMPT_LENGTH) {
      if (onCustomPromptChange) {
        onCustomPromptChange(newPrompt);
      }
    }
  };

  return (
    <div className="card" style={{ padding: 16 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          cursor: 'pointer',
          userSelect: 'none',
        }}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div style={{ fontSize: 13, fontWeight: 600 }}>
          🔧 Prompt 编辑
          {isOverLimit && (
            <span style={{ color: '#ef4444', marginLeft: 8, fontSize: 11 }}>
              (超出 {displayPrompt.length - MAX_PROMPT_LENGTH} 字)
            </span>
          )}
        </div>
        <span style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>
          {isOpen ? '▲ 收起' : '▼ 展开'}
        </span>
      </div>

      {isOpen && (
        <div style={{ marginTop: 12 }}>
          {editing ? (
            <div>
              <textarea
                value={localPrompt}
                onChange={(e) => setLocalPrompt(e.target.value)}
                placeholder="输入自定义 prompt，使用中文逗号分隔标签"
                style={{
                  width: '100%',
                  minHeight: 80,
                  fontSize: 12,
                  padding: '10px 12px',
                  background: 'var(--color-bg-dark)',
                  border: '1px solid var(--color-primary)',
                  borderRadius: 8,
                  color: 'var(--color-text-primary)',
                  resize: 'vertical',
                  lineHeight: 1.5,
                }}
              />
              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                <button
                  onClick={handleConfirmCustom}
                  style={{
                    flex: 1,
                    padding: '6px 12px',
                    background: 'var(--color-primary)',
                    border: 'none',
                    borderRadius: 6,
                    color: 'white',
                    fontSize: 12,
                    cursor: 'pointer',
                  }}
                >
                  ✓ 确认使用
                </button>
                <button
                  onClick={handleCancelCustom}
                  style={{
                    flex: 1,
                    padding: '6px 12px',
                    background: 'var(--color-bg-card-hover)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 6,
                    color: 'var(--color-text-primary)',
                    fontSize: 12,
                    cursor: 'pointer',
                  }}
                >
                  ✕ 取消
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div
                style={{
                  padding: 10,
                  background: 'var(--color-bg-dark)',
                  borderRadius: 8,
                  fontSize: 12,
                  color: displayPrompt ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                  lineHeight: 1.6,
                  wordBreak: 'break-all',
                  maxHeight: 120,
                  overflow: 'auto',
                }}
              >
                {displayPrompt || '(请先选择风格)'}
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: 8,
                }}
              >
                <span
                  style={{
                    fontSize: 11,
                    color: isOverLimit ? '#ef4444' : 'var(--color-text-secondary)',
                  }}
                >
                  {displayPrompt.length} / {MAX_PROMPT_LENGTH} 字符
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleUseCustom();
                  }}
                  style={{
                    padding: '4px 10px',
                    background: 'var(--color-bg-card-hover)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 4,
                    color: 'var(--color-text-primary)',
                    fontSize: 11,
                    cursor: 'pointer',
                  }}
                >
                  ✏️ 编辑
                </button>
              </div>
            </div>
          )}

          {!editing && (
            <div style={{ marginTop: 12 }}>
              <div style={{ fontSize: 11, color: 'var(--color-text-secondary)', marginBottom: 6 }}>
                + 添加标签
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {PRESET_TAGS.map((tag) => (
                  <button
                    key={tag}
                    onClick={(e) => {
                      e.stopPropagation();
                      addTag(tag);
                    }}
                    style={{
                      padding: '4px 10px',
                      background: 'var(--color-bg-card-hover)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 4,
                      color: 'var(--color-text-secondary)',
                      fontSize: 11,
                      cursor: 'pointer',
                    }}
                  >
                    + {tag}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}