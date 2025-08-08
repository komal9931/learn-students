require("dotenv").config();
const express = require("express");
const app = express();
const db = require("./config/connect");
const userRoutes = require("./controllers/usercontroller");

const port = 7777;
const hostname = "127.0.0.1";
app.use(express.json());
app.use("/api", userRoutes);
db().then(() => {
  console.log("db connected");

  app.listen(port, hostname, () => {
    console.log(`server is stated at http://${hostname}:${port}`);
  });
});
