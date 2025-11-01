import express from "express";
import mongoose from "mongoose";
import morgan from "morgan";
import cors from "cors";

import config from "./settings.js";
import taskRouter from "./routes/tasks.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/tasks", taskRouter);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "internal error" });
});

mongoose
  .connect(config.mongoUri, { dbName: config.mongoDbName })
  .then(() => {
    app.listen(config.port, () => {
      console.log(`API service ready on port ${config.port}`);
    });
  })
  .catch((err) => {
    console.error("Mongo connection failed", err);
    process.exit(1);
  });
