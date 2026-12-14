import { describe, expect, it } from 'vitest';
import { eywarianId } from '@eywaria/eywarian-core';
import { eywariaTplUiappCoreAPI } from '@eywaria-tpl-uiapp/core';
import {
  eywariaTplUiappEywarianAPI,
  eywariaTplUiappEywarianDef,
} from '@eywaria-tpl-uiapp/eywarian';

describe('eywariaTplUiappEywarian definition', () => {
  it('should declare a stable id and a described identity', () => {
    expect(eywariaTplUiappEywarianDef.id).toBe(eywarianId('eywaria-tpl-uiapp'));
    expect(eywariaTplUiappEywarianDef.info.name).toBeTruthy();
    expect(eywariaTplUiappEywarianDef.info.description).toBeTruthy();
  });

  it('should hand the server the same API object the definition carries', () => {
    expect(eywariaTplUiappEywarianDef.api).toBe(eywariaTplUiappEywarianAPI);
    expect(eywariaTplUiappEywarianAPI.core.ping()).toBe('pong');
  });

  it('should change the same number the screen renders, not a copy of it', () => {
    const before = eywariaTplUiappCoreAPI.getCount();

    eywariaTplUiappEywarianAPI.core.increment();

    expect(eywariaTplUiappCoreAPI.getCount()).toBe(before + 1);

    eywariaTplUiappEywarianAPI.core.reset();
  });
});
