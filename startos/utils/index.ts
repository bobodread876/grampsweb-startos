// Here we define any constants or functions that are shared by multiple components
// throughout the package codebase. This file will be unnecessary for many packages.

export const uiPort = 5000
export const redisPort = 6379

export const localhost = 'localhost'


export const grampsEnv = {
    GRAMPSWEB_TREE: 'Gramps Web',
    SECRET_KEY: "aslkdjfalk;sdjfalskdjf;lakdjs", // set your secret key
    USER_DB_URI: "sqlite:////app/users/users.sqlite",
    GRAMPSWEB_CELERY_CONFIG__BROKER_URL: `redis://${localhost}:${redisPort}/0`,
    GRAMPSWEB_CELERY_CONFIG__RESULT_BACKEND: `redis://${localhost}:${redisPort}/0`,
    GRAMPSWEB_RATELIMIT_STORAGE_URI: `redis://${localhost}:${redisPort}/1`,
};