import { VersionInfo } from '@start9labs/start-sdk'

export const v_25_10_2_0 = VersionInfo.of({
  version: '25.10.2:0-alpha',
  releaseNotes: 'Initial Release for StartOS 0.4.0',
  migrations: {
    up: async ({ effects }) => { },
    down: async ({ effects }) => { },
  },
})
