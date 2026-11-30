import { sdk } from './sdk'

export const { createBackup, restoreInit } = sdk.setupBackups(async () =>
  sdk.Backups.ofVolumes(
    'store',
    'gramps-users',
    'gramps-secret',
    'gramps-db',
    'gramps-media',
    'gramps-backups',
    'gramps-index',
  ),
)
