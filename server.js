import express from "express";
import cors from "cors"
import dotenv from "dotenv"
import mongoose from "mongoose";
import itemRoutes from "./routes/itemRoutes.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/items", itemRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(process.env.PORT, () => console.log("Server on " + process.env.PORT)))
  .catch(err => { console.error(err); process.exit(1); });