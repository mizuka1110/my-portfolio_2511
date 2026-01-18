import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";
import path from "path";
import multer from "multer";

const app = express();
const prisma = new PrismaClient();

// CORS & JSON
app.use(cors());
app.use(express.json());

// 画像ファイル用: /uploads を静的配信
// → backend/uploads/profile-icon.png に保存されたファイルが
//    http://localhost:3001/uploads/profile-icon.png で見えるようになる
app.use(
  "/uploads",
  express.static(path.join(__dirname, "..", "uploads"))
);

// ==============================
// multer 設定（ディスクに保存・毎回上書き）
// ==============================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // backend/uploads に保存
    cb(null, path.join(__dirname, "..", "uploads"));
  },
  filename: (req, file, cb) => {
    // ★ 上書き前提：毎回このファイル名で保存（前の画像は消える）
    cb(null, "profile-icon.png");
  },
});

const upload = multer({ storage });

/**
 * GET /
 * ヘルスチェック
 */
app.get("/", (req, res) => {
  res.send("Backend API is running");
});

/**
 * GET /profile
 * 公開用：最新のプロフィール1件を取得
 */
app.get("/profile", async (req, res) => {
  try {
    const profile = await prisma.profile.findFirst({
      orderBy: { id: "desc" },
    });
    res.json(profile); // まだなければ null
  } catch (err) {
    console.error("GET /profile error:", err);
    res.status(500).json({ message: "Failed to fetch profile" });
  }
});

/**
 * GET /admin/profile
 * 管理画面用：最新のプロフィール1件を取得（内容は /profile と同じ）
 */
app.get("/admin/profile", async (req, res) => {
  try {
    const profile = await prisma.profile.findFirst({
      orderBy: { id: "desc" },
    });
    res.json(profile);
  } catch (err) {
    console.error("GET /admin/profile error:", err);
    res.status(500).json({ message: "Failed to fetch admin profile" });
  }
});

/**
 * POST /admin/profile
 * 管理画面からプロフィールを更新（画像＋テキスト）
 *
 * - フロントからは FormData で送る想定：
 *   myRoots: string
 *   career: string
 *   icon: File (input type="file")
 *
 * - 画像があれば backend/uploads/profile-icon.png に上書き保存
 * - DB には iconUrl に "/uploads/profile-icon.png" を保存
 */
app.post(
  "/admin/profile",
  upload.single("icon"), // ← FormData.append("icon", file) と対応
  async (req, res) => {
    const { myRoots, career } = req.body;
    const file = req.file;

    try {
      // 画像をアップロードした場合はフロントから見えるURLを設定
      const iconUrl = file ? "/uploads/profile-icon.png" : undefined;

      // 既存レコードを取得（常に1件だけ運用する想定）
      const existing = await prisma.profile.findFirst({
        orderBy: { id: "desc" },
      });

      // update / create 共通で使う data を組み立てる
      const data: any = {
        myRoots,
        career,
      };

      // 画像が送られてきたときだけ iconUrl を上書き
      if (iconUrl) {
        data.iconUrl = iconUrl;
      }

      let result;

      if (!existing) {
        // 初回：まだ1件もない → create
        result = await prisma.profile.create({
          data,
        });
      } else {
        // 2回目以降：既存がある → そのidでupdate
        result = await prisma.profile.update({
          where: { id: existing.id },
          data,
        });
      }

      res.json(result);
    } catch (err) {
      console.error("POST /admin/profile error:", err);
      res.status(500).json({ message: "Failed to save profile" });
    }
  }
);

const port = 3001;
app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
