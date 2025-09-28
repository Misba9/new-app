import { faker } from '@faker-js/faker';
import { Product } from '../store/slices/cartSlice';

export const categories = [
  { id: 'fruits', name: 'Fruits', icon: '🍎', color: '#FF6B6B' },
  { id: 'vegetables', name: 'Vegetables', icon: '🥕', color: '#4ECDC4' },
  { id: 'dairy', name: 'Dairy', icon: '🥛', color: '#45B7D1' },
  { id: 'meat', name: 'Meat', icon: '🥩', color: '#F39C12' },
  { id: 'grains', name: 'Grains', icon: '🌾', color: '#E67E22' },
  { id: 'snacks', name: 'Snacks', icon: '🍿', color: '#9B59B6' },
];

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Fresh Red Apples',
    price: 120.00,
    discountPrice: 99.00,
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300',
    category: 'fruits',
    unit: 'per kg',
    inStock: true,
    rating: 4.5,
    weights: ['500g', '1kg', '2kg'],
    description: 'Crisp and juicy red apples, perfect for a healthy snack or baking into a delicious pie. Sourced from the finest orchards.',
    nutritionalInfo: [
      { name: 'Calories', value: '52 kcal' },
      { name: 'Carbs', value: '14g' },
      { name: 'Fiber', value: '2.4g' },
      { name: 'Sugar', value: '10g' },
    ],
    reviews: [
      { id: 'rev1', author: 'Jane D.', rating: 5, text: 'Absolutely delicious and so fresh!' },
      { id: 'rev2', author: 'John S.', rating: 4, text: 'Great quality apples. A bit pricey but worth it.' },
    ],
  },
  {
    id: '2',
    name: 'Organic Bananas',
    price: 60.00,
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300',
    category: 'fruits',
    unit: 'per dozen',
    inStock: true,
    rating: 4.8,
    weights: ['6 pcs', '12 pcs'],
    description: 'Naturally ripened organic bananas, rich in potassium and perfect for smoothies or a quick energy boost.',
    nutritionalInfo: [
        { name: 'Calories', value: '89 kcal' },
        { name: 'Potassium', value: '358mg' },
    ],
    reviews: [
        { id: 'rev3', author: 'Mike R.', rating: 5, text: 'Best bananas I have ever had.' },
    ]
  },
  {
    id: '3',
    name: 'Fresh Carrots',
    price: 40.00,
    image: 'https://images.unsplash.com/photo-1445282768818-728615cc910a?w=300',
    category: 'vegetables',
    unit: 'per 500g',
    inStock: true,
    rating: 4.2,
    weights: ['250g', '500g', '1kg'],
    description: 'Crunchy and sweet carrots, loaded with Vitamin A. Great for salads, soups, or roasted as a side dish.',
    nutritionalInfo: [],
    reviews: [],
  },
  {
    id: '4',
    name: 'Whole Milk',
    price: 55.00,
    discountPrice: 50.00,
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300',
    category: 'dairy',
    unit: '1 L',
    inStock: true,
    rating: 4.6,
    weights: ['500ml', '1L'],
    description: 'Fresh and creamy whole milk, pasteurized and homogenized. A great source of calcium and protein.',
    nutritionalInfo: [
      { name: 'Calories', value: '150 kcal' },
      { name: 'Calcium', value: '300mg' },
    ],
    reviews: [
        { id: 'rev4', author: 'Sarah L.', rating: 5, text: 'Very fresh and creamy.' },
    ],
  },
  {
    id: '5',
    name: 'Free Range Eggs',
    price: 80.00,
    image: 'https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?w=300',
    category: 'dairy',
    unit: '12 pcs',
    inStock: true,
  },
  {
    id: '6',
    name: 'Fresh Chicken Breast',
    price: 250.00,
    image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=300',
    category: 'meat',
    unit: '500g',
    inStock: true,
  },
];

// Generate additional mock products
for (let i = 7; i <= 50; i++) {
  const price = parseFloat(faker.commerce.price({ min: 20, max: 500 }));
  mockProducts.push({
    id: i.toString(),
    name: faker.commerce.productName(),
    price: price,
    discountPrice: faker.datatype.boolean({ probability: 0.3 }) ? price * 0.8 : undefined,
    image: `https://picsum.photos/300/300?random=${i}`,
    category: faker.helpers.arrayElement(categories).id,
    unit: faker.helpers.arrayElement(['1 kg', '500g', '250g', '1 L', '6 pcs', '12 pcs']),
    inStock: faker.datatype.boolean({ probability: 0.9 }),
    rating: faker.number.float({ min: 3.5, max: 5, precision: 0.1 }),
    weights: ['250g', '500g', '1kg'],
    description: faker.commerce.productDescription(),
    nutritionalInfo: [{ name: 'Energy', value: `${faker.number.int({min: 50, max: 200})} kcal`}],
    reviews: [{id: `rev${i}`, author: faker.person.firstName(), rating: faker.number.int({min: 3, max: 5}), text: faker.lorem.sentence() }]
  });
}
