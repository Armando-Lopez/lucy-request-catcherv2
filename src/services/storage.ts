import type { Trap } from "@/types/trap";
import { storage } from "@wxt-dev/storage";
import type { RequestSpy } from "@/modules/request-spies/types";

export const trapsStore = storage.defineItem<Trap[]>("local:traps", {
  fallback: [],
});

export const spiesStore = storage.defineItem<RequestSpy[]>("session:spies", {
  fallback: [],
});

export const enabledStore = storage.defineItem<boolean>("local:enabled", {
  fallback: true,
});

export function getValueFromStorage(key: string) {
  return new Promise((resolve) => {
    chrome.storage.local.get(key, (result: any) => {
      resolve(result[key] ? JSON.parse(result[key]) : (undefined as any));
    });
  });
}
export function setValueInStorage(key: string, value: any) {
  return new Promise((resolve) => {
    chrome.storage.local.set({ [key]: JSON.stringify(value) }, (): void => {
      resolve({ key: value });
    });
  });
}
