// server.js
import express from "express";
const app = express();

app.get("/", (req, res) => {
  res.json({ ok: true, message: "Hello from Node!" });
});

export default app;

// if (process.env.NODE_ENV !== "test") {
  app.listen(3000, () => console.log("Server running on port 3000"));
// }
