# 操作 — Design Archive

## 啟動

需要 Node.js 22。

```bash
npm ci
npm run dev
```

開 http://localhost:3000 。

## 部署

| 項目 | 內容 |
|---|---|
| 平台 | GitHub Pages，專案 `christinekao/frontend-design-library` |
| 網址 | https://christinekao.github.io/frontend-design-library/ （沒有自訂網域） |
| 觸發 | 合併到 `main` 自動跑 `deploy-pages.yml`；也可以在 Actions 手動執行 |
| 建置與輸出 | `npm run build`，輸出到 `out/` |
| 環境變數 | `DEPLOY_GITHUB_PAGES=true` 時網址前面加上 repo 名稱；沒有密鑰 |
| 只存在 GitHub 後台的設定 | Settings → Pages 的 Source 是「GitHub Actions」 |

### 上線後確認

部署 workflow 的最後一步會確認四個頁面都回應 200。再用瀏覽器打開四個頁面，確認內容與圖片正常。

```bash
gh run list --workflow deploy-pages.yml --branch main --limit 1
```

### 回滾

用 PR 還原出問題的 commit，合併後自動重新部署：

```bash
git fetch origin
git switch -c fix/revert-<主題> origin/main
git revert <commit>
```

## 故障排除

| 症狀 | 先看 |
|---|---|
| 線上頁面沒有樣式，或資源 404 | 建置時有沒有設 `DEPLOY_GITHUB_PAGES=true`；repo 改名後網址前綴也會變 |
| Prompt 圖片在本機是舊的 | JSON 寫的是線上網址，新圖片要部署後才看得到 |
| 收藏不見了 | 收藏存在瀏覽器裡，換網域、換瀏覽器或清除網站資料就看不到；用先前匯出的 JSON 匯入 |
| 網頁提示儲存空間不足 | 先匯出 JSON 備份，再減少圖片 |
