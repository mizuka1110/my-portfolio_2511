# Portfolio Site
（初期作品）
個人用ポートフォリオサイトです。  
プロフィール、制作物、経歴、お問い合わせ機能を備えた Web アプリケーションとして実装しています。

フロントエンドとバックエンドを分離し、  
**管理画面からプロフィール情報を更新できる構成**にしています。

---

## 🌸 Demo

- トップページ：タブ切り替え式（Home / Works / About / Contact）
- 管理画面：認証後、プロフィール文言・アイコン画像を編集可能

---

## ✨ Features

### ユーザー向け
- タブ切り替えによるシングルページ構成
- Works / About / Contact の切り替え表示
- Contact フォーム（Server Action 経由で送信）
- パステル調デザイン・アニメーション演出

### 管理者向け
- Firebase Authentication によるログイン
- プロフィール文言（ルーツ・職歴）の編集
- アイコン画像のアップロード・即時反映
- 管理画面からトップページへ遷移可能

---

## 🛠 Tech Stack

### Frontend
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Server Actions

### Backend
- Node.js
- API Server（REST）
- Prisma
- MySQL

### Auth / Storage
- Firebase Authentication
- 画像アップロード（multipart/form-data）

---

## 📁 Structure（抜粋）

app/
├─ page.tsx # ポートフォリオ画面
├─ admin/page.tsx # 管理画面（認証）
├─ layout.tsx
├─ globals.css
└─ actions.ts # Contact送信（Server Action）

backend/
├─ routes/
├─ prisma/
│ └─ schema.prisma
└─ uploads/ # アイコン画像

yaml
コードをコピーする

---

## 💡 工夫した点

- **UI / UX**
  - タブ切り替えでページ遷移感を減らし、閲覧ストレスを軽減
  - ポートフォリオとして「世界観」を重視した配色・アニメーション
  - About / Works をカード型で視認性重視

- **設計**
  - フロントとバックエンドを分離
  - 管理画面から編集 → 即反映されるデータ設計
  - Firebase Auth を用いたシンプルで安全な管理認証

- **運用視点**
  - テキスト・画像をコード修正なしで更新可能
  - 今後の制作物追加を想定した構成

---

## 🚀 Setup（ローカル）

```bash
# frontend
npm install
npm run dev

# backend
npm install
npm run dev
