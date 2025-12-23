// Here we define any constants or functions that are shared by multiple components
// throughout the package codebase. This file will be unnecessary for many packages.

export const uiPort = 80
export const redisPort = 6379

interface GrampsWebEnv {
    GRAMPSWEB_TREE: string;
    GRAMPSWEB_CELERY_CONFIG__BROKER_URL: string;
    GRAMPSWEB_CELERY_CONFIG__RESULT_BACKEND: string;
    GRAMPSWEB_RATELIMIT_STORAGE_URI: string;
}

export const env: GrampsWebEnv = {
    GRAMPSWEB_TREE: 'Gramps Web',
    GRAMPSWEB_CELERY_CONFIG__BROKER_URL: `redis://grampsweb_redis:${redisPort}/0`,
    GRAMPSWEB_CELERY_CONFIG__RESULT_BACKEND: `redis://grampsweb_redis:${redisPort}/0`,
    GRAMPSWEB_RATELIMIT_STORAGE_URI: `redis://grampsweb_redis:${redisPort}/1`,
};