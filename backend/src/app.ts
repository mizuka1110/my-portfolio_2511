import express from "express";
import cors from "cors";
import profileRouter from "./router/profile";
import path from "path";

const app = express();

// JSONを受け取れるようにする
app.use(express.json());

// CORSを許可（必要なら調整）
app.use(cors());

// ★ これを listen より前に書く！
app.use(
  "/uploads",
  express.static(path.join(__dirname, "..", "uploads"))
);

// ルーター読み込み
app.use(profileRouter);

// サーバー起動
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});
