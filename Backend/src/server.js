import express from "express";
const app = express();


import dotenv from "dotenv";
dotenv.config();

// make ready fro deployment
import path from "path";
const __dirname = path.resolve();
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../Frontend/dist")));
  app.get("", (req, res) => {
    res.sendFile(
      path.resolve(__dirname, "../Frontend", "dist", "index.html")
    );
  });
}
import authRoutes from "./routes/auth.route.js";
app.use("/api/auth", authRoutes);

import messageRoutes from "./routes/message.route.js";
app.use("/api/messages", messageRoutes);


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server is running on port:" + PORT);
});
