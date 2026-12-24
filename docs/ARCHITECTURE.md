# 架構 — Design Archive

純靜態網站：Next.js（App Router）在建置時匯出成 HTML，放上 GitHub Pages。沒有伺服器、資料庫或外部 API。部署細節見 [OPERATIONS.md](OPERATIONS.md)。

## 元件

| 頁面 | 程式 | 資料來源 |
|---|---|---|
| `/` 風格收藏、元件展示板、變體實驗室 | `src/app/page.tsx`、`src/components/style001/` | `src/data/style-entries/STYLE-*.json`（由 `styles.ts` 載入）、`src/data/style001-variants.ts`、localStorage |
| `/prompts/` 繪圖 Prompt | `src/app/prompts/page.tsx`、`src/components/illustrations/` | `src/data/drawing-prompts/DRAW-*.json`（由 `illustration-prompts.ts` 載入）、localStorage |
| `/resources/` 設計資源 | `src/app/resources/page.tsx` | `src/data/resources/RES-*.json` |

`styles/` 不是網站的一部分：它是給 AI 工具讀的風格說明，網站程式不讀。

## 資料流

1. 建置時，`src/data/` 的資料編進頁面。
2. 使用者在網頁新增的內容只存在該瀏覽器的 localStorage，可以匯出、匯入 JSON；不同網域之間不共用。
3. 變體實驗室只產生 Prompt 文字供複製或下載，不呼叫 AI。三個變體是事先寫好的範例。

## 資料

| 資料 | 格式 |
|---|---|
| 風格 | `src/data/style-entries/STYLE-xxx.json`，格式是 `styles.ts` 的 `StyleEntry`（`origin` 由程式補上）；精選 ID `STYLE-001` 起 |
| 繪圖 Prompt | `src/data/drawing-prompts/DRAW-xxx.json`，格式是 `illustration-prompts.ts` 的 `IllustrationPromptEntry`；精選 ID `DRAW-001` 起；`provenance` 記錄 Prompt 與圖片來源；DRAW-001～003 用本站自繪的 SVG 預覽（`preview` 不是 `uploaded`），沒有圖片檔 |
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
| 風格 | 新增 `style-entries/STYLE-xxx.json`，在 `styles.ts` 載入並放進 `curatedStyles`；新增 `styles/STYLE-xxx/`，並登記到 `styles/index.json` |

`npm test` 會檢查 ID、載入與使用、圖片、風格清單與索引路徑是否一致。

**編號分兩段**（`src/data/personal-ids.ts`）：精選資料用 1～10000 號，訪客自訂的 Prompt 與風格從 10001 號開始，上架新的精選資料不會和訪客資料相撞。

- 舊版存下的自訂編號（例如 `DRAW-007`）在載入或匯入時加 10000，變成 `DRAW-10007`；換過去若和同一批的另一筆撞號，改用下一個空號，兩筆都保留。
- 匯入的資料和本機已有的同編號時，以匯入的為準（還原備份）。
- `/prompts/#DRAW-xxx` 先找精選；沒有這筆精選時，才找換號後的自訂資料。
