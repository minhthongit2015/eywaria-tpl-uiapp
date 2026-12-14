/** What the app reports about itself when the Eywaria server asks. */
export interface UIAppRuntimeStatus {
  mounted: boolean;
  count: number;
}

/**
 * Every renderer-independent capability this app owns, as one contract.
 *
 * The browser entry reaches product behaviour only through the exported
 * instance of this interface, and the Eywarian API exposes that same instance
 * under its `core` branch — so a server-driven increment and a clicked one
 * change the same number.
 */
export interface UIAppCoreAPI {
  /** @eywariaEffect read */
  ping(): string;
  /** @eywariaEffect read */
  getCount(): number;
  increment(): number;
  decrement(): number;
  reset(): number;
  /** Registers a listener for every count change. Returns its exact remover. */
  subscribe(listener: (count: number) => void): () => void;
  markMounted(): void;
  /** @eywariaEffect read */
  getStatus(): UIAppRuntimeStatus;
}
