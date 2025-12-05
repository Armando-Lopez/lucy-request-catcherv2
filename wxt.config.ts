import { defineConfig } from "wxt";
import tailwindcss from "@tailwindcss/vite";

// See https://wxt.dev/api/config.html
export default defineConfig({
  srcDir: "src",
  imports: false,
  modules: ["@wxt-dev/module-svelte"],
  vite: () => ({
    plugins: [tailwindcss()],
  }),
  manifest: {
    permissions: ["scripting", "storage", "tabs", "activeTab"],
    web_accessible_resources: [
      {
        resources: ["iframe.html"],
        matches: ["<all_urls>"],
      },
      {
        resources: ["lucy.js"],
        matches: ["<all_urls>"],
      },
    ],
  },
});
