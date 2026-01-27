import { sdk } from '../sdk'
import { BuiltinOIDCconfig } from './builtinOIDC'
import { Emailconfig } from './EmailSettings'
import { LLMconfig } from './grampswebLLM'
import { MultiTreeconfig } from './multitreeSettings'
import { OIDCRoleconfig } from './oidcRoles'
import { OIDCSettingsconfig } from './oidcSettings'
import { Postgresconfig } from './postgreSQLSettings'
import { setFlaskSecret } from './setFlaskSecret'
import { setGrampsTree } from './setTreeString'

export const actions = sdk.Actions.of()
    .addAction(LLMconfig)
    .addAction(Postgresconfig)
    //.addAction(MultiTreeconfig)  // Multitree will not be active unless a pull request with proper command line options is submitted.
    .addAction(Emailconfig)
    .addAction(OIDCSettingsconfig)
    .addAction(OIDCRoleconfig)
    .addAction(BuiltinOIDCconfig)
    .addAction(setFlaskSecret)
    .addAction(setGrampsTree)