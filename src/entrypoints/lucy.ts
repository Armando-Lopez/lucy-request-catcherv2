import { browser } from "wxt/browser";
import { defineUnlistedScript } from "wxt/utils/define-unlisted-script";
import { RequestSpy } from "@/modules/request-spies/types";
import { generateId } from "@/utils";

function buildFetchInterceptor() {
  const originalFetch = window.fetch;
  // console.log(window.fetch);
  window.fetch = async (...args: Parameters<typeof window.fetch>) => {
    try {
      console.log("args", args);
      const [input, rest] = args;
      const url =
        typeof input === "string" ? input : ((input as any)?.url ?? "");
      if (!url) return originalFetch(...args); // If no url, return the original fetch

      const method = (input as any)?.method ?? rest?.method ?? "GET";
      const originalResponse = await originalFetch(...args);

      // Clone the response to get the headers and body
      const responseClone = originalResponse.clone();
      const isJSON = responseClone.headers
        ?.get("Content-Type")
        ?.includes("application/json");
      if (!isJSON) {
        return originalResponse;
      }
      const data = await responseClone.json();
      window.postMessage(
        {
          action: "SAVE_REQUEST_SPY",
          data: {
            id: generateId(),
            url,
            method,
            statusCode: originalResponse.status,
            response: data,
            webSite: window.location.origin,
            captured: false,
          } satisfies RequestSpy,
        },
        window.location.origin
      );
      return originalResponse;
    } catch (error) {
      console.error("Lucy error in fetch", error);
      return originalFetch(...args);
    }
  };
}

export default defineUnlistedScript(() => {
  console.log("Lucy script loaded");
  buildFetchInterceptor();
});
