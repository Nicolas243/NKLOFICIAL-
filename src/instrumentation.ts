import type { Instrumentation } from 'next';

export async function register(): Promise<void> {
  // Server-side PostHog client is lazily initialized in onRequestError.
}

export const onRequestError: Instrumentation.onRequestError = async (err, request, context) => {
  if (process.env.NEXT_RUNTIME !== 'nodejs') return;

  try {
    const { extractPostHogDistinctIdFromCookie, getPostHogServer } = await import('@/lib/posthog-server');
    const posthog = getPostHogServer();
    if (!posthog) return;

    const distinctId =
      (typeof request.headers['x-posthog-distinct-id'] === 'string'
        ? request.headers['x-posthog-distinct-id']
        : undefined) ?? extractPostHogDistinctIdFromCookie(request.headers.cookie);

    const sessionId =
      typeof request.headers['x-posthog-session-id'] === 'string'
        ? request.headers['x-posthog-session-id']
        : undefined;

    posthog.captureException(err, distinctId, {
      $current_url: request.path,
      $session_id: sessionId,
      router_kind: context.routerKind,
      route_path: context.routePath,
      route_type: context.routeType,
      render_source: context.renderSource,
      request_method: request.method,
    });

    await posthog.flush();
  } catch (captureError) {
    console.error('[POSTHOG_SERVER_ERROR_TRACKING] Falha ao enviar exceção:', captureError);
  }
};
