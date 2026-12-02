import { PostHog } from 'posthog-node';

const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST ?? 'https://us.i.posthog.com';

let posthogServerClient: PostHog | null = null;

export function getPostHogServer(): PostHog | null {
  if (!POSTHOG_KEY) return null;

  if (!posthogServerClient) {
    posthogServerClient = new PostHog(POSTHOG_KEY, {
      host: POSTHOG_HOST,
      flushAt: 1,
      flushInterval: 0,
    });
  }

  return posthogServerClient;
}

export function extractPostHogDistinctIdFromCookie(cookieHeader: string | string[] | undefined): string | undefined {
  if (!cookieHeader) return undefined;
  const raw = Array.isArray(cookieHeader) ? cookieHeader.join('; ') : cookieHeader;
  const match = raw.match(/ph_[^=]+_posthog=([^;]+)/u);
  if (!match?.[1]) return undefined;

  try {
    const parsed = JSON.parse(decodeURIComponent(match[1])) as { distinct_id?: unknown };
    return typeof parsed.distinct_id === 'string' && parsed.distinct_id.trim().length > 0
      ? parsed.distinct_id
      : undefined;
  } catch {
    return undefined;
  }
}
