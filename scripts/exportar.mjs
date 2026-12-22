// Genera el sitio estático en /out. La ruta base se cambia con NEXT_PUBLIC_BASE_PATH.
import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const env = { ...process.env, NEXT_OUTPUT: "export", NEXT_PUBLIC_BASE_PATH: process.env.NEXT_PUBLIC_BASE_PATH ?? "/universidadsonsonate" };
const { status } = spawnSync(process.execPath, ["node_modules/next/dist/bin/next", "build"], { stdio: "inherit", env });
if (status === 0) writeFileSync("out/.nojekyll", "");
process.exit(status ?? 1);
