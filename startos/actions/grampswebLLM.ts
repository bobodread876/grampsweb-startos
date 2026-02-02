import { sdk } from '../sdk'
import { store, defaults } from '../fileModels/store.json'
import { T } from '@start9labs/start-sdk'

const { InputSpec, Value, List, Variants } = sdk

const configSpec = sdk.InputSpec.of({
    LLMEnabled: Value.union({
        name: "Enable LLM",
        description: 'Enable LLM for Gramps Web to interact with AI models.',
        default: 'nollm',
        variants: Variants.of({
            nollm: {
                name: "No LLM",
                spec: InputSpec.of({}),
            },
            llm: {
                name: "Provide LLM Information",
                spec: InputSpec.of({
                    llmbaseurl: Value.text({
                        name: 'LLM Base URL',
                        default: null,
                        description:
                            'Base URL for the OpenAI-compatible chat API. Defaults to None, which uses the OpenAI API.',
                        required: false,
                    }),
                    llmmodel: Value.text({
                        name: 'LLM Model',
                        default: null,
                        description:
                            'The model to use for the OpenAI-compatible chat API. If unset (the default), chat is disabled. As of v3.6.0, the AI assistant uses Pydantic AI with tool calling capabilities.',
                        required: true,
                    }),
                    llmvectorembeddingmodel: Value.text({
                        name: 'Vector Embedding Model',
                        default: null,
                        description:
                            'The Sentence Transformers model to use for semantic search vector embeddings. If unset (the default), semantic search and chat are disabled.',
                        required: true,
                    }),
                    llmmaxcontextlength: Value.number({
                        name: 'LLM Max Context Length',
                        default: null,
                        description: 'Character limit for the family tree context provided to the LLM. Defaults to 50000.',
                        required: false,
                        integer: true,
                    }),
                    llmsystemprompt: Value.textarea({
                        name: 'LLM System Prompt',
                        default: null,
                        description:
                            'Custom system prompt for the LLM chat assistant (v3.6.0+). If unset, uses the default genealogy-optimized prompt.',
                        required: false,
                        minLength: 5,
                    }),
                })
            },
        })
    }),
})

export const LLMconfig = sdk.Action.withInput(
    // id
    'llmconfig',

    // metadata
    async ({ effects }) => ({
        name: 'Customize Grampsweb LLM Settings',
        description: 'These settings are needed if you want to use AI-powered features like chat or semantic search.',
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
    const startosconfigs = configs?.serviceOptions
    const grampswebconfigs = configs?.optionalEnv
    if (!grampswebconfigs) return {}

    const llm = startosconfigs?.isLLMEnabled ? {
        selection: 'llm' as const,
        value: {
            llmbaseurl: grampswebconfigs.GRAMPSWEB_LLM_BASE_URL,
            llmmodel: grampswebconfigs.GRAMPSWEB_LLM_MODEL,
            llmvectorembeddingmodel: grampswebconfigs.GRAMPSWEB_VECTOR_EMBEDDING_MODEL,
            llmmaxcontextlength: grampswebconfigs.GRAMPSWEB_LLM_MAX_CONTEXT_LENGTH,
            llmsystemprompt: grampswebconfigs.GRAMPSWEB_LLM_SYSTEM_PROMPT,
        }
    } : {
        selection: 'nollm' as const
    }

    return { LLMEnabled: llm }
}

async function write(effects: T.Effects, input: ConfigSpec) {
    let otherConfig: {
        serviceOptions: {
            isLLMEnabled: boolean,
        },
        optionalEnv: {
            GRAMPSWEB_LLM_BASE_URL?: string;
            GRAMPSWEB_LLM_MODEL?: string;
            GRAMPSWEB_VECTOR_EMBEDDING_MODEL?: string;
            GRAMPSWEB_LLM_MAX_CONTEXT_LENGTH?: number;
            GRAMPSWEB_LLM_SYSTEM_PROMPT?: string;
        }
    }

    if (input.LLMEnabled.selection === 'nollm') {
        otherConfig = {
            serviceOptions: {
                isLLMEnabled: false,
            },
            optionalEnv: {
                GRAMPSWEB_LLM_BASE_URL: undefined,
                GRAMPSWEB_LLM_MODEL: undefined,
                GRAMPSWEB_VECTOR_EMBEDDING_MODEL: undefined,
                GRAMPSWEB_LLM_MAX_CONTEXT_LENGTH: undefined,
                GRAMPSWEB_LLM_SYSTEM_PROMPT: undefined,

            },
        }
    } else {
        otherConfig = {
            serviceOptions: {
                isLLMEnabled: true,
            },
            optionalEnv: {
                GRAMPSWEB_LLM_BASE_URL: input.LLMEnabled.value.llmbaseurl ?? undefined,
                GRAMPSWEB_LLM_MODEL: input.LLMEnabled.value.llmmodel ?? undefined,
                GRAMPSWEB_VECTOR_EMBEDDING_MODEL: input.LLMEnabled.value.llmvectorembeddingmodel ?? undefined,
                GRAMPSWEB_LLM_MAX_CONTEXT_LENGTH: input.LLMEnabled.value.llmmaxcontextlength ?? undefined,
                GRAMPSWEB_LLM_SYSTEM_PROMPT: input.LLMEnabled.value.llmsystemprompt ?? undefined,
            }
        }
    }
    await store.merge(effects, otherConfig)
}


type ConfigSpec = typeof configSpec._TYPE
type PartialConfigSpec = typeof configSpec._PARTIAL
