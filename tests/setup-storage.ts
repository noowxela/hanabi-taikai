const store = new Map<string, string>();

const localStorage = {
  getItem(key: string): string | null {
    return store.has(key) ? store.get(key)! : null;
  },
  setItem(key: string, value: string): void {
    store.set(key, String(value));
  },
  removeItem(key: string): void {
    store.delete(key);
  },
  clear(): void {
    store.clear();
  },
};

Object.defineProperty(globalThis, 'window', {
  value: { localStorage },
  configurable: true,
});

export function resetStorage(): void {
  store.clear();
}

export function rawStorage(): Map<string, string> {
  return store;
}
