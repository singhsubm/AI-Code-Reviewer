const main = require('../services/ai.service');
const { validateCodePayload } = require('../utils/validateCodePayload');

module.exports.getResponse = async (req, res, next) => {
  const validation = validateCodePayload(req.body);

  if (!validation.valid) {
    return res.status(400).json({ error: validation.error });
  }

  try {
    const response = await main(validation.code);
    return res.status(200).json({ review: response });
  } catch (error) {
    return next(error);
  }
};
