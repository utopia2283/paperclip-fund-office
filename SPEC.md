# Paperclip Fund Office — 像素風格 AI 基金公司可視化

## 1. Concept & Vision

**願景**：將看不見的 AI 基金分析系統，變成一個有溫度的像素風格辦公室。客戶走進這裡，能「看到」分析師們在忙碌地為他們工作——看數據、開會、選股、發報告。每一個像素人物都是一個 AI Agent，代表系統的一個功能模組。

**參考風格**：`agentsroom.dev` 的像素敘事 + 90s 復古辦公室美學

**核心情感**：專業、高效、可靠，但又有一絲幽默和人情味

---

## 2. Design Language

### 色彩系統
```css
:root {
  /* 主色調 — 金融專業感 */
  --color-bg-dark: #1a1a2e;        /* 深夜辦公室背景 */
  --color-bg-medium: #16213e;       /* 中層牆面 */
  --color-bg-light: #0f3460;        /* 淺層裝飾 */

  /* 螢幕 / 數據高亮 */
  --color-screen-glow: #00ff88;     /* 數據綠光 */
  --color-warning: #ff6b6b;        /* 警示紅 */
  --color-gold: #ffd93d;            /* 財富金 */

  /* UI 強調色 */
  --color-accent-blue: #4fc3f7;    /* 冷色調強調 */
  --color-accent-warm: #ffab40;    /* 暖色調強調 */

  /* 像素風格 */
  --pixel-size: 4px;                /* 基礎像素單位 */
  --pixel-border: 2px solid #000;
  --pixel-shadow: 4px 4px 0 #000;
}
```

### 字體
- **標題**：Press Start 2P (像素字體) — Google Fonts
- **內文/數據**：VT323 (終端風格) — Google Fonts
- **備用**：monospace

### 動效哲學
- **像素人物**：8-directional walk cycle，每 200ms 換幀
- **尋路算法**：A* 尋路，避開障礙物（桌子、書櫃）
- **場景過渡**：淡入淡出（opacity 0→1, 800ms ease-in-out）
- **數據更新**：數字翻牌效果（flip counter animation）
- **NPC 情緒**：表情泡泡 💭 💡 📊 隨機出現

### 視覺元素
- 16x16 或 32x32 像素人物精靈（人物 + 4方向 + 行走動畫）
- 等距投影（Isometric）或 45° 俯視圖
- 辦公室場景：開放式辦公區、會議室、數據牆、郵件收發區

---

## 3. Layout & Structure

### 整體佈局
```
┌────────────────────────────────────────────────────────────┐
│  🏢 PAPERCLIP FUND OFFICE          [狀態面板] [設定]       │
├────────────────────────────────────────────────────────────┤
│                                                            │
│    ┌─────────────────────────────────────────────────┐      │
│    │                                                 │      │
│    │           像素辦公室 3D 視角                    │      │
│    │                                                 │      │
│    │   [分析區]        [主管區]        [數據牆]     │      │
│    │    📊📈          👔📋            📺📺📺       │      │
│    │                                                 │      │
│    │   [選股區]        [會議區]        [郵件區]     │      │
│    │    📋            👥📊            📬📭📤       │      │
│    │                                                 │      │
│    │        🧑‍💻  ← 行走中的 AI Agent               │      │
│    │                                                 │      │
│    └─────────────────────────────────────────────────┘      │
│                                                            │
├────────────────────────────────────────────────────────────┤
│  📊 即時狀態                                               │
│  ├─ 分析模組：運行中 (上次更新: 3分鐘前)                    │
│  ├─ 暗黑選股：發現 3 個機會 (信心度 > 85%)                  │
│  ├─ 決策佇列：2 個待處理                                   │
│  ├─ 客戶推送：已發送 12 份報告                             │
│  └─ 回測系統：勝率 67.3% | 夏普比率 1.42                   │
└────────────────────────────────────────────────────────────┘
```

### 響應式策略
- **桌面 (>1200px)**：完整 3D 視角 + 右側面板
- **平板 (768-1200px)**：壓縮視角 + 底部面板
- **手機 (<768px)**：純 2D 俯視圖 + 底部滑動面板

---

## 4. Features & Interactions

### 4.1 AI Agent 人物系統

| Agent | 角色 | 工作區 | 動畫 |
|-------|------|--------|------|
| **Analyzer** | 市場分析師 | 左上分析區 | 看螢幕、敲鍵盤 |
| **Selector** | 暗黑選股師 | 下方選股區 | 翻閱檔案、畫圖 |
| **Strategist** | 決策顧問 | 中央會議區 | 思考 💭、指點 |
| **Notifier** | 客戶服務 | 右側郵件區 | 取信、發送信件 |
| **Backtester** | 回測工程師 | 左下實驗室 | 跑數據、對答案 |

### 4.2 即時數據饋送

```
每 30 秒從 paperclip.ing API 獲取最新狀態：
- 分析進度條
- 選股信心分數
- 決策推薦
- 客戶推送狀態
- 回測績效指標
```

### 4.3 點擊互動

| 點擊目標 | 觸發動作 |
|----------|----------|
| Agent 人物 | 彈出該 Agent 的工作詳情面板 |
| 工作區域 | 聚焦該模組的即時數據 |
| 螢幕牆 | 顯示數據儀表板覆蓋層 |
| 郵件區 | 展開最近的推送歷史 |

### 4.4 系統狀態指示

- **忙碌中**：綠色脈衝光環
- **等待中**：淺藍色靜止光環
- **異常**：紅色警示閃爍
- **完成**：金色星星 ✨

---

## 5. Component Inventory

### 5.1 PixelOffice (主畫布)
- HTML Canvas 或 React-Three-Fiber 實現
- 包含：牆面、地板、家具、裝飾品
- **狀態**：default, loading, error

### 5.2 PixelCharacter (像素人物)
- 16x16 精靈圖（4方向 × 4幀行走動畫）
- 攜帶狀態光環 + 情緒泡泡
- **狀態**：idle, walking, working, thinking

### 5.3 WorkStation (工作站)
- 桌子 + 螢幕 + 椅子
- 每個工作站有工作狀態指示燈
- **狀態**：empty, occupied, busy, completed

### 5.4 DataPanel (數據面板)
- 右側/底部滑出面板
- 顯示即時 KPI 和圖表
- **狀態**：collapsed, expanded, loading

### 5.5 StatusCard (狀態卡片)
- 模組狀態摘要
- 進度條 + 數值顯示
- **狀態**：normal, warning, critical, success

### 5.6 ToastNotification (通知提示)
- 右上角彈出通知
- 新股發現、推送成功、回測完成等
- **狀態**：entering, visible, exiting

---

## 6. Technical Approach

### 前端技術棧
```
Framework:     Next.js 14 (App Router)
UI Library:    React 18 + Framer Motion
3D/Pixel:      HTML Canvas / PixiJS 或 React-Three-Fiber
State:        Zustand (輕量級全局狀態)
Styling:       CSS Modules + CSS Variables
Font:          Google Fonts (Press Start 2P, VT323)
Animation:     Framer Motion + requestAnimationFrame
```

### 資料流
```
paperclip.ing API
      ↓
WebSocket / Polling (30s interval)
      ↓
Zustand Store (agents, stations, kpis)
      ↓
React Components (reactive render)
      ↓
Canvas / DOM (pixel rendering)
```

### 像素渲染方案
1. **純 Canvas**：自己畫 pixel art，高性能但工作量大
2. **PixiJS**：專為互動遊戲設計，支援精靈圖動畫
3. **React-Three-Fiber + 低多邊形**：3D 方案，較耗效能

**首選**：PixiJS — 成熟、輕量、支援精靈圖動畫

### API 端點規劃
```
GET  /api/status          → 各模組狀態
GET  /api/agents         → Agent 列表和位置
GET  /api/stations       → 工作站狀態
GET  /api/kpis           → 即時 KPI 數據
WS   /ws/live            → 即時更新流
```

### 專案結構
```
paperclip-fund-office/
├── src/
│   ├── app/
│   │   ├── page.tsx           # 主頁
│   │   ├── layout.tsx         # 佈局
│   │   └── api/               # API routes
│   ├── components/
│   │   ├── PixelOffice/       # 辦公室場景
│   │   ├── PixelCharacter/    # 像素人物
│   │   ├── WorkStation/       # 工作站
│   │   ├── DataPanel/         # 數據面板
│   │   └── ui/                # 通用 UI 元件
│   ├── stores/
│   │   └── officeStore.ts     # Zustand store
│   ├── hooks/
│   │   ├── usePixelRenderer.ts
│   │   ├── useAgentAI.ts      # Agent 尋路邏輯
│   │   └── useApiSync.ts      # API 同步
│   ├── lib/
│   │   ├── pathfinding.ts     # A* 尋路算法
│   │   └── spriteSheet.ts     # 精靈圖管理
│   └── styles/
│       ├── globals.css
│       └── variables.css
├── public/
│   ├── sprites/               # 像素精靈圖
│   └── audio/                 # 環境音效（可選）
└── package.json
```

---

## 7. Implementation Phases

### Phase 1：基礎框架 ✅
- [x] SPEC.md 規劃
- [ ] Next.js 專案初始化
- [ ] CSS 變數和字體設定
- [ ] 基礎佈局搭建

### Phase 2：像素場景 🎮
- [ ] Canvas/PixiJS 初始化
- [ ] 辦公室靜態場景渲染
- [ ] 家具和背景繪製
- [ ] 基礎光照和陰影

### Phase 3：人物系統 🧑‍💻
- [ ] 像素人物精靈圖設計/下載
- [ ] 行走動畫實現
- [ ] A* 尋路演算法
- [ ] Agent 狀態機

### Phase 4：互動功能 🔥
- [ ] 點擊檢測和詳情面板
- [ ] 數據面板滑入動畫
- [ ] 狀態卡片更新
- [ ] 通知系統

### Phase 5：資料整合 📊
- [ ] API 端點開發
- [ ] WebSocket 即時更新
- [ ] KPI 圖表渲染
- [ ] 回測數據視覺化

### Phase 6：優化和部署 🚀
- [ ] 性能優化（幀率、精靈圖優化）
- [ ] 響應式適配
- [ ] SEO 和元數據
- [ ] 部署到 Vercel/Netlify

---

## 8. Data Models

### Agent
```typescript
interface Agent {
  id: string;
  name: string;           // "Analyzer", "Selector", etc.
  role: string;          // 角色描述
  position: { x: number; y: number };
  targetPosition: { x: number; y: number };
  state: 'idle' | 'walking' | 'working' | 'thinking';
  currentTask: string;
  emotion: 'neutral' | 'thinking' | 'happy' | 'alert';
  workstation: string;    // 所在工作站 ID
}
```

### WorkStation
```typescript
interface WorkStation {
  id: string;
  type: 'analysis' | 'selection' | 'strategy' | 'notification' | 'backtesting';
  position: { x: number; y: number };
  status: 'empty' | 'occupied' | 'busy' | 'completed';
  currentAgent: string | null;
  data: {
    progress?: number;      // 0-100
    confidence?: number;    // 信心度
    pending?: number;       // 待處理數量
    lastUpdate?: Date;
  };
}
```

### KPI
```typescript
interface KPI {
  module: string;
  label: string;
  value: number | string;
  unit?: string;
  trend?: 'up' | 'down' | 'stable';
  status: 'normal' | 'warning' | 'critical' | 'success';
  lastUpdate: Date;
}
```
