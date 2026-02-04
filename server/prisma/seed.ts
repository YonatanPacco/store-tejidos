import { PrismaClient, ProductCategory } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Seeding database...');

    // Clear existing products and images for fresh seed
    await prisma.productImage.deleteMany({});
    await prisma.product.deleteMany({});
    console.log('🗑️ Cleared existing products');

    // Create admin user
    const adminPassword = await bcrypt.hash('Admin123!', 10);
    const admin = await prisma.user.upsert({
        where: { email: 'admin@tejidos.com' },
        update: {},
        create: {
            email: 'admin@tejidos.com',
            password: adminPassword,
            fullName: 'Administrador',
            phone: '999888777',
            role: 'ADMIN',
        },
    });
    console.log('✅ Admin user created:', admin.email);

    // Create customer user
    const customerPassword = await bcrypt.hash('Cliente123!', 10);
    const customer = await prisma.user.upsert({
        where: { email: 'cliente@tejidos.com' },
        update: {},
        create: {
            email: 'cliente@tejidos.com',
            password: customerPassword,
            fullName: 'María García',
            phone: '987654321',
            role: 'CUSTOMER',
            addresses: {
                create: {
                    label: 'Casa',
                    addressLine1: 'Av. Javier Prado 1234',
                    city: 'Lima',
                    state: 'Lima',
                    postalCode: '15001',
                    isDefault: true,
                },
            },
        },
    });
    console.log('✅ Customer user created:', customer.email);

    // Create products with local images
    const products = [
        {
            name: 'Osito Corazón Rosa',
            description: 'Adorable osito tejido a mano en color rosa pastel con etiqueta "Handmade with Love". Perfecto para regalar en cualquier ocasión especial. Elaborado con lana hipoalergénica de alta calidad.',
            price: 45.00,
            stock: 15,
            category: ProductCategory.munecos,
            images: [
                { imageUrl: '/images/products/osito-tejido.png', isPrimary: true },
            ],
        },
        {
            name: 'Osito Café Clásico',
            description: 'Tierno osito tejido en lana marrón suave con ojos de seguridad y expresión adorable. El amigurumi perfecto para coleccionistas y amantes de los peluches artesanales.',
            price: 50.00,
            stock: 12,
            category: ProductCategory.munecos,
            images: [
                { imageUrl: '/images/products/oso-marron-tejido.png', isPrimary: true },
            ],
        },
        {
            name: 'Conejito Luna',
            description: 'Tierno conejito en tonos crema y lavanda con orejas largas y cola esponjosa. Cada pieza es única, tejida con amor y dedicación. Ideal para bebés y niños.',
            price: 55.00,
            stock: 10,
            category: ProductCategory.munecos,
            images: [
                { imageUrl: '/images/products/conejo-tejido.png', isPrimary: true },
            ],
        },
        {
            name: 'Abejita Feliz',
            description: 'Adorable abeja tejida a crochet con rayas amarillas y negras. Incluye alas blancas y una carita sonriente. Perfecta para decorar habitaciones infantiles.',
            price: 38.00,
            stock: 18,
            category: ProductCategory.munecos,
            images: [
                { imageUrl: '/images/products/abeja-tejida.png', isPrimary: true },
            ],
        },
        {
            name: 'Pingüino Polar',
            description: 'Simpático pingüino tejido en blanco y negro con pico y patas naranja. Un amigurumi encantador que derrite corazones. Ideal para regalo de baby shower.',
            price: 48.00,
            stock: 14,
            category: ProductCategory.munecos,
            images: [
                { imageUrl: '/images/products/pinguino-tejido.png', isPrimary: true },
            ],
        },
        {
            name: 'Rosa Eterna Coral',
            description: 'Hermosa rosa tejida a crochet en color coral con hojas verdes detalladas. Una flor que nunca se marchitará, perfecta para decorar o regalar.',
            price: 35.00,
            stock: 20,
            category: ProductCategory.flores,
            images: [
                { imageUrl: '/images/products/rosa-tejida.png', isPrimary: true },
            ],
        },
        {
            name: 'Ramo de Rosas Eternas',
            description: 'Elegante ramo de rosas tejidas a crochet en tonos rojos, rosados y coral con hojas verdes. Atado con cinta de yute. El regalo romántico perfecto que durará para siempre.',
            price: 85.00,
            stock: 8,
            category: ProductCategory.flores,
            images: [
                { imageUrl: '/images/products/rosas-tejidas.png', isPrimary: true },
            ],
        },
        {
            name: 'Girasol Alegría',
            description: 'Brillante girasol tejido a crochet con pétalos amarillos y centro marrón. Trae calidez y alegría a cualquier espacio. Incluye tallo y hojas.',
            price: 40.00,
            stock: 12,
            category: ProductCategory.flores,
            images: [
                { imageUrl: '/images/products/girasol-tejido.png', isPrimary: true },
            ],
        },
        {
            name: 'Ramo de Girasoles',
            description: 'Espectacular ramo de girasoles tejidos a crochet. Incluye 5 girasoles con tallos y hojas en un arreglo natural. Perfecto para alegrar cualquier ambiente.',
            price: 95.00,
            stock: 6,
            category: ProductCategory.flores,
            images: [
                { imageUrl: '/images/products/girasoles-tejidos.png', isPrimary: true },
            ],
        },
        {
            name: 'Tulipanes de Primavera',
            description: 'Set de tulipanes tejidos en colores vibrantes: rosa, rojo y púrpura. Cada tulipán tiene tallo verde y hojas. Flores eternas llenas de color y vida.',
            price: 75.00,
            stock: 10,
            category: ProductCategory.flores,
            images: [
                { imageUrl: '/images/products/tulipanes-tejidos.png', isPrimary: true },
            ],
        },
        {
            name: 'Caja Sorpresa Amor',
            description: 'Caja regalo romántica con osito tejido, rosas de crochet y etiqueta personalizada. Decorada con corazones y lazo rosa. El regalo perfecto para expresar tu cariño.',
            price: 120.00,
            stock: 5,
            category: ProductCategory.cajas_sorpresa,
            images: [
                { imageUrl: '/images/products/caja-sorpresa-amor.png', isPrimary: true },
            ],
        },
        {
            name: 'Caja Sorpresa Cumpleaños',
            description: 'Caja de cumpleaños festiva con tres muñecos tejidos (osito, conejito, dinosaurio), flores de crochet y banderines. Incluye etiqueta "Happy Birthday" y confeti decorativo.',
            price: 150.00,
            stock: 4,
            category: ProductCategory.cajas_sorpresa,
            images: [
                { imageUrl: '/images/products/caja-sorpresa-cumple.png', isPrimary: true },
            ],
        },
    ];

    for (const productData of products) {
        const { images, ...product } = productData;
        await prisma.product.create({
            data: {
                ...product,
                images: {
                    create: images.map((img, index) => ({
                        imageUrl: img.imageUrl,
                        isPrimary: img.isPrimary,
                        order: index
                    })),
                },
            },
        });
    }
    console.log('✅ Products created:', products.length);

    console.log('🎉 Seeding completed!');
}

main()
    .catch((e) => {
        console.error('❌ Seeding failed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
