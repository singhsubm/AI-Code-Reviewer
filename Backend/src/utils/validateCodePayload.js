const MAX_CODE_CHARACTERS = 50_000;

function validateCodePayload(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { valid: false, error: 'Request body must be a JSON object.' };
  }

  if (typeof body.code !== 'string') {
    return { valid: false, error: 'The code field must be a string.' };
  }

  if (body.code.trim().length === 0) {
    return { valid: false, error: 'Please provide code to review.' };
  }

  if (body.code.length > MAX_CODE_CHARACTERS) {
    return {
      valid: false,
      error: 'Code must not exceed ' + MAX_CODE_CHARACTERS.toLocaleString() + ' characters.'
    };
  }

  return { valid: true, code: body.code };
}

module.exports = { MAX_CODE_CHARACTERS, validateCodePayload };
