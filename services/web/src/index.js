import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import fetch from "node-fetch";

import renderHome from "./templates/home.js";
import settings from "./settings.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", async (_req, res, next) => {
  try {
    const response = await fetch(`${settings.apiBaseUrl}/tasks`);
    if (!response.ok) {
      throw new Error(`API responded with status ${response.status}`);
    }
    const tasks = await response.json();
    res.send(renderHome(tasks));
  } catch (err) {
    next(err);
  }
});

app.post("/tasks", async (req, res, next) => {
  try {
    const body = new URLSearchParams({
      title: req.body.title ?? "",
      description: req.body.description ?? "",
    });

    const response = await fetch(`${settings.apiBaseUrl}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(body)),
    });

    if (!response.ok) {
      throw new Error(`API responded with status ${response.status}`);
    }

    res.redirect("/");
  } catch (err) {
    next(err);
  }
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).send("<h1>Something went wrong</h1>");
});

app.listen(settings.port, () => {
  console.log(`Web service ready on port ${settings.port}`);
});
