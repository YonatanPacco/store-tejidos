import { Router, Request, Response, NextFunction } from 'express';
import { prisma } from '../lib/prisma.js';
import { AppError } from '../middleware/errorHandler.js';
import { authenticate, authorize, AuthRequest } from '../middleware/auth.js';

const router = Router();

// GET /api/products - List all products
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { category, search, sort, limit = '12', page = '1' } = req.query;

        const take = parseInt(limit as string, 10);
        const skip = (parseInt(page as string, 10) - 1) * take;

        // Build where clause
        const where: any = { isActive: true };

        if (category && category !== 'all') {
            // Convert URL format (cajas-sorpresa) to Prisma enum format (cajas_sorpresa)
            const categoryValue = (category as string).replace(/-/g, '_');
            where.category = categoryValue;
        }

        if (search) {
            where.OR = [
                { name: { contains: search as string, mode: 'insensitive' } },
                { description: { contains: search as string, mode: 'insensitive' } },
            ];
        }

        // Build orderBy
        let orderBy: any = { createdAt: 'desc' };
        if (sort === 'price-asc') orderBy = { price: 'asc' };
        if (sort === 'price-desc') orderBy = { price: 'desc' };
        if (sort === 'name') orderBy = { name: 'asc' };

        // Get products with count
        const [products, total] = await Promise.all([
            prisma.product.findMany({
                where,
                include: {
                    images: {
                        orderBy: { order: 'asc' },
                    },
                },
                orderBy,
                take,
                skip,
            }),
            prisma.product.count({ where }),
        ]);

        res.json({
            status: 'success',
            data: {
                products,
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
});

// GET /api/products/:id - Get single product
router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const product = await prisma.product.findUnique({
            where: { id: req.params.id },
            include: {
                images: {
                    orderBy: { order: 'asc' },
                },
            },
        });

        if (!product) {
            throw new AppError('Product not found', 404);
        }

        res.json({
            status: 'success',
            data: { product },
        });
    } catch (error) {
        next(error);
    }
});

// POST /api/products - Create product (Admin only)
router.post(
    '/',
    authenticate,
    authorize('ADMIN'),
    async (req: AuthRequest, res: Response, next: NextFunction) => {
        try {
            const { name, description, price, stock, category, images } = req.body;

            const product = await prisma.product.create({
                data: {
                    name,
                    description,
                    price,
                    stock,
                    category,
                    images: images?.length
                        ? {
                            create: images.map((img: any, index: number) => ({
                                imageUrl: img.imageUrl,
                                altText: img.altText,
                                isPrimary: index === 0,
                                order: index,
                            })),
                        }
                        : undefined,
                },
                include: {
                    images: true,
                },
            });

            res.status(201).json({
                status: 'success',
                data: { product },
            });
        } catch (error) {
            next(error);
        }
    }
);

// PUT /api/products/:id - Update product (Admin only)
router.put(
    '/:id',
    authenticate,
    authorize('ADMIN'),
    async (req: AuthRequest, res: Response, next: NextFunction) => {
        try {
            const { name, description, price, stock, category, isActive } = req.body;

            const product = await prisma.product.update({
                where: { id: req.params.id },
                data: {
                    name,
                    description,
                    price,
                    stock,
                    category,
                    isActive,
                },
                include: {
                    images: true,
                },
            });

            res.json({
                status: 'success',
                data: { product },
            });
        } catch (error) {
            next(error);
        }
    }
);

// DELETE /api/products/:id - Delete product (Admin only)
router.delete(
    '/:id',
    authenticate,
    authorize('ADMIN'),
    async (req: AuthRequest, res: Response, next: NextFunction) => {
        try {
            await prisma.product.delete({
                where: { id: req.params.id },
            });

            res.json({
                status: 'success',
                message: 'Product deleted',
            });
        } catch (error) {
            next(error);
        }
    }
);

export { router as productsRouter };
