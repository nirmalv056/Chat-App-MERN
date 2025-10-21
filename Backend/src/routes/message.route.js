import express from "express";
const router = express.Router();

router.get("/sent", (req, res) => {
  res.send("Message sent successfully");
});

router.get("/receive", (req, res) => {
  res.send("Message received!");
});

export default router;
