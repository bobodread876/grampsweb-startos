import { setupManifest } from '@start9labs/start-sdk'
import { SDKImageInputSpec } from '@start9labs/start-sdk/base/lib/types/ManifestTypes'

const BUILD = process.env.BUILD || ''

const architectures =
  BUILD === 'x86_64' || BUILD === 'aarch64' ? [BUILD] : ['x86_64', 'aarch64']

const grampsDockerTag = 'ghcr.io/gramps-project/grampsweb:25.10.2'

export const manifest = setupManifest({
  id: 'gramps-web',
  title: 'Gramps Web',
  license: 'AGPLv3',
  wrapperRepo: 'https://zlqaokaw5ctxbttex76nvq6ms36sebicucv6basmpwwhgxzjaxmsngid.onion/usr1/gramps-web-startos',
  upstreamRepo: 'https://github.com/gramps-project/gramps-web',
  supportSite: 'https://www.grampsweb.org/development/dev/',
  marketingSite: 'https://www.grampsweb.org/',
  donationUrl: 'https://www.grampsweb.org/contribute/contribute/',
  docsUrl:
    'https://github.com/gramps-project/gramps-web-docs',
  description: {
    short: 'Gramps Web is a genealogical database editor.',
    long: 'Gramps Web is a modern, feature-packed, free & open source web app for browsing and collaboratively editing genealogical databases.',
  },
  volumes: ['main',
    'gramps_users',
    'gramps_index',
    'gramps_thumb_cache',
    'gramps_cache',
    'gramps_secret',
    'gramps_db',
    'gramps_media',
    'gramps_tmp'
  ],
  images: {
    'grampsweb': {
      source: { dockerTag: grampsDockerTag },
      arch: architectures,
    } as SDKImageInputSpec,
    'grampsweb_celery': {
      source: { dockerTag: grampsDockerTag },
      arch: architectures,
    } as SDKImageInputSpec,
    'grampsweb_redis': {
      source: { dockerTag: 'docker.io/library/redis:7.2.4-alpine' },
      arch: architectures,
    } as SDKImageInputSpec,
  },
  hardwareRequirements: {
    arch: architectures,
  },
  alerts: {
    install: null,
    update: null,
    uninstall: null,
    restore: null,
    start: null,
    stop: null,
  },
  dependencies: {},
})
