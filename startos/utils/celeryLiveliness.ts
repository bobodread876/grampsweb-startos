import * as celery from 'node-celery';
import { grampsEnv } from '.';

const brokerUrl = grampsEnv.GRAMPSWEB_CELERY_CONFIG__BROKER_URL;
const appName = 'gramps_webapi.celery';

const app = celery(appName, brokerUrl);

export async function checkWorkerStatus() {
    try {
        const result = await app.ping();
        console.log('Worker is alive:', result);
    } catch (error) {
        console.error('Worker is not alive:', error);
    }
}