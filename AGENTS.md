# resume-craft 專案規則

此為獨立的 GitHub Pages Web App。先讀全域指示指定的共用庫，或相鄰的 ../webapp-kit/AGENTS.md 及其共用章節。無法存取時，讀 [完整規則快照](docs/WEBAPP-RULES.md)。本專案的具體例外優先。用繁體中文溝通。

- 每次施工先依共用開工流程檢查規範更新。已登記時從共用庫執行 `node tools/audit.mjs changes resume-craft`，核對收件匣和適用範圍。無可靠基準時重讀完整原文。再按固定順序查本專案的 `README.md`、`docs/HANDOFF.md`、`docs/KNOWLEDGE.md`（**必先完整讀完第一層「願景／憲法／真人原話」與第二層「給人看的技術真相」，絕不擅改真人原話與憲法**）、`docs/RIGHTS.md` 和 Git 工作區；預設嚴格隔離不讀其他專案。保留既有修改。討論定案、出現隱性技術取捨、解坑或換題時依共用庫 `docs/KNOWLEDGE.md` 自動記錄重點並定期壓縮；使用者說「`收尾`」時依共用庫標準收尾 SOP 一次完成交接、知識更新、未提交盤點、釋鎖與共通規範建議。新偏好依共用流程維護，不在多個專案重複改寫。
- 只有本產品負責窗口可依授權改本產品。直接討論、指定文件化、疑慮、取捨與回顧依共用庫的私人工作紀錄規範辦理。先累積的事項待確認後才施工。跨案問題回報，不代改其他 App。
- App 交付內容修改後先核對 `origin/main`，第一次預覽前執行 `node tools/prepare-preview.mjs` 編下一版並建置單檔，再跑 `node --test tools/verify.mjs` 及產品測試，確認離線檔與來源同步。用 `node tools/preview.mjs` 預覽。提供預覽後問「要不要 git & gh？」未獲同意先保留工作區，不暫存或提交。只同意 Git 就只做本機提交。
- 明確同意 Git 與 GH 後才依共用流程存檔並發布。確認該 App 的 GitHub 目的地、隱私、授權與 Pages 設定，乾淨的 `main` 使用 `node tools/publish.mjs`（或從共用庫走 `node tools/publish-app.mjs resume-craft --publish`），只核對並使用已預覽的版號，不再加一。

## 新舊 App 交付重點

- 版號用小寫 `v` 加至少三位十進位整數（`version.js` 保持純數字 `v001`；Beta 試作標記僅於頁首顯示 `v001 · Beta` 與公開清單 `data-beta` 標籤）。
- 從瀏覽器及公開清單開啟工具自動查版，從工具自己的主畫面或獨立安裝圖示啟動則只在問號按「檢查更新並安裝」才更新。快取隔離，失敗保留原版，使用中不中斷，下載 HTML 固定版本。
- 保留「？」歷史版本。依共用規範核對前次正式發布、固定單檔、版本隔離與排除清單。
- 公開收錄前已填妥 `tools/directory-names.json` 的 18 語系當地名稱，README 放入公開目錄連結。

## 本專案特有需求

- **純淨 ATS 履歷產生器（80/20 核心）**：零註冊、零廣告、零浮水印、填完即可直接輸出 PDF，對抗先填後鎖的付費牆模式。
- **零外部執行期依賴 & 嚴格 XSS 防護**：不載入外部字型或 CDN；預覽 DOM 一律以 `createElement` + `textContent` 建構，不使用 `innerHTML` 插入使用者資料；URL 僅允許 `https:` / `http:` / `mailto:`。
- **R053 分享歸類**：屬於「成果／生成器型」工具，主頁右上角放置「分享」按鈕（僅分享工具乾淨網址，絕不夾帶履歷個資）。
- **離線與歷史封存相容限制**：`app.js` 不可出現字面 `href=` / `src=`、`fetch(`、`location.reload` 或非 `getItem`/`setItem`/`removeItem` 的 `localStorage` 寫法，以維持 `offline.html` 與 `history.mjs` 隔離驗證通過。
- **雙語完整支援（`v001 · Beta`）**：繁體中文（台灣）與英文完整翻譯（含預設範例履歷）；其餘 16 語系保留共用外殼／說明／歷史版本原生翻譯，編輯器內文暫以英文回退，待轉正前補齊。
