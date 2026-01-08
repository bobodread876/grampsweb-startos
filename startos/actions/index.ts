import { sdk } from '../sdk'
import { LLMconfig } from './grampswebLLM'
import { MultiTreeconfig } from './multitreeSettings'
import { Postgresconfig } from './postgreSQLSettings'

export const actions = sdk.Actions.of()
    .addAction(LLMconfig)
    .addAction(Postgresconfig)
    .addAction(MultiTreeconfig)