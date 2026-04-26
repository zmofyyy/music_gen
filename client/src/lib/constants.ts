export const GENRE_TAGS: Record<string, string> = {
  pop: '流行音乐',
  rock: '摇滚',
  folk: '民谣',
  electronic: '电子音乐',
  hiphop: '嘻哈',
  rnb: '节奏布鲁斯',
  jazz: '爵士',
  classical: '古典音乐',
  chinese: '国风',
  ballad: '抒情',
  punk: '朋克',
  metal: '金属',
  country: '乡村',
  reggae: '雷鬼',
  indie: '独立音乐',
  ambient: '氛围音乐',
  rocknroll: '摇滚乐',
  blues: '蓝调',
  soul: '灵魂乐',
  disco: '迪斯科',
  edm: '电子舞曲',
  trap: '陷阱音乐',
  funk: '放克',
  latin: '拉丁音乐',
  japanese: '日系',
  korean: '韩系',
  cpop: '华语流行',
};

export const MOOD_TAGS: Record<string, string> = {
  happy: '快乐,活力,阳光',
  sad: '忧郁,伤感,孤独',
  romantic: '浪漫,甜蜜,温柔',
  energetic: '激情,热血,力量',
  calm: '安静,放松,平和',
  dark: '黑暗,压抑,阴郁',
  hopeful: '希望,励志,鼓舞',
  nostalgic: '怀旧,思念,回忆',
  epic: '史诗,宏大,壮丽',
  dreamy: '梦幻,空灵,缥缈',
  angry: '愤怒,狂躁',
  peaceful: '宁静,安详',
  mysterious: '神秘,诡异',
  melancholic: '忧郁,哀愁',
  joyful: '欢快,愉悦',
  bittersweet: '苦乐参半',
  intense: '强烈,激烈',
  ethereal: '飘逸,超然',
  groovy: '律动,时髦',
  chill: '慵懒,闲适',
};

export const INSTRUMENT_TAGS: Record<string, string> = {
  piano: '钢琴',
  guitar: '吉他',
  acousticGuitar: '木吉他',
  electricGuitar: '电吉他',
  drums: '鼓点',
  strings: '弦乐',
  synth: '合成器',
  bass: '贝斯',
  fullBand: '乐队',
  orchestral: '交响乐团',
  violin: '小提琴',
  cello: '大提琴',
  flute: '长笛',
  saxophone: '萨克斯',
  trumpet: '小号',
  harp: '竖琴',
  accordion: '手风琴',
  chineseInstruments: '中国乐器',
  erhu: '二胡',
  pipa: '琵琶',
  guzheng: '古筝',
};

export const SCENE_TAGS: Record<string, string> = {
  morning: '清晨,阳光',
  night: '夜晚,星空',
  rain: '下雨,咖啡馆',
  driving: '驾车,公路',
  workout: '运动,健身房',
  study: '学习,专注',
  party: '派对,狂欢',
  sleep: '入睡,摇篮曲',
  wedding: '婚礼,浪漫',
  travel: '旅行,冒险',
 思念: '思念,回忆',
  urban: '城市,街头',
  nature: '自然,户外',
  beach: '海边,沙滩',
  mountain: '山川,旷野',
  cafe: '咖啡馆,悠闲',
  club: '夜店,舞池',
  concert: '演唱会,现场',
  movie: '电影,配乐',
  game: '游戏,配乐',
};

export const VOCAL_TAGS: Record<string, string> = {
  male: '男声',
  female: '女声',
  choir: '合唱',
  duet: '二重唱',
  spoken: '说唱',
  whispered: '低语',
  falsetto: '假声',
  noVocal: '纯音乐',
};

export const QUALITY_TAGS = '高质量,专业制作,清晰';
export const MAX_PROMPT_LENGTH = 2000;

export const GENRE_OPTIONS = Object.keys(GENRE_TAGS);
export const MOOD_OPTIONS = Object.keys(MOOD_TAGS);
export const INSTRUMENT_OPTIONS = Object.keys(INSTRUMENT_TAGS);
export const SCENE_OPTIONS = Object.keys(SCENE_TAGS);
export const VOCAL_OPTIONS = Object.keys(VOCAL_TAGS);
