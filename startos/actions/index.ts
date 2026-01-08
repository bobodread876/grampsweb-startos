import { sdk } from '../sdk'
import { BuiltinOIDCconfig } from './builtinOIDC'
import { Emailconfig } from './EmailSettings'
import { LLMconfig } from './grampswebLLM'
import { MultiTreeconfig } from './multitreeSettings'
import { OIDCRoleconfig } from './oidcRoles'
import { OIDCSettingsconfig } from './oidcSettings'
import { Postgresconfig } from './postgreSQLSettings'

export const actions = sdk.Actions.of()
    .addAction(LLMconfig)
    .addAction(Postgresconfig)
    .addAction(MultiTreeconfig)
    .addAction(Emailconfig)
    .addAction(OIDCSettingsconfig)
    .addAction(OIDCRoleconfig)
    .addAction(BuiltinOIDCconfig)