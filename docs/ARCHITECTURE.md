# 架構 — Design Archive

純靜態網站：Next.js（App Router）在建置時匯出成 HTML，放上 GitHub Pages。沒有伺服器、資料庫或外部 API。部署細節見 [OPERATIONS.md](OPERATIONS.md)。

## 元件

| 頁面 | 程式 | 資料來源 |
|---|---|---|
| `/` 風格收藏、元件展示板、變體實驗室 | `src/app/page.tsx`、`src/components/style001/` | `src/data/styles.ts`、`src/data/style001-variants.ts`、localStorage |
| `/prompts/` 繪圖 Prompt | `src/app/prompts/page.tsx`、`src/components/illustrations/` | `src/data/illustration-prompts.ts`（DRAW-001～003 寫在裡面，004 起讀 `drawing-prompts/*.json`）、localStorage |
| `/resources/` 設計資源 | `src/app/resources/page.tsx` | `src/data/resources/RES-*.json` |

`styles/` 不是網站的一部分：它是給 AI 工具讀的風格說明，網站程式不讀。

## 資料流

1. 建置時，`src/data/` 的資料編進頁面。
2. 使用者在網頁新增的內容只存在該瀏覽器的 localStorage，可以匯出、匯入 JSON；不同網域之間不共用。
3. 變體實驗室只產生 Prompt 文字供複製或下載，不呼叫 AI。三個變體是事先寫好的範例。

## 資料

| 資料 | 格式 |
|---|---|
| 風格 | `src/data/styles.ts` 的 `StyleEntry`；ID `STYLE-001` 起 |
| 繪圖 Prompt | `src/data/illustration-prompts.ts` 的 `IllustrationPromptEntry`；ID `DRAW-001` 起；`provenance` 記錄 Prompt 與圖片來源 |
| 設計資源 | `src/app/resources/page.tsx` 的型別；ID `RES-001` 起 |
| 風格索引（給 AI） | `styles/index.json`；路徑從 repo 根目錄算起 |

| localStorage key | 內容 |
|---|---|
| `design-archive-local-v1` | 使用者新增的風格 |
| `design-archive-reference-images-v1` | STYLE-001 的私人參考圖，最多 10 張 |
| `design-archive-illustration-prompts-v1` | 使用者新增的 Prompt |

## 新增一筆

| 種類 | 步驟 |
|---|---|
| 繪圖 Prompt | 新增 `drawing-prompts/DRAW-xxx.json`，在 `illustration-prompts.ts` 載入；圖片放 `public/assets/`，JSON 寫完整線上網址並填 `provenance` |
| 設計資源 | 新增 `resources/RES-xxx.json`，在 `src/app/resources/page.tsx` 載入 |
| 風格 | 在 `styles.ts` 新增一筆；新增 `styles/STYLE-xxx/`，並登記到 `styles/index.json` |

`npm test` 會檢查 ID、載入與使用、圖片、風格清單與索引路徑是否一致。

**上架新的繪圖 Prompt 前先處理編號衝突**：訪客自訂的 Prompt 從「目前最大編號＋1」開始編號，和之後上架的精選 Prompt 會撞號；撞號時 `src/app/prompts/page.tsx` 會把訪客本機的那一筆濾掉並存回 `localStorage`，資料就消失。
