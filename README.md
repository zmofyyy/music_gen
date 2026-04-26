# 🎵 AI 音乐生成器

基于 MiniMax API 的 AI 音乐生成工具，支持选择流派、情绪、乐器和场景，自动生成专业的提示词来引导模型创作音乐。

## 技术栈

| 层 | 技术 |
|---|---|
| 前端 | React 18 + TypeScript + Vite + Tailwind CSS v4 |
| 后端 | Node.js + Express + TypeScript |
| AI | MiniMax Music Generation API (music-2.6) |

## 项目结构

```
music_ui/
├── client/                    # 前端 (端口 5173)
│   ├── src/
│   │   ├── components/       # UI 组件
│   │   │   ├── StyleSelector.tsx    # 流派/情绪/乐器/场景选择
│   │   │   ├── LyricInput.tsx       # 歌词输入
│   │   │   ├── MusicPlayer.tsx      # 音频播放器
│   │   │   ├── GenerateButton.tsx   # 生成按钮
│   │   │   └── PromptPreview.tsx    # Prompt 预览
│   │   ├── lib/
│   │   │   ├── promptOptimizer.ts   # 提示词优化引擎 ★ 核心
│   │   │   ├── api.ts               # 后端 API 调用
│   │   │   └── constants.ts         # 风格标签映射
│   │   ├── hooks/
│   │   │   ├── useMusicGenerate.ts  # 音乐生成流程
│   │   │   └── useAudioPlayer.ts    # 音频播放控制
│   │   ├── types/
│   │   │   └── index.ts             # TypeScript 类型
│   │   └── App.tsx                  # 主应用
│   └── vite.config.ts
├── server/                   # 后端 (端口 3001)
│   ├── src/
│   │   ├── routes/
│   │   │   └── music.ts             # /api/music 路由
│   │   ├── services/
│   │   │   └── minimax.ts           # MiniMax API 封装
│   │   ├── middleware/
│   │   │   ├── rateLimiter.ts       # 限流 (5次/分钟)
│   │   │   └── errorHandler.ts      # 统一错误处理
│   │   └── index.ts                 # Express 入口
│   └── .env.example
├── package.json              # Workspace 配置
└── README.md
```

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

```bash
cp server/.env.example server/.env
```

编辑 `server/.env`，填入你的 MiniMax API Key：

```env
MINIMAX_API_KEY=your_api_key_here
MINIMAX_BASE_URL=https://api.minimaxi.com
PORT=3001
```

### 3. 启动开发服务器

```bash
npm run dev
```

- 前端: http://localhost:5173
- 后端: http://localhost:3001

## 使用说明

### 提示词优化引擎

MiniMax 的 prompt 格式是**中文逗号分隔标签**（如 `流行音乐,忧郁,钢琴,咖啡馆,高质量,专业制作,清晰`），本工具将你在 UI 上的离散选择自动转换为这种格式：

| UI 选择 | 映射结果 |
|---|---|
| 流派 → 民谣 | `民谣` |
| 情绪 → 忧郁 | `忧郁,伤感,孤独` |
| 乐器 → 钢琴 | `钢琴` |
| 场景 → 咖啡馆 | `下雨,咖啡馆` |
| 质量增强 | `高质量,专业制作,清晰` |

### 歌词结构化

输入歌词时支持以下结构标签：`[Verse]`、`[Pre Chorus]`、`[Chorus]`、`[Bridge]` 等。工具会自动解析和规范化歌词格式。

### 纯音乐模式

勾选"纯音乐"后，歌词变为可选，prompt 必填，音乐生成将不包含人声。

## API 端点

### 生成音乐

```
POST /api/music/generate
Content-Type: application/json

{
  "prompt": "民谣,忧郁,钢琴,下雨,咖啡馆,高质量,专业制作,清晰",
  "lyrics": "[Verse]\n歌词...",
  "isInstrumental": false,
  "audioSetting": {
    "sample_rate": 44100,
    "bitrate": 256000,
    "format": "mp3"
  }
}
```

响应：

```json
{
  "success": true,
  "data": {
    "audioUrl": "https://...",
    "duration": 25364,
    "sampleRate": 44100,
    "format": "mp3"
  }
}
```

## 错误码

| 状态码 | 说明 |
|---|---|
| 1002 | 请求过于频繁 |
| 1004 | API Key 无效 |
| 1008 | 账户余额不足 |
| 1026 | 内容涉及敏感信息 |
| 2013 | 参数格式错误 |

## 生产部署

### 构建

```bash
npm run build
```

### 环境变量

确保生产环境设置了 `MINIMAX_API_KEY`，不要将 `.env` 提交到版本控制。

### 限流

后端默认限流：每 IP 每分钟 5 次生成请求。
