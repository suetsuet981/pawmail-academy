# 🏫 萌寵學園郵箱 · PawMail Academy

一個將 **Microsoft Outlook** 電郵寄件人擬人化成**可愛動物校園師生**嘅互動 Web App！當有新電郵送到你嘅 Outlook 收件箱，代表嗰位寄件人嘅動物同學就會喺課室座位跳起舉手、彈出對話氣泡同響起校園鐘聲通知你。

## 🐾 特色功能

- **8 種可愛校園動物角色**：柴犬班長、橘貓班主任、白兔學習委員、小熊教務主任、企鵝電腦學會長、小狐狸學生會長、熊貓圖書管理員、倉鼠同桌小幫手。
- **課室即時通知**：收到新 Outlook 電郵時，對應動物會彈跳閃星、頭頂彈出對話氣泡、右下／右上彈出通知卡，並播放溫柔嘅校園鐘聲（可開啟系統桌面通知）。
- **自由換造型**：每個寄件人都可以自訂動物種類、暱稱同校園職位，設定會自動保存。
- **真正連接 Microsoft Outlook**：支援個人 Outlook.com / Hotmail / Live 以及公司／學校 Microsoft 365 帳戶（只讀權限 `Mail.Read`，私隱安全，全部喺瀏覽器直連 Microsoft Graph API）。

---

## 🔗 如何連接你嘅真實 Outlook？

### 步驟 1：啟動本機伺服器
喺本機終端機進入呢個資料夾並執行（需安裝 Node.js）：

```bash
node server.js
```

然後用瀏覽器開啟 `http://localhost:3000/`。

### 步驟 2（方法 A — 正式 OAuth 2.0 登入，推薦長期使用）
1. 登入 [Azure Portal — App registrations](https://portal.azure.com/#view/Microsoft_AAD_RegisteredApps/ApplicationsListBlade)（用你嘅 Microsoft 帳號，完全免費）。
2. 撳 **New registration**：
   - **Name**：輸入 `PawMail Academy`
   - **Supported account types**：揀 **Accounts in any organizational directory and personal Microsoft accounts**
   - **Redirect URI**：平台揀 **Single-page application (SPA)**，網址輸入 `http://localhost:3000/`
3. 建立後，喺 Overview 頁複製 **Application (client) ID**。
4. 返去 App 撳右上角 **「🔗 連接 Outlook」**，貼上 Client ID，撳 **「使用 Microsoft 帳號登入 Outlook」** 授權即完成！

### 步驟 2（方法 B — 15 秒免設定快速測試）
1. 開啟 [Microsoft Graph Explorer](https://developer.microsoft.com/graph/graph-explorer) 並登入你嘅 Outlook。
2. 執行一次 **Mail → my mail**（同意 `Mail.Read` 權限）。
3. 複製下方 **Access token** 分頁入面嘅 Token，貼落 App 嘅 **「快速 Token 測試」** 分頁即刻同步！
