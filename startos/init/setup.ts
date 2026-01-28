import { setFlaskSecret } from '../actions/setFlaskSecret'
import { setGrampsTree } from '../actions/setTreeString'
import { store } from '../fileModels/store.json'
import { sdk } from '../sdk'

export const setup = sdk.setupOnInit(async (effects) => {
    const config = await store.read().const(effects)

    if (!config?.optionalEnv?.GRAMPSWEB_TREE) {
        await sdk.action.createOwnTask(effects, setGrampsTree, 'critical', {
            reason: 'Set your Gramps Tree Name',
        })
    }

    if (!config?.optionalEnv?.GRAMPSWEB_SECRET_KEY) {
        await sdk.action.createOwnTask(effects, setFlaskSecret, 'critical', {
            reason: 'Create your Flask Secret Key. Required to start Gramps Web.',
        })
    }
})