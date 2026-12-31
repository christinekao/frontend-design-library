# Design Archive

收藏前端視覺風格、繪圖 Prompt 與設計資源的靜態網站，介面使用繁體中文。

**網站**：https://christinekao.github.io/frontend-design-library/

## 功能

- 風格收藏：搜尋、篩選，以及新增、編輯自己的收藏
- STYLE-001：視覺規則、色票，並標明哪些是觀察、哪些是推論
- 元件展示板與三組替換內容的變體範例
- 自訂主題後複製或下載 AI Prompt（網站本身不呼叫 AI）
- 元件 Prompt：從網站範本拆出來的小元件（按鈕、卡片、導覽、表單），每個有即時預覽和一段可以直接複製給 AI 的 Prompt 模板；可以先在頁面上填空再複製，也可以按愛心標出喜歡的，再複製給 AI、請 Claude 存進 repo，或用連結帶到其他裝置
- 繪圖 Prompt 與設計資源收藏

自己新增的內容只存在目前的瀏覽器，不會上傳，也不會跨裝置同步；要備份或搬移請匯出 JSON。

## 本機執行

需要 Node.js 22。

```bash
npm ci
npm run dev
```

部署與故障排除見 [docs/OPERATIONS.md](docs/OPERATIONS.md)，架構與資料格式見 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)。

## 給 AI 工具使用

從 [styles/choose-style.md](styles/choose-style.md) 開始，它會用 [styles/index.json](styles/index.json) 找到適合的風格說明。

要照某個喜歡的元件做，讀 `src/data/components/COMP-*.json` 的 `promptTemplate`，並遵守 `src/data/component-rules.json`。

## 圖片與內容來源

| 內容 | 來源 |
|---|---|
| `public/assets/DRAW-004`～`006` 的圖片 | 依該筆 Prompt 用 AI 生成的範例，不是第三方作品；各筆來源記在 `src/data/drawing-prompts/*.json` 的 `provenance` |
| DRAW-006 的 Prompt | 原文含署名「prompt by @p2nda」，原樣保留；作者身分未驗證 |
| STYLE-001 的分析 | 整理自第三方作品的截圖，著作權屬原作者。本 repo 不收錄原始截圖；來源網址是從截圖辨識出來的，未驗證，也不代表原作者授權或背書 |
| 元件與示意插畫 | 本專案用 HTML、CSS、SVG 重新繪製 |
| 元件 Prompt 頁的 COMP-001～008 | 設計參考 [HTML5 UP](https://html5up.net) 的 Phantom、Dimension、Story、Massively、Editorial 範本，以 [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) 授權；預覽是本專案自己寫的，沒有使用範本的原始碼或圖片 |
| 元件 Prompt 頁的 COMP-009～011 | 參考 [neobrutalism.dev](https://neobrutalism.dev/) 與 [DoodleCSS](https://github.com/chr15m/doodlecss)（皆為 MIT）；沒有使用它們的程式碼 |

本 repo 沒有附授權條款；要重用內容請先詢問。
