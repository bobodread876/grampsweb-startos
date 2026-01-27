// Here we define any constants or functions that are shared by multiple components
// throughout the package codebase. This file will be unnecessary for many packages.

import { randomBytes } from 'crypto'
import { store } from '../fileModels/store.json'

export const uiPort = 5000
export const redisPort = 6379

export const localhost = 'localhost'


export const grampsEnv = {
    GRAMPSWEB_USER_DB_URI: "sqlite:////app/users/users.sqlite",
    GRAMPSWEB_CELERY_CONFIG__broker_url: `redis://${localhost}:${redisPort}/0`,
    GRAMPSWEB_CELERY_CONFIG__result_backend: `redis://${localhost}:${redisPort}/0`,
    GRAMPSWEB_RATELIMIT_STORAGE_URI: `redis://${localhost}:${redisPort}/1`,
}

export function generateUrlSafeToken(length: number = 32): string {
    const randomBuffer = randomBytes(length);
    return randomBuffer.toString('base64url');
}