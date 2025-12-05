export const generateId = () =>
  `${Date.now().toString(36)}${Math.random().toString(36)}`.toLowerCase();

export function isValidJSON(str: string) {
  try {
    JSON.parse(str);
    return true;
  } catch (e) {
    return false;
  }
}

export function validURL(str: string) {
  try {
    return new URL(str);
  } catch (e) {
    return null;
  }
}
