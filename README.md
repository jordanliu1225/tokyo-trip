# 東京旅帖｜4/8 至 4/13

## 預覽與修改
解壓縮後用 Chrome、Edge 或 Safari 開啟 index.html，保留 images 資料夾及其他檔案的相對位置。

1. 在「每日行程」選日期，按「編輯行程」。每行輸入一筆，例如「10:30｜淺草寺」。可留白、調換順序或選擇示意圖。儲存後該天會移除範例標記。
2. 在「航班與住宿」下方按編輯，填寫機票上的時間與航廈、飯店名稱、地址及入住資訊。回程請核對抵台日期。
3. 修改暫存在目前瀏覽器，清除網站資料、使用無痕模式或換裝置可能會失去修改。請按頁尾「匯出行程資料」，將下載檔命名為 data.js，替換網站原檔。若同時在多台裝置修改，匯出的是該裝置的整份行程。更新網站資料後本機舊草稿可能不再顯示。行前清單只在本機保存。
4. 可以用自己的橫幅照片替換 images/tokyo.png。images/scenes.png 是四格圖，左上機窗、右上淺草、左下澀谷、右下目黑川。現有圖片均為 AI 生成示意圖，景點、花況與時間都請依實際安排調整。

## 發布到 GitHub Pages
1. 建立新的 GitHub 儲存庫，例如 tokyo-trip。若使用公開儲存庫，請先確認行程和住宿資訊適合公開。請勿放入證件號碼、訂位代碼、電子票券或私人聯絡資料。
2. 在 main 分支根目錄上傳 index.html、style.css、app.js、data.js 及整個 images 資料夾並提交。不要只上傳 ZIP 或多包一層資料夾。
3. 在 Settings → Pages → Build and deployment 選 Deploy from a branch，指定 main 和 / (root)，按 Save。部署完成後用 Pages 顯示的網址開啟。
4. 日後只修改行程時，上傳替換 data.js 並提交即可。訪客在網頁上做的修改只影響他們自己的瀏覽器。

[GitHub Pages 官方設定說明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

航線參考 [GK012](https://www.flight.info/GK012) 與 [MM627](https://flyteam.jp/flightnumber/MM627)。網站沒有連接即時航班系統。
