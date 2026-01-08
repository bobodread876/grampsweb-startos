import { sdk } from '../sdk'
import { LLMconfig } from './grampswebLLM'

export const actions = sdk.Actions.of()
    .addAction(LLMconfig)