// -----------------------------------------------------------------------------
// Client of a local Coqui XTTS server (xtts-api-server compatible):
//   POST {server}/tts_to_audio/  { text, speaker_wav, language } -> audio/wav
//   GET  {server}/speakers_list  -> ["voice", ...]
// Everything stays on the home network: no cloud service is involved.
// -----------------------------------------------------------------------------

// Languages XTTS v2 speaks. Gladys sends its own codes ('fr', 'en-US'...).
const XTTS_LANGUAGES = new Set([
  'en',
  'es',
  'fr',
  'de',
  'it',
  'pt',
  'pl',
  'tr',
  'ru',
  'nl',
  'cs',
  'ar',
  'zh-cn',
  'ja',
  'hu',
  'ko',
  'hi',
]);

// The core refuses a clip over 5 MB decoded.
export const MAX_AUDIO_BYTES = 5 * 1024 * 1024;

/**
 * Map a Gladys language to an XTTS one, falling back to the configured default.
 */
export function resolveLanguage(language, fallback) {
  const code = typeof language === 'string' ? language.toLowerCase().replace('_', '-') : '';
  if (code === 'zh' || code.startsWith('zh-')) {
    return 'zh-cn';
  }
  const base = code.split('-')[0];
  return XTTS_LANGUAGES.has(base) ? base : fallback;
}

async function request(url, options, config, fetchImpl) {
  try {
    return await fetchImpl(url, {
      ...options,
      signal: AbortSignal.timeout(config.timeout_seconds * 1000),
    });
  } catch (err) {
    if (err?.name === 'TimeoutError' || err?.name === 'AbortError') {
      throw new Error(`The XTTS server did not answer within ${config.timeout_seconds} s`, {
        cause: err,
      });
    }
    throw new Error(`Cannot reach the XTTS server at ${config.server_url}: ${err.message}`, {
      cause: err,
    });
  }
}

/**
 * Synthesize `text`, resolve `audio/wav;base64,...`.
 */
export async function synthesize(config, text, language, fetchImpl = fetch) {
  const body = {
    text,
    speaker_wav: config.speaker,
    language: resolveLanguage(language, config.language),
  };
  const response = await request(
    `${config.server_url}/tts_to_audio/`,
    { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) },
    config,
    fetchImpl,
  );
  if (!response.ok) {
    throw new Error(`The XTTS server refused the synthesis (HTTP ${response.status})`);
  }
  const audio = Buffer.from(await response.arrayBuffer());
  if (audio.length === 0) {
    throw new Error('The XTTS server returned an empty audio clip');
  }
  if (audio.length > MAX_AUDIO_BYTES) {
    throw new Error('The audio clip is over 5 MB: use a shorter text');
  }
  return `audio/wav;base64,${audio.toString('base64')}`;
}

/**
 * List the voices of the server (`speakers_list`).
 */
export async function listSpeakers(config, fetchImpl = fetch) {
  const response = await request(`${config.server_url}/speakers_list`, {}, config, fetchImpl);
  if (!response.ok) {
    throw new Error(`The XTTS server answered HTTP ${response.status}`);
  }
  const speakers = await response.json();
  return Array.isArray(speakers) ? speakers.map(String) : [];
}

/**
 * Handler of the `test_server` manifest action: message shown under the button.
 */
export async function testServer(config, fetchImpl = fetch) {
  try {
    const speakers = await listSpeakers(config, fetchImpl);
    if (speakers.length > 0 && !speakers.includes(config.speaker)) {
      return {
        en: `Server reachable, but the voice "${config.speaker}" is unknown. Available: ${speakers.join(', ')}.`,
        fr: `Serveur joignable, mais la voix « ${config.speaker} » est inconnue. Disponibles : ${speakers.join(', ')}.`,
        de: `Server erreichbar, aber die Stimme „${config.speaker}“ ist unbekannt. Verfügbar: ${speakers.join(', ')}.`,
        es: `Servidor accesible, pero la voz «${config.speaker}» es desconocida. Disponibles: ${speakers.join(', ')}.`,
      };
    }
    return {
      en: `Server reachable, ${speakers.length} voice(s) available.`,
      fr: `Serveur joignable, ${speakers.length} voix disponible(s).`,
      de: `Server erreichbar, ${speakers.length} Stimme(n) verfügbar.`,
      es: `Servidor accesible, ${speakers.length} voz/voces disponible(s).`,
    };
  } catch (err) {
    return {
      en: `Test failed: ${err.message}`,
      fr: `Échec du test : ${err.message}`,
      de: `Test fehlgeschlagen: ${err.message}`,
      es: `La prueba falló: ${err.message}`,
    };
  }
}
