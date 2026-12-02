import jwt from 'jsonwebtoken';
import { config } from '../config/env.js';
import { User } from '../models/User.js';

export async function requireAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Sanctuary session required.' });
    }

    const token = authHeader.slice(7).trim();
    if (!token) {
      return res.status(401).json({ message: 'Sanctuary token missing.' });
    }

    const decoded = jwt.verify(token, config.jwtSecret);
    const user = await User.findById(decoded.userId).lean();
    if (!user) {
      return res.status(401).json({ message: 'Sanctuary account not found.' });
    }

    req.userId = user._id;
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired sanctuary session.' });
  }
}

export function signToken(userId) {
  return jwt.sign({ userId: String(userId) }, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn,
  });
}
