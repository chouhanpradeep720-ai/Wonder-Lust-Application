import { createClient } from 'redis';
import { REDIS_URL } from '../config/utils.js';

let redis = null;

export async function connectToRedis() {
  try {
    if (!REDIS_URL) {
      console.log('Redis not configured, cache disabled.');
      return;
    }

    let redisOptions;

    // AWS Secrets Manager JSON secret
    if (REDIS_URL.trim().startsWith('{')) {
      const secret = JSON.parse(REDIS_URL);

      const host = secret.REDIS_HOST;
      const port = Number(secret.REDIS_PORT || 6379);
      const tlsEnabled =
        String(secret.REDIS_TLS).toLowerCase() === 'true';
      const authToken = secret.REDIS_AUTH_TOKEN;

      if (!host) {
        throw new Error('REDIS_HOST is missing in Redis secret');
      }

      redisOptions = {
        socket: {
          host,
          port,
          tls: tlsEnabled,
        },
        ...(authToken ? { password: authToken } : {}),
      };
    } else {
      // Local Redis URL
      redisOptions = {
        url: REDIS_URL,
      };
    }

    const client = createClient({
      ...redisOptions,
      disableOfflineQueue: true,
    });

    client.on('error', (error) => {
      console.error('Redis client error:', error.message);
    });

    await client.connect();

    redis = client;

    console.log('Redis connected successfully');
  } catch (error) {
    redis = null;
    console.error('Error connecting to Redis:', error.message);
  }
}

export function getRedisClient() {
  return redis;
}
