import { reactRouter } from "@react-router/dev/vite";
import { installGlobals } from "@remix-run/node";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import dotenv from "dotenv";

// This installs globals such as "fetch", "Response", "Request" and "Headers".
installGlobals();

export default defineConfig(({ command, mode }) => {
  const isBuild = command === "build" && mode === "production";
  if (isBuild) {
    dotenv.config();
  }
  return {
    base: isBuild ? process.env.VITE_S3_BASE_URL || "/" : "/",
    plugins: [tailwindcss(), reactRouter(), tsconfigPaths()],
  };
});
