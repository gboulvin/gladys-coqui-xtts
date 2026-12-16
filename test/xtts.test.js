import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createFakeGladys } from '@gladysassistant/integration-sdk/testing';
import { normalizeConfig } from '../src/config.js';
import {
  MAX_AUDIO_BYTES,
  listSpeakers,
  resolveLanguage,
  synthesize,
  testServer,
} from '../src/xtts.js';

const config = normalizeConfig({
  server_url: 'http://xtts.lan:8020',
  speaker: 'anna',
  language: 'en',
});
const wav = Buffer.from('RIFF....WAVEfmt ');

// A fetch that records its calls and answers with `reply`.
function fakeFetch(reply) {
  const calls = [];
  const impl = async (url, options) => {
    calls.push({ url, options });
    return typeof reply === 'function' ? reply(url, options) : reply;
  };
  impl.calls = calls;
  return impl;
}
const audioResponse = (buffer = wav) =>
  new Response(buffer, { headers: { 'content-type': 'audio/wav' } });

test('resolveLanguage maps Gladys codes to XTTS ones, else the fallback', () => {
  assert.equal(resolveLanguage('fr', 'en'), 'fr');
  assert.equal(resolveLanguage('de-DE', 'en'), 'de');
  assert.equal(resolveLanguage('pt_BR', 'en'), 'pt');
  assert.equal(resolveLanguage('zh', 'en'), 'zh-cn');
  assert.equal(resolveLanguage('xx', 'es'), 'es');
  assert.equal(resolveLanguage(null, 'es'), 'es');
});

test('synthesize posts the text to the local server and returns a wav clip', async () => {
  const fetchImpl = fakeFetch(() => audioResponse());
  const clip = await synthesize(config, 'Bonjour', 'fr-FR', fetchImpl);
  assert.equal(clip, `audio/wav;base64,${wav.toString('base64')}`);
  const [{ url, options }] = fetchImpl.calls;
  assert.equal(url, 'http://xtts.lan:8020/tts_to_audio/');
  assert.deepEqual(JSON.parse(options.body), {
    text: 'Bonjour',
    speaker_wav: 'anna',
    language: 'fr',
  });
});

test('synthesize fails with a clear reason on HTTP errors, empty and oversized audio', async () => {
  await assert.rejects(
    synthesize(
      config,
      'x',
      'en',
      fakeFetch(() => new Response('', { status: 500 })),
    ),
    /HTTP 500/,
  );
  await assert.rejects(
    synthesize(
      config,
      'x',
      'en',
      fakeFetch(() => audioResponse(Buffer.alloc(0))),
    ),
    /empty/,
  );
  await assert.rejects(
    synthesize(
      config,
      'x',
      'en',
      fakeFetch(() => audioResponse(Buffer.alloc(MAX_AUDIO_BYTES + 1))),
    ),
    /5 MB/,
  );
});

test('synthesize reports an unreachable server', async () => {
  const fetchImpl = async () => {
    throw new Error('ECONNREFUSED');
  };
  await assert.rejects(synthesize(config, 'x', 'en', fetchImpl), /Cannot reach the XTTS server/);
});

test('the SDK accepts the clip through onTtsSynthesize (fake Gladys)', async () => {
  const gladys = createFakeGladys();
  const fetchImpl = fakeFetch(() => audioResponse());
  gladys.onTtsSynthesize((text, language) => synthesize(config, text, language, fetchImpl));
  const ack = await gladys.fake.ttsSynthesize('Hello', 'en');
  assert.equal(ack.success, true);
  assert.equal(ack.data.audio, `audio/wav;base64,${wav.toString('base64')}`);
});

test('listSpeakers and testServer report the voices of the server', async () => {
  const ok = fakeFetch(() => Response.json(['anna', 'bob']));
  assert.deepEqual(await listSpeakers(config, ok), ['anna', 'bob']);
  assert.equal(ok.calls[0].url, 'http://xtts.lan:8020/speakers_list');
  assert.match((await testServer(config, ok)).en, /2 voice/);
  const unknown = await testServer({ ...config, speaker: 'zed' }, ok);
  assert.match(unknown.fr, /inconnue/);
  const down = await testServer(config, async () => {
    throw new Error('boom');
  });
  assert.match(down.en, /Test failed/);
});
