const express = require("express");
const app = express();
const path = require("path");

// console.log(__dirname);

const port = 3000;
// console.log(path.join(__dirname, "../public"));
const staticPath = path.join(__dirname, "../public");

app.use(express.static(staticPath));

app.get("/", (req, res) => {
  res.send([
    {
      name: "pankaj",
      age: 25,
    },
    {
      name: "pankaj",
      age: 25,
    },
    {
      name: "pankaj",
      age: 25,
    },
    {
      name: "pankaj",
      age: 25,
    },
  ]);
});
// app.get("/about", (req, res) => {
//   res.send("i am from about");
// });

// app.post("/signup", (req, res) => {

//   res.send("Add Successfully data");
// });
// app.post("/login", (req, res) => {
//   res.send("Login Success");
// });

// app.get("/profile", (req, res) => {
//   res.send("User Profile");
// });

// app.put("/profile/edit", (req, res) => {
//   res.send("profile update success");
// });

// app.delete("/profile/delete", (req, res) => {
//   res.send("Profile delete success");
// });
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
