const test = require('node:test');
const assert = require('node:assert/strict');
const { MAX_CODE_CHARACTERS, validateCodePayload } = require('../src/utils/validateCodePayload');

test('rejects a missing or non-object request body', () => {
  assert.equal(validateCodePayload(null).valid, false);
  assert.equal(validateCodePayload(undefined).valid, false);
  assert.equal(validateCodePayload([]).valid, false);
});

test('rejects a missing code field and non-string values', () => {
  assert.equal(validateCodePayload({}).valid, false);
  assert.equal(validateCodePayload({ code: 42 }).valid, false);
  assert.equal(validateCodePayload({ code: { source: 'x' } }).valid, false);
});

test('rejects empty and whitespace-only code', () => {
  assert.equal(validateCodePayload({ code: '' }).valid, false);
  assert.equal(validateCodePayload({ code: '   ' }).valid, false);
});

test('accepts non-empty code and preserves formatting', () => {
  const code = 'function x() {\\n  return 1;\\n}\\n';
  assert.deepEqual(validateCodePayload({ code }), { valid: true, code });
});

test('accepts code at the size limit and rejects oversized input', () => {
  assert.equal(validateCodePayload({ code: 'x'.repeat(MAX_CODE_CHARACTERS) }).valid, true);
  assert.equal(validateCodePayload({ code: 'x'.repeat(MAX_CODE_CHARACTERS + 1) }).valid, false);
});
