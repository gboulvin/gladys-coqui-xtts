import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeConfig, DEFAULT_CONFIG } from '../src/config.js';

test('normalizeConfig returns the defaults when called with no argument', () => {
  assert.deepEqual(normalizeConfig(), DEFAULT_CONFIG);
});

test('normalizeConfig trims the URL, drops trailing slashes and keeps user values', () => {
  const config = normalizeConfig({
    server_url: ' http://nas:8020// ',
    speaker: 'anna',
    language: 'fr',
  });
  assert.equal(config.server_url, 'http://nas:8020');
  assert.equal(config.speaker, 'anna');
  assert.equal(config.language, 'fr');
});

test('normalizeConfig falls back on empty text and clamps the timeout under 30 s', () => {
  assert.equal(normalizeConfig({ speaker: '  ' }).speaker, DEFAULT_CONFIG.speaker);
  assert.equal(normalizeConfig({ timeout_seconds: '10' }).timeout_seconds, 10);
  assert.equal(normalizeConfig({ timeout_seconds: 120 }).timeout_seconds, 28);
  assert.equal(normalizeConfig({ timeout_seconds: 'x' }).timeout_seconds, 25);
});
