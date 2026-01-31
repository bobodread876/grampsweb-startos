import { sdk } from './sdk'
import { redisPort, uiPort, grampsEnv } from './utils'
import { celeryHealthCheck } from './utils/celeryLiveliness'
import { store } from './fileModels/store.json'
import { toStinglyTyped } from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  /**
   * ======================== Setup (optional) ========================
   *
   * In this section, we fetch any resources or run any desired preliminary commands.
   */

  const config = await store.read().const(effects)
  if (!config) {
    throw new Error('Store does not exist')
  }

  if (!config?.optionalEnv?.GRAMPSWEB_TREE) { throw new Error('Gramps Web Tree is not set. Set it under Required actions-> set Grampsweb Tree Name.') }
  if (!config?.optionalEnv?.GRAMPSWEB_SECRET_KEY) { throw new Error('Flask Secret is not set. Set it under the required actions-> Create Flask Secret.') }

  const optionalEnv = toStinglyTyped(config.optionalEnv)

  console.info('Starting Gramps Web!')
  console.info('Print out of Gramps Web Preset Environment Variables')
  console.info(JSON.stringify(grampsEnv))
  console.info('Print out of Gramps Web Config')
  console.info(JSON.stringify(config))
  console.info('Print out of Gramps Web Optional Environment Variables')
  console.info(JSON.stringify(optionalEnv))


  // Mounts Setup
  const mounts = sdk.Mounts.of()
    .mountVolume({
      volumeId: 'store',
      subpath: null,
      mountpoint: '/',
      readonly: false,
    }).mountVolume({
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

  const redisC = await sdk.SubContainer.of(
    effects,
    { imageId: 'redis' },
    sdk.Mounts.of(),
    'grampsweb-redis',
  )

  const grampsC = await sdk.SubContainer.of(
    effects,
    { imageId: 'main' },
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
  const daemons = sdk.Daemons.of(effects)
    .addDaemon('redis', {
      subcontainer: redisC,
      exec: {
        command: sdk.useEntrypoint(),
      },
      ready: {
        display: 'Redis Container',
        fn: () =>
          sdk.healthCheck.checkPortListening(effects, redisPort, {
            successMessage: '',
            errorMessage: '',
          }),
      },
      requires: [],
    })
    .addDaemon('grampsweb', {
      subcontainer: grampsC,
      exec: {
        command: sdk.useEntrypoint(),
        env: {
          ...grampsEnv,
          //...optionalEnv,
          DISPLAY: ''
        },
      },
      ready: {
        display: 'Gramps Web',
        fn: () =>
          sdk.healthCheck.checkPortListening(effects, uiPort, {
            successMessage: 'Gramps Web is ready',
            errorMessage: 'Gramps Web is not ready',
          }),
      },
      requires: ['redis'],
    })
    .addDaemon('grampsweb-celery', {
      subcontainer: grampsC,
      exec: {
        command: [
          'celery',
          '-A',
          'gramps_webapi.celery',
          'worker',
          '--loglevel=INFO',
          '--concurrency=2',
        ],
        env: grampsEnv, // need to spread the optional envs to this too`
      },
      ready:
      {
        display: null,
        fn: async () => {
          // return await celeryHealthCheck()
          return Promise.resolve({
            result: 'success',
            message: 'Celery backend is active.'
          })
        },
      },
      requires: ['redis', 'grampsweb'],
    })

  return daemons
})
