const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Initialization credentials missing. Access denied.' });
  }

  try {
    const secret = process.env.JWT_SECRET || 'production_secret_3d_task_key';
    const decoded = jwt.verify(token, secret);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({ error: 'Expired or invalid security key.' });
  }
};

module.exports = { protect };
