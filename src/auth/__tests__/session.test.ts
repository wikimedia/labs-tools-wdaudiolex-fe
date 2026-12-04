/**
 * @jest-environment node
 */
/* eslint-env jest */
import {
  clearRequestToken,
  clearSession,
  readRequestToken,
  readSession,
  readToken,
  saveRequestToken,
  saveSession,
} from "../session";

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, value);
    },
  };
}

describe("auth session", () => {
  beforeAll(() => {
    if (typeof globalThis.localStorage === "undefined") {
      Object.defineProperty(globalThis, "localStorage", {
        value: createMemoryStorage(),
        configurable: true,
      });
    }
  });

  beforeEach(() => {
    localStorage.clear();
  });

  test("saves a session token and reads the same token back", () => {
    saveSession({
      token: "jwt-token-123",
      username: "Praveen5638",
      pref_langs: "en,hi",
    });

    expect(readToken()).toBe("jwt-token-123");
    expect(readSession()).toEqual({
      token: "jwt-token-123",
      username: "Praveen5638",
      prefLangs: "en,hi",
    });
  });

  test("clears the token and session on logout", () => {
    saveSession({
      token: "jwt-token-123",
      username: "Praveen5638",
      pref_langs: "en",
    });

    clearSession();

    expect(readToken()).toBeNull();
    expect(readSession()).toBeNull();
  });

  test("saves, reads, and clears the OAuth request token", () => {
    saveRequestToken("req-token-456");
    expect(readRequestToken()).toBe("req-token-456");

    clearRequestToken();
    expect(readRequestToken()).toBeNull();
  });
});
