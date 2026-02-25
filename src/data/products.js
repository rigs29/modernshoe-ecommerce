import product1 from '../assets/product-1.png'
import product2 from '../assets/product-2.png'
import product3 from '../assets/product-3.png'
import product4 from '../assets/product-4.png'
import product5 from '../assets/product-5.png'
import product6 from '../assets/product-6.png'

export const products = [
  {
    id: 1,
    name: 'CloudMotion',
    brand: 'ModernShoe Premium',
    image: product1,
    images: [product1, product2, product3, product4],
    price: 2500,
    mrp: 4999,
    discount: 50,
    rating: 4.5,
    reviews: 128,
    description: 'Experience ultimate comfort with our CloudMotion running shoes. Featuring advanced cushioning technology and breathable mesh upper, these shoes are designed for runners who demand both performance and style.',
    features: [
      'Advanced cloud cushioning technology',
      'Breathable mesh upper',
      'Lightweight design (280g)',
      'Anti-slip rubber outsole',
      'Memory foam insole'
    ],
    sizes: ['6', '7', '8', '9', '10', '11'],
    colors: [
      { name: 'Blue', hex: '#4DB6E2' },
      { name: 'Black', hex: '#333333' },
      { name: 'White', hex: '#FFFFFF' }
    ],
    stock: 15,
    category: 'Running'
  },
  {
    id: 2,
    name: 'Nebula Flex',
    brand: 'ModernShoe Sport',
    image: product2,
    images: [product2, product1, product4, product5],
    price: 3300,
    mrp: 5999,
    discount: 45,
    rating: 4.7,
    reviews: 256,
    description: 'The Nebula Flex combines style with exceptional performance. Its flexible sole and adaptive fit make it perfect for both casual wear and athletic activities.',
    features: [
      'Flexi-groove sole technology',
      'Premium leather upper',
      'Shock-absorbing heel',
      'Breathable inner lining',
      'Durable stitching'
    ],
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: [
      { name: 'Grey', hex: '#9E9E9E' },
      { name: 'Navy', hex: '#1A237E' },
      { name: 'Red', hex: '#D32F2F' }
    ],
    stock: 8,
    category: 'Sports'
  },
  {
    id: 3,
    name: 'Aether Glide',
    brand: 'ModernShoe Elite',
    image: product3,
    images: [product3, product2, product1, product6],
    price: 4150,
    mrp: 6999,
    discount: 41,
    rating: 4.8,
    reviews: 89,
    description: 'The Aether Glide represents the pinnacle of shoe engineering. With its aerodynamic design and premium materials, it offers an unparalleled walking experience.',
    features: [
      'Aero-dynamic mesh upper',
      'Gel cushioning system',
      'Carbon fiber heel counter',
      'Hydrophobic coating',
      'Premium foam midsole'
    ],
    sizes: ['6', '7', '8', '9', '10'],
    colors: [
      { name: 'Silver', hex: '#BDBDBD' },
      { name: 'Gold', hex: '#FFD700' },
      { name: 'Black', hex: '#212121' }
    ],
    stock: 5,
    category: 'Premium'
  },
  { 
    id: 4,
    name: 'Stellar Wave',
    brand: 'ModernShoe Comfort',
    image: product4,
    images: [product4, product1, product3, product2],
    price: 5000,
    mrp: 7999,
    discount: 37,
    rating: 4.6,
    reviews: 167,
    description: 'Stellar Wave brings together cutting-edge comfort technology with stunning aesthetics. Perfect for those who refuse to compromise on style or comfort.',
    features: [
      'Wave-pattern sole design',
      'Extra padding ankle support',
      'Removable orthotic insole',
      'Slip-resistant grip',
      'Reflective accents'
    ],
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: [
      { name: 'Ocean Blue', hex: '#0288D1' },
      { name: 'Forest Green', hex: '#388E3C' },
      { name: 'Burgundy', hex: '#7B1FA2' }
    ],
    stock: 12,
    category: 'Casual'
  },
  {
    id: 5,
    name: 'Lunar Eclipse',
    brand: 'ModernShoe Limited',
    image: product5,
    images: [product5, product6, product4, product3],
    price: 5800,
    mrp: 9999,
    discount: 42,
    rating: 4.9,
    reviews: 45,
    description: 'The Lunar Eclipse is a limited edition masterpiece. Crafted with rare materials and attention to every detail, it is the ultimate statement of luxury and style.',
    features: [
      'Hand-stitched leather',
      'Gold-plated hardware',
      'Memory foam contour insole',
      'Italian rubber outsole',
      'Exclusive packaging'
    ],
    sizes: ['7', '8', '9', '10', '11'],
    colors: [
      { name: 'Midnight Black', hex: '#0D0D0D' },
      { name: 'Lunar White', hex: '#F5F5F5' },
      { name: 'Rose Gold', hex: '#B76E79' }
    ],
    stock: 3,
    category: 'Limited Edition'
  },
  { 
    id: 6,
    name: 'Solar Flare',
    brand: 'ModernShoe Performance',
    image: product6,
    images: [product6, product5, product2, product1],
    price: 6650,
    mrp: 12999,
    discount: 49,
    rating: 4.8,
    reviews: 203,
    description: 'Solar Flare is engineered for peak performance. Its responsive cushioning and aggressive traction pattern make it ideal for intense athletic activities.',
    features: [
      'Energy return foam',
      'TPU heel counter',
      'Multi-directional traction',
      'Lightweight mesh',
      'Anatomical fit'
    ],
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    colors: [
      { name: 'Solar Orange', hex: '#FF5722' },
      { name: 'Electric Blue', hex: '#00BCD4' },
      { name: 'Storm Grey', hex: '#607D8B' }
    ],
    stock: 20,
    category: 'Performance'
  }
];

export const getProductById = (id) => {
  return products.find(product => product.id === parseInt(id));
};

export const getRelatedProducts = (currentProductId, limit = 4) => {
  return products
    .filter(product => product.id !== currentProductId)
    .slice(0, limit);
};

export default products;
