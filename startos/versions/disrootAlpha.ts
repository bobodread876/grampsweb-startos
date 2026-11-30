import { readdir, rename, stat } from 'node:fs/promises'
import { T, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'
import { settings } from '../utils'

// Reject additional options before writing anything. They can select a different
// database, media directory or identity provider.
const localTree = z.strictObject({
  serviceOptions: z
    .strictObject({
      isSMTPEnabled: z.literal(false).optional(),
      isOIDCEnabled: z.literal(false).optional(),
      isLLMEnabled: z.literal(false).optional(),
    })
    .optional(),
  optionalEnv: z.strictObject({
    GRAMPSWEB_TREE: z
      .string()
      .min(1)
      .refine((name) => name.trim() !== '' && name.trim() !== '*'),
    GRAMPSWEB_SECRET_KEY: z.string().min(1),
    GRAMPSWEB_REGISTRATION_DISABLED: z.boolean().optional(),
    GRAMPSWEB_DISABLE_TELEMETRY: z.boolean().optional(),
  }),
})

async function checkStoredTree(name: string) {
  const trees = sdk.volumes['gramps-db']
  const entries = await readdir(trees.path, { withFileTypes: true })
  const dirs = entries.filter((entry) => entry.isDirectory())
  if (dirs.length !== 1) {
    throw new Error('This upgrade requires exactly one stored family tree.')
  }
  const dir = dirs[0].name
  const [storedName, backend, database, users] = await Promise.all([
    trees.readFile(dir + '/name.txt', 'utf8'),
    trees.readFile(dir + '/database.txt', 'utf8'),
    stat(trees.subpath(dir + '/sqlite.db')),
    stat(sdk.volumes['gramps-users'].subpath('users.sqlite')),
  ])
  if (
    String(storedName).replace(/\r?\n$/, '') !== name ||
    String(backend).trim() !== 'sqlite' ||
    !database.isFile() ||
    !database.size ||
    !users.isFile() ||
    !users.size
  ) {
    throw new Error(
      'The selected tree and its local databases could not be verified. Keep the alpha backup.',
    )
  }
}

export const fromDisrootAlpha = async ({ effects }: { effects: T.Effects }) => {
  const raw = await sdk.volumes.store.readFile('store.json', 'utf-8')
  const parsed = localTree.safeParse(JSON.parse(String(raw)))
  if (!parsed.success) {
    throw new Error(
      'This alpha configuration needs a separate migration. Keep the original backup. The supported setup uses one local tree, local accounts and the default media path.',
    )
  }
  const env = parsed.data.optionalEnv
  await checkStoredTree(env.GRAMPSWEB_TREE)
  const secret = sdk.volumes['gramps-secret']
  await secret.writeFile('atoll-migration.tmp', env.GRAMPSWEB_SECRET_KEY, {
    mode: 0o600,
  })
  await rename(secret.subpath('atoll-migration.tmp'), secret.subpath('secret'))
  await settings.merge(effects, {
    tree: env.GRAMPSWEB_TREE,
    registrationDisabled: env.GRAMPSWEB_REGISTRATION_DISABLED ?? false,
    telemetryDisabled: env.GRAMPSWEB_DISABLE_TELEMETRY ?? false,
  })
}
