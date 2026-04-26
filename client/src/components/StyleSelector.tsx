import { GENRE_OPTIONS, MOOD_OPTIONS, INSTRUMENT_OPTIONS, SCENE_OPTIONS } from '../lib/constants';

interface StyleSelectorProps {
  selectedGenre: string;
  selectedMood: string;
  selectedInstrument: string;
  selectedScene: string;
  onGenreChange: (genre: string) => void;
  onMoodChange: (mood: string) => void;
  onInstrumentChange: (instrument: string) => void;
  onSceneChange: (scene: string) => void;
}

const GENRE_LABELS: Record<string, string> = {
  pop: '流行',
  rock: '摇滚',
  folk: '民谣',
  electronic: '电子',
  hiphop: '嘻哈',
  rnb: 'R&B',
  jazz: '爵士',
  classical: '古典',
  chinese: '国风',
  ballad: '抒情',
  punk: '朋克',
  metal: '金属',
  country: '乡村',
  reggae: '雷鬼',
  indie: '独立',
  ambient: '氛围',
  rocknroll: '摇滚乐',
  blues: '蓝调',
  soul: '灵魂',
  disco: '迪斯科',
  edm: 'EDM',
  trap: 'Trap',
  funk: 'Funk',
  latin: '拉丁',
  japanese: '日系',
  korean: '韩系',
  cpop: '华语',
};

const MOOD_LABELS: Record<string, string> = {
  happy: '快乐',
  sad: '伤感',
  romantic: '浪漫',
  energetic: '激情',
  calm: '安静',
  dark: '黑暗',
  hopeful: '励志',
  nostalgic: '怀旧',
  epic: '史诗',
  dreamy: '梦幻',
  angry: '愤怒',
  peaceful: '宁静',
  mysterious: '神秘',
  melancholic: '哀愁',
  joyful: '欢快',
  bittersweet: '苦乐',
  intense: '强烈',
  ethereal: '飘逸',
  groovy: '律动',
  chill: '慵懒',
};

const INSTRUMENT_LABELS: Record<string, string> = {
  piano: '钢琴',
  guitar: '吉他',
  acousticGuitar: '木吉他',
  electricGuitar: '电吉他',
  drums: '鼓点',
  strings: '弦乐',
  synth: '合成器',
  bass: '贝斯',
  fullBand: '乐队',
  orchestral: '交响',
  violin: '小提琴',
  cello: '大提琴',
  flute: '长笛',
  saxophone: '萨克斯',
  trumpet: '小号',
  harp: '竖琴',
  accordion: '手风琴',
  chineseInstruments: '中国乐',
  erhu: '二胡',
  pipa: '琵琶',
  guzheng: '古筝',
};

const SCENE_LABELS: Record<string, string> = {
  morning: '清晨',
  night: '夜晚',
  rain: '雨天',
  driving: '驾车',
  workout: '运动',
  study: '学习',
  party: '派对',
  sleep: '入睡',
  wedding: '婚礼',
  travel: '旅行',
  urban: '城市',
  nature: '自然',
  beach: '海边',
  mountain: '山川',
  cafe: '咖啡馆',
  club: '夜店',
  concert: '演唱会',
  movie: '电影',
  game: '游戏',
};

function OptionGroup({
  title,
  options,
  selected,
  labels,
  onChange,
}: {
  title: string;
  options: string[];
  selected: string;
  labels: Record<string, string>;
  onChange: (value: string) => void;
}) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div
        style={{
          fontSize: 13,
          color: 'var(--color-text-secondary)',
          marginBottom: 10,
          fontWeight: 600,
        }}
      >
        {title}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {options.map((opt) => (
          <button
            key={opt}
            className={`option-card ${selected === opt ? 'selected' : ''}`}
            onClick={() => onChange(selected === opt ? '' : opt)}
          >
            {labels[opt] || opt}
          </button>
        ))}
      </div>
    </div>
  );
}

export function StyleSelector({
  selectedGenre,
  selectedMood,
  selectedInstrument,
  selectedScene,
  onGenreChange,
  onMoodChange,
  onInstrumentChange,
  onSceneChange,
}: StyleSelectorProps) {
  return (
    <div className="card" style={{ padding: 20 }}>
      <OptionGroup
        title="🎵 流派"
        options={GENRE_OPTIONS}
        selected={selectedGenre}
        labels={GENRE_LABELS}
        onChange={onGenreChange}
      />
      <OptionGroup
        title="😊 情绪"
        options={MOOD_OPTIONS}
        selected={selectedMood}
        labels={MOOD_LABELS}
        onChange={onMoodChange}
      />
      <OptionGroup
        title="🎹 乐器"
        options={INSTRUMENT_OPTIONS}
        selected={selectedInstrument}
        labels={INSTRUMENT_LABELS}
        onChange={onInstrumentChange}
      />
      <OptionGroup
        title="🎬 场景"
        options={SCENE_OPTIONS}
        selected={selectedScene}
        labels={SCENE_LABELS}
        onChange={onSceneChange}
      />
    </div>
  );
}
