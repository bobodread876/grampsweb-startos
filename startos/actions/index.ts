import { sdk } from '../sdk'
import { settings, primaryUrl } from '../utils'

const initialLogin = sdk.Action.withoutInput(
  'initial-login',
  async ({ effects }) => ({
    name: 'Initial owner login',
    description:
      'Retrieve the password provided at installation. Use your chosen password after changing it in Gramps Web.',
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: (await settings.read((s) => s.initialPassword).const(effects))
      ? 'enabled'
      : 'hidden',
  }),
  async () => {
    const entry = await settings.read().once()
    if (!entry?.initialPassword)
      throw new Error('Sign in with your existing Gramps Web account.')
    return {
      version: '1' as const,
      title: 'Initial login for owner',
      message: null,
      result: {
        type: 'group' as const,
        value: [
          {
            type: 'single' as const,
            name: 'Password',
            description: null,
            value: entry.initialPassword,
            masked: true,
            copyable: true,
            qr: false,
            launchable: false,
          },
        ],
      },
    }
  },
)
export const actions = sdk.Actions.of()
  .addAction(initialLogin)
  .addAction(primaryUrl.action)
