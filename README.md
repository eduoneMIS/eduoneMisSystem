# eduoneMisSystem

金鑫教育／愛學館「學習王」技術支援網站。以 [Astro](https://astro.build/) 製作的靜態網站，全站採深藍夜幕液態玻璃設計，透過 GitHub Pages 發佈。

- 線上網址：<https://eduonemis.github.io/eduoneMisSystem/>

## 頁面

| 路徑 | 來源 | 說明 |
| --- | --- | --- |
| `/`（`index.html`） | `src/pages/index.astro` | 技術支援首頁：Hero、教學搜尋、學習王設定流程、細項教學、客服遠端（含官方 LINE@）、其他教學連結 |
| `/assistant.html` | `src/pages/assistant.astro` | 資訊助手：一步一步的問答引導（停電相關、學習王無法使用），含目前路徑、上一步、重新開始與問題摘要複製 |
| `/category_Study123.html` | `src/pages/category_Study123.astro` | 學習王設定流程 Step 1–5，以及停電前的 NAS 關機說明（`#overlist01`）；含步驟導覽、截圖放大檢視 |

所有頁面共用頁首導覽（資訊助手／設定流程／舊版 HackMD）與頁尾。

首頁的細項教學與助手連結會指向：

- `category_Study123.html#step1` 確認電力
- `#step2` NAS 開機
- `#step3` 開啟容器／查詢館內 IP
- `#step4` 安裝／重裝萬試通軟體、修改 `config.txt` 的 IP
- `#step5` 補教系統新增／檢視學員帳號
- `#overlist01` 停電前關閉容器與 NAS 關機
- `assistant.html#/<節點>` 助手深層連結（例如 `#/checkPowerStatus`、`#/handleSoftwareLoginFailure`）

## 技術架構

- **Astro**（靜態輸出，預設不送出框架 JavaScript；頁面互動以小型 ES module 實作）
- **深藍夜幕液態玻璃設計**：`src/styles/tokens.css` 定義品牌深藍、極光色塊、玻璃模糊／陰影／受光邊框圓角變數；`src/styles/global.css` 提供夜空極光背景、細顆粒、`.glass` 材質、按鈕與導覽樣式，並具備 `prefers-reduced-transparency`、`prefers-reduced-motion`、`@supports not (backdrop-filter)` 備援。首頁 Hero 使用 inline SVG `feTurbulence` + `feDisplacementMap` 液態折射與鏡面掃光，其餘玻璃面板使用一般霧面玻璃。
- **字型**：Noto Sans TC variable，依站內實際用字做成單一子集（`src/assets/fonts/noto-sans-tc-subset.woff2`、`src/styles/fonts.css`），不依賴 Google Fonts；授權見 `src/assets/fonts/OFL-NotoSansTC.txt`。
- **圖示**：Boxicons 子集，只含站內使用的圖示（`src/styles/boxicons-subset.css`、`src/assets/fonts/boxicons.woff2`），不依賴 CDN；授權見 `src/assets/fonts/LICENSE-Boxicons.txt`。
- **靜態截圖**：`src/assets/media/`，建置時由 `astro:assets` 最佳化，點擊可放大檢視。
- **動畫「關機」示意圖**：`public/media/power-off.webp`（原樣輸出不經影像管線）。

## 專案結構

```
.
├── astro.config.mjs          # site / base / build.format 設定
├── package.json
├── public/
│   ├── favicon-32x32.png
│   ├── apple-touch-icon.png
│   ├── og-image.png
│   └── media/power-off.webp  # 動畫示意（關機步驟）
├── src/
│   ├── layouts/Layout.astro  # <head>、meta、字型、全域樣式、夜空背景與 skip link
│   ├── components/
│   │   ├── SiteHeader.astro  # 玻璃頁首導覽（active 頁面標示）
│   │   ├── SiteFooter.astro  # 版權列
│   │   ├── LinkButton.astro  # 連結按鈕（外部連結另開視窗）
│   │   ├── MediaCard.astro   # 截圖／教學影片卡片（點擊放大）
│   │   ├── Callout.astro     # 注意事項提示框（warning／info）
│   │   └── StepPager.astro   # 上一步／回到頂端／下一步
│   ├── pages/                # 三個頁面
│   ├── data/assistantFlow.js # 資訊助手的問題、選項、指引連結與結果文字
│   ├── scripts/
│   │   ├── homeSearch.js     # 首頁教學搜尋
│   │   ├── assistantApp.js   # 助手流程、history 路由、問題摘要複製
│   │   ├── stepNav.js        # 設定流程頁的步驟導覽 sticky 高亮
│   │   └── imageZoom.js      # 截圖放大 dialog
│   ├── utils/url.js          # base 路徑處理（base、withBase）
│   ├── styles/
│   │   ├── tokens.css        # 色彩、玻璃材質、圓角、字型變數
│   │   ├── fonts.css         # 字型 @font-face（子集）
│   │   ├── boxicons-subset.css  # 圖示子集
│   │   ├── global.css        # reset、背景、玻璃、按鈕、頁首頁尾
│   │   ├── index.css
│   │   ├── assistant.css
│   │   └── category_Study123.css
│   └── assets/
│       ├── media/            # 截圖與頁首 logo
│       └── fonts/            # 字型／圖示子集與授權檔
├── .github/workflows/deploy.yml  # GitHub Pages 部署
└── README.md
```

## 本機開發

需要 Node.js（建議 24 以上）。

```powershell
npm install
npm run dev      # 開發伺服器
npm run build    # 產出靜態檔到 dist/
npm run preview  # 預覽 build 後的結果（驗證連結與錨點請以 preview 為準）
```

## 資訊助手（`assistant.html`）

1. 入口有兩個選項：「停電相關問題」與「學習王無法使用」。
2. 「停電相關問題」可選「將要停電」（關閉 Docker 容器 → NAS 關機）或「供電正常」（確認 NAS 已開機 → 開啟容器）。
3. 「學習王無法使用」可選「全館電腦」或「少數幾台電腦」，再依序確認 NAS 開機、容器狀態、帳號密碼、重新安裝軟體、修改 `config.txt` IP 等步驟。
4. 左側「目前路徑」可點回先前的步驟；下方有「上一步」「重新開始」；每一步都保留原本的技術支援網站指引連結。
5. 流程最後會導向「已解決」（回到首頁／再看完整設定流程）或「未解決」（加入官方 LINE@、複製問題摘要、回到首頁）。
6. 流程狀態會反映在網址 hash（`#/節點/節點`），可用瀏覽器上一頁／下一頁，也方便從首頁直接深層連結。
7. 問題、選項、指引與結果文字集中於 `src/data/assistantFlow.js`；互動邏輯在 `src/scripts/assistantApp.js`。

## 部署（GitHub Pages）

- 由 GitHub Actions（`.github/workflows/deploy.yml`）在 push 到 `main` 時執行 `astro build`，再以 `actions/deploy-pages` 發佈 `dist/`。
- GitHub repo 的 `Settings → Pages → Source` 需設為 **GitHub Actions**。
- 也可在 Actions 頁面手動觸發（`workflow_dispatch`）。

```powershell
git add <檔案>
git commit -m "說明變更內容"
git push origin main
```

## 編輯注意事項

- 頁面內容為繁體中文，檔案請以 UTF-8 編碼儲存。
- 站台部署在子路徑 `/eduoneMisSystem/`；頁面內連結請使用 `withBase()` 或相對路徑，`public/` 資產路徑前面要加 base。
- 替換截圖時直接覆蓋 `src/assets/media/` 下對應檔案（ASCII 檔名），不需修改頁面。
- `public/media/power-off.webp` 為動畫 WebP，使用一般 `<img>` 標籤引用，與其他截圖共用放大檢視。
- 新增、移除或搬移 `category_Study123.astro` 的步驟區塊時，請同步檢查 `index.astro`、`assistantFlow.js` 內的錨點連結，以及 `stepNav.js` 的高亮清單。
- 搜尋功能依賴每列 `.tutorial-row` 的 `data-search` 與內容文字；新增教學列時沿用 `tutorials` 陣列即可自動納入搜尋。
- 字型與圖示為子集檔：若頁面新增了原本沒用到的中文字或 boxicons 圖示，需重新產生子集（新字會先 fallback 到系統的「微軟正黑體」，新圖示則不會顯示）。
  - 中文字：以 `pyftsubset`（fontTools + brotli）從 `NotoSansTC-VF.ttf` 依 `src/**/*.astro`、`src/**/*.js` 實際字元輸出 `src/assets/fonts/noto-sans-tc-subset.woff2`（`--flavor=woff2 --layout-features=*`）。
  - 圖示：從原始碼收集用到的 `bx-*`／`bxs-*`／`bxl-*` class，對照 Boxicons 原始 CSS 的 codepoint 產生 `src/styles/boxicons-subset.css`，再用 `pyftsubset` 只保留這些 codepoint 到 `src/assets/fonts/boxicons.woff2`。
- `og:image` 由 `Layout.astro` 以絕對 URL 產生（`public/og-image.png`）。

## 外部連結

頁面包含連往以下外部資源的連結：台灣電力公司停電查詢系統、Synology Assistant 下載、YouTube 教學影片、gofile 下載、Bandizip 官網、LINE@ 官方帳號、學習王官網（TeamViewer）、AnyDesk、HackMD 舊版頁面。

## 版權

Copyright © 2024 EduOne Co.Ltd. All Rights Reserved.
