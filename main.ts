import fs from "node:fs";
const name = fs.readdirSync("/input")[0];
const lines = fs.readFileSync("/input/" + name, "utf8").split("\n");
if (lines.at(-1) === "") lines.pop();
fs.writeFileSync("/output/" + name.replace(".in", ".out"), lines.map((line) => [...line].reverse().join("") + "\n").join(""));
