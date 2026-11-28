
import express from "express";
import cors from "cors";
import scanRouter from "./routes/scan.js";

const app = express();
const PORT = 4000;

app.use(
  cors({
    origin: "http://localhost:3000",
  })
);

app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({
    success: true,
    message: "AuditorAI Scanner is running!",
    version: "1.0.0",
  });
});

app.use("/api/scan", scanRouter);

app.listen(PORT, "127.0.0.1", () => {
  console.log("--------------------------------");
  console.log("       AuditorAI Scanner");
  console.log("--------------------------------");
  console.log(`API: http://127.0.0.1:${PORT}`);
  console.log("Status: Running");
});
