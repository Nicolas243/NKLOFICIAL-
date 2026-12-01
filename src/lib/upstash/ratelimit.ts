import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

const WINDOW_LIMIT = 5;
const WINDOW_DURATION = '1 m';
const FALLBACK_WINDOW_MS = 60_000;

let limiter: Ratelimit | null = null;
let warnedFallback = false;
const memoryBuckets = new Map<string, number[]>();

function isValidUpstashUrl(url: string | undefined): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed.startsWith('https://')) return false;
  if (trimmed.includes('local-placeholder')) return false;
  return true;
}

function getLimiter(): Ratelimit | null {
  if (limiter) {
    return limiter;
  }

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (!isValidUpstashUrl(url) || !token || token === 'local-placeholder-token') {
    return null;
  }

  limiter = new Ratelimit({
    redis: new Redis({ url: url.trim(), token }),
    limiter: Ratelimit.slidingWindow(WINDOW_LIMIT, WINDOW_DURATION),
    analytics: false,
    prefix: 'portal-nkl:public-actions',
  });

  return limiter;
}

function enforceInMemoryRateLimit(key: string): void {
  const now = Date.now();
  const windowStart = now - FALLBACK_WINDOW_MS;
  const recent = (memoryBuckets.get(key) ?? []).filter((ts) => ts > windowStart);

  if (recent.length >= WINDOW_LIMIT) {
    memoryBuckets.set(key, recent);
    throw new Error('Muitas tentativas. Aguarde um minuto antes de tentar novamente.');
  }

  recent.push(now);
  memoryBuckets.set(key, recent);

  if (memoryBuckets.size > 2000) {
    for (const [bucketKey, timestamps] of memoryBuckets) {
      if (timestamps.every((ts) => ts <= windowStart)) {
        memoryBuckets.delete(bucketKey);
      }
    }
  }
}

export async function enforcePublicRateLimit(
  action: string,
  identifier: string,
): Promise<void> {
  const key = `${action}:${identifier}`;
  const upstashLimiter = getLimiter();

  if (!upstashLimiter) {
    enforceInMemoryRateLimit(key);
    return;
  }

  try {
    const result = await upstashLimiter.limit(key);
    if (!result.success) {
      throw new Error('Muitas tentativas. Aguarde um minuto antes de tentar novamente.');
    }
  } catch (error) {
    if (error instanceof Error && error.message.startsWith('Muitas tentativas.')) {
      throw error;
    }
    if (!warnedFallback) {
      warnedFallback = true;
      console.warn(
        '[RATE_LIMIT] Upstash indisponível, ativando fallback em memória:',
        error instanceof Error ? error.message : 'erro desconhecido',
      );
    }
    enforceInMemoryRateLimit(key);
  }
}
