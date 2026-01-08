import { sdk } from '../sdk'
import { LLMconfig } from './grampswebLLM'
import { Postgresconfig } from './postgreSQLSettings'

export const actions = sdk.Actions.of()
    .addAction(LLMconfig)
    .addAction(Postgresconfig)