# 午餐靈感所 🍜

一個幫辦公室同事快速決定午餐的繁體中文抽籤網頁。挑選今天的口味，按下「幫我決定」，就能抽出一個午餐靈感。

## 怎麼用

1. 開啟 [午餐靈感所](https://realipx7.github.io/2026----/)（GitHub Pages 部署完成後可使用）。
2. 選「都可以」、「米飯」、「麵食」、「清爽一點」或「犒賞自己」。
3. 按下「幫我決定」查看結果；想換一道就按「再抽一次」。
4. 網頁也可直接在電腦下載後開啟 `index.html`，不需安裝套件或啟動伺服器。

## 修改候選餐點

在 `app.js` 的 `restaurants` 清單中新增或修改餐點。`category` 可用 `rice`、`noodle`、`light`、`comfort`；每筆餐點需有 `name`、`category`、`icon` 和 `description`。

## 專案內容

- `index.html`、`style.css`、`app.js`：網頁介面、樣式與抽籤互動。
- `docs/spec.md`：客人尚未說明的細節與本次採用的假設。
- `AGENTS.md`、`CLAUDE.md`：後續修改的專案條件。
- `.agents/skills/lunch-draw/SKILL.md`：本專題自訂的午餐抽籤設計 skill。
- `.github/workflows/pages.yml`：將靜態網頁發佈到 GitHub Pages。

## 本機預覽

直接用瀏覽器開啟 `index.html`。若使用本機伺服器，也可在專案資料夾執行 `python3 -m http.server 8000`，再瀏覽 `http://localhost:8000`。

## 發佈

將 `main` 分支推送至 GitHub 後，GitHub Actions 會部署網頁。首次使用時，請在 repository 的 **Settings → Pages → Build and deployment** 將來源設成 **GitHub Actions**。部署成功後網址為 <https://realipx7.github.io/2026----/>。
