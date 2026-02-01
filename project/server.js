import dotenv from "dotenv";
import express from "express";
import router from "./routes/user_routes.js";
import { connectDB } from "./config/db.js";
import mongoose from "mongoose";

dotenv.config();

const PORT = process.env.PORT || 8000;
const app = express();

app.use(express.json());
app.use("/api/users", router);

connectDB();

mongoose.connection.once("open", () => {
  console.log("connecte to mongo db");
  app.listen(PORT, () => {
    console.log(`server started at port ${PORT}`);
  });
});
