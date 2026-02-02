import { sdk } from '../sdk'
import { store, defaults, NewDBBackend } from '../fileModels/store.json'
import { T } from '@start9labs/start-sdk'

const { InputSpec, Value, List, Variants } = sdk

const configSpec = sdk.InputSpec.of({
    OIDCEnabled: Value.union({
        name: "Enable OIDC",
        description: 'Enable OIDC for users to login to Gramps Web.',
        default: 'nooidc',
        variants: Variants.of({
            nooidc: {
                name: "No OIDC",
                spec: InputSpec.of({}),
            },
            oidc: {
                name: "Provide OIDC Information",
                spec: InputSpec.of({
                    enabled: Value.toggle({
                        name: 'Enable OIDC',
                        default: false,
                        description:
                            `Boolean, whether to enable OIDC authentication. Defaults to False.`,
                    }),
                    issuer: Value.text({
                        name: 'OIDC Issuer',
                        default: null,
                        description:
                            'OIDC provider issuer URL (for custom OIDC providers)',
                        required: false,
                    }),
                    clientid: Value.text({
                        name: 'OAuth Client ID',
                        default: null,
                        description:
                            'OAuth client ID (for custom OIDC providers)',
                        required: false,
                    }),
                    clientsecret: Value.text({
                        name: 'OAuth Client Secret',
                        default: null,
                        description:
                            'OAuth client secret (for custom OIDC providers)',
                        required: false,
                    }),
                    name: Value.text({
                        name: 'OIDC Display Name',
                        default: null,
                        description:
                            'Custom display name for the provider. Defaults to "OIDC"',
                        required: false,
                    }),
                    scopes: Value.text({
                        name: 'OAuth Scopes',
                        default: null,
                        description:
                            'OAuth scopes. Defaults to "openid email profile"',
                        required: false,
                    }),
                    usrclaim: Value.text({
                        name: 'OIDC Username Claim',
                        default: null,
                        description:
                            'The claim to use for the username. Defaults to "preferred_username"',
                        required: false,
                    }),
                    configurl: Value.text({
                        name: 'OpenID Config URL',
                        default: null,
                        description:
                            'Optional: URL to the OpenID Connect configuration endpoint (if not using standard /.well-known/openid-configuration)',
                        required: false,
                    }),
                    disablelocalauth: Value.toggle({
                        name: 'Disable Local Authentication',
                        default: false,
                        description:
                            `Boolean, whether to disable local username/password authentication. Defaults to False`,
                    }),
                    autoredirect: Value.toggle({
                        name: 'Automatic Redirect',
                        default: false,
                        description:
                            `Boolean, whether to automatically redirect to OIDC when only one provider is configured. Defaults to False`,
                    }),
                })
            },
        })
    }),
})

export const OIDCSettingsconfig = sdk.Action.withInput(
    // id
    'oidcsettingsconfig',

    // metadata
    async ({ effects }) => ({
        name: 'Customize Grampsweb OIDC Authentication Settings',
        description: 'These settings are needed if you want to use OpenID Connect (OIDC) authentication with external providers. For detailed setup instructions and examples, see OIDC Authentication.',
        warning: null,
        allowedStatuses: 'any',
        group: 'OIDC',
        visibility: 'enabled',
    }),

    // form input specification
    configSpec,

    // optionally pre-fill the input form
    ({ effects }) => read(effects),

    // the execution function
    ({ effects, input }) => write(effects, input),
)

async function read(effects: any): Promise<PartialConfigSpec> {
    const configs = await store.read().const(effects)
    const startosconfigs = configs?.serviceOptions
    const grampswebconfigs = configs?.optionalEnv
    if (!grampswebconfigs) return {}

    const oidc = startosconfigs?.isOIDCEnabled ? {
        selection: 'oidc' as const,
        value: {
            enabled: true,
            issuer: grampswebconfigs.GRAMPSWEB_OIDC_ISSUER,
            clientid: grampswebconfigs.GRAMPSWEB_OIDC_CLIENT_ID,
            clientsecret: grampswebconfigs.GRAMPSWEB_OIDC_CLIENT_SECRET,
            name: grampswebconfigs.GRAMPSWEB_OIDC_NAME,
            scopes: grampswebconfigs.GRAMPSWEB_OIDC_SCOPES,
            usrclaim: grampswebconfigs.GRAMPSWEB_OIDC_USERNAME_CLAIM,
            configurl: grampswebconfigs.GRAMPSWEB_OIDC_OPENID_CONFIG_URL,
            disablelocalauth: grampswebconfigs.GRAMPSWEB_OIDC_DISABLE_LOCAL_AUTH,
            autoredirect: grampswebconfigs.GRAMPSWEB_OIDC_AUTO_REDIRECT,
        }
    } : {
        selection: 'nooidc' as const
    }

    return { OIDCEnabled: oidc }

}

async function write(effects: T.Effects, input: ConfigSpec) {
    let otherConfig: {
        serviceOptions: {
            isOIDCEnabled: boolean,
        },
        optionalEnv: {
            GRAMPSWEB_OIDC_ENABLED?: boolean,
            GRAMPSWEB_OIDC_ISSUER?: string,
            GRAMPSWEB_OIDC_CLIENT_ID?: string,
            GRAMPSWEB_OIDC_CLIENT_SECRET?: string,
            GRAMPSWEB_OIDC_NAME?: string,
            GRAMPSWEB_OIDC_SCOPES?: string,
            GRAMPSWEB_OIDC_USERNAME_CLAIM?: string,
            GRAMPSWEB_OIDC_DISABLE_LOCAL_AUTH?: boolean,
            GRAMPSWEB_OIDC_AUTO_REDIRECT?: boolean,
        }
    }

    if (input.OIDCEnabled.selection === 'nooidc') {
        otherConfig = {
            serviceOptions: {
                isOIDCEnabled: false,
            },
            optionalEnv: {
                GRAMPSWEB_OIDC_ENABLED: false,
                GRAMPSWEB_OIDC_ISSUER: undefined,
                GRAMPSWEB_OIDC_CLIENT_ID: undefined,
                GRAMPSWEB_OIDC_CLIENT_SECRET: undefined,
                GRAMPSWEB_OIDC_NAME: undefined,
                GRAMPSWEB_OIDC_SCOPES: undefined,
                GRAMPSWEB_OIDC_USERNAME_CLAIM: undefined,
                GRAMPSWEB_OIDC_DISABLE_LOCAL_AUTH: undefined,
                GRAMPSWEB_OIDC_AUTO_REDIRECT: undefined,
            },
        }
    } else {
        otherConfig = {
            serviceOptions: {
                isOIDCEnabled: true,
            },
            optionalEnv: {
                GRAMPSWEB_OIDC_ENABLED: true,
                GRAMPSWEB_OIDC_ISSUER: input.OIDCEnabled.value.issuer ?? undefined,
                GRAMPSWEB_OIDC_CLIENT_ID: input.OIDCEnabled.value.clientid ?? undefined,
                GRAMPSWEB_OIDC_CLIENT_SECRET: input.OIDCEnabled.value.clientsecret ?? undefined,
                GRAMPSWEB_OIDC_NAME: input.OIDCEnabled.value.name ?? undefined,
                GRAMPSWEB_OIDC_SCOPES: input.OIDCEnabled.value.scopes ?? undefined,
                GRAMPSWEB_OIDC_USERNAME_CLAIM: input.OIDCEnabled.value.usrclaim ?? undefined,
                GRAMPSWEB_OIDC_DISABLE_LOCAL_AUTH: input.OIDCEnabled.value.disablelocalauth ?? undefined,
                GRAMPSWEB_OIDC_AUTO_REDIRECT: input.OIDCEnabled.value.autoredirect ?? undefined,
            }
        }
    }

    await store.merge(effects, otherConfig)
}


type ConfigSpec = typeof configSpec._TYPE
type PartialConfigSpec = typeof configSpec._PARTIAL
