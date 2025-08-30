import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export async function protect(req, res, next) {
	try {
		const authHeader = req.headers.authorization || '';
		const token = authHeader.startsWith('Bearer ') ? authHeader.substring(7) : null;
		if (!token) {
			return res.status(401).json({ message: 'Not authorized, token missing' });
		}
		const decoded = jwt.verify(token, process.env.JWT_SECRET);
		const user = await User.findById(decoded.id).select('-password');
		if (!user) {
			return res.status(401).json({ message: 'Not authorized, user not found' });
		}
		req.user = user;
		next();
	} catch (error) {
		console.log('error: ', error);
		return res.status(401).json({ message: 'Not authorized, token failed' });
	}
}

export function authorizeRoles(...allowedRoles) {
	return (req, res, next) => {
		if (!req.user || !allowedRoles.includes(req.user.role)) {
			return res.status(403).json({ message: 'Forbidden' });
		}
		next();
	};
} 