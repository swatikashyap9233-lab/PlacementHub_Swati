import jwt from 'jsonwebtoken';
import User from '../models/User.js';

function getSecret() {
  return process.env.JWT_SECRET || 'placementhub_dev_secret_key';
}

export function createToken(user) {
  return jwt.sign(
    {
      userId: user._id.toString(),
      role: user.role,
    },
    getSecret(),
    { expiresIn: '7d' }
  );
}

export async function getUserFromRequest(req) {
  const authHeader = req.headers?.authorization || '';

  if (!authHeader.startsWith('Bearer ')) {
    return null;
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    return null;
  }

  try {
    const decoded = jwt.verify(token, getSecret());
    const user = await User.findById(decoded.userId).select('-password');
    return user || null;
  } catch {
    return null;
  }
}
