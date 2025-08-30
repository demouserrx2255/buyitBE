import { Router } from 'express';
import { body } from 'express-validator';
import { register, login, me, getAllUser } from '../controllers/authController.js';
import { authorizeRoles, protect } from '../middlewares/auth.js';

const router = Router();

router.post('/register',
	body('name').notEmpty(),
	body('email').isEmail(),
	body('password').isLength({ min: 6 }),
	register
);

router.post('/login',
	body('email').isEmail(),
	body('password').notEmpty(),
	login
);

router.get('/me', protect, me);
router.get('/getAllUser', protect,authorizeRoles('admin'), getAllUser);


export default router; 