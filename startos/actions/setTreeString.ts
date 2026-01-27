import { sdk } from '../sdk'
import { store } from '../fileModels/store.json'
import { T } from '@start9labs/start-sdk'

const { InputSpec, Value, List, Variants } = sdk

const configSpec = sdk.InputSpec.of({
    tree: Value.text({
        name: 'Gramps Web Tree Name',
        default: 'Gramps Web',
        description:
            `Name for the Family Tree you want Gramps Web to access on startup.  You can have multiple family trees on this instance, but only one may be accessed at a time.  To switch Family Tree change this to the family tree you want to access. Please be aware users and emails must be unique across all trees you want to access.`,
        required: true,
    })
})

export const setGrampsTree = sdk.Action.withInput(
    // id
    'treestringconfig',

    // metadata
    async ({ effects }) => ({
        name: 'Grampsweb Tree Name',
        description: 'The family tree Gramps Web will load on startup',
        warning: 'Changing the Gramps Web Tree Name will either create a new tree with that name if one does not exist, or it will switch the tree to the tree with that name.  Changing the Flask Secret Key will sign users out of their accounts.  Change these settings with caution.  They are required on first run.',
        allowedStatuses: 'any',
        group: 'Required',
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
        tree: grampswebconfigs.GRAMPSWEB_TREE,
    }
}

async function write(effects: T.Effects, input: ConfigSpec) {
    const otherConfig = {
        optionalEnv: {
            GRAMPSWEB_TREE: input.tree,
        },
    };
    await store.merge(effects, otherConfig)
}


type ConfigSpec = typeof configSpec._TYPE
type PartialConfigSpec = typeof configSpec._PARTIAL
