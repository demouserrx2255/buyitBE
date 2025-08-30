import bcrypt from 'bcryptjs';
import { validationResult } from 'express-validator';
import User from '../models/User.js';
import { generateJwtToken } from '../utils/generateToken.js';

export async function register(req, res) {
	console.log(req,validationResult(req))
	const errors = validationResult(req);
	if (!errors.isEmpty()) {
		return res.status(400).json({ errors: errors.array() });
	}
	console.log(req.body);
	const { name, email, password } = req.body;
	const existing = await User.findOne({ email });
	if (existing) {
		return res.status(400).json({ message: 'Email already in use' });
	}
	console.log('vexisting',existing);

	const hashed = await bcrypt.hash(password, 10);
	const user = await User.create({ name, email, password: hashed });
	const token = generateJwtToken(user._id);
	console.log(token);

	res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
}

export async function login(req, res) {
	const errors = validationResult(req);
	if (!errors.isEmpty()) {
		return res.status(400).json({ errors: errors.array() });
	}
	const { email, password } = req.body;
	console.log(' email, password: ',  email, password);
	const user = await User.findOne({ email }).select('+password');
	if (!user) {
		return res.status(400).json({ message: 'Invalid credentials' });
	}
	const match = await bcrypt.compare(password, user.password);
	if (!match) {
		return res.status(400).json({ message: 'Invalid credentials' });
	}
	const token = generateJwtToken(user._id);
	res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
}

export async function me(req, res) {
	res.json({ user: req.user });
} 

export async function getAllUser(req, res) {
	const UserData = await User.find();
	res.json({ user: UserData });
}  

