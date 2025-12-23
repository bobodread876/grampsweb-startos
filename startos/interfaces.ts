import { sdk } from './sdk';
import { uiPort, redisPort } from './utils';

export const setInterfaces = sdk.setupInterfaces(
  async ({ effects }) => {
    const uiMulti = sdk.MultiHost.of(effects, 'ui-multi');
    const uiMultiOrigin = await uiMulti.bindPort(uiPort, {
      protocol: 'http',
    });

    const grampsweb = sdk.createInterface(effects, {
      name: 'Gramps Web',
      id: 'grampsweb',
      description: 'Gramps Web interface',
      type: 'ui',
      masked: false,
      schemeOverride: null,
      username: null,
      path: '',
      query: {},
    });

    return [
      await uiMultiOrigin.export([grampsweb]),
    ];
  }
);