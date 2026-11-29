
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { nitro } from "nitro/vite";

export default defineConfig({
  base: "/screenshot-to-spark-38871/",

  tanstackStart: {
    server: { entry: "server" },
    prerender: {
      enabled: true,
      autoStaticPathsDiscovery: true,
      crawlLinks: true,
      failOnError: false,
    },
  },

  vite: {
    plugins: [nitro({ preset: "github_pages" })],
  },
});
