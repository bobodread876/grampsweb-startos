import { z, FileHelper } from '@start9labs/start-sdk'
import { redisPort, localhost } from '../utils'
import { sdk } from '../sdk'

export type NewDBBackend = 'sqlite' | 'postgres' | 'sharedpostgresql'

export const defaults = {
    GRAMPSWEB_TREE: 'Gramps Web',
    GRAMPSWEB_CELERY_CONFIG__broker_url: `redis://${localhost}:${redisPort}/0`,
    GRAMPSWEB_CELERY_CONFIG__result_backend: `redis://${localhost}:${redisPort}/0`,
    GRAMPSWEB_RATELIMIT_STORAGE_URI: `redis://${localhost}:${redisPort}/1`,
    isSMTPEnabled: false
}

const shape = z.object({

    serviceOptions: z.object({
        // Start9 options
        isSMTPEnabled: z.boolean().optional(),
        isOIDCEnabled: z.boolean().optional(),
        isLLMEnabled: z.boolean().optional(),
    }).optional(),

    optionalEnv: z.object({
        // Required
        GRAMPSWEB_TREE: z.string().optional(),
        GRAMPSWEB_SECRET_KEY: z.string().optional(),

        // Optional settings
        GRAMPSWEB_MEDIA_BASE_DIR: z.string().optional(),
        GRAMPSWEB_SEARCH_INDEX_DB_URI: z.string().optional(),
        GRAMPSWEB_STATIC_PATH: z.string().optional(),
        GRAMPSWEB_BASE_URL: z.string().optional(),

        // Email Settings
        GRAMPSWEB_EMAIL_HOST: z.string().optional(),
        GRAMPSWEB_EMAIL_PORT: z.number().optional(),
        GRAMPSWEB_EMAIL_HOST_USER: z.string().optional(),
        GRAMPSWEB_EMAIL_HOST_PASSWORD: z.string().optional(),
        GRAMPSWEB_EMAIL_USE_TLS: z.boolean().optional(),
        GRAMPSWEB_EMAIL_USE_SSL: z.boolean().optional(),
        GRAMPSWEB_EMAIL_USE_STARTTLS: z.boolean().optional(),
        GRAMPSWEB_DEFAULT_FROM_EMAIL: z.string().optional(),

        // Other Settings
        GRAMPSWEB_THUMBNAIL_CACHE_CONFIG: z.object().optional(),
        GRAMPSWEB_REQUEST_CACHE_CONFIG: z.object().optional(),
        GRAMPSWEB_PERSISTENT_CACHE_CONFIG: z.object().optional(),
        GRAMPSWEB_CELERY_CONFIG: z.object().optional(),
        GRAMPSWEB_REPORT_DIR: z.string().optional(),
        GRAMPSWEB_EXPORT_DIR: z.string().optional(),
        GRAMPSWEB_REGISTRATION_DISABLED: z.boolean().optional(),
        GRAMPSWEB_DISABLE_TELEMETRY: z.boolean().optional(),

        /*
        // PostgreSQL backend database settings  Multitree will not be activated without a pull request, Postgres is not needed to a singletree setup.
        GRAMPSWEB_POSTGRES_USER: string.optional(),
        GRAMPSWEB_POSTGRES_PASSWORD: string.optional(),

        // Multi-tree setup settings
        GRAMPSWEB_MEDIA_PREFIX_TREE: boolean.optional(),
        GRAMPSWEB_NEW_DB_BACKEND: literals('sqlite', 'postgres', 'sharedpostgresql').optional().onMismatch(undefined),     // string.optional() to string in main.ts, no env should be default. @TODO 
        GRAMPSWEB_POSTGRES_HOST: string.optional(),
        GRAMPSWEB_POSTGRES_PORT: number.optional(),
        */

        // OIDC authentication settings
        GRAMPSWEB_OIDC_ENABLED: z.boolean().optional(),
        GRAMPSWEB_OIDC_ISSUER: z.string().optional(),
        GRAMPSWEB_OIDC_CLIENT_ID: z.string().optional(),
        GRAMPSWEB_OIDC_CLIENT_SECRET: z.string().optional(),
        GRAMPSWEB_OIDC_NAME: z.string().optional(),
        GRAMPSWEB_OIDC_SCOPES: z.string().optional(),
        GRAMPSWEB_OIDC_USERNAME_CLAIM: z.string().optional(),
        GRAMPSWEB_OIDC_OPENID_CONFIG_URL: z.string().optional(),
        GRAMPSWEB_OIDC_DISABLE_LOCAL_AUTH: z.boolean().optional(),
        GRAMPSWEB_OIDC_AUTO_REDIRECT: z.boolean().optional(),

        // Built-in OIDC providers
        GRAMPSWEB_OIDC_GOOGLE_CLIENT_ID: z.string().optional(),
        GRAMPSWEB_OIDC_GOOGLE_CLIENT_SECRET: z.string().optional(),
        GRAMPSWEB_OIDC_MICROSOFT_CLIENT_ID: z.string().optional(),
        GRAMPSWEB_OIDC_MICROSOFT_CLIENT_SECRET: z.string().optional(),
        GRAMPSWEB_OIDC_GITHUB_CLIENT_ID: z.string().optional(),
        GRAMPSWEB_OIDC_GITHUB_CLIENT_SECRET: z.string().optional(),

        // OIDC role mapping
        GRAMPSWEB_OIDC_ROLE_CLAIM: z.string().optional(),
        GRAMPSWEB_OIDC_GROUP_ADMIN: z.string().optional(),
        GRAMPSWEB_OIDC_GROUP_OWNER: z.string().optional(),
        GRAMPSWEB_OIDC_GROUP_EDITOR: z.string().optional(),
        GRAMPSWEB_OIDC_GROUP_CONTRIBUTOR: z.string().optional(),
        GRAMPSWEB_OIDC_GROUP_MEMBER: z.string().optional(),
        GRAMPSWEB_OIDC_GROUP_GUEST: z.string().optional(),

        // AI features settings
        GRAMPSWEB_LLM_BASE_URL: z.string().optional(),
        GRAMPSWEB_LLM_MODEL: z.string().optional(),
        GRAMPSWEB_VECTOR_EMBEDDING_MODEL: z.string().optional(),
        GRAMPSWEB_LLM_MAX_CONTEXT_LENGTH: z.number().optional(),
        GRAMPSWEB_LLM_SYSTEM_PROMPT: z.string().optional(),
    }).optional()
})



export const store = FileHelper.json(
    {
        base: sdk.volumes.store,
        subpath: '/store.json'
    },
    shape,
)