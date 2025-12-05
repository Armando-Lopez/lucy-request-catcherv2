type EventCallback<T = unknown> = (data: T) => void;
const eventBus = new Map<string, Set<EventCallback>>();

export const on = <T = unknown>(
  event: string,
  callback: EventCallback<T>
): (() => void) => {
  if (!eventBus.has(event)) {
    eventBus.set(event, new Set());
  }
  eventBus.get(event)!.add(callback as EventCallback);

  return () => {
    const callbacks = eventBus.get(event);
    if (callbacks) {
      callbacks.delete(callback as EventCallback);
      if (callbacks.size === 0) {
        eventBus.delete(event);
      }
    }
  };
};

export const emit = <T = unknown>(event: string, data: T): void => {
  const callbacks = eventBus.get(event);
  if (callbacks) {
    callbacks.forEach((callback) => callback(data));
  }
};
