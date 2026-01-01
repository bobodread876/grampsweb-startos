import { sdk } from './sdk'
import { redisPort, uiPort, grampsEnv } from './utils'
import { celeryHealthCheck } from './utils/celeryLiveliness'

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
      subpath: null,         // If I move to one volume for backup and another for persist, then make a foldername in the subpath for this volume, the volumeid would change to backup or persist and then the subpath (users, media, ...) would be where the mountpoint is.
      mountpoint: '/app/users',
      readonly: false,
    }).mountVolume({
      volumeId: 'gramps-index',
      subpath: null,
      mountpoint: '/app/indexdir',
      readonly: false,
    }).mountVolume({
      volumeId: 'gramps-thumb-cache',
      subpath: null,
      mountpoint: '/app/thumbnail_cache',
      readonly: false,
    }).mountVolume({
      volumeId: 'gramps-cache',
      subpath: null,
      mountpoint: '/app/cache',
      readonly: false,
    }).mountVolume({
      volumeId: 'gramps-secret',
      subpath: null,
      mountpoint: '/app/secret',
      readonly: false,
    }).mountVolume({
      volumeId: 'gramps-db',
      subpath: null,
      mountpoint: '/root/.gramps/grampsdb',
      readonly: false,
    }).mountVolume({
      volumeId: 'gramps-media',
      subpath: null,
      mountpoint: '/app/media',
      readonly: false,
    }).mountVolume({
      volumeId: 'gramps-tmp',
      subpath: null,
      mountpoint: '/tmp',
      readonly: false,
    })

  // Subcontainer Setup

  const grampswebRedisC = await sdk.SubContainer.of(
    effects,
    { imageId: 'grampswebredis' },
    null,
    'grampsweb-redis',
  )

  const grampswebCeleryC = await sdk.SubContainer.of(
    effects,
    { imageId: 'grampswebcelery' },
    mounts,
    'grampsweb-celery',
  )

  const grampswebC = await sdk.SubContainer.of(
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
      subcontainer: grampswebRedisC,
      exec: {
        command: 'redis-server',
      },
      ready: {
        display: 'Redis Container',
        fn: () =>
          sdk.healthCheck.checkPortListening(effects, redisPort, {
            successMessage: 'grampsweb-redis successfully started',
            errorMessage: 'grampsweb-redis had an error and could not start',
          }),
      },
      requires: [],
    })
    .addDaemon('grampsweb', {
      subcontainer: grampswebC,
      exec: {
        command: ['/docker-entrypoint.sh'],
        env: grampsEnv,
      },
      ready: {
        display: 'Gramps Web',
        fn: () =>
          sdk.healthCheck.checkPortListening(effects, uiPort, {
            successMessage: 'Gramps Web is ready',
            errorMessage: 'Gramps Web is not ready',
          }),
      },
      requires: ['grampsweb-redis'],
    })
    .addDaemon('grampsweb-celery', {
      subcontainer: grampswebCeleryC,
      exec: {
        command: [
          'celery', '-A', 'gramps_webapi.celery', 'worker', '--loglevel=INFO', '--concurrency=2',
        ],
        env: grampsEnv,
      },
      ready: {
        display: 'Celery Worker',
        fn: async () => {
          return await celeryHealthCheck()
        },
      },
      requires: ['grampsweb-redis', 'grampsweb'],
    })

  return daemons
})
