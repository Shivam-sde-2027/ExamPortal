import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';

export const protect = async (req, res, next) => {
  try {
    const token = req.cookies[process.env.JWT_COOKIE_NAME || 'jwt'];
    if (!token) {
      return res.status(401).json({ message: 'Not authenticated' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) {
      return res.status(401).json({ message: 'User not found' });
    }

    next();
  } catch (err) {
    console.error(err);
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};

export const requireRole = (roles = []) => {
  const allowed = Array.isArray(roles) ? roles : [roles];

  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Not authenticated' });
    }
    if (!allowed.includes(req.user.role)) {
      return res.status(403).json({ message: 'Forbidden: insufficient role' });
    }
    next();
  };
};

// Middleware to track tab switching and page blur events
export const trackProctoringSignals = (req, res, next) => {
  const { ip } = req;
  const userAgent = req.get('User-Agent');

  console.log(`Proctoring Signal: IP - ${ip}, User-Agent - ${userAgent}`);

  // Example: Log suspicious behavior
  if (req.body.event === 'tab-switch') {
    console.log(`Suspicious behavior detected: Tab switch by user ${req.user.id}`);
  }

  next();
};

