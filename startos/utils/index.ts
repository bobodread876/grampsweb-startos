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

/**
 * Returns a new object containing only the properties whose keys start with
 * "GRAMPSWEB_".
 *
 * @param {object} src – The original shape object.
 * @returns {object} A shallow copy with the filtered keys.
 */
export function pickGrampswebOptionalEnv<T extends Record<string, unknown>>(
    src: T
): Pick<T, keyof T & `GRAMPSWEB_${string}`> {
    // Initialise an empty object typed as the desired Pick.
    const result = {} as Pick<T, keyof T & `GRAMPSWEB_${string}`>;

    for (const key in src) {
        if (
            Object.prototype.hasOwnProperty.call(src, key) &&
            key.startsWith('GRAMPSWEB_')
        ) {
            // `key` is a runtime string that we have just verified matches the pattern.
            const filteredKey = key as keyof T & `GRAMPSWEB_${string}`;
            // Assign – the cast to `any` is only needed for the assignment itself,
            // not for the return type.
            (result as any)[filteredKey] = src[filteredKey];
        }
    }

    return result;
}

/**
 * Polyfill for Object.fromEntries (ES‑2019) that works on any target.
 */
function fromEntries<T extends [string, any]>(entries: T[]): Record<string, T[1]> {
    return entries.reduce((obj, [k, v]) => {
        obj[k] = v;
        return obj;
    }, {} as Record<string, T[1]>);
}

/**
 * Turns any plain‑object of env‑var values into the shape
 * `{ [key: string]: string | undefined }`.
 *
 * - Arrays become comma‑separated strings.
 * - `null` / `undefined` become `undefined` (so the key is omitted).
 * - All other values are stringified via `String()`.
 *
 * Uses the native `Object.fromEntries` when available; otherwise falls back
 * to the `fromEntries` polyfill above.
 */
function stringifyEnv<T extends Record<string, unknown>>(
    env: T
): Record<string, string | undefined> {
    const entries = Object.entries(env).map(([key, value]) => {
        if (value === undefined || value === null) return [key, undefined];
        if (Array.isArray(value)) return [key, value.join(",")];
        return [key, String(value)];
    }) as [string, string | undefined][];

    // Use native if present, otherwise the polyfill
    return (fromEntries)(entries);
}