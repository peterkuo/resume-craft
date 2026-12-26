# resume-craft 專案交接

## 目標與使用情境
**Resume Craft（履歷工坊）** — 純淨離線 ATS 履歷產生器（`v002 · Beta`）。針對求職者與自由工作者，以 80/20 極簡核心打破商業履歷站「填完才鎖下載、加蓋浮水印」的暗黑模式。偏電腦與實體鍵盤（雙欄即時編輯與 A4 預覽），同時完整支援手機（`390×844` 底部拇指分頁切換編輯與 A4 預覽）。

## 使用者已確認的偏好、專案例外及原因
- 使用者當次明確全權授權：完成從零建置、實作、自動化驗收、本機 Git 提交、建立/推送公開 GitHub 儲存庫 `peterkuo/resume-craft`、啟用 GitHub Pages、同步 Local 清單與公開清單 `webApps`，並標記為 `v001 · Beta` 試作首發。
- **Beta 標記與語系例外**：`version.js` 保持純數字 `v001`；頁首低調顯示 `v001 · Beta by TaiOne`；公開清單同步加掛 `data-beta`。`v001 · Beta` 完整翻譯繁體中文（台灣）與英文（含兩套範例履歷）；其餘 16 語系保留共用外殼／說明／歷史版本原生翻譯，編輯器內文暫回退英文，轉正前再補齊。
- **R053 分享按鈕歸類**：屬「成果／生成器型」工具，主頁頁首配置「分享」按鈕，僅分享工具乾淨網址（嚴禁夾帶履歷個資）。
- **捷徑與多份安裝評估**：不適用 Siri 捷徑或 URL 參數帶入履歷（避免個資進入瀏覽歷史或剪貼簿）。

## 檔案分工、資料保存、版本與快取機制
- `index.html`、`style.css`、`app.js`：主介面、三套 ATS A4 模板（極簡經典 / 現代雙欄 / 科技精練）、4 強調色、3 間距密度、即時 A4 單頁適配表、`@media print` + `@page { size: A4; margin: 0; }`、拖曳與 `↑/↓` 排序、復原 Toast、JSON 匯出／匯入、錯誤逃生列。
- `locales.js`：18 語系外殼與說明；`zh-TW` / `en` 全量翻譯。
- `version.js`：`const RELEASE = 'v002';`（純數字版本來源）。
- `sw.js` / `site.js` / `download.js` / `versions.js` / `history/index.json`：沿用 `webapp-kit` 標準快取隔離、手動更新、GoatCounter（`/resume-craft/`）、離線下載與歷史版本架構。
- 本機資料鍵：`resume-craft.state.v1`（`schemaVersion: 1`）、`resume-craft.language`、`resume-craft.skipPrintTip`（全程包 `try/catch` 安全讀寫）。

## 單檔離線版產生與驗收、授權和素材來源
- `tools/prepare-preview.mjs` 產生 `offline.html`（無 `href=`/`src=`/`fetch(`/`location.reload`，內嵌完整 MIT LICENSE），`node --test tools/verify.mjs` **18/18 通過**。
- 所有程式、樣式、圖示（`tools/icons.mjs` 純 Node 繪製 PNG）、範例資料（虛構人物「林雨婷 / Lin Yu-Ting」）均為自創 MIT 授權，零外部 CDN 與字型依賴。詳見 `docs/RIGHTS.md`。

## 本次更新的通用偏好與範本同步狀態
- 2026-12-25：以 `webapp-kit` 最新範本建立，含 `.webapp-kit` 基準與 `docs/WEBAPP-RULES.md` 快照。
- `tools/directory-names.json` 已填妥 18 語系當地顯示名稱。
- 依專案實作調整 `tools/verify.mjs` 之更新保護測試（由範例 `count` 改為真實 `isEditingActive()`），未放寬任何檢查條件。

## 共用 webApps.html 與 GitHub 公開 webApps 目錄各自的登記及驗收狀態
- **GitHub 公開清單 `webApps`**：已新增為第 69 款（`app68` / `summary68`，`writingTools` 分類，`data-version-file data-beta`），並透過 `node tools/build-showcase.mjs` 產出中英展示頁與 SVG 卡片（`36/36 verify PASS`）。提交 `93a4a2d` + 發布提交 `78b11be`（`v130`），GitHub Pages 部署 `8835893414` 狀態 **`success`**（`https://peterkuo.github.io/webApps/`）。
- **R044 主站 Sitemap 同步**：`sitemap-sync.mjs` 因本機 DNS 目前將 `peterkuo.github.io` 解析為 `202.39.62.156`（連線逾時）而回報 `state: "pending"`（`check-or-dispatch-failed`）；待網路／DNS 恢復後可重跑 `node tools/publish.mjs`（於乾淨 `webApps` `main`）或由 `pagesHome` 每日排程自動補漏。
- **Local 清單（`catalog.local`）**：已確認原 `@catalog` 鎖 #930（`node 40676`）進程已結束且 4417 埠未監聽，依 `LOCKING.md` 以 `lock.mjs recover` 復原後完成 `node tools/catalog.mjs --add resume-craft "履歷工坊"` 登記。因目前 4417 服務未啟動且本機 DNS 連 `peterkuo.github.io` 逾時，本次未啟動常駐 `--refresh` 服務，避免再次產生逾時殘留程序。

## 本機預覽、測試、建置及發布指令
```sh
node tools/icons.mjs            # 重產 icons/app-*.png
node tools/prepare-preview.mjs  # 準備版號並建置 offline.html
node --test tools/verify.mjs    # 執行 18 項靜態與離線隔離驗證
node tools/preview.mjs          # 啟動本機預覽 (http://127.0.0.1:4173)
node tools/publish.mjs          # 乾淨 main 發布
```

## GitHub 儲存庫、分支、Pages 來源、正式網址
- 儲存庫：`https://github.com/peterkuo/resume-craft`（公開，分支 `main`）
- 首發提交：`344ef8ba121c17154ee919330b2c57829222c244`（`v001 · Beta`）
- Pages 來源：`main` 分支根目錄 `/`（`https_enforced: true`）
- Pages 部署：`8835858235`（`status: "built"`, `state: "success"`，2026-12-25）
- 正式網址：`https://peterkuo.github.io/resume-craft/`

## 如何查核線上版本與本機待發布內容
- `git rev-parse HEAD` 與 `git ls-remote origin refs/heads/main` 比對雜湊。
- 查驗 `https://peterkuo.github.io/resume-craft/version.js` 與首頁 `v001 · Beta by TaiOne`。
- **本次環境註記**：本機 DNS 將 `peterkuo.github.io` 解析至 `202.39.62.156` 導致直接 HTTPS `fetch` 逾時；正式站與 `webApps` 上線狀態係透過 GitHub Pages REST API 部署紀錄驗證（皆為 `built` / `success`）。

## 統計、搜尋驗證及索引狀態
- GoatCounter：`https://taione.goatcounter.com/count`，固定路徑 `/resume-craft/`，僅正式站線上瀏覽觸發一次，排除參數與離線使用。
- Google Search Console / 站點地圖：待首次公開收錄後由 `webApps` 同步觸發 `pagesHome` sitemap（若適用）。

## 已測項目與結果、實機待測項目
- **2026-12-26 `v002 · Beta`（依 `docs/REVIEW.md` 批次修繕 Top 3 與關鍵 Bug）**：
  - **列印防呆與多頁留白**：按「輸出 PDF」改彈出 `<dialog id="printDialog">` 列印前檢查清單（紙張 A4、取消頁首頁尾、Modern 模板高亮背景圖形提醒，支援「下次不再顯示」），取代原 60ms 盲彈 `window.print()`；`@page { margin: 12mm 0 10mm 0 }` 搭配 `@page :first { margin: 0 }` 確保單頁滿版、第二頁起頂底有安全留白。
  - **80/20 工具列收攏與版面自適應**：將低頻 JSON 匯入／匯出、載入範例、清空收進編輯區「資料管理」下拉選單（`#dataMenu`），頂部工具列只留模板／色票／間距與單一主鍵「輸出 PDF」；桌機 `.workspace` 改 `flex: 1 1 0; min-height: 0` 根治折行雙捲軸；手機 `.mobile-tabs` 固定到底部拇指區，且編輯分頁自動隱藏樣式控制群組減少首屏壓迫。
  - **關鍵手感與 R098/R099/R100**：`.swatch-btn`、`.mini-btn` 與手機頁首按鈕全數補齊 `≥ 44×44px` 點擊熱區並拉開刪除鍵間距；`#toast` 改為 `popover="manual"` Top Layer 顯示；分離 `undoTimer`（8 秒）避免一般提示覆蓋 `undoSnapshot`；卡片與區塊 `↑/↓` 排序及 `+ 新增` 後自動保留／導引焦點；補齊專案條列 `placeholder`；未編輯範例狀態下切換語系自動同步對應語系範例資料。
  - **驗證結果**：`node tools/prepare-preview.mjs`（`v002` + `offline.html`）、`node --test tools/verify.mjs` **18/18 PASS**、`stability-lint.mjs resume-craft` **0 error / 0 warn**、`stability-smoke.mjs resume-craft` **5/5 gates PASS**。
- **自動化靜態與離線驗證（2026-12-25 `v001 · Beta`）**：`node --test tools/verify.mjs` → **18/18 PASS**。
- **無頭瀏覽器煙霧測試與 PDF 產出（2026-12-25，桌面 `1280×800` + 手機 `390×844` + `file://` 離線單檔）**：
  - 0 `console.error` / `pageerror` / 失敗請求；無水平溢位；主按鍵可見；語言選單寬度 `149px`（無截字）。
  - 預設範例於中／英文皆在 3 套模板下精準適配 **1 頁 A4 PDF**（zh-TW：Classic `80%` / Modern `64%` / Tech `80%`；en：Classic `84%` / Modern `67%` / Tech `83%`）。
  - 走通：即時編輯、項目上下排序、JSON 匯出、清空與 Undo 復原、JSON 匯入、重整後 `localStorage` 還原、損毀 JSON 錯誤提示、「？」說明與 R042 底部連結、`Esc` 關閉、`offline.html` 獨立啟動。
- **實機待測項目**：iPhone / iPad Safari 與 Android Chrome 加入主畫面、頂部安全區模糊檢查、真實觸控拖曳排序、系統列印對話框實測（「另存為 PDF」關閉頁首頁尾與背景圖形開關）。

## 已知限制與下一步
- **已知限制**：`v001 · Beta` 其餘 16 語系編輯器內文暫用英文回退；觸控裝置上 HTML5 原生拖曳支援有限，目前主要靠 `↑ / ↓` 按鈕穩定排序。
- **下一步（待使用者試玩後決定）**：依回饋微調字級與排版細節、評估是否新增「匯出純文字 ATS 檢視」、轉正前補齊 16 語系編輯器翻譯並移除 `Beta` 標記。
