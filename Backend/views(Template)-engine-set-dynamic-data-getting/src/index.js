const path = require("path");
const express = require("express");
const app = express();

// const filepath = path.join(__dirname, "../public");
// console.log(filepath);
const port = 8000;
const hostName = "127.0.0.1";
// console.log(__filename);
//
// app.use(express.static(path.join(filepath)));

// to set the view engine
app.set("view engine", "hbs");


// template egine route
// app.get("", (req, res) => {
//   res.render("index");
// });

// DYNAMIC DATA SETTING FROMM SERVER

app.get("", (req, res) => {
  res.render("index", {
    newdata: "Nodejs and JavaScript",
  });
});

app.get("/", (req, res) => {
  //   res.send("Hello World");
  //   res.write("hello world");
  //   res.send("<h1>dfasfdafhdfj</h1>");
  //   res.send([
  //     {
  //       name: "Felix",
  //       age: 25,
  //       city: "London",
  //     },
  //     {
  //       name: "Felix",
  //       age: 25,
  //       city: "London",
  //     },
  //     {
  //       name: "Felix",
  //       age: 25,
  //       city: "London",
  //     },
  //     {
  //       name: "Felix",
  //       age: 25,
  //       city: "London",
  //     },
  //     {
  //       name: "Felix",
  //       age: 25,
  //       city: "London",
  //     },
  //   ]);
  //   res.json("hello world");
});

app.listen(port, hostName, () => {
  console.log(`Server running at http://${hostName}:${port}`);
});
