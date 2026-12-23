const {readFileSync: read} = require("fs");
const a = read("blocks.txt","utf8").trim().split(/\s+/);
const t = a.reduce((s,x) => s + Number(x), 0);
console.log(t + (a.length - 1) * Number(read("pause.txt")));
