# eduoneMisSystem

金鑫教育／愛學館「學習王」技術支援網站。以 [Astro](https://astro.build/) 製作的靜態網站，透過 GitHub Pages 發佈。

- 線上網址：<https://eduonemis.github.io/eduoneMisSystem/>

## 頁面

| 路徑 | 來源 | 說明 |
| --- | --- | --- |
| `/`（`index.html`） | `src/pages/index.astro` | 技術支援首頁：學習王設定流程、細項教學、愛學館最低設備要求、客服遠端、其他教學連結 |
| `/assistant.html` | `src/pages/assistant.astro` | 資訊助手：以按鈕問答引導使用者排除問題（停電相關、學習王無法使用） |
| `/category_Study123.html` | `src/pages/category_Study123.astro` | 學習王設定流程 Step 1–5，以及停電前的 NAS 關機說明（`#overlist01`） |

首頁的細項教學連結會指向 `category_Study123.html` 的錨點：

- `#step1` 確認電力
- `#step2` NAS 開機
- `#step3` 開啟容器／查詢館內 IP
- `#step4` 安裝／重裝萬試通軟體、修改 `config.txt` 的 IP
- `#step5` 補教系統新增／檢視學員帳號
- `#overlist01` 停電前關閉容器與 NAS 關機

## 技術架構

- **Astro**（靜態輸出，預設不送出框架 JavaScript）
- 字型：Noto Sans TC variable，已依站內實際用字做子集（`src/assets/fonts/`、`src/styles/fonts.css`），不依賴 Google Fonts
- 圖示：Boxicons 子集（只含站內使用的圖示，`src/styles/boxicons-subset.css`），不依賴 CDN
- 靜態截圖：`src/assets/media/`，建置時由 `astro:assets` 最佳化
- 動畫「關機」示意圖：`public/media/power-off.webp`（原樣輸出不經影像管線）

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
│   ├── layouts/Layout.astro  # <head>、meta、字型、圖示與全域樣式
│   ├── components/
│   │   ├── SiteHeader.astro  # 首頁版／內頁版頁首
│   │   ├── SiteFooter.astro  # 版權列
│   │   ├── SectionCard.astro # 內容區塊（.conponent）
│   │   ├── ActionCard.astro  # 首頁連結卡片
│   │   ├── LinkButton.astro  # 外框連結按鈕
│   │   └── MediaCard.astro   # 截圖＋說明卡片
│   ├── pages/                # 三個頁面
│   ├── scripts/assistantApp.js  # 資訊助手流程與按鈕事件
│   ├── utils/url.js          # base 路徑處理（withBase）
│   ├── styles/
│   │   ├── tokens.css        # 色彩、圓角、陰影、字型變數
│   │   ├── fonts.css         # 字型 @font-face（子集）
│   │   ├── boxicons-subset.css  # 圖示子集
│   │   ├── global.css        # reset 與共用樣式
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
4. 每個流程最後會導向「已解決」或「未解決（請透過 LINE@ 聯繫資訊部）」。
5. 右上角「重設問題」按鈕會重新載入頁面回到起始狀態。

流程按鈕與文字集中於 `src/scripts/assistantApp.js`。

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
- 站台部署在子路徑 `/eduoneMisSystem/`；頁面內連結請使用 `import.meta.env.BASE_URL` 或相對路徑，`public/` 資產路徑前面要加 base。
- 替換截圖時直接覆蓋 `src/assets/media/` 下對應檔案（ASCII 檔名），不需修改頁面。
- `public/media/power-off.webp` 為動畫 WebP，使用一般 `<img>` 標籤引用。
- 新增、移除或搬移 `category_Study123.astro` 的步驟區塊時，請同步檢查 `index.astro` 與 `assistantApp.js` 內的錨點連結。
- 字型與圖示為子集檔：若頁面新增了原本沒用到的中文字或 boxicons 圖示，需重新產生子集（新字會先 fallback 到系統的「微軟正黑體」，新圖示則不會顯示）。
- `og:image` 由 `Layout.astro` 以絕對 URL 產生（`public/og-image.png`）。

## 外部連結

頁面包含連往以下外部資源的連結：台灣電力公司停電查詢系統、Synology Assistant 下載、YouTube 教學影片、Google Drive 文件、gofile 下載、Bandizip 官網、Anydesk、學習王官網、HackMD 舊版頁面。

## 版權

Copyright © 2024 EduOne Co.Ltd. All Rights Reserved.
