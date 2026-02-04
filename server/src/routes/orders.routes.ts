import { Router, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import { Prisma } from '@prisma/client';
import { prisma } from '../lib/prisma.js';
import { AppError } from '../middleware/errorHandler.js';
import { authenticate, authorize, AuthRequest } from '../middleware/auth.js';

const router = Router();

// Types
interface OrderItemInput {
    productId: string;
    quantity: number;
}

interface OrderItemData {
    productId: string;
    quantity: number;
    unitPrice: number;
    subtotal: number;
}

// Generate order number
const generateOrderNumber = () => {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `TEJ-${timestamp}${random}`;
};

// Calculate order totals
const calculateOrderTotals = (items: { price: number; quantity: number }[]) => {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = subtotal * 0.18; // 18% IGV
    const total = subtotal + tax;
    return { subtotal, tax, total };
};

// Validation
const createOrderValidation = [
    body('items').isArray({ min: 1 }).withMessage('At least one item required'),
    body('items.*.productId').isString().notEmpty(),
    body('items.*.quantity').isInt({ min: 1 }),
    body('shippingAddressId').optional().isString(),
    body('shippingAddress').optional().isObject(),
];

// POST /api/orders - Create order
router.post(
    '/',
    authenticate,
    createOrderValidation,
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

            const { items, shippingAddressId, shippingAddress, notes } = req.body;
            const orderInputItems = items as OrderItemInput[];

            // Get product details and verify stock
            const productIds = orderInputItems.map((item) => item.productId);
            const products = await prisma.product.findMany({
                where: { id: { in: productIds } },
            });

            if (products.length !== productIds.length) {
                throw new AppError('One or more products not found', 400);
            }

            // Check stock and build order items
            const orderItems: OrderItemData[] = [];
            for (const item of orderInputItems) {
                const product = products.find((p) => p.id === item.productId);
                if (!product) {
                    throw new AppError(`Product ${item.productId} not found`, 400);
                }
                if (product.stock < item.quantity) {
                    throw new AppError(`Insufficient stock for ${product.name}`, 400);
                }
                orderItems.push({
                    productId: product.id,
                    quantity: item.quantity,
                    unitPrice: Number(product.price),
                    subtotal: Number(product.price) * item.quantity,
                });
            }

            // Calculate totals
            const totals = calculateOrderTotals(
                orderItems.map((item) => ({
                    price: item.unitPrice,
                    quantity: item.quantity,
                }))
            );

            // Handle shipping address
            let addressId = shippingAddressId;
            if (!addressId && shippingAddress) {
                const newAddress = await prisma.address.create({
                    data: {
                        userId: req.user!.id,
                        ...shippingAddress,
                    },
                });
                addressId = newAddress.id;
            }

            if (!addressId) {
                // Try to get default address
                const defaultAddress = await prisma.address.findFirst({
                    where: { userId: req.user!.id, isDefault: true },
                });
                if (!defaultAddress) {
                    throw new AppError('Shipping address required', 400);
                }
                addressId = defaultAddress.id;
            }

            // Create order with transaction
            const order = await prisma.$transaction(async (tx: Prisma.TransactionClient) => {
                // Create order
                const newOrder = await tx.order.create({
                    data: {
                        orderNumber: generateOrderNumber(),
                        userId: req.user!.id,
                        addressId,
                        subtotal: totals.subtotal,
                        tax: totals.tax,
                        total: totals.total,
                        notes,
                        items: {
                            create: orderItems,
                        },
                    },
                    include: {
                        items: {
                            include: { product: true },
                        },
                        address: true,
                    },
                });

                // Update product stock
                for (const item of items) {
                    await tx.product.update({
                        where: { id: item.productId },
                        data: {
                            stock: { decrement: item.quantity },
                        },
                    });
                }

                // Create invoice
                await tx.invoice.create({
                    data: {
                        invoiceNumber: `INV-${newOrder.orderNumber}`,
                        orderId: newOrder.id,
                    },
                });

                return newOrder;
            });

            res.status(201).json({
                status: 'success',
                data: { order },
            });
        } catch (error) {
            next(error);
        }
    }
);

// GET /api/orders - Get user's orders
router.get(
    '/',
    authenticate,
    async (req: AuthRequest, res: Response, next: NextFunction) => {
        try {
            const { page = '1', limit = '10' } = req.query;
            const take = parseInt(limit as string, 10);
            const skip = (parseInt(page as string, 10) - 1) * take;

            const where =
                req.user!.role === 'ADMIN' ? {} : { userId: req.user!.id };

            const [orders, total] = await Promise.all([
                prisma.order.findMany({
                    where,
                    include: {
                        items: {
                            include: { product: { include: { images: true } } },
                        },
                        address: true,
                        invoice: true,
                    },
                    orderBy: { createdAt: 'desc' },
                    take,
                    skip,
                }),
                prisma.order.count({ where }),
            ]);

            res.json({
                status: 'success',
                data: {
                    orders,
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

// GET /api/orders/:id - Get single order
router.get(
    '/:id',
    authenticate,
    async (req: AuthRequest, res: Response, next: NextFunction) => {
        try {
            const order = await prisma.order.findUnique({
                where: { id: req.params.id },
                include: {
                    items: {
                        include: { product: { include: { images: true } } },
                    },
                    address: true,
                    user: {
                        select: { id: true, email: true, fullName: true, phone: true },
                    },
                    invoice: true,
                },
            });

            if (!order) {
                throw new AppError('Order not found', 404);
            }

            // Check authorization
            if (req.user!.role !== 'ADMIN' && order.userId !== req.user!.id) {
                throw new AppError('Not authorized', 403);
            }

            res.json({
                status: 'success',
                data: { order },
            });
        } catch (error) {
            next(error);
        }
    }
);

// PATCH /api/orders/:id/status - Update order status (Admin only)
router.patch(
    '/:id/status',
    authenticate,
    authorize('ADMIN'),
    async (req: AuthRequest, res: Response, next: NextFunction) => {
        try {
            const { status } = req.body;

            const order = await prisma.order.update({
                where: { id: req.params.id },
                data: { status },
                include: {
                    items: true,
                    address: true,
                },
            });

            res.json({
                status: 'success',
                data: { order },
            });
        } catch (error) {
            next(error);
        }
    }
);

export { router as ordersRouter };
