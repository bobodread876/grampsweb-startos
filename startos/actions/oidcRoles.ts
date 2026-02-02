import { sdk } from '../sdk'
import { store, defaults, NewDBBackend } from '../fileModels/store.json'
import { T } from '@start9labs/start-sdk'

const { InputSpec, Value, List, Variants } = sdk

const configSpec = sdk.InputSpec.of({
    ROLE_CLAIM: Value.text({
        name: 'OIDC Role Claim',
        default: null,
        description:
            `The claim name in the OIDC token that contains the user's groups/roles. Defaults to "groups"`,
        required: false,
    }),
    ADMIN: Value.text({
        name: 'Admin Role Name',
        default: null,
        description:
            'The group/role name from your OIDC provider that maps to the Gramps "Admin" role',
        required: false,
    }),
    OWNER: Value.text({
        name: 'Owner Role Name',
        default: null,
        description:
            'The group/role name from your OIDC provider that maps to the Gramps "Owner" role',
        required: false,
    }),
    EDITOR: Value.text({
        name: 'Editor Role Name',
        default: null,
        description:
            'The group/role name from your OIDC provider that maps to the Gramps "Editor" role',
        required: false,
    }),
    CONTRIBUTOR: Value.text({
        name: 'Contributor Role Name',
        default: null,
        description:
            'The group/role name from your OIDC provider that maps to the Gramps "Contributor" role',
        required: false,
    }),
    MEMBER: Value.text({
        name: 'Member Role Name',
        default: null,
        description:
            'The group/role name from your OIDC provider that maps to the Gramps "Member" role',
        required: false,
    }),
    GUEST: Value.text({
        name: 'Guest Role Name',
        default: null,
        description:
            'The group/role name from your OIDC provider that maps to the Gramps "Guest" role',
        required: false,
    }),
})

export const OIDCRoleconfig = sdk.Action.withInput(
    // id
    'oidcroleconfig',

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
        ROLE_CLAIM: grampswebconfigs.GRAMPSWEB_OIDC_ROLE_CLAIM,
        ADMIN: grampswebconfigs.GRAMPSWEB_OIDC_GROUP_ADMIN,
        OWNER: grampswebconfigs.GRAMPSWEB_OIDC_GROUP_OWNER,
        EDITOR: grampswebconfigs.GRAMPSWEB_OIDC_GROUP_EDITOR,
        CONTRIBUTOR: grampswebconfigs.GRAMPSWEB_OIDC_GROUP_CONTRIBUTOR,
        MEMBER: grampswebconfigs.GRAMPSWEB_OIDC_GROUP_MEMBER,
        GUEST: grampswebconfigs.GRAMPSWEB_OIDC_GROUP_GUEST,
    }
}

async function write(effects: T.Effects, input: ConfigSpec) {
    const otherConfig = {
        optionalEnv: {
            GRAMPSWEB_OIDC_ROLE_CLAIM: input.ROLE_CLAIM ?? undefined,
            GRAMPSWEB_OIDC_GROUP_ADMIN: input.ADMIN ?? undefined,
            GRAMPSWEB_OIDC_GROUP_OWNER: input.OWNER ?? undefined,
            GRAMPSWEB_OIDC_GROUP_EDITOR: input.EDITOR ?? undefined,
            GRAMPSWEB_OIDC_GROUP_CONTRIBUTOR: input.CONTRIBUTOR ?? undefined,
            GRAMPSWEB_OIDC_GROUP_MEMBER: input.MEMBER ?? undefined,
            GRAMPSWEB_OIDC_GROUP_GUEST: input.GUEST ?? undefined,
        }
    }
    await store.merge(effects, otherConfig)
}


type ConfigSpec = typeof configSpec._TYPE
type PartialConfigSpec = typeof configSpec._PARTIAL
