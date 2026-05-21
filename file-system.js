const fs = require("fs");

// Create welcome.txt
fs.writeFileSync("welcome.txt", "Hello Node");

// Read hello.txt
const data = fs.readFileSync("hello.txt", "utf8");

console.log(data);