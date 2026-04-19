# web-frontend-exam

此專案為前端面試作業，主題為「前端職缺列表展示頁」。  
使用 `Vite` 建置，並結合 `React`、`TypeScript`、`TanStack Router`、`TanStack React Query`、`MUI` 與 `MirageJS` 完成畫面切版、資料查詢、篩選互動與 mock API 串接。

## 專案簡介

此作業主要目標如下：

- 建立可瀏覽職缺資料的首頁畫面
- 提供公司名稱、教育程度、薪資範圍等篩選功能
- 支援分頁與職缺詳細資訊查看
- 在尚未串接正式後端前，以 mock API 完成前端功能驗證

## 技術使用

- `React`
- `TypeScript`
- `Vite`
- `TanStack Router`
- `TanStack React Query`
- `MUI`
- `Sass`
- `MirageJS`
- `Tailwind CSS`
- `ESLint`
- `Prettier`

其中樣式層採混合方式處理：

- `MUI`：提供 UI 元件與主題能力
- `Sass`：負責頁面與元件的主要樣式結構
- `Tailwind CSS`：補充部分 utility class，例如排版、對齊與間距等快速樣式調整

程式碼品質與格式管理則使用：

- `ESLint`：負責檢查程式碼規範、潛在錯誤與可讀性問題
- `Prettier`：負責統一程式碼格式，例如縮排、換行與空白

## 1. 如何執行此專案

### 環境需求

- `Node.js` 18 以上
- `yarn`

### 安裝與啟動

```bash
yarn
yarn dev
```

啟動後可於瀏覽器開啟 Vite 提供的本機網址（通常為 `http://localhost:5173`）。

### 其他常用指令

**lint、format 指令使用 windows 版本，mac os 需要重新調整**

```bash
# 專案建置
yarn build
# 預覽打包結果
yarn preview
# 檢查程式碼品質
yarn lint
# 檢查並自動修正部分問題
yarn lint:fix
# 整理程式碼格式
yarn format
# 只檢查程式碼格式，不修改
yarn format:check
```

### 補充說明

- 此專案在前端啟動時會透過 `MirageJS` 建立 mock server。
- 因此開發階段不需要另外啟動後端服務，即可直接模擬職缺列表、篩選條件與職缺詳情 API。
- `yarn lint` / `yarn lint:fix` 會使用 `ESLint` 檢查程式碼品質。
- `yarn format` / `yarn format:check` 會使用 `Prettier` 檢查或整理程式碼格式。

## 2. 專案架構、邏輯說明

### 主要目錄

```text
src
├── api                API 存取與 query hooks
├── constants          mock 資料來源
├── context            全域 context（如裝置判斷）
├── features
│   └── home           首頁功能模組
│       ├── components 首頁元件
│       └── context    首頁狀態管理
├── routes             路由頁面
├── server             MirageJS mock server
├── styles             全域與頁面樣式
├── theme              MUI 主題設定
└── utils              共用工具函式
```

### 畫面與資料流程

1. 專案由 `src/index.tsx` 進入，初始化 `MirageJS` mock server，並掛載 MUI、React Query、Router 與裝置判斷相關 Provider。
2. 首頁路由位於 `src/routes/index.tsx`，頁面主要由背景區與內容區組成。
3. `HomeProvider` 負責集中管理首頁狀態，包含：
   - 目前頁碼
   - 每頁筆數
   - 篩選條件
   - 總頁數
   - 職缺列表資料
   - 教育程度與薪資篩選選單資料
4. `Content` 元件管理使用者輸入的搜尋條件，按下搜尋後會透過路由參數更新查詢條件，避免每次輸入都重新請求資料。
5. API 透過 `src/api/` 中的 hooks 呼叫，並交由 `React Query` 管理快取與請求狀態。
6. `src/server/index.ts` 以 `MirageJS` 模擬以下資料：
   - 職缺列表
   - 教育程度選單
   - 薪資範圍選單
   - 單筆職缺詳情
7. 樣式部分同時載入 `src/styles/tailwind.css` 與 `src/styles/index.sass`，表示專案以 `Tailwind CSS` 輔助 utility class，並搭配 `Sass` 管理整體頁面樣式。

### 核心設計邏輯與實作考量

#### 1. 首頁狀態集中管理

首頁的分頁、篩選與資料清單不分散在多個元件中，而是統一由 `HomeProvider` 管理，讓元件之間可以共用狀態，減少 props 層層傳遞。

#### 2. 篩選條件延後提交

搜尋欄位先寫入暫存的 `formFilter`，只有在使用者按下「條件搜尋」時，才透過 TanStack Router 將條件寫入 URL search params。這樣可以避免使用者每輸入一個字就重新打 API，也能保留重新整理頁面後的查詢狀態。

#### 3. 搜尋條件與分頁同步到路由參數

首頁路由在 `src/routes/index.tsx` 使用 `validateSearch` 統一驗證與清洗 `page`、`companyName`、`educationLevel`、`salaryLevel`，並搭配 `src/utils/searchParams.ts` 中的工具函式處理數字與字串型別。`HomeProvider` 直接從路由 search params 取得查詢條件，`Content` 與 `TableJobCard` 則透過 `navigate` 更新條件與頁碼，讓 URL 可分享、可回放，且重新整理後仍能保留相同列表狀態。

#### 4. 響應式頁面處理

專案使用 `DeviceProvider` 統一判斷是否為行動裝置，並依不同裝置切換每頁顯示筆數與部分版面呈現方式。

#### 5. 前後端解耦的開發方式

在尚未串接真實後端前，先用 `MirageJS` 模擬 API 回傳資料與篩選邏輯，讓前端可以先完成互動流程、畫面與狀態管理。

### 目前完成功能

- 職缺列表顯示
- 公司名稱 / 教育程度 / 薪資範圍篩選
- 分頁切換
- 搜尋條件與分頁同步 URL 參數
- 職缺詳細內容顯示
- 桌機 / 行動裝置基本響應式呈現
- mock API 資料串接

## 3. 專案遇到的困難、問題及解決方法

### 困難 / 問題 1

- 問題描述：因為自己對 `Sass` 的使用還不夠熟悉，這次在撰寫樣式時比較偏向直接依照 `Figma` 設計稿去還原畫面，較少進一步整理成常見的樣式規範或可重用結構。
- 影響範圍：雖然畫面可以正確呈現，但部分樣式寫法在命名、層級拆分與重複利用上不夠精簡，後續如果要擴充或統一調整樣式，維護成本可能會比較高。
- 解決方法：先以完成設計稿還原與功能需求為優先，實作過程中盡量維持結構清楚、避免過度巢狀，並在完成後回頭檢視哪些樣式可以再進一步抽離與整理。
- 最後結果：最終順利完成對應畫面與互動需求，雖然 `Sass` 的使用方式還有優化空間，但也讓我更清楚自己在樣式規劃與規範化上的不足，未來會再加強這部分。

## 4. 使用流程說明

1. 使用者開啟首頁後，專案會先在 `src/index.tsx` 初始化 `MirageJS` mock server，並掛載 Router、React Query、MUI 與裝置判斷 Provider。
2. `HomeProvider` 建立首頁所需狀態，包含目前頁碼、每頁筆數、篩選條件、總頁數與職缺列表資料，並同步請求教育程度與薪資篩選選單。
3. 使用者在 `Content` 輸入公司名稱、教育程度與薪資範圍時，資料會先暫存在 `formFilter`，不會立即重新請求列表。
4. 按下「條件搜尋」後，`Content` 會先將頁碼重設為第 1 頁，再把條件寫入 URL search params，由 `HomeProvider` 讀取最新參數並觸發 React Query 重新取得職缺列表。
5. `TableJobCard` 依請求狀態顯示骨架畫面、無資料提示或職缺卡片列表，並在下方提供分頁元件切換頁數；切頁時也會同步更新 URL 中的 `page`。
6. 因為查詢條件與頁碼都存在路由參數中，所以頁面重新整理、分享連結或返回上一頁時，都能保留相同的列表狀態。
7. 使用者點擊卡片中的「查看細節」後，`DetailDialog` 才會啟用單筆職缺 API，顯示公司資訊、圖片輪播與工作內容。

## 5. 元件責任切分與資料流圖

### 元件責任切分

- `src/routes/index.tsx`：首頁路由入口，組合背景區與內容區，並包住 `HomeProvider`
- `src/features/home/context/HomeProvider.tsx`：集中管理首頁列表、分頁、篩選條件與選單資料
- `src/features/home/components/Content.tsx`：負責搜尋表單輸入與送出搜尋條件
- `src/features/home/components/TableJobCard.tsx`：負責列表排版、loading skeleton、空狀態與分頁控制
- `src/features/home/components/JobCard.tsx`：顯示單張職缺卡片，並觸發詳細資訊 Dialog
- `src/features/home/components/DetailDialog.tsx`：載入與顯示單筆職缺詳細內容
- `src/features/home/components/Background.tsx`：首頁背景視覺與滑鼠互動效果
- `src/api/*`：封裝各 API 與 React Query hooks

### 資料流圖

```text
使用者操作篩選條件
        |
        v
Content(formFilter 暫存)
        |
        | 點擊「條件搜尋」
        v
HomeProvider(jobFilter / page / perPage)
        |
        v
React Query hooks (src/api/*)
        |
        v
MirageJS mock API (/api/v1/*)
        |
        v
HomeProvider 整理結果
        |
        v
TableJobCard -> JobCard -> DetailDialog
```

## 6. 已知限制與未來優化方向

### 已知限制

- 目前資料來源為 `MirageJS` mock server，尚未串接真實後端，因此尚未涵蓋實際 API 錯誤碼、權限驗證與網路延遲策略。
- `DetailDialog` 使用 `dangerouslySetInnerHTML` 顯示工作內容；若後續改接真實後端，需增加 HTML sanitize 機制。
- `lint` 與 `format` 指令目前以 Windows 執行方式為主，跨平台腳本可再進一步調整。

### 未來優化方向

- 串接正式後端 API，並補上錯誤處理、retry 策略與 loading / empty / error 的完整互動流程。
- 補上單元測試與元件測試，優先涵蓋篩選條件提交、分頁切換與詳細資訊 Dialog 開啟流程。
- 針對行動裝置與桌機版面持續微調樣式，讓混合使用的 `MUI`、`Sass` 與 `Tailwind CSS` 更一致。
