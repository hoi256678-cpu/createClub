require("dotenv").config();

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const mongoose = require("mongoose");
const authRouter = require("./routes/auth");
const communityRouter = require("./routes/community");
const { router: counselingRouter } = require("./routes/counseling");
const testRouter = require("./routes/test");
const adminRouter = require("./routes/admin");
const notificationsRouter = require("./routes/notifications");
const moodRouter = require("./routes/mood");

const app = express();
const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI;
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:3000";

app.use(cors({ origin: FRONTEND_URL, credentials: true }));
app.use("/api/community/posts", express.json({ limit: "15mb" }));
app.use(express.json());
app.use(cookieParser());

// Vercel 서버리스: 요청이 올 때 DB에 연결하고, 같은 인스턴스에서는 연결을 재사용한다.
// (로컬 `npm start`는 아래 start()에서 미리 연결하므로 여기서는 바로 통과)
let connecting = null;
function connectDb() {
  if (!MONGODB_URI || mongoose.connection.readyState === 1) return Promise.resolve();
  if (!connecting) {
    connecting = mongoose.connect(MONGODB_URI).catch((err) => {
      connecting = null;
      throw err;
    });
  }
  return connecting;
}

app.use(async (req, res, next) => {
  try {
    await connectDb();
    next();
  } catch (err) {
    console.error("MongoDB 연결 실패:", err.message);
    res.status(503).json({ error: "데이터베이스에 연결할 수 없습니다." });
  }
});

app.get("/api/health", (req, res) => {
  const mongoConnected = mongoose.connection.readyState === 1;
  res.json({
    status: "ok",
    mongoConnected,
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/auth", authRouter);
app.use("/api/community", communityRouter);
app.use("/api", counselingRouter);
app.use("/api/test", testRouter);
app.use("/api/admin", adminRouter);
app.use("/api/notifications", notificationsRouter);
app.use("/api/mood", moodRouter);

async function start() {
  if (!MONGODB_URI) {
    console.error("MONGODB_URI가 설정되지 않았습니다. DB 없이 서버만 기동합니다.");
  } else {
    try {
      await mongoose.connect(MONGODB_URI);
      console.log("MongoDB 연결 성공");
    } catch (err) {
      console.error("MongoDB 연결 실패:", err.message);
    }
  }

  app.listen(PORT, () => {
    console.log(`서버 실행 중: http://localhost:${PORT}`);
  });
}

if (require.main === module) {
  start();
}

module.exports = app;
