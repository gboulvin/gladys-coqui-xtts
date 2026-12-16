// Integration configuration, filled in by the user from the manifest
// `config_schema`. Defaults MUST stay consistent with the manifest ones.
export const DEFAULT_CONFIG = {
  server_url: 'http://localhost:8020',
  speaker: 'default',
  language: 'en',
  timeout_seconds: 25,
};

/**
 * Merge the user config with the defaults and force the types (a form can send
 * strings, or empty values).
 * @param {Record<string, unknown>} raw config returned by the SDK
 */
export function normalizeConfig(raw = {}) {
  const text = (value, fallback) => {
    const trimmed = typeof value === 'string' ? value.trim() : '';
    return trimmed || fallback;
  };
  const timeout = Number(raw.timeout_seconds);
  return {
    server_url: text(raw.server_url, DEFAULT_CONFIG.server_url).replace(/\/+$/, ''),
    speaker: text(raw.speaker, DEFAULT_CONFIG.speaker),
    language: text(raw.language, DEFAULT_CONFIG.language),
    // The core awaits the synthesis 30 s at most: stay below it.
    timeout_seconds:
      Number.isFinite(timeout) && timeout >= 5
        ? Math.min(timeout, 28)
        : DEFAULT_CONFIG.timeout_seconds,
  };
}
