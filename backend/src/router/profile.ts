import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import multer from "multer";
import path from "path";

const router = Router();
const prisma = new PrismaClient();

// ==============================
//  multer 設定（ディスクに保存）
// ==============================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // backend/uploads に保存
    cb(null, path.join(__dirname, "..", "..", "uploads"));
  },
  filename: (req, file, cb) => {
    // ★ 上書き前提／毎回このファイル名にする
    cb(null, "profile-icon.png");
  },
});

const upload = multer({ storage });

// ==============================
//  公開 GET /profile
// ==============================
router.get("/profile", async (req, res) => {
  try {
    const profile = await prisma.profile.findFirst();
    res.json(profile);
  } catch (err) {
    console.error("GET /profile error:", err);
    res.status(500).json({ error: "Failed to fetch profile" });
  }
});

// ==============================
//  管理 GET /admin/profile
// ==============================
router.get("/admin/profile", async (req, res) => {
  try {
    const profile = await prisma.profile.findFirst();
    res.json(profile);
  } catch (err) {
    console.error("GET /admin/profile error:", err);
    res.status(500).json({ error: "Failed to fetch admin profile" });
  }
});

// ==============================
//  管理 POST /admin/profile
//  画像ファイル + myRoots + career を更新
// ==============================
router.post(
  "/admin/profile",
  upload.single("icon"), // ← フロントの FormData.append("icon", file) と対応
  async (req, res) => {
    try {
      const { myRoots, career } = req.body;
      const file = req.file;

      // フロントから見える URL（app.ts の static 設定と揃える）
      const iconUrl = file ? "/uploads/profile-icon.png" : undefined;

      // 更新データを組み立て（iconUrl がなければ触らない）
      const data: any = {
        myRoots,
        career,
      };

      if (iconUrl) {
        data.iconUrl = iconUrl;
      }

      const profile = await prisma.profile.upsert({
        where: { id: 1 }, // 1件だけ想定なら固定でOK
        update: data,
        create: {
          id: 1,
          ...data,
        },
      });

      res.json(profile);
    } catch (err) {
      console.error("POST /admin/profile error:", err);
      res.status(500).json({ error: "Failed to update profile" });
    }
  }
);

export default router;
