require("dotenv").config();
const express = require("express");
const app = express();
const router = require("./routes/userroute");
const db = require("./config/dbconnect");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const port = 7777;
const hostname = "127.0.0.1";

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173", // or wherever your React frontend runs

    credentials: true, // allow cookies to be sent
    allowedHeaders: ["Authorization", "Content-Type"],
  })
);

app.use("/api/user", router);

db().then(() => {
  console.log("db connected");

  app.listen(port, hostname, () => {
    console.log(`server is stated at http://${hostname}:${port}`);
  });
});
