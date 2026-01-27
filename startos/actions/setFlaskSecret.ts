import { sdk } from '../sdk'
import { store } from '../fileModels/store.json'
import { generateUrlSafeToken } from '../utils'

export const setFlaskSecret = sdk.Action.withoutInput(
    // id
    'set-flask-secret',

    // metadata
    async ({ effects }) => {
        const existing = await store.read((c) => c.optionalEnv?.GRAMPSWEB_SECRET_KEY).const(effects)

        return {
            name: existing ? 'Update Flask Secret' : 'Create Flask Secret',
            description: existing
                ? 'Create your flask secret in order to access Gramps Web'
                : 'Update your flask secret, users will need to sign in again',
            warning: null,
            allowedStatuses: 'any',
            group: 'Required',
            visibility: 'enabled',
        }
    },

    // the execution function
    async ({ effects }) => {
        // Generate a URL‑safe token
        const token = generateUrlSafeToken()

        // Persist it in the store
        await store.merge(effects, { optionalEnv: { GRAMPSWEB_SECRET_KEY: token } })

        // Return the result shown to the user
        return {
            version: '1',
            title: 'Your Flask Secret',
            message: 'Users will be logged out if Flask Secret changes.',
            result: {
                value: token,
                copyable: false,
                masked: true,
                qr: false,
                type: 'single',
            },
        }
    },
)