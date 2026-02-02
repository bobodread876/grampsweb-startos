import { sdk } from '../sdk'
import { BuiltinOIDCconfig } from './builtinOIDC'
import { Emailconfig } from './EmailSettings'
import { LLMconfig } from './grampswebLLM'
import { Miscellaneousconfig } from './miscellaneous'
import { OIDCRoleconfig } from './oidcRoles'
import { OIDCSettingsconfig } from './oidcSettings'
import { setFlaskSecret } from './setFlaskSecret'
import { setGrampsTree } from './setTreeString'

//import { Postgresconfig } from './postgreSQLSettings'
//import { MultiTreeconfig } from './multitreeSettings'

export const actions = sdk.Actions.of()
    .addAction(LLMconfig)
    //.addAction(Postgresconfig)   // Only needed for Multitree
    //.addAction(MultiTreeconfig)  // Multitree will not be active unless a pull request with proper command line options is submitted.
    .addAction(Emailconfig)
    .addAction(OIDCSettingsconfig)
    .addAction(OIDCRoleconfig)
    .addAction(BuiltinOIDCconfig)
    .addAction(setFlaskSecret)
    .addAction(setGrampsTree)
    .addAction(Miscellaneousconfig)