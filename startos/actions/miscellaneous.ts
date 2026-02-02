import { sdk } from '../sdk'
import { store, defaults, NewDBBackend } from '../fileModels/store.json'
import { T } from '@start9labs/start-sdk'

const { InputSpec, Value, List, Variants } = sdk

const configSpec = sdk.InputSpec.of({
    REGISTRATION_DISABLED: Value.toggle({
        name: 'Registration Disabled',
        default: false,
        description:
            `If True, disallow new user registration (default False)`,
    }),
    DISABLE_TELEMETRY: Value.boolean({
        name: 'Disable Telemetry',
        default: false,
        description:
            'If True, disable statistics telemetry (default False). See [telemetry](https://www.grampsweb.org/install_setup/telemetry/) for details.',
        required: false,
    }),
})

export const Miscellaneousconfig = sdk.Action.withInput(
    // id
    'miscellaneous',

    // metadata
    async ({ effects }) => ({
        name: 'Customize miscellaneous Grampsweb Settings',
        description: 'Enable or disable optional options',
        warning: null,
        allowedStatuses: 'any',
        group: 'Miscellaneous',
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
    const grampswebconfigs = configs?.optionalEnv
    if (!grampswebconfigs) return {}

    return {
        REGISTRATION_DISABLED: grampswebconfigs.GRAMPSWEB_REGISTRATION_DISABLED,
        DISABLE_TELEMETRY: grampswebconfigs.GRAMPSWEB_DISABLE_TELEMETRY,
    }
}

async function write(effects: T.Effects, input: ConfigSpec) {
    const otherConfig = {
        optionalEnv: {
            GRAMPSWEB_REGISTRATION_DISABLED: input.REGISTRATION_DISABLED ?? undefined,
            GRAMPSWEB_DISABLE_TELEMETRY: input.DISABLE_TELEMETRY ?? undefined,
        }
    }
    await store.merge(effects, otherConfig)
}


type ConfigSpec = typeof configSpec._TYPE
type PartialConfigSpec = typeof configSpec._PARTIAL
