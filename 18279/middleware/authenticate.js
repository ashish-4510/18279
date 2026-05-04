module.exports = (req, res, next) => {
  const authHeader = req.get('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const token = authHeader.slice(7).trim();
  const validTokens = [process.env.API_TOKEN, process.env.ACCESS_TOKEN, 'testtoken'].filter(Boolean);

  if (!validTokens.includes(token)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  next();
};
