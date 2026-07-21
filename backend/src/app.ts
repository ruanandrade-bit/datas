import express from "express";
import cors from "cors";
import { membersRouter } from "./routes/members.routes.js";
import { errorHandler } from "./middleware/errorHandler.js";

const staticOrigins = (process.env.CORS_ORIGIN ?? "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

if (process.env.NODE_ENV !== "production") {
  staticOrigins.push("http://localhost:5173");
}

const vercelPreviewPattern = /^https:\/\/[a-z0-9-]+\.vercel\.app$/;

export const app = express();

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || staticOrigins.includes(origin) || vercelPreviewPattern.test(origin)) {
        return callback(null, true);
      }
      callback(new Error("Not allowed by CORS"));
    },
  })
);

app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/members", membersRouter);

app.use(errorHandler);
