import { utils } from '@start9labs/start-sdk'
import { sdk } from '../sdk'
import { settings } from '../utils'

export const seedOwner = sdk.setupOnInit(async (effects, kind) => {
  if (kind !== 'install' || (await settings.read().once())) return
  await settings.write(effects, {
    initialPassword: utils.getDefaultString({
      charset: 'a-z,A-Z,0-9',
      len: 32,
    }),
  })
})
