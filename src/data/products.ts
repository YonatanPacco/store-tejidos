import { Product } from '../types';

// Mock products for development - synced with database seed
export const MOCK_PRODUCTS: Product[] = [
    {
        id: '1',
        name: 'Osito Corazón Rosa',
        description: 'Adorable osito tejido a mano en color rosa pastel con etiqueta "Handmade with Love". Perfecto para regalar en cualquier ocasión especial.',
        price: 45.00,
        stock: 15,
        category: 'munecos',
        isActive: true,
        createdAt: new Date().toISOString(),
        images: [
            { id: '1-1', imageUrl: '/images/products/osito-tejido.png', order: 0 }
        ]
    },
    {
        id: '2',
        name: 'Osito Café Clásico',
        description: 'Tierno osito tejido en lana marrón suave con ojos de seguridad y expresión adorable. El amigurumi perfecto para coleccionistas.',
        price: 50.00,
        stock: 12,
        category: 'munecos',
        isActive: true,
        createdAt: new Date().toISOString(),
        images: [
            { id: '2-1', imageUrl: '/images/products/oso-marron-tejido.png', order: 0 }
        ]
    },
    {
        id: '3',
        name: 'Conejito Luna',
        description: 'Tierno conejito en tonos crema y lavanda con orejas largas y cola esponjosa. Cada pieza es única, tejida con amor.',
        price: 55.00,
        stock: 10,
        category: 'munecos',
        isActive: true,
        createdAt: new Date().toISOString(),
        images: [
            { id: '3-1', imageUrl: '/images/products/conejo-tejido.png', order: 0 }
        ]
    },
    {
        id: '4',
        name: 'Abejita Feliz',
        description: 'Adorable abeja tejida a crochet con rayas amarillas y negras. Incluye alas blancas y una carita sonriente.',
        price: 38.00,
        stock: 18,
        category: 'munecos',
        isActive: true,
        createdAt: new Date().toISOString(),
        images: [
            { id: '4-1', imageUrl: '/images/products/abeja-tejida.png', order: 0 }
        ]
    },
    {
        id: '5',
        name: 'Pingüino Polar',
        description: 'Simpático pingüino tejido en blanco y negro con pico y patas naranja. Un amigurumi encantador que derrite corazones.',
        price: 48.00,
        stock: 14,
        category: 'munecos',
        isActive: true,
        createdAt: new Date().toISOString(),
        images: [
            { id: '5-1', imageUrl: '/images/products/pinguino-tejido.png', order: 0 }
        ]
    },
    {
        id: '6',
        name: 'Rosa Eterna Coral',
        description: 'Hermosa rosa tejida a crochet en color coral con hojas verdes detalladas. Una flor que nunca se marchitará.',
        price: 35.00,
        stock: 20,
        category: 'flores',
        isActive: true,
        createdAt: new Date().toISOString(),
        images: [
            { id: '6-1', imageUrl: '/images/products/rosa-tejida.png', order: 0 }
        ]
    },
    {
        id: '7',
        name: 'Ramo de Rosas Eternas',
        description: 'Elegante ramo de rosas tejidas a crochet en tonos rojos, rosados y coral con hojas verdes. El regalo romántico perfecto.',
        price: 85.00,
        stock: 8,
        category: 'flores',
        isActive: true,
        createdAt: new Date().toISOString(),
        images: [
            { id: '7-1', imageUrl: '/images/products/rosas-tejidas.png', order: 0 }
        ]
    },
    {
        id: '8',
        name: 'Girasol Alegría',
        description: 'Brillante girasol tejido a crochet con pétalos amarillos y centro marrón. Trae calidez y alegría a cualquier espacio.',
        price: 40.00,
        stock: 12,
        category: 'flores',
        isActive: true,
        createdAt: new Date().toISOString(),
        images: [
            { id: '8-1', imageUrl: '/images/products/girasol-tejido.png', order: 0 }
        ]
    },
    {
        id: '9',
        name: 'Ramo de Girasoles',
        description: 'Espectacular ramo de girasoles tejidos a crochet. Incluye 5 girasoles con tallos y hojas en un arreglo natural.',
        price: 95.00,
        stock: 6,
        category: 'flores',
        isActive: true,
        createdAt: new Date().toISOString(),
        images: [
            { id: '9-1', imageUrl: '/images/products/girasoles-tejidos.png', order: 0 }
        ]
    },
    {
        id: '10',
        name: 'Tulipanes de Primavera',
        description: 'Set de tulipanes tejidos en colores vibrantes: rosa, rojo y púrpura. Flores eternas llenas de color y vida.',
        price: 75.00,
        stock: 10,
        category: 'flores',
        isActive: true,
        createdAt: new Date().toISOString(),
        images: [
            { id: '10-1', imageUrl: '/images/products/tulipanes-tejidos.png', order: 0 }
        ]
    },
    {
        id: '11',
        name: 'Caja Sorpresa Amor',
        description: 'Caja regalo romántica con osito tejido, rosas de crochet y etiqueta personalizada. El regalo perfecto para expresar tu cariño.',
        price: 120.00,
        stock: 5,
        category: 'cajas-sorpresa',
        isActive: true,
        createdAt: new Date().toISOString(),
        images: [
            { id: '11-1', imageUrl: '/images/products/caja-sorpresa-amor.png', order: 0 }
        ]
    },
    {
        id: '12',
        name: 'Caja Sorpresa Cumpleaños',
        description: 'Caja de cumpleaños festiva con tres muñecos tejidos, flores de crochet y banderines. Incluye confeti decorativo.',
        price: 150.00,
        stock: 4,
        category: 'cajas-sorpresa',
        isActive: true,
        createdAt: new Date().toISOString(),
        images: [
            { id: '12-1', imageUrl: '/images/products/caja-sorpresa-cumple.png', order: 0 }
        ]
    },
];

export const getProductsByCategory = (category?: string) => {
    if (!category) return MOCK_PRODUCTS;
    return MOCK_PRODUCTS.filter(p => p.category === category);
};

export const getProductById = (id: string) => {
    return MOCK_PRODUCTS.find(p => p.id === id);
};

export const getFeaturedProducts = (count: number = 4) => {
    return MOCK_PRODUCTS.slice(0, count);
};

export const searchProducts = (query: string) => {
    const lowerQuery = query.toLowerCase();
    return MOCK_PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(lowerQuery) ||
        p.description.toLowerCase().includes(lowerQuery)
    );
};
