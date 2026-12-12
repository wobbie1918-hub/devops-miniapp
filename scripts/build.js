import { cp, mkdir, rm } from "node:fs/promises";

await rm("dist", { recursive: true, force: true });
await mkdir("dist", { recursive: true });
await cp("index.html", "dist/index.html");
await cp("style.css", "dist/style.css");
await cp("app.js", "dist/app.js");
await cp("src", "dist/src", { recursive: true });
console.log("Build sikeres: a webalkalmazás a dist/ mappába került.");
