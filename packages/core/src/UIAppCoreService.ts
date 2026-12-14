import type { UIAppCoreAPI, UIAppRuntimeStatus } from './UIAppCoreAPI.js';

/**
 * The one owner of this app's state.
 *
 * The counter is a placeholder for whatever the product actually does — the
 * point of the shape is that the number lives here, not in the component, so
 * the Eywaria server can read and change it through the same object the screen
 * renders from.
 */
export class UIAppCoreService implements UIAppCoreAPI {
  readonly #listeners = new Set<(count: number) => void>();
  #count = 0;
  #mounted = false;

  ping(): string {
    return 'pong';
  }

  getCount(): number {
    return this.#count;
  }

  increment(): number {
    return this.#publish(this.#count + 1);
  }

  decrement(): number {
    return this.#publish(this.#count - 1);
  }

  reset(): number {
    return this.#publish(0);
  }

  subscribe(listener: (count: number) => void): () => void {
    this.#listeners.add(listener);
    return () => {
      this.#listeners.delete(listener);
    };
  }

  markMounted(): void {
    this.#mounted = true;
  }

  getStatus(): UIAppRuntimeStatus {
    return { mounted: this.#mounted, count: this.#count };
  }

  #publish(count: number): number {
    this.#count = count;
    for (const listener of this.#listeners) listener(count);
    return count;
  }
}

/**
 * The one instance the whole app shares. A second one would let the screen and
 * the Eywaria server each hold their own count.
 */
export const eywariaTplUiappCoreAPI: UIAppCoreAPI = new UIAppCoreService();
