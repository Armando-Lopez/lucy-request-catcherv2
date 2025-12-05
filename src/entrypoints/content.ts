// entrypoints/example-ui.content/index.ts
import App from "@/entrypoints/popup/App.svelte";
import { mount, unmount } from "svelte";
import {
  browser,
  createShadowRootUi,
  defineContentScript,
  injectScript,
} from "#imports";
import { spiesStore } from "@/services/storage";

export default defineContentScript({
  matches: ["<all_urls>"],
  runAt: "document_start",

  async main(ctx) {
    const script = document.createElement("script");
    script.type = "module";
    script.src = browser.runtime.getURL("/lucy.js");
    // script.onload = () => script.remove(); // Limpieza opcional
    (document.head || document.documentElement).appendChild(script);
    // await injectScript("/lucy.js", {
    //   // keepInDom: true,
    // });

    window.addEventListener("message", (event) => {
      if (event.source !== window) return;
      if (event.origin !== window.location.origin) return;
      processMessage(event.data);
    });
  },
});

async function processMessage(message: any) {
  const port = browser.runtime.connect();
  if (message.action === "SAVE_REQUEST_SPY") {
    port.postMessage(message);
  }
}
