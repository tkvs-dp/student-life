# STUDENT LIFE｜App 宣傳頁

這是同學用 Thunkable 做的 Android App「STUDENT LIFE（學生生活管家）」的宣傳網頁。頁面中間那支手機是**可以點的**：裡面放的是 App 的真實截圖，點畫面上的「學習管理」「我的課表」「生活記帳」「讀書計時」就會切到那個畫面，點「返回首頁」就回來，跟在手機上操作一樣。只用 HTML、CSS、JavaScript，手機和電腦都能看。

- 線上展示：https://tkvs-dp.github.io/student-life/
- 下載 App（APK）：https://github.com/tkvs-dp/student-life/releases/tag/v1

## 提示詞

```text
`STUDENT LIFE`中的`STUDENT LIFE-v1-release.apk`是我的學生製作的 APP，為這款 APP 製作宣傳頁面(靜態網頁)，此網頁需支持手機瀏覽。
```

## 怎麼開啟網站

這個網站沒有打包或編譯步驟，有兩種開法：

1. 直接開啟：在檔案總管雙擊 `index.html`。
2. 本機伺服器：在這個資料夾裡執行下面的指令，再用瀏覽器開 `http://localhost:8000`：
   ```bash
   python3 -m http.server 8000
   ```

想看手機版的樣子：在電腦的 Chrome 按 F12，再按左上角的手機圖示，就能切換成手機畫面。

## 網頁裡有什麼

| 區塊 | 你會看到 | 可以做的事 |
| --- | --- | --- |
| 標題 | STUDENT LIFE 與 App 的標語 | |
| 手機 | App 的真實畫面，旁邊插著五張彩色索引籤 | 點畫面上的按鈕換頁、點索引籤跳頁、在手機畫面上左右滑動 |
| 說明 | 目前畫面是哪個功能、一句話介紹 | 換頁時自動跟著變 |
| 下載 | 「下載 Android 版」按鈕 | 下載 APK 安裝到 Android 手機 |
| 安裝 | 四個步驟，附上安裝時跳出的警告該按哪個按鈕 | 照著做就能裝好（在小米 9 上實際裝過） |

## 檔案在哪裡

| 檔案 | 用途 |
| --- | --- |
| `index.html` | 網頁內容 |
| `css/style.css` | 版面與顏色：方格紙背景、紅色邊線、手機與索引籤 |
| `js/main.js` | 可以點的手機：每個畫面的截圖、透明按鈕的位置、換頁動畫 |
| `img/*.webp` | 在 Android 模擬器上實際操作 App 截下來的畫面 |
| `fonts/student-round.woff2` | 只留下本站用到的字的字型檔 |
| `tools/make-font.py` | 產生上面那個字型檔的程式（改了網頁文字才需要重跑） |

想改透明按鈕的位置？打開 `js/main.js`，找到 `SCREENS`，每個 `box` 是 `[左, 上, 右, 下]`，單位是截圖的像素（截圖寬 1080、高 2264）。

## 素材與授權

- App 畫面截圖：在 Android 模擬器上操作同學的 App「STUDENT LIFE」截取，示範資料是另外輸入的。
- 字型：[jf open 粉圓](https://github.com/justfont/open-huninn-font)，SIL Open Font License 1.1。依授權規定，修改（縮減字數）後的版本改名為「Student Round」。授權全文在 `fonts/OFL.txt`。
- 圖示：網頁上的線條圖示都是手寫的 SVG，沒有使用外部素材。
