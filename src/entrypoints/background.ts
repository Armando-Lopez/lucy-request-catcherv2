import { RequestSpy } from "@/modules/request-spies/types";
import { spiesStore } from "@/services/storage";
import { browser } from "wxt/browser";
import { defineBackground } from "wxt/utils/define-background";

export default defineBackground(() => {
  const ports: any = {
    popup: null,
    "content-script": null,
  };

  browser.runtime.onConnect.addListener((connectedPort) => {
    ports[connectedPort.name] = connectedPort;
    const port = ports[connectedPort.name];

    port.onDisconnect.addListener(() => {
      ports[connectedPort.name] = null;
    });

    port.onMessage.addListener(async (msg: any) => {
      const targetPort = ports[msg.to];
      if (targetPort) {
        targetPort.postMessage(msg);
        return;
      }
      // console.warn(`Target port "${msg.to}" not found or not connected`);
      if (msg.action === "SAVE_REQUEST_SPY") {
        await saveRequestSpy(msg.data);
      }
    });
    // return true;
  });

  // console.log("Hello background!", { id: browser.runtime.id });
});

async function saveRequestSpy(spy: RequestSpy) {
  const savedSpies = await spiesStore.getValue();
  if (savedSpies.length >= 30) {
    savedSpies.pop();
  }
  savedSpies.unshift(spy);
  await spiesStore.setValue(savedSpies);
}
