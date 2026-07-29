import { cp, mkdir } from "node:fs/promises";

await mkdir("public/assets", { recursive: true });
await cp("index.html", "public/index.html");
await cp("styles.css", "public/styles.css");
await cp("script.js", "public/script.js");
await cp("assets", "public/assets", { recursive: true });
