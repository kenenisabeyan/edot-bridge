import { createRequire } from "module";

const require = createRequire(import.meta.url);
require("./register-alias.cjs");
require("ts-node").register({
  compilerOptions: { module: "CommonJS", moduleResolution: "node" },
  transpileOnly: true,
});
require("./skillbridge.test.ts");
