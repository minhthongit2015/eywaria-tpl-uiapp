import { describe, expect, it, vi } from 'vitest';
import { UIAppCoreService } from '@eywaria-tpl-uiapp/core';

describe('UIAppCoreService count', () => {
  it('should start at zero and answer ping so a connected server can prove it is alive', () => {
    const core = new UIAppCoreService();

    expect(core.getCount()).toBe(0);
    expect(core.ping()).toBe('pong');
  });

  it('should move the count by exactly one per call, in both directions', () => {
    const core = new UIAppCoreService();

    expect(core.increment()).toBe(1);
    expect(core.increment()).toBe(2);
    expect(core.decrement()).toBe(1);
    expect(core.getCount()).toBe(1);
  });

  it('should go negative rather than clamp, because nothing here says it cannot', () => {
    const core = new UIAppCoreService();

    expect(core.decrement()).toBe(-1);
  });

  it('should reset to zero', () => {
    const core = new UIAppCoreService();
    core.increment();

    expect(core.reset()).toBe(0);
  });

  it('should notify subscribers of every change and remove exactly the listener it was given', () => {
    const core = new UIAppCoreService();
    const listener = vi.fn();
    const unsubscribe = core.subscribe(listener);

    core.increment();
    core.decrement();
    expect(listener).toHaveBeenNthCalledWith(1, 1);
    expect(listener).toHaveBeenNthCalledWith(2, 0);

    unsubscribe();
    core.increment();
    expect(listener).toHaveBeenCalledTimes(2);
  });

  it('should report mount state and the live count in its status', () => {
    const core = new UIAppCoreService();

    expect(core.getStatus()).toEqual({ mounted: false, count: 0 });

    core.markMounted();
    core.increment();

    expect(core.getStatus()).toEqual({ mounted: true, count: 1 });
  });
});
