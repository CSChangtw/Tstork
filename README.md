# 台股智能選股系統 PWA

> AI 驅動的台灣股票分析工具，支援安裝為手機 APP（Progressive Web App）

![AI台股選股](icon-192x192.png)

---

## 🚀 快速部署到 GitHub Pages

### 第一步：建立 GitHub Repository

1. 在 GitHub 建立新的 **public** repository（例如：`taiwan-stock`）
2. 解壓縮此 zip 檔案，將所有檔案上傳到 repository 根目錄

### 第二步：啟用 GitHub Pages

1. 進入 repository → **Settings** → **Pages**
2. **Source** 選擇 `GitHub Actions`
3. 儲存設定

### 第三步：觸發部署

- push 任何 commit 到 `main` 分支，GitHub Actions 會自動部署
- 或至 **Actions** 頁面手動執行 `Deploy Taiwan Stock PWA to GitHub Pages`

### 第四步：安裝到手機

部署完成後，用 **Android Chrome** 開啟：
```
https://<你的帳號>.github.io/<repository名稱>/
```
點選瀏覽器右上角選單 → **「加到主畫面」** 即可安裝為 APP。

---

## 📁 檔案結構

```
taiwan-stock-pwa/
├── index.html              # 主程式（台股選股系統）
├── manifest.json           # PWA 設定檔
├── sw.js                   # Service Worker（離線支援）
├── icon-72x72.png          # App 圖示
├── icon-96x96.png
├── icon-128x128.png
├── icon-144x144.png
├── icon-152x152.png
├── icon-192x192.png        # 主要圖示（Android）
├── icon-384x384.png
├── icon-512x512.png        # 啟動畫面圖示
├── apple-touch-icon.png    # iOS 桌面圖示 (180x180)
├── favicon-32x32.png       # 瀏覽器分頁圖示
├── favicon-16x16.png
└── .github/
    └── workflows/
        └── deploy.yml      # GitHub Actions CI/CD
```

---

## ⚙️ 功能特色

| 功能 | 說明 |
|------|------|
| 🤖 Gemini AI 分析 | 八維度評分，含質性分析 |
| 📊 TWSE 即時資料 | 上市股票行情、本益比、殖利率 |
| 📡 FinMind 整合 | K 線圖、技術指標、快照報價 |
| 🏦 外資買超 | 三層 fallback 自動取得外資動態 |
| 📱 PWA 安裝 | 可加入主畫面，離線查看已分析資料 |
| 🔒 本機金鑰 | Gemini API Key / FinMind Token 僅存於 sessionStorage |

---

## 🔑 必要設定

首次使用需在 APP 內輸入：

1. **Gemini API Key** — 前往 [aistudio.google.com](https://aistudio.google.com/app/apikey) 取得
2. **FinMind Token**（選填）— 前往 [finmindtrade.com](https://finmindtrade.com) 取得，用於 K 線圖

---

## 📜 免責聲明

本工具為輔助分析用途，不構成投資建議。台股交易具有風險，請依個人風險承受能力審慎決策。
