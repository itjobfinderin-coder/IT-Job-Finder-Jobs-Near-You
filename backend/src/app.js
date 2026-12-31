
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";
import authRoutes from "./routes/auth.js";
import candidateRoutes from "./routes/candidate.js";

const app = express();

// Get current directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" }
  })
);

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/candidate", candidateRoutes);

// Serve React frontend
const frontendPath = path.resolve(
  __dirname,
  "../../frontend/dist"
);

app.use(express.static(frontendPath));

// React routing fallback
app.get("/{*splat}", (req, res, next) => {
  res.sendFile(path.join(frontendPath, "index.html"), (err) => {
    if (err) next(err);
  });
});

export default app;
