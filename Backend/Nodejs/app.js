// const http = require("http");

// let server = http.createServer((req, res) => {
//   console.log(req.method);
//   console.log(req.params);
//   //   console.log(req.headers);
//   res.setHeader("Content-Type", "text/html");

//   if (req.url === "/") {
//     res.end("I am form home page");
//   } else if (req.url === "/about") {
//     res.end("<h2>I am from about page</h2>");
//   }

//   //   res.end("<h1>Hello world</h1>");
// });
// server.listen(3000, () => {
//   console.log("Server is running at http://localhost:3000/");
// });

const fs = require("fs");

// crud

// fs.writeFileSync("bio.txt", "hello world");
// fs.writeFileSync("bio.txt", "i am learning nodejs");
// fs.appendFileSync(
//   "bio.txt",
//   "lorewklfsdf fsdkfsdfsdfsd fskdf sdf s dfsdf sd fs df s df sdf "
// );
console.log("hello world");

let data = fs.readFileSync("bio.txt", "utf-8");
// console.log(JSON.parse(JSON.stringify(data)));
// console.log(data.toString());
console.log(data);

console.log("bye to all you");
console.log("bye to all you");
console.log("bye to all you");
console.log("bye to all you");
console.log("bye to all you");
// fs.unlinkSync("bio.txt");

// crud
// async;

// fs.writeFile()
// fs.appendFile()
// fs.readFile()
// fs.unlink()
