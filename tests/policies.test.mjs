import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeTheme,
  resolveTheme,
  galleryIndex,
  validateContact,
  canSend,
} from '../src/scripts/policies.ts';

test('invalid storage uses system and follows system appearance', () => {
  assert.equal(normalizeTheme('unexpected'), 'system');
  assert.equal(normalizeTheme(null), 'system');
  assert.equal(resolveTheme('system', true), 'dark');
  assert.equal(resolveTheme('light', true), 'light');
});
test('gallery wraps safely for single images and multi-image projects', () => {
  assert.equal(galleryIndex(0, -1, 11), 10);
  assert.equal(galleryIndex(11, 1, 12), 0);
  assert.equal(galleryIndex(0, 1, 1), 0);
});
test('contact requires meaningful fields and a valid email', () => {
  assert.deepEqual(
    validateContact({
      from_name: ' ',
      from_email: 'bad',
      subject: '',
      message: '',
    }),
    {
      from_name: 'required',
      from_email: 'invalidEmail',
      subject: 'required',
      message: 'required',
    },
  );
  assert.deepEqual(
    validateContact({
      from_name: 'José',
      from_email: 'a@example.org',
      subject: 'Consulta',
      message: 'Hola',
    }),
    {},
  );
});
test('submission cooldown blocks rapid retries and future timestamps', () => {
  assert.equal(canSend(100000, 100001), false);
  assert.equal(canSend(100000, 130000), true);
  assert.equal(canSend(200000, 100000), false);
  assert.equal(canSend(0, 100), true);
});
