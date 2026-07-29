import { cp, mkdir, rm } from "node:fs/promises";

await rm("dist", { recursive: true, force: true });
await mkdir("dist/client/assets", { recursive: true });
await mkdir("dist/server", { recursive: true });
await mkdir("dist/.openai", { recursive: true });
await cp("index.html", "dist/client/index.html");
await cp("styles.css", "dist/client/styles.css");
await cp("script.js", "dist/client/script.js");
await cp("assets", "dist/client/assets", { recursive: true });
await cp("server/index.js", "dist/server/index.js");
await cp(".openai/hosting.json", "dist/.openai/hosting.json");
