import { sdk } from '../sdk'
import { store, defaults, NewDBBackend } from '../fileModels/store.json'
import { T } from '@start9labs/start-sdk'

const { InputSpec, Value, List, Variants } = sdk

const configSpec = sdk.InputSpec.of({
    googleid: Value.text({
        name: 'Google OAuth Client ID',
        default: null,
        description:
            `Client ID for Google OAuth`,
        required: false,
    }),
    googlesecret: Value.text({
        name: 'Google OAuth Secret',
        default: null,
        description:
            'Client secret for Google OAuth',
        required: false,
    }),
    microsoftid: Value.text({
        name: 'Microsoft OAuth Client ID',
        default: null,
        description:
            'Client ID for Microsoft OAuth',
        required: false,
    }),
    microsoftsecret: Value.text({
        name: 'Microsoft OAuth Secret',
        default: null,
        description:
            'Client secret for Microsoft OAuth',
        required: false,
    }),
    githubid: Value.text({
        name: 'GitHub OAuth Client ID',
        default: null,
        description:
            'Client ID for GitHub OAuth',
        required: false,
    }),
    githubsecret: Value.text({
        name: 'GitHub OAuth Secret',
        default: null,
        description:
            'Client secret for GitHub OAuth',
        required: false,
    }),
})

export const BuiltinOIDCconfig = sdk.Action.withInput(
    // id
    'builtinoidcconfig',

    // metadata
    async ({ effects }) => {
        const enabled = await store.read((c) => c.serviceOptions?.isOIDCEnabled).const(effects)

        return {
            name: 'Customize Grampsweb Built-in OIDC Provider Settings',
            description: 'For built-in providers (Google, Microsoft, GitHub), use these settings',
            warning: null,
            allowedStatuses: 'any',
            group: 'OIDC',
            visibility: enabled ? 'enabled' : 'hidden',
        }
    },

    // form input specification
    configSpec,

    // optionally pre-fill the input form
    ({ effects }) => read(effects),

    // the execution function
    ({ effects, input }) => write(effects, input),
)

async function read(effects: any): Promise<PartialConfigSpec> {
    const configs = await store.read().const(effects)
    const grampswebconfigs = configs?.optionalEnv
    if (!grampswebconfigs) return {}

    return {
        googleid: grampswebconfigs.GRAMPSWEB_OIDC_GOOGLE_CLIENT_ID,
        googlesecret: grampswebconfigs.GRAMPSWEB_OIDC_GOOGLE_CLIENT_SECRET,
        microsoftid: grampswebconfigs.GRAMPSWEB_OIDC_MICROSOFT_CLIENT_ID,
        microsoftsecret: grampswebconfigs.GRAMPSWEB_OIDC_MICROSOFT_CLIENT_SECRET,
        githubid: grampswebconfigs.GRAMPSWEB_OIDC_GITHUB_CLIENT_ID,
        githubsecret: grampswebconfigs.GRAMPSWEB_OIDC_GITHUB_CLIENT_SECRET,
    }
}

async function write(effects: T.Effects, input: ConfigSpec) {
    const otherConfig = {
        optionalEnv: {
            GRAMPSWEB_OIDC_GOOGLE_CLIENT_ID: input.googleid ?? undefined,
            GRAMPSWEB_OIDC_GOOGLE_CLIENT_SECRET: input.googlesecret ?? undefined,
            GRAMPSWEB_OIDC_MICROSOFT_CLIENT_ID: input.microsoftid ?? undefined,
            GRAMPSWEB_OIDC_MICROSOFT_CLIENT_SECRET: input.microsoftsecret ?? undefined,
            GRAMPSWEB_OIDC_GITHUB_CLIENT_ID: input.githubid ?? undefined,
            GRAMPSWEB_OIDC_GITHUB_CLIENT_SECRET: input.githubsecret ?? undefined,
        }
    }
    await store.merge(effects, otherConfig)
}


type ConfigSpec = typeof configSpec._TYPE
type PartialConfigSpec = typeof configSpec._PARTIAL
