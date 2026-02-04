import { Router, Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import { prisma } from '../lib/prisma.js';
import { config } from '../config/index.js';
import { AppError } from '../middleware/errorHandler.js';
import { authenticate, AuthRequest } from '../middleware/auth.js';

const router = Router();

// Validation rules
const registerValidation = [
    body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
    body('password')
        .isLength({ min: 8 })
        .withMessage('Password must be at least 8 characters')
        .matches(/[A-Z]/)
        .withMessage('Password must contain at least one uppercase letter')
        .matches(/[0-9]/)
        .withMessage('Password must contain at least one number'),
    body('fullName').trim().notEmpty().withMessage('Full name is required'),
];

const loginValidation = [
    body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
    body('password').notEmpty().withMessage('Password is required'),
];

// Generate JWT token
const generateToken = (user: { id: string; email: string; role: string }) => {
    return jwt.sign(
        { userId: user.id, email: user.email, role: user.role },
        config.jwt.secret,
        { expiresIn: config.jwt.expiresIn as jwt.SignOptions['expiresIn'] }
    );
};

// POST /api/auth/register
router.post(
    '/register',
    registerValidation,
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({
                    status: 'error',
                    message: 'Validation failed',
                    errors: errors.array(),
                });
            }

            const { email, password, fullName, phone } = req.body;

            // Check if user already exists
            const existingUser = await prisma.user.findUnique({
                where: { email },
            });

            if (existingUser) {
                throw new AppError('Email already registered', 400);
            }

            // Hash password
            const hashedPassword = await bcrypt.hash(password, 12);

            // Create user
            const user = await prisma.user.create({
                data: {
                    email,
                    password: hashedPassword,
                    fullName,
                    phone,
                },
                select: {
                    id: true,
                    email: true,
                    fullName: true,
                    phone: true,
                    role: true,
                    createdAt: true,
                },
            });

            // Generate token
            const token = generateToken({
                id: user.id,
                email: user.email,
                role: user.role,
            });

            res.status(201).json({
                status: 'success',
                data: {
                    user,
                    token,
                },
            });
        } catch (error) {
            next(error);
        }
    }
);

// POST /api/auth/login
router.post(
    '/login',
    loginValidation,
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({
                    status: 'error',
                    message: 'Validation failed',
                    errors: errors.array(),
                });
            }

            const { email, password } = req.body;

            // Find user
            const user = await prisma.user.findUnique({
                where: { email },
            });

            if (!user) {
                throw new AppError('Invalid email or password', 401);
            }

            if (!user.isActive) {
                throw new AppError('Account is disabled', 401);
            }

            // Verify password
            const isPasswordValid = await bcrypt.compare(password, user.password);
            if (!isPasswordValid) {
                throw new AppError('Invalid email or password', 401);
            }

            // Generate token
            const token = generateToken({
                id: user.id,
                email: user.email,
                role: user.role,
            });

            res.json({
                status: 'success',
                data: {
                    user: {
                        id: user.id,
                        email: user.email,
                        fullName: user.fullName,
                        phone: user.phone,
                        role: user.role,
                    },
                    token,
                },
            });
        } catch (error) {
            next(error);
        }
    }
);

// GET /api/auth/me
router.get(
    '/me',
    authenticate,
    async (req: AuthRequest, res: Response, next: NextFunction) => {
        try {
            const user = await prisma.user.findUnique({
                where: { id: req.user!.id },
                select: {
                    id: true,
                    email: true,
                    fullName: true,
                    phone: true,
                    role: true,
                    createdAt: true,
                    addresses: true,
                },
            });

            if (!user) {
                throw new AppError('User not found', 404);
            }

            res.json({
                status: 'success',
                data: { user },
            });
        } catch (error) {
            next(error);
        }
    }
);

export { router as authRouter };
