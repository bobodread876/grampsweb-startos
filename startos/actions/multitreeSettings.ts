/*
import { sdk } from '../sdk'
import { store, defaults, NewDBBackend } from '../fileModels/store.json'
import { T } from '@start9labs/start-sdk'

const { InputSpec, Value, List, Variants } = sdk

const configSpec = sdk.InputSpec.of({
    MEDIA_PREFIX_TREE: Value.toggle({
        name: 'Media Prefix Tree',
        default: false,
        description:
            'Boolean, whether or not to use a separate subfolder for the media files of each tree. Defaults to False, but strongly recommend to use True in a multi-tree setup',
    }),
    NEW_DB_BACKEND: Value.select({
        name: 'New Database Backend',
        default: 'sqlite',
        warning: `If selecting 'sharedpostgresql', Postrges Host and Postgres Port are required.`,
        description:
            'The database backend to use for newly created family trees. Must be one of sqlite, postgresql, or sharedpostgresql. Defaults to sqlite.',
        values: {
            postgres: 'postgresql',
            sqlite: 'sqlite',
            sharedpostgresql: 'sharedpostgresql',
        }
    }),
    POSTGRES_HOST: Value.text({
        name: 'Postgres Host',
        default: null,
        description:
            'The host name of the PostgreSQL server used for creating new trees when using a multi-tree setup with the SharedPostgreSQL backend',
        required: false,
    }),
    POSTGRES_PORT: Value.number({
        name: 'Postgres Port',
        default: null,
        description: 'The port of the PostgreSQL server used for creating new trees when using a multi-tree setup with the SharedPostgreSQL backend',
        required: true,
        integer: true,
    }),
})

export const MultiTreeconfig = sdk.Action.withInput(
    // id
    'multitreeconfig',

    // metadata
    async ({ effects }) => ({
        name: 'Customize Grampsweb MultiTree Settings',
        description: 'The following settings are relevant when hosting multiple trees.',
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
        MEDIA_PREFIX_TREE: grampswebconfigs.GRAMPSWEB_MEDIA_PREFIX_TREE,
        NEW_DB_BACKEND: grampswebconfigs.GRAMPSWEB_NEW_DB_BACKEND as NewDBBackend,
        POSTGRES_HOST: grampswebconfigs.GRAMPSWEB_POSTGRES_HOST,
        POSTGRES_PORT: grampswebconfigs.GRAMPSWEB_POSTGRES_PORT,
    }
}

async function write(effects: T.Effects, input: ConfigSpec) {
    const otherConfig = {
        optionalEnv: {
            GRAMPSWEB_MEDIA_PREFIX_TREE: input.MEDIA_PREFIX_TREE ?? undefined,
            GRAMPSWEB_NEW_DB_BACKEND: input.NEW_DB_BACKEND ?? undefined,
            GRAMPSWEB_POSTGRES_HOST: input.POSTGRES_HOST ?? undefined,
            GRAMPSWEB_POSTGRES_PORT: input.POSTGRES_PORT ?? undefined,
        }
    }
    await store.merge(effects, otherConfig)
}


type ConfigSpec = typeof configSpec._TYPE
type PartialConfigSpec = typeof configSpec._PARTIAL
*/