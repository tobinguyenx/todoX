import express from "express";
import taskRouter from "./routes/taskRouters.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(express.json());
app.use("/video", taskRouter);

connectDB().then(() => {
  app.listen(5009, () => {
    console.log("port chay o tren cong 5000");
  });
});
