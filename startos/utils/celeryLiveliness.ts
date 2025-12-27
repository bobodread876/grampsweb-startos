import { createClient } from 'celery-plus'
import { grampsEnv } from '.'
import { HealthCheckResult } from '@start9labs/start-sdk/package/lib/health/checkFns'

const brokerUrl = grampsEnv.GRAMPSWEB_CELERY_CONFIG__BROKER_URL
const backendUrl = grampsEnv.GRAMPSWEB_CELERY_CONFIG__RESULT_BACKEND

async function pingCeleryBackend() {
    try {
        // Create client with Redis URLs from Docker Compose
        const client = createClient(
            `${brokerUrl}`,  // broker URL
            `${backendUrl}`  // backend URL
        );

        // Wait for client to be ready
        await client.isReady();

        // Create a simple ping task
        const pingTask = client.createTask('celery.ping');

        // Send ping and get result
        const asyncResult = pingTask.delay();

        // Wait for result with 5-second timeout
        const result = await asyncResult.get(5000);

        console.log('<b>✅ Celery Backend is Live</b>');
        console.log('Ping Result:', result);

        return true;
    } catch (error) {
        console.error('<b>❌ Celery Backend Ping Failed</b>', error);
        return false;
    }
}

export async function celeryHealthCheck(): Promise<HealthCheckResult> {
    const res = await pingCeleryBackend();

    if (res) {
        return {
            result: 'success',
            message: 'Celery backend is active.'
        };
    } else {
        return {
            result: 'failure',
            message: 'Celery backend ping failed. Check Service Logs for error.'
        };
    }
}
