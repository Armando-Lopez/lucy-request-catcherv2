import { trapsStore } from "@/services/storage";

export const getTraps = async () => {
  const traps = await trapsStore.getValue();
  const sortedTraps = traps.toSorted((a, b) => a.name.localeCompare(b.name));
  return sortedTraps;
};
