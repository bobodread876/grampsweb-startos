import { sdk } from './sdk'
import { settings, primaryUrl } from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  const address = await primaryUrl.bestUsable(effects).const()
  if (!address) throw new Error('Select a web address for Gramps Web.')
  const config = await settings.read().const(effects)
  const mounts = sdk.Mounts.of()
    .mountVolume({
      volumeId: 'store',
      mountpoint: '/run/gramps-startos',
      subpath: null,
      readonly: true,
    })
    .mountVolume({
      volumeId: 'gramps-users',
      mountpoint: '/app/users',
      subpath: null,
      readonly: false,
    })
    .mountVolume({
      volumeId: 'gramps-secret',
      mountpoint: '/app/secret',
      subpath: null,
      readonly: false,
    })
    .mountVolume({
      volumeId: 'gramps-db',
      mountpoint: '/root/.gramps/grampsdb',
      subpath: null,
      readonly: false,
    })
    .mountVolume({
      volumeId: 'gramps-media',
      mountpoint: '/app/media',
      subpath: null,
      readonly: false,
    })
    .mountVolume({
      volumeId: 'gramps-backups',
      mountpoint: '/app/backups',
      subpath: null,
      readonly: false,
    })
    .mountVolume({
      volumeId: 'gramps-index',
      mountpoint: '/app/indexdir',
      subpath: null,
      readonly: false,
    })
    .mountVolume({
      volumeId: 'gramps-cache',
      mountpoint: '/app/cache',
      subpath: null,
      readonly: false,
    })
    .mountVolume({
      volumeId: 'gramps-tmp',
      mountpoint: '/tmp',
      subpath: null,
      readonly: false,
    })
    .mountAssets({ subpath: null, mountpoint: '/opt/startos' })
  const web = sdk.SubContainer.of(effects, { imageId: 'web' }, mounts, 'web')
  const queue = sdk.SubContainer.of(
    effects,
    { imageId: 'valkey' },
    sdk.Mounts.of(),
    'queue',
  )
  const broker = 'redis://127.0.0.1:6379/0'
  const env = {
    GRAMPSWEB_TREE: config?.tree ?? 'Gramps Web',
    GRAMPSWEB_BASE_URL: new URL(address).origin,
    GRAMPSWEB_BACKUP_DIR: '/app/backups',
    GRAMPSWEB_DISABLE_TELEMETRY: JSON.stringify(
      config?.telemetryDisabled ?? true,
    ),
    GRAMPSWEB_REGISTRATION_DISABLED: JSON.stringify(
      config?.registrationDisabled ?? false,
    ),
    GRAMPSWEB_CELERY_CONFIG__broker_url: broker,
    GRAMPSWEB_CELERY_CONFIG__result_backend: broker,
    GRAMPSWEB_RATELIMIT_STORAGE_URI: 'redis://127.0.0.1:6379/1',
    GUNICORN_NUM_WORKERS: '2',
  }
  return sdk.Daemons.of(effects)
    .addDaemon('queue', {
      subcontainer: queue,
      exec: {
        command: [
          'valkey-server',
          '--bind',
          '127.0.0.1',
          '--save',
          '',
          '--appendonly',
          'no',
        ],
      },
      ready: {
        display: null,
        fn: () =>
          sdk.healthCheck.runHealthScript(['valkey-cli', 'ping'], queue, {
            message: () => 'Queue ready',
            errorMessage: 'Waiting for the queue',
          }),
      },
      requires: [],
    })
    .addOneshot('owner', {
      subcontainer: web,
      exec: {
        command: sdk.useEntrypoint(['python3', '/opt/startos/ensure-owner.py']),
        env,
      },
      requires: ['queue'],
    })
    .addDaemon('web', {
      subcontainer: web,
      exec: { command: sdk.useEntrypoint(), env },
      ready: {
        display: 'Family tree',
        gracePeriod: 150000,
        fn: () =>
          sdk.healthCheck.runHealthScript(
            [
              'python3',
              '-c',
              "import urllib.request; urllib.request.urlopen('http://127.0.0.1:5000/', timeout=5).read(1)",
            ],
            web,
            {
              message: () => 'Gramps Web is ready.',
              errorMessage: 'Waiting for Gramps Web.',
            },
          ),
      },
      requires: ['owner'],
    })
    .addDaemon('worker', {
      subcontainer: web,
      exec: {
        command: sdk.useEntrypoint([
          'celery',
          '-A',
          'gramps_webapi.celery',
          'worker',
          '--loglevel=INFO',
          '--concurrency=2',
          '--hostname=worker@grampsweb',
        ]),
        env,
      },
      ready: {
        display: 'Background jobs',
        gracePeriod: 90000,
        fn: () =>
          sdk.healthCheck.runHealthScript(
            [
              'celery',
              '--broker',
              broker,
              'inspect',
              'ping',
              '--destination',
              'worker@grampsweb',
              '--timeout',
              '4',
            ],
            web,
            {
              message: () => 'The background worker is responding.',
              errorMessage: 'The background worker did not respond.',
            },
          ),
      },
      requires: ['web'],
    })
})
