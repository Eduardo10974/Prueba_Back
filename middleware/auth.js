const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: 'Token requerido' });

  // Soporta "Bearer <token>"
  const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : authHeader;
  if (!token) return res.status(401).json({ error: 'Token inválido' });

  try {
    req.user = jwt.verify(token, 'secreto');
    next();
  } catch {
    res.status(401).json({ error: 'Token inválido' });
  }
}; 