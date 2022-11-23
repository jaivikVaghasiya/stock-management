import express from "express";
import dotenv from "dotenv";
import ConnectToDataBase from "./config/connection.js";
import routers from "./routes/index.js";
import fileUpload from "express-fileupload";

dotenv.config();
const app = express();
const port = process.env.PORT;
ConnectToDataBase();

app.use("/uploads", express.static("./uploads"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(fileUpload());
app.use("/admin", routers);
app.listen(port, () => {
  console.log(process.env.BASE_URL);
});
