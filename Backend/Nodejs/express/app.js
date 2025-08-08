const express = require("express");
const app = express();
// console.log(app);
const port = 3000;
// app.use((req, res) => {
//   res.send("<h1>kdsfsdfsdffkd</h1>");
// });

// app.get("/", (req, res) => {
//   res.send("kldskfsdfsdf sdfsd f ");
// });
// app.get("/about", (req, res) => {
//   res.send("i am from about ");
// });

//api signup app.post()
// api login app.post()
// api getprofile app.get()
// api  updateprofile app.put()
// api  dleteprofile app.delete()




app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
