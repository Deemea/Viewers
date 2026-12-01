/**
 * postMessage exchanges with the Deemea webapp that embeds the viewer in an iframe.
 *
 * Only the origins listed in `window.config.allowedParentOrigins` (set per environment in
 * platform/app/public/config/*.js) may receive messages from the viewer or send messages to it.
 */

type WindowWithConfig = Window & { config?: { allowedParentOrigins?: unknown } };

let hasWarnedUnknownParent = false;

const getAllowedParentOrigins = (): string[] => {
  const origins = (window as WindowWithConfig).config?.allowedParentOrigins;
  return Array.isArray(origins) ? origins : [];
};

const isEmbedded = (): boolean => window.parent !== window;

const getOrigin = (url?: string | null): string | null => {
  if (!url) {
    return null;
  }
  try {
    return new URL(url).origin;
  } catch {
    return null;
  }
};

/**
 * Origin of the embedding webapp, or null if the viewer is embedded by an origin that is not allowed.
 * ancestorOrigins (Chrome, Safari) and the referrer only pick which allowed origin to target:
 * the browser still delivers a message only if the parent really has that origin.
 */
const getParentOrigin = (): string | null => {
  const allowedOrigins = getAllowedParentOrigins();
  const candidates = [window.location.ancestorOrigins?.[0], getOrigin(document.referrer)];
  return candidates.find(origin => origin && allowedOrigins.includes(origin)) ?? null;
};

/** Sends a message to the embedding webapp, only if its origin is allowed. */
export const postToParent = (message: unknown): void => {
  if (!isEmbedded()) {
    return;
  }

  const targetOrigin = getParentOrigin();
  if (!targetOrigin) {
    if (!hasWarnedUnknownParent) {
      hasWarnedUnknownParent = true;
      console.warn(
        'Viewer embedded by an origin missing from allowedParentOrigins: messages are not sent'
      );
    }
    return;
  }

  window.parent.postMessage(message, targetOrigin);
};

/** True only for messages posted by the embedding webapp from an allowed origin. */
export const isMessageFromParent = (event: MessageEvent): boolean =>
  isEmbedded() &&
  event.source === window.parent &&
  getAllowedParentOrigins().includes(event.origin);
