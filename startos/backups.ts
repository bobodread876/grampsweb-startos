import { sdk } from './sdk'

export const { createBackup, restoreInit } = sdk.setupBackups(
  async ({ effects }) => sdk.Backups.ofVolumes(
    'gramps-users',
    'gramps-secret',
    'gramps-db',
    'gramps-media',
  ),
)

// @TODO hook into filebrowser for volumes, Let someone pick a folder for media? can they edit it?