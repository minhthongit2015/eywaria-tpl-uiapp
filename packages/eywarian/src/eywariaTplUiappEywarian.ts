// The narrow subpath, not the package root: the root index reaches the agent
// and tool runtimes, which drag the MCP SDK and its Node-only dependencies
// into a browser bundle that never runs any of them - and the build fails on
// `child_process` rather than on anything this app wrote.
import { defineEywarian } from '@eywaria/eywarian-core/define';
import { eywariaTplUiappEywarianAPI, type UIAppEywarianAPI } from './UIAppEywarianAPI.js';
import { describeEcosystem } from './ecosystemDemo.js';
import { setEcosystem } from './eywariaTplUiappEywarianEcosystem.js';

export interface UIAppEywarianPrivateFields {
  templateId: string;
}

export const eywariaTplUiappEywarianDef = defineEywarian<
  UIAppEywarianPrivateFields,
  UIAppEywarianAPI
>({
  id: 'eywaria-tpl-uiapp',
  info: {
    name: 'Web UI App',
    description: 'Browser UI application exposed to the Eywaria ecosystem.',
  },
  privateFields: {
    templateId: 'eywaria-tpl-uiapp',
  },
  api: eywariaTplUiappEywarianAPI,
  /*
    Which hook an Eywarian implements is decided by **who registers it**, not by whether it runs in a
    browser. This app registers itself through its client, so the runtime that resolves the entity is
    the server, across LiteRPC — and a context cannot make that trip: `entityMap` is a `Map`,
    which LiteRPC refuses with its path (`LITE_RPC_UNSUPPORTED_VALUE`), so the activation fails
    rather than handing over a context that only looks right.

    `handleActivate(context)` is for a definition the server's own assembly imports and resolves
    in-process. Then, and only then, wrap the context: `new EywarianContextController(context)`.
  */
  async handleClientActivate(eywaria) {
    setEcosystem(eywaria);
    // Delete this line; it is here so the first run prints proof the ecosystem is reachable.
    console.log('eywariaTplUiappEywarian activated —', await describeEcosystem(eywaria));
  },
  taskHandler: {
    async handle(task) {
      return {
        type: 'text',
        data: `eywaria-tpl-uiapp received task: ${task.id}`,
      };
    },
  },
});
