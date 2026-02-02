import { matches, FileHelper } from '@start9labs/start-sdk'
import { redisPort, localhost } from '../utils'
const { object, string, boolean, number, arrayOf, literal, literals } = matches

export type NewDBBackend = 'sqlite' | 'postgres' | 'sharedpostgresql'

export const defaults = {
    GRAMPSWEB_TREE: 'Gramps Web',
    GRAMPSWEB_CELERY_CONFIG__broker_url: `redis://${localhost}:${redisPort}/0`,
    GRAMPSWEB_CELERY_CONFIG__result_backend: `redis://${localhost}:${redisPort}/0`,
    GRAMPSWEB_RATELIMIT_STORAGE_URI: `redis://${localhost}:${redisPort}/1`,
    isSMTPEnabled: false
}

const shape = object({

    serviceOptions: object({
        // Start9 options
        isSMTPEnabled: boolean.optional(),
        isOIDCEnabled: boolean.optional(),
        isLLMEnabled: boolean.optional(),
    }).optional(),

    optionalEnv: object({
        // Required
        GRAMPSWEB_TREE: string.optional(),
        GRAMPSWEB_SECRET_KEY: string.optional(),

        // Optional settings
        GRAMPSWEB_MEDIA_BASE_DIR: string.optional(),
        GRAMPSWEB_SEARCH_INDEX_DB_URI: string.optional(),
        GRAMPSWEB_STATIC_PATH: string.optional(),
        GRAMPSWEB_BASE_URL: string.optional(),
        //GRAMPSWEB_CORS_ORIGINS: arrayOf(string).optional(), // let StartOS handle this, will be "*" on startup
        GRAMPSWEB_EMAIL_HOST: string.optional(),
        GRAMPSWEB_EMAIL_PORT: number.optional(),
        GRAMPSWEB_EMAIL_HOST_USER: string.optional(),
        GRAMPSWEB_EMAIL_HOST_PASSWORD: string.optional(),
        GRAMPSWEB_EMAIL_USE_TLS: boolean.optional(),
        GRAMPSWEB_EMAIL_USE_SSL: boolean.optional(),
        GRAMPSWEB_EMAIL_USE_STARTTLS: boolean.optional(),
        GRAMPSWEB_DEFAULT_FROM_EMAIL: string.optional(),
        GRAMPSWEB_THUMBNAIL_CACHE_CONFIG: object.optional(),
        GRAMPSWEB_REQUEST_CACHE_CONFIG: object.optional(),
        GRAMPSWEB_PERSISTENT_CACHE_CONFIG: object.optional(),
        GRAMPSWEB_CELERY_CONFIG: object.optional(),
        GRAMPSWEB_REPORT_DIR: string.optional(),
        GRAMPSWEB_EXPORT_DIR: string.optional(),
        GRAMPSWEB_REGISTRATION_DISABLED: boolean.optional(),
        GRAMPSWEB_DISABLE_TELEMETRY: boolean.optional(),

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
        GRAMPSWEB_OIDC_ENABLED: boolean.optional(),
        GRAMPSWEB_OIDC_ISSUER: string.optional(),
        GRAMPSWEB_OIDC_CLIENT_ID: string.optional(),
        GRAMPSWEB_OIDC_CLIENT_SECRET: string.optional(),
        GRAMPSWEB_OIDC_NAME: string.optional(),
        GRAMPSWEB_OIDC_SCOPES: string.optional(),
        GRAMPSWEB_OIDC_USERNAME_CLAIM: string.optional(),
        GRAMPSWEB_OIDC_OPENID_CONFIG_URL: string.optional(),
        GRAMPSWEB_OIDC_DISABLE_LOCAL_AUTH: boolean.optional(),
        GRAMPSWEB_OIDC_AUTO_REDIRECT: boolean.optional(),

        // Built-in OIDC providers
        GRAMPSWEB_OIDC_GOOGLE_CLIENT_ID: string.optional(),
        GRAMPSWEB_OIDC_GOOGLE_CLIENT_SECRET: string.optional(),
        GRAMPSWEB_OIDC_MICROSOFT_CLIENT_ID: string.optional(),
        GRAMPSWEB_OIDC_MICROSOFT_CLIENT_SECRET: string.optional(),
        GRAMPSWEB_OIDC_GITHUB_CLIENT_ID: string.optional(),
        GRAMPSWEB_OIDC_GITHUB_CLIENT_SECRET: string.optional(),

        // OIDC role mapping
        GRAMPSWEB_OIDC_ROLE_CLAIM: string.optional(),
        GRAMPSWEB_OIDC_GROUP_ADMIN: string.optional(),
        GRAMPSWEB_OIDC_GROUP_OWNER: string.optional(),
        GRAMPSWEB_OIDC_GROUP_EDITOR: string.optional(),
        GRAMPSWEB_OIDC_GROUP_CONTRIBUTOR: string.optional(),
        GRAMPSWEB_OIDC_GROUP_MEMBER: string.optional(),
        GRAMPSWEB_OIDC_GROUP_GUEST: string.optional(),

        // AI features settings
        GRAMPSWEB_LLM_BASE_URL: string.optional(),
        GRAMPSWEB_LLM_MODEL: string.optional(),
        GRAMPSWEB_VECTOR_EMBEDDING_MODEL: string.optional(),
        GRAMPSWEB_LLM_MAX_CONTEXT_LENGTH: number.optional(),
        GRAMPSWEB_LLM_SYSTEM_PROMPT: string.optional(),
    }).optional()
})



export const store = FileHelper.json(
    {
        volumeId: 'store',
        subpath: '/store.json'
    },
    shape,
)