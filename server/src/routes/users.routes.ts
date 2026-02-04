import { Router, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import { body, validationResult } from 'express-validator';
import { prisma } from '../lib/prisma.js';
import { AppError } from '../middleware/errorHandler.js';
import { authenticate, authorize, AuthRequest } from '../middleware/auth.js';

const router = Router();

// All routes require authentication
router.use(authenticate);

// GET /api/users/profile - Get current user profile
router.get(
    '/profile',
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
                    _count: {
                        select: { orders: true },
                    },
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

// PUT /api/users/profile - Update profile
router.put(
    '/profile',
    [
        body('fullName').optional().trim().notEmpty(),
        body('phone').optional().trim(),
    ],
    async (req: AuthRequest, res: Response, next: NextFunction) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({
                    status: 'error',
                    message: 'Validation failed',
                    errors: errors.array(),
                });
            }

            const { fullName, phone } = req.body;

            const user = await prisma.user.update({
                where: { id: req.user!.id },
                data: { fullName, phone },
                select: {
                    id: true,
                    email: true,
                    fullName: true,
                    phone: true,
                    role: true,
                },
            });

            res.json({
                status: 'success',
                data: { user },
            });
        } catch (error) {
            next(error);
        }
    }
);

// PUT /api/users/password - Change password
router.put(
    '/password',
    [
        body('currentPassword').notEmpty().withMessage('Current password required'),
        body('newPassword')
            .isLength({ min: 8 })
            .withMessage('Password must be at least 8 characters'),
    ],
    async (req: AuthRequest, res: Response, next: NextFunction) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({
                    status: 'error',
                    message: 'Validation failed',
                    errors: errors.array(),
                });
            }

            const { currentPassword, newPassword } = req.body;

            const user = await prisma.user.findUnique({
                where: { id: req.user!.id },
            });

            if (!user) {
                throw new AppError('User not found', 404);
            }

            const isValid = await bcrypt.compare(currentPassword, user.password);
            if (!isValid) {
                throw new AppError('Current password is incorrect', 400);
            }

            const hashedPassword = await bcrypt.hash(newPassword, 12);
            await prisma.user.update({
                where: { id: req.user!.id },
                data: { password: hashedPassword },
            });

            res.json({
                status: 'success',
                message: 'Password updated successfully',
            });
        } catch (error) {
            next(error);
        }
    }
);

// POST /api/users/addresses - Add address
router.post(
    '/addresses',
    [
        body('addressLine1').trim().notEmpty(),
        body('city').trim().notEmpty(),
        body('state').trim().notEmpty(),
        body('postalCode').trim().notEmpty(),
    ],
    async (req: AuthRequest, res: Response, next: NextFunction) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({
                    status: 'error',
                    message: 'Validation failed',
                    errors: errors.array(),
                });
            }

            const { label, addressLine1, addressLine2, city, state, postalCode, isDefault } =
                req.body;

            // If setting as default, unset other defaults
            if (isDefault) {
                await prisma.address.updateMany({
                    where: { userId: req.user!.id },
                    data: { isDefault: false },
                });
            }

            const address = await prisma.address.create({
                data: {
                    userId: req.user!.id,
                    label,
                    addressLine1,
                    addressLine2,
                    city,
                    state,
                    postalCode,
                    isDefault: isDefault || false,
                },
            });

            res.status(201).json({
                status: 'success',
                data: { address },
            });
        } catch (error) {
            next(error);
        }
    }
);

// DELETE /api/users/addresses/:id - Delete address
router.delete(
    '/addresses/:id',
    async (req: AuthRequest, res: Response, next: NextFunction) => {
        try {
            // Verify ownership
            const address = await prisma.address.findFirst({
                where: { id: req.params.id, userId: req.user!.id },
            });

            if (!address) {
                throw new AppError('Address not found', 404);
            }

            await prisma.address.delete({
                where: { id: req.params.id },
            });

            res.json({
                status: 'success',
                message: 'Address deleted',
            });
        } catch (error) {
            next(error);
        }
    }
);

// GET /api/users - List all users (Admin only)
router.get(
    '/',
    authorize('ADMIN'),
    async (req: AuthRequest, res: Response, next: NextFunction) => {
        try {
            const { page = '1', limit = '20' } = req.query;
            const take = parseInt(limit as string, 10);
            const skip = (parseInt(page as string, 10) - 1) * take;

            const [users, total] = await Promise.all([
                prisma.user.findMany({
                    select: {
                        id: true,
                        email: true,
                        fullName: true,
                        phone: true,
                        role: true,
                        isActive: true,
                        createdAt: true,
                        _count: { select: { orders: true } },
                    },
                    orderBy: { createdAt: 'desc' },
                    take,
                    skip,
                }),
                prisma.user.count(),
            ]);

            res.json({
                status: 'success',
                data: {
                    users,
                    pagination: {
                        page: parseInt(page as string, 10),
                        limit: take,
                        total,
                        pages: Math.ceil(total / take),
                    },
                },
            });
        } catch (error) {
            next(error);
        }
    }
);

export { router as usersRouter };
