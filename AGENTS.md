# Design Archive（前端設計風格收藏庫）

## 意圖

- 目的：收藏前端視覺風格、從網站範本拆出來的小元件（按鈕、卡片、導覽、表單）與它們的 Prompt 模板、繪圖 Prompt 與設計資源，把參考作品拆成可重用的設計語言，再用新內容重新設計；指著一個元件說「照這個做」就能溝通。
- Done：`scripts/check --full` 通過；線上四個頁面（`/`、`/components/`、`/prompts/`、`/resources/`）內容正常。
- 不做：帳號、資料庫、跨裝置同步、在網站內呼叫 AI API；不收錄第三方原始截圖。

## 驗收指令

`scripts/check`（型別檢查＋資料與連結測試，每次 commit 由 presubmit 執行）；交付前跑 `scripts/check --full`（加上和部署相同的靜態匯出）。

## 版本

- 模式：同步。這是公開 repo，合併到 `main` 會自動部署上線。
- 公開網站：GitHub Pages，https://christinekao.github.io/frontend-design-library/ 。
- 工作紀錄（`DEVNOTE.md`、`DECISIONS.md`、`BUGS.md`）放專案根目錄，由 `.gitignore` 排除，只留本機。

## 找 X 去哪

| 要找 | 位置 |
|---|---|
| 四個頁面 | `src/app/page.tsx`（風格收藏）、`src/app/components/`（元件 Prompt）、`src/app/prompts/`、`src/app/resources/` |
| 網站顯示的資料 | `src/data/` 的 JSON：`style-entries/STYLE-*.json`、`drawing-prompts/DRAW-*.json`、`resources/RES-*.json`、`components/COMP-*.json`；型別和載入在 `styles.ts`、`illustration-prompts.ts`、`src/app/components/page.tsx` |
| 小元件與 Prompt 模板 | `src/data/components/COMP-*.json`（一個元件一檔）、學習用範本與授權 `src/data/component-sources.json`、每次都要守的要求 `src/data/component-rules.json`、預覽 `src/components/component-previews/`、填空與複製的邏輯 `src/lib/component-prompt.mjs`；`liked` 只在擁有者親口說喜歡時改成 `true`（同時把 `status` 改成 `confirmed`），不要替擁有者挑 |
| 給 AI 工具讀的風格說明 | `styles/`：從 `styles/index.json` 找風格，用法見 `styles/choose-style.md` |
| 網站圖片 | `public/assets/`，來源說明在 `README.md` |
| 架構、資料格式、怎麼新增一筆 | `docs/dev/ARCHITECTURE.md`（`docs/dev/` 只在本機） |
| 啟動、部署、回滾、故障排除 | `docs/dev/OPERATIONS.md`（`docs/dev/` 只在本機） |
| 這次和上次在做什麼、現況 | `DEVNOTE.md` |
| 決策與待決策 | `DECISIONS.md` |
| bug | `BUGS.md`（出現第一個才建） |
| 機密 | 無 |

## 限制

- 需要 Node.js 22（`node -v`）。
- 內容一律當成公開：私人專案名稱、個人脈絡、第三方截圖留在 repo 外。
- `src/data/drawing-prompts/` 的位置固定：線上頁面連到 GitHub 上的這個路徑。
- `localStorage` 的 key 改名會讓使用者已存的收藏消失；要改先問使用者。
- 沒查證的來源、色票、尺寸標明「未驗證」或「推論」。
- 技術棧偏離預設的原因：D-001。
