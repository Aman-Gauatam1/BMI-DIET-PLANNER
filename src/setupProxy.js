const express = require("express");
const chatHandler = require("../server/chatHandler");

// CRA dev server hook: serves /api/chat locally. On Vercel, api/chat.js handles it.
module.exports = function setupProxy(app) {
  app.post("/api/chat", express.json({ limit: "64kb" }), chatHandler);
};
