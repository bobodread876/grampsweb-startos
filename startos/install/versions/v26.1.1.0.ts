import { VersionInfo } from '@start9labs/start-sdk'

export const v_26_1_1_0 = VersionInfo.of({
  version: '26.1.1:0-alpha',
  releaseNotes: 'Initial Release for StartOS 0.4.0',
  migrations: {
    up: async ({ effects }) => { },
    down: async ({ effects }) => { },
  },
})
