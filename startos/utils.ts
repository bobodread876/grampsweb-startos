import { FileHelper, z } from '@start9labs/start-sdk'
import { sdk } from './sdk'

export const uiPort = 5000
export const settings = FileHelper.json(
  { base: sdk.volumes.store, subpath: 'atoll.json' },
  z.looseObject({
    initialPassword: z.string().optional(),
    tree: z.string().optional(),
    registrationDisabled: z.boolean().optional(),
    telemetryDisabled: z.boolean().optional(),
    primaryUrl: z.string().optional(),
  }),
)
export const primaryUrl = sdk.setupPrimaryUrl({
  id: 'set-address',
  hostId: 'web',
  interfaceId: 'web',
  metadata: {
    name: 'Set web address',
    description: 'Choose the address to use in links from Gramps Web.',
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  },
  field: { name: 'URL', description: null },
  get: settings.read((s) => s.primaryUrl),
  set: (effects, url) => settings.merge(effects, { primaryUrl: url }),
})
