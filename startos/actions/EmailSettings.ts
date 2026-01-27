import { sdk } from '../sdk'
import { store, defaults, NewDBBackend } from '../fileModels/store.json'
import { T } from '@start9labs/start-sdk'

const { InputSpec, Value, List, Variants } = sdk

const configSpec = sdk.InputSpec.of({

    SMTPEnabled: Value.union({
        name: "Enable SMTP",
        description: 'Enable SMTP for Gramps Web to send emails automatically.',
        default: 'smtp',
        variants: Variants.of({
            nosmtp: {
                name: "No SMTP",
                spec: InputSpec.of({}),
            },
            smtp: {
                name: "Provide SMTP Information",
                spec: InputSpec.of({
                    EMAIL_HOST: Value.text({
                        name: 'Email server Host',
                        default: null,
                        description:
                            'SMTP server host (e.g. for sending password reset e-mails)',
                        required: false,
                    }),
                    EMAIL_PORT: Value.number({
                        name: 'Email host port',
                        default: null,
                        description: 'SMTP server port. defaults to 465',
                        required: false,
                        integer: true,
                    }),
                    EMAIL_HOST_USER: Value.text({
                        name: 'Email Host user',
                        default: null,
                        description:
                            'SMTP server username',
                        required: false,
                    }),
                    EMAIL_HOST_PASSWORD: Value.text({
                        name: 'Email Host password',
                        default: null,
                        description:
                            'SMTP server password',
                        required: false,
                    }),
                    EMAIL_USE_SSL: Value.toggle({
                        name: 'Email use SSL',
                        default: false,
                        description:
                            'Boolean, whether to use implicit SSL/TLS for SMTP (v3.6.0+). Defaults to True if EMAIL_USE_TLS is not explicitly set. Typically used with port 465.',
                    }),
                    EMAIL_USE_STARTTLS: Value.toggle({
                        name: 'Email use STARTTLS',
                        default: false,
                        description:
                            'Boolean, whether to use explicit STARTTLS for SMTP (v3.6.0+). Defaults to False. Typically used with port 587 or 25.',
                    }),
                    DEFAULT_FROM_EMAIL: Value.text({
                        name: 'Default from Email',
                        default: null,
                        description:
                            '"From" address for automated e-mails',
                        required: false,
                    }),
                })
            },
        })
    }),
})

export const Emailconfig = sdk.Action.withInput(
    // id
    'emailconfig',

    // metadata
    async ({ effects }) => ({
        name: 'Customize Grampsweb Email Settings',
        description: 'The following settings are relevant when adding an email for operations (e.g. password reset functions).',
        warning: null,
        allowedStatuses: 'any',
        group: null,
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

    const smtp = startosconfigs?.isSMTPEnabled ? {
        selection: 'nosmtp' as const
    } : {
        selection: 'smtp' as const,
        value: {
            EMAIL_HOST: grampswebconfigs.GRAMPSWEB_EMAIL_HOST,
            EMAIL_PORT: grampswebconfigs.GRAMPSWEB_EMAIL_PORT,
            EMAIL_HOST_USER: grampswebconfigs.GRAMPSWEB_EMAIL_HOST_USER,
            EMAIL_HOST_PASSWORD: grampswebconfigs.GRAMPSWEB_EMAIL_HOST_PASSWORD,
            EMAIL_USE_SSL: grampswebconfigs.GRAMPSWEB_EMAIL_USE_SSL,
            EMAIL_USE_STARTTLS: grampswebconfigs.GRAMPSWEB_EMAIL_USE_STARTTLS,
            DEFAULT_FROM_EMAIL: grampswebconfigs.GRAMPSWEB_DEFAULT_FROM_EMAIL,
        }
    }

    return { SMTPEnabled: smtp }

}


async function write(effects: T.Effects, input: ConfigSpec) {
    let otherConfig: {
        serviceOptions: {
            isSMTPEnabled: boolean,
        },
        optionalEnv: {
            GRAMPSWEB_EMAIL_HOST?: string;
            GRAMPSWEB_EMAIL_PORT?: number;
            GRAMPSWEB_EMAIL_HOST_USER?: string;
            GRAMPSWEB_EMAIL_HOST_PASSWORD?: string;
            GRAMPSWEB_EMAIL_USE_SSL?: boolean;
            GRAMPSWEB_EMAIL_USE_STARTTLS?: boolean;
            GRAMPSWEB_DEFAULT_FROM_EMAIL?: string;
        }
    }

    if (input.SMTPEnabled.selection === 'nosmtp') {
        otherConfig = {
            serviceOptions: {
                isSMTPEnabled: false,
            },
            optionalEnv: {
                GRAMPSWEB_EMAIL_HOST: undefined,
                GRAMPSWEB_EMAIL_PORT: undefined,
                GRAMPSWEB_EMAIL_HOST_USER: undefined,
                GRAMPSWEB_EMAIL_HOST_PASSWORD: undefined,
                GRAMPSWEB_EMAIL_USE_SSL: undefined,
                GRAMPSWEB_EMAIL_USE_STARTTLS: undefined,
                GRAMPSWEB_DEFAULT_FROM_EMAIL: undefined,
            },
        }
    } else {
        otherConfig = {
            serviceOptions: {
                isSMTPEnabled: true,
            },
            optionalEnv: {
                GRAMPSWEB_EMAIL_HOST: input.SMTPEnabled.value.EMAIL_HOST ?? undefined,
                GRAMPSWEB_EMAIL_PORT: input.SMTPEnabled.value.EMAIL_PORT ?? undefined,
                GRAMPSWEB_EMAIL_HOST_USER: input.SMTPEnabled.value.EMAIL_HOST_USER ?? undefined,
                GRAMPSWEB_EMAIL_HOST_PASSWORD: input.SMTPEnabled.value.EMAIL_HOST_PASSWORD ?? undefined,
                GRAMPSWEB_EMAIL_USE_SSL: input.SMTPEnabled.value.EMAIL_USE_SSL ?? undefined,
                GRAMPSWEB_EMAIL_USE_STARTTLS: input.SMTPEnabled.value.EMAIL_USE_STARTTLS ?? undefined,
                GRAMPSWEB_DEFAULT_FROM_EMAIL: input.SMTPEnabled.value.DEFAULT_FROM_EMAIL ?? undefined,
            }
        }
    }

    await store.merge(effects, otherConfig);
}


type ConfigSpec = typeof configSpec._TYPE
type PartialConfigSpec = typeof configSpec._PARTIAL
