import { sdk } from './sdk'

export const { createBackup, restoreInit } = sdk.setupBackups(
  async ({ effects }) => sdk.Backups.ofVolumes('main',
    'gramps_users',
    'gramps_secret',
    'gramps_db',
    'gramps_media',
  ),
)

// @TODO hook into filebrowser for volumes, Let someone pick a folder for media? can they edit it?