import { setupManifest } from '@start9labs/start-sdk'
import { short, long } from './i18n'

export const manifest = setupManifest({
  id: 'grampsweb',
  title: 'Gramps Web',
  license: 'AGPL-3.0',
  packageRepo: 'https://github.com/bobodread876/grampsweb-startos',
  upstreamRepo: 'https://github.com/gramps-project/gramps-web',
  marketingUrl: 'https://www.grampsweb.org/',
  donationUrl: 'https://www.grampsweb.org/contribute/contribute/',
  description: { short, long },
  volumes: [
    'store',
    'gramps-users',
    'gramps-secret',
    'gramps-db',
    'gramps-media',
    'gramps-index',
    'gramps-cache',
    'gramps-tmp',
    'gramps-backups',
  ],
  images: {
    web: {
      source: {
        dockerTag:
          'ghcr.io/gramps-project/grampsweb:26.11.3@sha256:bf672745c0428ec37f398f51a89e07a0dabe4f2abc1038fd0952e358ae0228a3',
      },
      arch: ['x86_64', 'aarch64'],
    },
    valkey: {
      source: {
        dockerTag:
          'valkey/valkey:8-alpine@sha256:9971099af41c36e887aabdfe22b80c0fe45df949163dfc9cb434febc57cfc3fc',
      },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
