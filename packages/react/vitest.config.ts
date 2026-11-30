import { defineConfig } from "vitest/config";

export default defineConfig({
  // The workspace root also has a React copy; framer-motion must share the package's one.
  resolve: { dedupe: ["react", "react-dom"] },
  esbuild: {
    jsx: "automatic",
  },
  test: {
    environment: "jsdom",
    globals: true,
    server: { deps: { inline: ["framer-motion"] } },
    setupFiles: ["./vitest.setup.ts"],
  },
});
