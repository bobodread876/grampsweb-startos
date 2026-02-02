/*
import { sdk } from '../sdk'
import { store, defaults } from '../fileModels/store.json'
import { T } from '@start9labs/start-sdk'

const { InputSpec, Value, List, Variants } = sdk

const configSpec = sdk.InputSpec.of({
    POSTGRES_USER: Value.text({
        name: 'Postgres User',
        default: null,
        description:
            'The user name for the database connection',
        required: false,
    }),
    POSTGRES_PASSWORD: Value.text({
        name: 'Postgres Password',
        default: null,
        description:
            'The password for the database user',
        required: false,
    }),
})

export const Postgresconfig = sdk.Action.withInput(
    // id
    'postgresconfig',

    // metadata
    async ({ effects }) => ({
        name: 'Customize Grampsweb Postgres Backend Settings',
        description: `This is required if you've configured your Gramps database to work with the PostgreSQL addon.`,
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
    const grampswebconfigs = configs?.optionalEnv
    if (!grampswebconfigs) return {}

    return {
        POSTGRES_USER: grampswebconfigs.GRAMPSWEB_POSTGRES_USER,
        POSTGRES_PASSWORD: grampswebconfigs.GRAMPSWEB_POSTGRES_PASSWORD,
    }
}

async function write(effects: T.Effects, input: ConfigSpec) {
    const otherConfig = {
        optionalEnv: {
            GRAMPSWEB_POSTGRES_USER: input.POSTGRES_USER ?? undefined,
            GRAMPSWEB_POSTGRES_PASSWORD: input.POSTGRES_PASSWORD ?? undefined,
        }
    }

    await store.merge(effects, otherConfig)
}


type ConfigSpec = typeof configSpec._TYPE
type PartialConfigSpec = typeof configSpec._PARTIAL
*/