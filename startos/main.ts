import { sdk } from './sdk'
import { redisPort, uiPort, grampsEnv } from './utils'

export const main = sdk.setupMain(async ({ effects, started }) => {
  /**
   * ======================== Setup (optional) ========================
   *
   * In this section, we fetch any resources or run any desired preliminary commands.
   */
  console.info('Starting Gramps Web!')

  // Mounts Setup
  const mounts = sdk.Mounts.of()
    .mountVolume({
      volumeId: 'gramps-users',
      subpath: '',         // If I move to one volume for backup and another for persist, then make a foldername in the subpath for this volume, the volumeid would change to backup or persist and then the subpath (users, media, ...) would be where the mountpoint is.
      mountpoint: '/app/users',
      readonly: false,
    }).mountVolume({
      volumeId: 'gramps-index',
      subpath: '',
      mountpoint: '/app/indexdir',
      readonly: false,
    }).mountVolume({
      volumeId: 'gramps-thumb-cache',
      subpath: '',
      mountpoint: '/app/thumbnail_cache',
      readonly: false,
    }).mountVolume({
      volumeId: 'gramps-cache',
      subpath: '',
      mountpoint: '/app/cache',
      readonly: false,
    }).mountVolume({
      volumeId: 'gramps-secret',
      subpath: '',
      mountpoint: '/app/secret',
      readonly: false,
    }).mountVolume({
      volumeId: 'gramps-db',
      subpath: '',
      mountpoint: '/root/.gramps/grampsdb',
      readonly: false,
    }).mountVolume({
      volumeId: 'gramps-media',
      subpath: '',
      mountpoint: '/app/media',
      readonly: false,
    }).mountVolume({
      volumeId: 'gramps-tmp',
      subpath: '',
      mountpoint: '/tmp',
      readonly: false,
    })

  // Subcontainer Setup

  const grampswebRedis = await sdk.SubContainer.of(
    effects,
    { imageId: 'grampsweb-redis' },
    sdk.Mounts.of(),
    'grampsweb-redis',
  )

  const grampswebCelery = await sdk.SubContainer.of(
    effects,
    { imageId: 'grampsweb-celery' },
    mounts,
    'grampsweb-celery',
  )

  const grampsweb = await sdk.SubContainer.of(
    effects,
    { imageId: 'grampsweb' },
    mounts,
    'grampsweb',
  )


  /**
   * ======================== Daemons ========================
   *
   * In this section, we create one or more daemons that define the service runtime.
   *
   * Each daemon defines its own health check, which can optionally be exposed to the user.
   */
  const daemons = sdk.Daemons.of(effects, started)
    .addDaemon('grampsweb-redis', {
      subcontainer: grampswebRedis,
      exec: {
        command: 'redis-server',
      },
      ready: {
        display: null,
        fn: () =>
          sdk.healthCheck.checkPortListening(effects, redisPort, {
            successMessage: 'grampsweb_redis successfully started',
            errorMessage: 'grampsweb_redis had an error and could not start',
          }),
      },
      requires: [],
    })
    .addDaemon('grampsweb', {
      subcontainer: grampsweb,
      exec: {
        command: ['/docker-entrypoint.sh'],
        env: grampsEnv,
      },
      ready: {
        display: 'Gramps Web',
        fn: () =>
          sdk.healthCheck.checkPortListening(effects, uiPort, { // change to 'runHealthScript' and run the checkWorkerStatus script
            successMessage: 'Gramps Web is ready',
            errorMessage: 'Gramps Web is not ready',
          }),
      },
      requires: ['grampsweb-redis'],
    })
    .addDaemon('grampsweb-celery', {
      subcontainer: grampswebCelery,
      exec: {
        command: [
          'celery', '-A', 'gramps_webapi.celery', 'worker', '--loglevel=INFO', '--concurrency=2',
        ],
        env: grampsEnv,
      },
      ready: {
        display: null,
        fn: () =>
          sdk.healthCheck.checkPortListening(effects, uiPort, {
            successMessage: 'celery worker started successfully',
            errorMessage: 'celery worker experienced an error while starting',
          }),
      },
      requires: ['grampsweb-redis', 'grampsweb'],
    })

  return daemons
})
