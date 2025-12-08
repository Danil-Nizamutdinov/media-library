require("dotenv").config();
const express = require("express");
const sequelize = require("./db");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const router = require("./src/routes");
const fileUpload = require("express-fileupload");
const errorMiddleware = require("./src/middleware/errorMiddleware");
const app = express();
const http = require("http");
const server = http.createServer(app);
const path = require("path");
const cronService = require("./src/services/cronService");

app.use(express.json());
app.use("/static", express.static(path.join(__dirname, "src/static")));
app.use(cookieParser());
app.use(
  cors({
    credentials: true,
    origin: process.env.CLIENT_URL,
  })
);
app.use(fileUpload({}));
app.use("/api", router);
app.use(errorMiddleware);

const PORT = process.env.PORT || 5000;

server.listen(3000, () => {
  console.log("listening on *:3000");
});

const start = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    app.listen(PORT, () => console.log("server start"));
  } catch (e) {
    console.log(e);
  }
};

start();
cronService.init();
