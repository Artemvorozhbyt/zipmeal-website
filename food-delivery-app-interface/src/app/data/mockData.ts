export interface Restaurant {
  id: string;
  name: string;
  image: string;
  rating: number;
  category: string;
  deliveryTime: string;
  deliveryFee: number;
  description: string;
  minOrder?: number;
  tags?: string[];
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  calories?: number;
  prepTime?: string;
  popular?: boolean;
  spicy?: boolean;
  vegetarian?: boolean;
  vegan?: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Order {
  id: string;
  restaurantName: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  status: 'pending' | 'preparing' | 'delivering' | 'delivered' | 'cancelled';
  date: string;
  address: string;
}

export interface DeliveryOrder {
  id: string;
  restaurantName: string;
  customerName: string;
  address: string;
  total: number;
  status: 'assigned' | 'picked_up' | 'in_transit' | 'delivered';
  orderTime: string;
}

export const restaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Pizza Paradise',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1080&q=80',
    rating: 4.8,
    category: 'Italian',
    deliveryTime: '25-35 min',
    deliveryFee: 2.99,
    description: 'Authentic Italian pizza with fresh ingredients',
    minOrder: 15,
    tags: ['Pizza', 'Italian', 'Pasta']
  },
  {
    id: '2',
    name: 'Burger House',
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=1080&q=80',
    rating: 4.6,
    category: 'American',
    deliveryTime: '20-30 min',
    deliveryFee: 1.99,
    description: 'Gourmet burgers and fries made to perfection',
    minOrder: 10,
    tags: ['Burgers', 'American', 'Fast Food']
  },
  {
    id: '3',
    name: 'Sushi Master',
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=1080&q=80',
    rating: 4.9,
    category: 'Japanese',
    deliveryTime: '30-40 min',
    deliveryFee: 3.99,
    description: 'Fresh sushi and sashimi daily',
    minOrder: 20,
    tags: ['Sushi', 'Japanese', 'Asian']
  },
  {
    id: '4',
    name: 'Pasta Italiano',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=1080&q=80',
    rating: 4.7,
    category: 'Italian',
    deliveryTime: '25-35 min',
    deliveryFee: 2.49,
    description: 'Handmade pasta with traditional recipes',
    minOrder: 18,
    tags: ['Pasta', 'Italian', 'Fine Dining']
  },
  {
    id: '5',
    name: 'Taco Fiesta',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1080&q=80',
    rating: 4.5,
    category: 'Mexican',
    deliveryTime: '20-30 min',
    deliveryFee: 1.99,
    description: 'Authentic Mexican street food',
    minOrder: 12,
    tags: ['Mexican', 'Tacos', 'Spicy']
  },
  {
    id: '6',
    name: 'Dragon Wok',
    image: 'https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=1080&q=80',
    rating: 4.6,
    category: 'Chinese',
    deliveryTime: '25-35 min',
    deliveryFee: 2.49,
    description: 'Traditional Chinese cuisine and noodles',
    minOrder: 15,
    tags: ['Chinese', 'Noodles', 'Asian']
  },
  {
    id: '7',
    name: 'Green Bowl',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1080&q=80',
    rating: 4.8,
    category: 'Healthy',
    deliveryTime: '15-25 min',
    deliveryFee: 1.49,
    description: 'Fresh salads and healthy bowls',
    minOrder: 10,
    tags: ['Healthy', 'Salads', 'Vegan']
  },
  {
    id: '8',
    name: 'Sweet Treats',
    image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=1080&q=80',
    rating: 4.9,
    category: 'Desserts',
    deliveryTime: '20-30 min',
    deliveryFee: 1.99,
    description: 'Cakes, pastries, and sweet delights',
    minOrder: 8,
    tags: ['Desserts', 'Bakery', 'Sweets']
  },
  {
    id: '9',
    name: 'Spice of India',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=1080&q=80',
    rating: 4.7,
    category: 'Indian',
    deliveryTime: '30-40 min',
    deliveryFee: 2.99,
    description: 'Aromatic curries and tandoori specialties',
    minOrder: 16,
    tags: ['Indian', 'Curry', 'Spicy']
  },
  {
    id: '10',
    name: 'Thai Delight',
    image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=1080&q=80',
    rating: 4.6,
    category: 'Thai',
    deliveryTime: '25-35 min',
    deliveryFee: 2.49,
    description: 'Authentic Thai flavors and curries',
    minOrder: 14,
    tags: ['Thai', 'Asian', 'Spicy']
  },
  {
    id: '11',
    name: 'Steakhouse Prime',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1080&q=80',
    rating: 4.8,
    category: 'Steakhouse',
    deliveryTime: '35-45 min',
    deliveryFee: 3.99,
    description: 'Premium cuts and grilled perfection',
    minOrder: 25,
    tags: ['Steak', 'Grill', 'Premium']
  },
  {
    id: '12',
    name: 'Coffee & Co',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1080&q=80',
    rating: 4.7,
    category: 'Cafe',
    deliveryTime: '10-20 min',
    deliveryFee: 0.99,
    description: 'Specialty coffee and light bites',
    minOrder: 5,
    tags: ['Coffee', 'Cafe', 'Breakfast']
  },
  {
    id: '13',
    name: 'La Tavola',
    image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?w=1080&h=720&fit=crop&auto=format&q=84',
    rating: 4.8,
    category: 'Italian',
    deliveryTime: '25-35 min',
    deliveryFee: 2.49,
    description: 'Seasonal trattoria plates, silky pasta, and slow-simmered sauces',
    minOrder: 16,
    tags: ['Pasta', 'Trattoria', 'Italian']
  },
  {
    id: '14',
    name: 'Cielo Rojo',
    image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=1080&h=720&fit=crop&auto=format&q=84',
    rating: 4.8,
    category: 'Mexican',
    deliveryTime: '20-30 min',
    deliveryFee: 1.49,
    description: 'Fire-kissed tacos, bright salsas, and market-fresh guacamole',
    minOrder: 12,
    tags: ['Tacos', 'Mexican', 'Fire-grilled']
  },
  {
    id: '15',
    name: 'Masa & Lime',
    image: 'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=1080&h=720&fit=crop&auto=format&q=84',
    rating: 4.7,
    category: 'Mexican',
    deliveryTime: '15-25 min',
    deliveryFee: 1.99,
    description: 'Hand-pressed tortillas and modern cantina favorites',
    minOrder: 10,
    tags: ['Masa', 'Tacos', 'Cantina']
  },
  {
    id: '16',
    name: 'Jade Lantern',
    image: 'https://images.unsplash.com/photo-1603246993190-638a8354b557?w=1080&h=720&fit=crop&auto=format&q=84',
    rating: 4.8,
    category: 'Chinese',
    deliveryTime: '25-35 min',
    deliveryFee: 2.49,
    description: 'Cantonese classics, wok-fired greens, and handmade dumplings',
    minOrder: 15,
    tags: ['Cantonese', 'Dumplings', 'Wok']
  },
  {
    id: '17',
    name: 'Red Crane Kitchen',
    image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=1080&h=720&fit=crop&auto=format&q=84',
    rating: 4.6,
    category: 'Chinese',
    deliveryTime: '20-30 min',
    deliveryFee: 1.99,
    description: 'Crisp dumplings, aromatic noodles, and comforting rice bowls',
    minOrder: 13,
    tags: ['Dumplings', 'Noodles', 'Chinese']
  },
  {
    id: '18',
    name: 'Ritual Bowl',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1080&h=720&fit=crop&auto=format&q=84',
    rating: 4.9,
    category: 'Healthy',
    deliveryTime: '15-25 min',
    deliveryFee: 0.99,
    description: 'Nutrient-rich bowls composed with local produce and bold dressings',
    minOrder: 10,
    tags: ['Bowls', 'Vegan', 'Protein']
  },
  {
    id: '19',
    name: 'Field & Fork',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1080&h=720&fit=crop&auto=format&q=84',
    rating: 4.7,
    category: 'Healthy',
    deliveryTime: '20-30 min',
    deliveryFee: 1.49,
    description: 'Garden-led lunches, colorful salads, and wholesome grain plates',
    minOrder: 11,
    tags: ['Salads', 'Organic', 'Healthy']
  },
  {
    id: '20',
    name: 'Velvet Crumb',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1080&h=720&fit=crop&auto=format&q=84',
    rating: 4.9,
    category: 'Desserts',
    deliveryTime: '20-30 min',
    deliveryFee: 1.49,
    description: 'Layer cakes, delicate pastries, and small-batch confections',
    minOrder: 8,
    tags: ['Cakes', 'Pastry', 'Desserts']
  },
  {
    id: '21',
    name: 'Afterglow Patisserie',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=1080&h=720&fit=crop&auto=format&q=84',
    rating: 4.8,
    category: 'Desserts',
    deliveryTime: '15-25 min',
    deliveryFee: 1.99,
    description: 'Playful patisserie, glazed treats, and late-night sweets',
    minOrder: 9,
    tags: ['Patisserie', 'Donuts', 'Sweet']
  },
  {
    id: '22',
    name: 'Saffron House',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=1080&h=720&fit=crop&auto=format&q=84',
    rating: 4.9,
    category: 'Indian',
    deliveryTime: '30-40 min',
    deliveryFee: 2.49,
    description: 'Fragrant curries, tandoor-roasted specialties, and warm naan',
    minOrder: 15,
    tags: ['Curry', 'Tandoor', 'Indian']
  },
  {
    id: '23',
    name: 'Bombay Bloom',
    image: 'https://images.unsplash.com/photo-1542263287-f0bd3078f3fb?w=1080&h=720&fit=crop&auto=format&q=84',
    rating: 4.7,
    category: 'Indian',
    deliveryTime: '25-35 min',
    deliveryFee: 2.99,
    description: 'Contemporary Indian plates layered with spice and color',
    minOrder: 14,
    tags: ['Indian', 'Vegetarian', 'Spiced']
  },
  {
    id: '24',
    name: 'Lemongrass Room',
    image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=1080&h=720&fit=crop&auto=format&q=84',
    rating: 4.8,
    category: 'Thai',
    deliveryTime: '25-35 min',
    deliveryFee: 2.49,
    description: 'Vibrant Thai curries, wok noodles, and citrus-bright salads',
    minOrder: 13,
    tags: ['Thai', 'Curry', 'Noodles']
  },
  {
    id: '25',
    name: 'Bangkok Night Market',
    image: 'https://images.unsplash.com/photo-1605491380645-776c5374200d?w=1080&h=720&fit=crop&auto=format&q=84',
    rating: 4.6,
    category: 'Thai',
    deliveryTime: '20-30 min',
    deliveryFee: 1.99,
    description: 'Street-food energy with punchy herbs, chilli, and char',
    minOrder: 12,
    tags: ['Street Food', 'Thai', 'Spicy']
  },
  {
    id: '26',
    name: 'Ember & Oak',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1080&h=720&fit=crop&auto=format&q=84',
    rating: 4.9,
    category: 'Steakhouse',
    deliveryTime: '35-45 min',
    deliveryFee: 3.99,
    description: 'Dry-aged cuts, wood-fired sides, and steakhouse classics',
    minOrder: 25,
    tags: ['Steak', 'Wood-fired', 'Premium']
  },
  {
    id: '27',
    name: 'The Copper Grill',
    image: 'https://images.unsplash.com/photo-1428259067396-2d6bd3827878?w=1080&h=720&fit=crop&auto=format&q=84',
    rating: 4.7,
    category: 'Steakhouse',
    deliveryTime: '30-40 min',
    deliveryFee: 3.49,
    description: 'Butcher-selected steaks, flame-grilled vegetables, and rich sauces',
    minOrder: 22,
    tags: ['Grill', 'Steak', 'Dinner']
  },
];

const baseMenuItems: MenuItem[] = [
  // Pizza Paradise (ID: 1) - 50+ items
  { id: 'p1', restaurantId: '1', name: 'Margherita Pizza', description: 'Classic tomato sauce, fresh mozzarella, basil, extra virgin olive oil', price: 12.99, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400', category: 'Classic Pizzas', calories: 850, prepTime: '15-20 min', popular: true, vegetarian: true },
  { id: 'p2', restaurantId: '1', name: 'Pepperoni Pizza', description: 'Loaded with premium pepperoni, mozzarella, tomato sauce', price: 14.99, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400', category: 'Classic Pizzas', calories: 980, prepTime: '15-20 min', popular: true },
  { id: 'p3', restaurantId: '1', name: 'BBQ Chicken Pizza', description: 'Grilled chicken, BBQ sauce, red onions, cilantro, mozzarella', price: 15.99, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400', category: 'Specialty Pizzas', calories: 1050, prepTime: '18-22 min', popular: true },
  { id: 'p4', restaurantId: '1', name: 'Hawaiian Pizza', description: 'Ham, pineapple, mozzarella, tomato sauce', price: 13.99, image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400', category: 'Classic Pizzas', calories: 920 },
  { id: 'p5', restaurantId: '1', name: 'Veggie Supreme', description: 'Bell peppers, mushrooms, onions, olives, tomatoes, mozzarella', price: 13.99, image: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=400', category: 'Vegetarian Pizzas', vegetarian: true, calories: 840 },
  { id: 'p6', restaurantId: '1', name: 'Meat Lovers', description: 'Pepperoni, sausage, bacon, ham, ground beef, mozzarella', price: 17.99, image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=400', category: 'Specialty Pizzas', calories: 1280, popular: true },
  { id: 'p7', restaurantId: '1', name: 'Four Cheese Pizza', description: 'Mozzarella, parmesan, gorgonzola, provolone', price: 15.49, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400', category: 'Gourmet Pizzas', vegetarian: true, calories: 1100 },
  { id: 'p8', restaurantId: '1', name: 'Buffalo Chicken', description: 'Spicy buffalo chicken, ranch, mozzarella, celery', price: 16.49, image: 'https://images.unsplash.com/photo-1593560704563-f176a2eb61db?w=400', category: 'Specialty Pizzas', spicy: true, calories: 1020 },
  { id: 'p9', restaurantId: '1', name: 'White Pizza', description: 'Ricotta, mozzarella, parmesan, garlic, olive oil', price: 14.49, image: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=400', category: 'Gourmet Pizzas', vegetarian: true },
  { id: 'p10', restaurantId: '1', name: 'Pesto Chicken Pizza', description: 'Grilled chicken, pesto sauce, sundried tomatoes, mozzarella', price: 16.99, image: 'https://images.unsplash.com/photo-1564128442383-9201fcc740eb?w=400', category: 'Gourmet Pizzas', calories: 990 },
  { id: 'p11', restaurantId: '1', name: 'Truffle Mushroom', description: 'Wild mushrooms, truffle oil, mozzarella, arugula', price: 18.99, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400', category: 'Gourmet Pizzas', vegetarian: true, calories: 920 },
  { id: 'p12', restaurantId: '1', name: 'Prosciutto & Arugula', description: 'Prosciutto, fresh arugula, parmesan, cherry tomatoes', price: 17.49, image: 'https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?w=400', category: 'Gourmet Pizzas', calories: 880 },
  { id: 'p13', restaurantId: '1', name: 'Garlic Bread', description: 'Toasted bread with garlic butter, herbs, parmesan', price: 5.99, image: 'https://images.unsplash.com/photo-1617307726912-f06f11edc577?w=900&h=700&fit=crop&auto=format&q=82', category: 'Sides', vegetarian: true },
  { id: 'p14', restaurantId: '1', name: 'Cheesy Garlic Bread', description: 'Garlic bread topped with melted mozzarella', price: 7.49, image: 'https://images.unsplash.com/photo-1623962470382-a01d602b3a16?w=900&h=700&fit=crop&auto=format&q=82', category: 'Sides', vegetarian: true },
  { id: 'p15', restaurantId: '1', name: 'Bruschetta', description: 'Toasted bread, fresh tomatoes, basil, garlic, olive oil', price: 8.99, image: 'https://images.unsplash.com/photo-1594978583693-8dfdfc93f052?w=900&h=700&fit=crop&auto=format&q=82', category: 'Appetizers', vegetarian: true },
  { id: 'p16', restaurantId: '1', name: 'Mozzarella Sticks', description: 'Crispy breaded mozzarella with marinara sauce', price: 7.99, image: 'https://images.unsplash.com/photo-1531749668029-2db88e4276c7?w=400', category: 'Appetizers', vegetarian: true },
  { id: 'p17', restaurantId: '1', name: 'Chicken Wings (6pc)', description: 'Crispy wings with choice of sauce', price: 9.99, image: 'https://images.unsplash.com/photo-1608039755401-742074f0548d?w=400', category: 'Appetizers' },
  { id: 'p18', restaurantId: '1', name: 'Caesar Salad', description: 'Romaine, parmesan, croutons, Caesar dressing', price: 8.49, image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400', category: 'Salads', vegetarian: true },
  { id: 'p19', restaurantId: '1', name: 'Caprese Salad', description: 'Fresh mozzarella, tomatoes, basil, balsamic glaze', price: 9.99, image: 'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=400', category: 'Salads', vegetarian: true },
  { id: 'p20', restaurantId: '1', name: 'Tiramisu', description: 'Classic Italian dessert with coffee and mascarpone', price: 6.99, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400', category: 'Desserts', vegetarian: true },
  { id: 'p21', restaurantId: '1', name: 'Cannoli', description: 'Crispy shell filled with sweet ricotta cream', price: 5.49, image: 'https://images.unsplash.com/photo-1616690710400-a16d146927c5?w=400', category: 'Desserts', vegetarian: true },
  { id: 'p22', restaurantId: '1', name: 'Coca Cola', description: 'Classic Coca Cola (330ml)', price: 2.49, image: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400', category: 'Drinks' },
  { id: 'p23', restaurantId: '1', name: 'Sparkling Water', description: 'San Pellegrino (500ml)', price: 2.99, image: 'https://images.unsplash.com/photo-1665893986001-b617592dd717?w=900&h=700&fit=crop&auto=format&q=82', category: 'Drinks' },
  { id: 'p24', restaurantId: '1', name: 'Italian Lemonade', description: 'Fresh squeezed lemon, sparkling water', price: 3.99, image: 'https://images.unsplash.com/photo-1523371054106-bbf80586c38c?w=900&h=700&fit=crop&auto=format&q=82', category: 'Drinks', popular: true },

  // Burger House (ID: 2) - 50+ items
  { id: 'b1', restaurantId: '2', name: 'Classic Cheeseburger', description: 'Beef patty, cheddar cheese, lettuce, tomato, pickles, burger sauce', price: 10.99, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400', category: 'Burgers', calories: 680, popular: true },
  { id: 'b2', restaurantId: '2', name: 'Double Bacon Burger', description: 'Two beef patties, crispy bacon, cheddar, BBQ sauce', price: 14.99, image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400', category: 'Burgers', calories: 1050, popular: true },
  { id: 'b3', restaurantId: '2', name: 'BBQ Bacon Burger', description: 'Beef patty, bacon, cheddar, BBQ sauce, onion rings', price: 12.99, image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400', category: 'Burgers', calories: 890 },
  { id: 'b4', restaurantId: '2', name: 'Mushroom Swiss Burger', description: 'Beef patty, sautéed mushrooms, Swiss cheese, mayo', price: 11.99, image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400', category: 'Burgers', calories: 720 },
  { id: 'b5', restaurantId: '2', name: 'Spicy Jalapeño Burger', description: 'Beef patty, jalapeños, pepper jack cheese, chipotle mayo', price: 11.49, image: 'https://images.unsplash.com/photo-1608767221051-2b9d18f35a2f?w=900&h=700&fit=crop&auto=format&q=82', category: 'Burgers', spicy: true, calories: 750 },
  { id: 'b6', restaurantId: '2', name: 'Chicken Burger', description: 'Crispy chicken breast, lettuce, tomato, mayo', price: 10.49, image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400', category: 'Chicken Burgers', calories: 620, popular: true },
  { id: 'b7', restaurantId: '2', name: 'Grilled Chicken Burger', description: 'Grilled chicken breast, avocado, Swiss cheese, honey mustard', price: 11.99, image: 'https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?w=900&h=700&fit=crop&auto=format&q=82', category: 'Chicken Burgers', calories: 580 },
  { id: 'b8', restaurantId: '2', name: 'Buffalo Chicken Burger', description: 'Spicy buffalo chicken, blue cheese, ranch, lettuce', price: 11.49, image: 'https://images.unsplash.com/photo-1603893662172-99ed0cea2a08?w=900&h=700&fit=crop&auto=format&q=82', category: 'Chicken Burgers', spicy: true, calories: 640 },
  { id: 'b9', restaurantId: '2', name: 'Veggie Burger', description: 'Plant-based patty, avocado, lettuce, tomato, vegan mayo', price: 10.99, image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400', category: 'Veggie Burgers', vegetarian: true, vegan: true, calories: 520 },
  { id: 'b10', restaurantId: '2', name: 'Beyond Burger', description: 'Beyond meat patty, vegan cheese, lettuce, tomato, pickles', price: 12.49, image: 'https://images.unsplash.com/photo-1585238341267-1cfec2046a55?w=400', category: 'Veggie Burgers', vegetarian: true, vegan: true, calories: 560 },
  { id: 'b11', restaurantId: '2', name: 'French Fries', description: 'Crispy golden fries with sea salt', price: 4.99, image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400', category: 'Sides', vegetarian: true, calories: 420, popular: true },
  { id: 'b12', restaurantId: '2', name: 'Cheese Fries', description: 'Fries loaded with melted cheddar cheese', price: 6.49, image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=400', category: 'Sides', vegetarian: true, calories: 580 },
  { id: 'b13', restaurantId: '2', name: 'Bacon Cheese Fries', description: 'Fries with cheese, bacon bits, green onions', price: 7.99, image: 'https://images.unsplash.com/photo-1549759593-29b53c6e4717?w=900&h=700&fit=crop&auto=format&q=82', category: 'Sides', calories: 680, popular: true },
  { id: 'b14', restaurantId: '2', name: 'Sweet Potato Fries', description: 'Crispy sweet potato fries with honey mayo', price: 5.99, image: 'https://images.unsplash.com/photo-1585460379318-bdec0e847457?w=900&h=700&fit=crop&auto=format&q=82', category: 'Sides', vegetarian: true, calories: 380 },
  { id: 'b15', restaurantId: '2', name: 'Onion Rings', description: 'Crispy beer-battered onion rings', price: 5.49, image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=400', category: 'Sides', vegetarian: true, calories: 450 },
  { id: 'b16', restaurantId: '2', name: 'Chicken Nuggets (10pc)', description: 'Crispy chicken nuggets with dipping sauce', price: 8.99, image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400', category: 'Sides', calories: 520 },
  { id: 'b17', restaurantId: '2', name: 'Chicken Tenders (5pc)', description: 'Breaded chicken tenders with honey mustard', price: 9.99, image: 'https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?w=400', category: 'Chicken', calories: 580 },
  { id: 'b18', restaurantId: '2', name: 'Buffalo Wings (8pc)', description: 'Spicy buffalo wings with ranch or blue cheese', price: 11.99, image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400', category: 'Chicken', spicy: true, calories: 640 },
  { id: 'b19', restaurantId: '2', name: 'Coleslaw', description: 'Fresh cabbage slaw with creamy dressing', price: 3.99, image: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=400', category: 'Sides', vegetarian: true, calories: 180 },
  { id: 'b20', restaurantId: '2', name: 'Mac & Cheese', description: 'Creamy macaroni and cheese', price: 5.99, image: 'https://images.unsplash.com/photo-1549759593-29b53c6e4717?w=900&h=700&fit=crop&auto=format&q=82', category: 'Sides', vegetarian: true, calories: 480 },
  { id: 'b21', restaurantId: '2', name: 'Milkshake - Vanilla', description: 'Thick vanilla milkshake with whipped cream', price: 5.99, image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400', category: 'Drinks', vegetarian: true, calories: 520, popular: true },
  { id: 'b22', restaurantId: '2', name: 'Milkshake - Chocolate', description: 'Rich chocolate milkshake with whipped cream', price: 5.99, image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=400', category: 'Drinks', vegetarian: true, calories: 540 },
  { id: 'b23', restaurantId: '2', name: 'Milkshake - Strawberry', description: 'Fresh strawberry milkshake with whipped cream', price: 5.99, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400', category: 'Drinks', vegetarian: true, calories: 510 },
  { id: 'b24', restaurantId: '2', name: 'Coca Cola', description: 'Classic Coca Cola (500ml)', price: 2.99, image: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400', category: 'Drinks' },
  { id: 'b25', restaurantId: '2', name: 'Iced Tea', description: 'Freshly brewed iced tea with lemon', price: 3.49, image: 'https://images.unsplash.com/photo-1499638673689-79a0b5115d87?w=400', category: 'Drinks' },

  // Sushi Master (ID: 3) - 50+ items
  { id: 's1', restaurantId: '3', name: 'California Roll', description: 'Crab, avocado, cucumber, sesame seeds', price: 8.99, image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400', category: 'Rolls', popular: true },
  { id: 's2', restaurantId: '3', name: 'Spicy Tuna Roll', description: 'Fresh tuna, spicy mayo, cucumber, tempura flakes', price: 9.99, image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=400', category: 'Rolls', spicy: true, popular: true },
  { id: 's3', restaurantId: '3', name: 'Philadelphia Roll', description: 'Salmon, cream cheese, avocado, cucumber', price: 10.49, image: 'https://images.unsplash.com/photo-1563612116625-3012372fccce?w=400', category: 'Rolls', popular: true },
  { id: 's4', restaurantId: '3', name: 'Dragon Roll', description: 'Eel, cucumber, avocado on top, eel sauce', price: 14.99, image: 'https://images.unsplash.com/photo-1626775238053-4315516eedc9?w=400', category: 'Specialty Rolls', popular: true },
  { id: 's5', restaurantId: '3', name: 'Rainbow Roll', description: 'California roll topped with assorted fish', price: 15.99, image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400', category: 'Specialty Rolls', popular: true },
  { id: 's6', restaurantId: '3', name: 'Volcano Roll', description: 'Spicy tuna, avocado, topped with spicy mayo, baked', price: 13.99, image: 'https://images.unsplash.com/photo-1717988732486-285ea23a6f88?w=900&h=700&fit=crop&auto=format&q=82', category: 'Specialty Rolls', spicy: true },
  { id: 's7', restaurantId: '3', name: 'Shrimp Tempura Roll', description: 'Tempura shrimp, avocado, cucumber, eel sauce', price: 11.99, image: 'https://images.unsplash.com/photo-1562565651-8d54fa55316d?w=900&h=700&fit=crop&auto=format&q=82', category: 'Rolls' },
  { id: 's8', restaurantId: '3', name: 'Salmon Avocado Roll', description: 'Fresh salmon, avocado, cucumber', price: 9.49, image: 'https://images.unsplash.com/photo-1617196034183-421b4917c92d?w=400', category: 'Rolls' },
  { id: 's9', restaurantId: '3', name: 'Tuna Avocado Roll', description: 'Fresh tuna, avocado, cucumber', price: 9.99, image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400', category: 'Rolls' },
  { id: 's10', restaurantId: '3', name: 'Veggie Roll', description: 'Cucumber, avocado, carrot, lettuce', price: 7.49, image: 'https://images.unsplash.com/photo-1734779334835-a818605501f6?w=900&h=700&fit=crop&auto=format&q=82', category: 'Vegetarian Rolls', vegetarian: true, vegan: true },
  { id: 's11', restaurantId: '3', name: 'Salmon Nigiri (2pc)', description: 'Fresh salmon over sushi rice', price: 6.99, image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400', category: 'Nigiri', popular: true },
  { id: 's12', restaurantId: '3', name: 'Tuna Nigiri (2pc)', description: 'Fresh tuna over sushi rice', price: 7.49, image: 'https://images.unsplash.com/photo-1700706259342-3b4f681f9bfe?w=900&h=700&fit=crop&auto=format&q=82', category: 'Nigiri' },
  { id: 's13', restaurantId: '3', name: 'Yellowtail Nigiri (2pc)', description: 'Fresh yellowtail over sushi rice', price: 7.99, image: 'https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?w=400', category: 'Nigiri' },
  { id: 's14', restaurantId: '3', name: 'Eel Nigiri (2pc)', description: 'Grilled eel over sushi rice with eel sauce', price: 8.49, image: 'https://images.unsplash.com/photo-1700324828870-43027cba6d18?w=900&h=700&fit=crop&auto=format&q=82', category: 'Nigiri' },
  { id: 's15', restaurantId: '3', name: 'Shrimp Nigiri (2pc)', description: 'Cooked shrimp over sushi rice', price: 6.49, image: 'https://images.unsplash.com/photo-1628676825882-32c387815bdd?w=900&h=700&fit=crop&auto=format&q=82', category: 'Nigiri' },
  { id: 's16', restaurantId: '3', name: 'Salmon Sashimi (5pc)', description: 'Fresh sliced salmon sashimi', price: 12.99, image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400', category: 'Sashimi', popular: true },
  { id: 's17', restaurantId: '3', name: 'Tuna Sashimi (5pc)', description: 'Fresh sliced tuna sashimi', price: 13.99, image: 'https://images.unsplash.com/photo-1563612116625-3012372fccce?w=400', category: 'Sashimi' },
  { id: 's18', restaurantId: '3', name: 'Assorted Sashimi (12pc)', description: 'Chef selection of fresh sashimi', price: 24.99, image: 'https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?w=400', category: 'Sashimi', popular: true },
  { id: 's19', restaurantId: '3', name: 'Sushi Combo A', description: '8pc nigiri, California roll', price: 22.99, image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400', category: 'Combos', popular: true },
  { id: 's20', restaurantId: '3', name: 'Sushi Combo B', description: '12pc nigiri, spicy tuna roll, miso soup', price: 32.99, image: 'https://images.unsplash.com/photo-1575872082114-76c173824c6d?w=900&h=700&fit=crop&auto=format&q=82', category: 'Combos', popular: true },
  { id: 's21', restaurantId: '3', name: 'Miso Soup', description: 'Traditional Japanese soup with tofu and seaweed', price: 3.99, image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400', category: 'Sides', vegetarian: true },
  { id: 's22', restaurantId: '3', name: 'Edamame', description: 'Steamed soybeans with sea salt', price: 5.49, image: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?w=400', category: 'Sides', vegetarian: true, vegan: true },
  { id: 's23', restaurantId: '3', name: 'Seaweed Salad', description: 'Marinated seaweed with sesame seeds', price: 6.49, image: 'https://images.unsplash.com/photo-1604152135912-04a022e23696?w=400', category: 'Sides', vegetarian: true, vegan: true },
  { id: 's24', restaurantId: '3', name: 'Gyoza (6pc)', description: 'Pan-fried pork dumplings', price: 7.99, image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=900&h=700&fit=crop&auto=format&q=82', category: 'Appetizers' },
  { id: 's25', restaurantId: '3', name: 'Green Tea', description: 'Hot Japanese green tea', price: 2.99, image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400', category: 'Drinks' },

  // Taco Fiesta (ID: 5)
  { id: 'tf1', restaurantId: '5', name: 'Beef Tacos', description: 'Three corn tortillas with slow-cooked beef, onion, cilantro, and salsa roja', price: 34.9, image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=900&h=700&fit=crop&auto=format&q=82', category: 'Tacos', popular: true },
  { id: 'tf2', restaurantId: '5', name: 'Chicken Tacos', description: 'Grilled achiote chicken, cabbage, pico de gallo, and lime crema', price: 32.9, image: 'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=900&h=700&fit=crop&auto=format&q=82', category: 'Tacos', popular: true },
  { id: 'tf3', restaurantId: '5', name: 'Grande Burrito', description: 'Seasoned beef, Mexican rice, black beans, cheese, salsa, and guacamole', price: 39.9, image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=900&h=700&fit=crop&auto=format&q=82', category: 'Burritos' },
  { id: 'tf4', restaurantId: '5', name: 'Chicken Quesadilla', description: 'Toasted flour tortilla with chicken, Oaxaca cheese, peppers, and salsa', price: 35.9, image: 'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=900&h=700&fit=crop&auto=format&q=82', category: 'Quesadillas' },
  { id: 'tf5', restaurantId: '5', name: 'Fiesta Nachos', description: 'Crispy tortilla chips, queso, beans, jalapeños, pico, and sour cream', price: 29.9, image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=900&h=700&fit=crop&auto=format&q=82', category: 'To Share', vegetarian: true },
  { id: 'tf6', restaurantId: '5', name: 'Loaded Fiesta Fries', description: 'Golden fries with chipotle beef, queso, jalapeños, and scallions', price: 31.9, image: 'https://images.unsplash.com/photo-1549759593-29b53c6e4717?w=900&h=700&fit=crop&auto=format&q=82', category: 'Street Sides', popular: true },
  { id: 'tf7', restaurantId: '5', name: 'Mexican Rice Bowl', description: 'Citrus chicken, seasoned rice, corn, beans, tomato salsa, and avocado', price: 37.9, image: 'https://images.unsplash.com/photo-1700625916627-16ad4fb0553c?w=900&h=700&fit=crop&auto=format&q=82', category: 'Bowls' },
  { id: 'tf8', restaurantId: '5', name: 'Churros with Chocolate', description: 'Warm cinnamon churros served with dark chocolate dipping sauce', price: 19.9, image: 'https://images.unsplash.com/photo-1624371414361-e670edf4898d?w=900&h=700&fit=crop&auto=format&q=82', category: 'Desserts', vegetarian: true },

  // Dragon Wok (ID: 6)
  { id: 'dw1', restaurantId: '6', name: 'Beef with Broccoli', description: 'Tender beef strips, crisp broccoli, ginger, and glossy oyster sauce', price: 42.9, image: 'https://images.unsplash.com/photo-1732988978772-d77e2bf6fd41?w=900&h=700&fit=crop&auto=format&q=82', category: 'Wok Classics', popular: true },
  { id: 'dw2', restaurantId: '6', name: 'Chicken Teriyaki', description: 'Glazed chicken, steamed rice, sesame, and spring onion', price: 39.9, image: 'https://images.unsplash.com/photo-1791386797753-52e421960216?w=900&h=700&fit=crop&auto=format&q=82', category: 'Rice Bowls', popular: true },
  { id: 'dw3', restaurantId: '6', name: 'Sweet and Sour Chicken', description: 'Crispy chicken, pineapple, peppers, onion, and house sweet-sour glaze', price: 38.9, image: 'https://images.unsplash.com/photo-1636401870585-a8852371e84a?w=900&h=700&fit=crop&auto=format&q=82', category: 'Wok Classics' },
  { id: 'dw4', restaurantId: '6', name: 'Vegetable Noodles', description: 'Wok-tossed noodles with pak choi, carrot, mushrooms, and sesame soy', price: 31.9, image: 'https://images.unsplash.com/photo-1619371042685-827b1c646923?w=900&h=700&fit=crop&auto=format&q=82', category: 'Noodles', vegetarian: true },
  { id: 'dw5', restaurantId: '6', name: 'Shrimp Fried Rice', description: 'Jasmine rice with shrimp, egg, peas, scallions, and wok aromatics', price: 41.9, image: 'https://images.unsplash.com/photo-1789615731032-138a45510ce4?w=900&h=700&fit=crop&auto=format&q=82', category: 'Rice & Noodles' },
  { id: 'dw6', restaurantId: '6', name: 'Crispy Spring Rolls', description: 'Four vegetable spring rolls with sweet chilli dipping sauce', price: 18.9, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900&h=700&fit=crop&auto=format&q=82', category: 'Starters', vegetarian: true },
  { id: 'dw7', restaurantId: '6', name: 'Pork Dumplings', description: 'Six pan-seared dumplings with black vinegar and chilli oil', price: 23.9, image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=900&h=700&fit=crop&auto=format&q=82', category: 'Dumplings', popular: true },
  { id: 'dw8', restaurantId: '6', name: 'Hot and Sour Soup', description: 'Peppery broth with tofu, bamboo shoots, mushrooms, and egg ribbons', price: 19.9, image: 'https://images.unsplash.com/photo-1672933036331-e27ffae157bd?w=900&h=700&fit=crop&auto=format&q=82', category: 'Soups', spicy: true },

  // Green Bowl (ID: 7)
  { id: 'gb1', restaurantId: '7', name: 'Salmon Poke Bowl', description: 'Sushi rice, salmon, avocado, edamame, cucumber, and sesame ponzu', price: 44.9, image: 'https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?w=900&h=700&fit=crop&auto=format&q=82', category: 'Poke Bowls', popular: true },
  { id: 'gb2', restaurantId: '7', name: 'Rainbow Buddha Bowl', description: 'Quinoa, roasted vegetables, chickpeas, avocado, and tahini dressing', price: 37.9, image: 'https://images.unsplash.com/photo-1567575990843-105a1c70d76e?w=900&h=700&fit=crop&auto=format&q=82', category: 'Buddha Bowls', vegan: true, vegetarian: true, popular: true },
  { id: 'gb3', restaurantId: '7', name: 'Classic Caesar Salad', description: 'Romaine, parmesan, sourdough croutons, and creamy Caesar dressing', price: 29.9, image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=900&h=700&fit=crop&auto=format&q=82', category: 'Salads', vegetarian: true },
  { id: 'gb4', restaurantId: '7', name: 'Grilled Chicken Salad', description: 'Herb chicken, mixed leaves, tomato, cucumber, seeds, and lemon dressing', price: 38.9, image: 'https://images.unsplash.com/photo-1619793615805-a59602265c40?w=900&h=700&fit=crop&auto=format&q=82', category: 'Salads', popular: true },
  { id: 'gb5', restaurantId: '7', name: 'Mediterranean Quinoa Bowl', description: 'Quinoa, feta, olives, tomato, cucumber, herbs, and hummus', price: 35.9, image: 'https://images.unsplash.com/photo-1597958792579-bd3517df6399?w=900&h=700&fit=crop&auto=format&q=82', category: 'Power Bowls', vegetarian: true },
  { id: 'gb6', restaurantId: '7', name: 'Avocado Toast', description: 'Sourdough, smashed avocado, cherry tomato, seeds, and chilli flakes', price: 27.9, image: 'https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?w=900&h=700&fit=crop&auto=format&q=82', category: 'All-Day Breakfast', vegan: true, vegetarian: true },
  { id: 'gb7', restaurantId: '7', name: 'Strawberry Glow Smoothie', description: 'Strawberry, banana, apple, oat milk, and chia', price: 18.9, image: 'https://images.unsplash.com/photo-1604908554105-088645debe26?w=900&h=700&fit=crop&auto=format&q=82', category: 'Fresh Smoothies', vegan: true, vegetarian: true },
  { id: 'gb8', restaurantId: '7', name: 'Green Energy Smoothie', description: 'Spinach, mango, pineapple, banana, lime, and coconut water', price: 19.9, image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=900&h=700&fit=crop&auto=format&q=82', category: 'Fresh Smoothies', vegan: true, vegetarian: true },

  // Sweet Treats (ID: 8)
  { id: 'st1', restaurantId: '8', name: 'New York Cheesecake', description: 'Baked vanilla cheesecake with berry compote and biscuit crumb', price: 24.9, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900&h=700&fit=crop&auto=format&q=82', category: 'Cakes', vegetarian: true, popular: true },
  { id: 'st2', restaurantId: '8', name: 'Chocolate Brownie', description: 'Warm fudgy brownie with chocolate sauce and vanilla cream', price: 21.9, image: 'https://images.unsplash.com/photo-1625466136873-849c77aa1668?w=900&h=700&fit=crop&auto=format&q=82', category: 'Chocolate', vegetarian: true },
  { id: 'st3', restaurantId: '8', name: 'Classic Tiramisu', description: 'Espresso-soaked sponge, mascarpone cream, and cocoa', price: 23.9, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=900&h=700&fit=crop&auto=format&q=82', category: 'Italian Desserts', vegetarian: true, popular: true },
  { id: 'st4', restaurantId: '8', name: 'Belgian Waffles', description: 'Two crisp waffles with strawberries, cream, and maple syrup', price: 29.9, image: 'https://images.unsplash.com/photo-1516042497945-06b86c2f8e30?w=900&h=700&fit=crop&auto=format&q=82', category: 'Waffles & Pancakes', vegetarian: true },
  { id: 'st5', restaurantId: '8', name: 'Fluffy Berry Pancakes', description: 'Buttermilk pancakes, seasonal berries, vanilla cream, and syrup', price: 28.9, image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=900&h=700&fit=crop&auto=format&q=82', category: 'Waffles & Pancakes', vegetarian: true },
  { id: 'st6', restaurantId: '8', name: 'Glazed Donut Box', description: 'Four assorted handcrafted donuts with colorful glazes and toppings', price: 31.9, image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=900&h=700&fit=crop&auto=format&q=82', category: 'Donuts', vegetarian: true },
  { id: 'st7', restaurantId: '8', name: 'Chocolate Cookie Milkshake', description: 'Chocolate ice cream, cookie crumb, whipped cream, and fudge', price: 22.9, image: 'https://images.unsplash.com/photo-1761637592257-3c5911ae5a3a?w=900&h=700&fit=crop&auto=format&q=82', category: 'Milkshakes', vegetarian: true },
  { id: 'st8', restaurantId: '8', name: 'Strawberry Milkshake', description: 'Fresh strawberry ice cream, milk, whipped cream, and berry sauce', price: 21.9, image: 'https://images.unsplash.com/photo-1577792380378-7aa2d0adf932?w=900&h=700&fit=crop&auto=format&q=82', category: 'Milkshakes', vegetarian: true },

  // Spice of India (ID: 9)
  { id: 'soi1', restaurantId: '9', name: 'Butter Chicken', description: 'Tandoori chicken in a silky tomato, butter, and fenugreek sauce', price: 43.9, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=900&h=700&fit=crop&auto=format&q=82', category: 'House Curries', popular: true },
  { id: 'soi2', restaurantId: '9', name: 'Chicken Tikka Masala', description: 'Chargrilled chicken tikka in a rich, aromatic masala gravy', price: 42.9, image: 'https://images.unsplash.com/photo-1710091691780-c7eb0dc50cf8?w=900&h=700&fit=crop&auto=format&q=82', category: 'House Curries', spicy: true, popular: true },
  { id: 'soi3', restaurantId: '9', name: 'Chicken Biryani', description: 'Fragrant basmati rice layered with spiced chicken, herbs, and fried onion', price: 39.9, image: 'https://images.unsplash.com/photo-1644677867331-03f28942e35c?w=900&h=700&fit=crop&auto=format&q=82', category: 'Biryani' },
  { id: 'soi4', restaurantId: '9', name: 'Garlic Naan', description: 'Tandoor-baked flatbread brushed with garlic butter and cilantro', price: 12.9, image: 'https://images.unsplash.com/photo-1536305030588-45dc07a2a372?w=900&h=700&fit=crop&auto=format&q=82', category: 'Breads', vegetarian: true },
  { id: 'soi5', restaurantId: '9', name: 'Vegetable Samosas', description: 'Two crisp pastries filled with spiced potato and peas, served with chutney', price: 17.9, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900&h=700&fit=crop&auto=format&q=82', category: 'Starters', vegan: true, vegetarian: true },
  { id: 'soi6', restaurantId: '9', name: 'Palak Paneer', description: 'Indian cottage cheese in creamy spinach with ginger and warm spices', price: 37.9, image: 'https://images.unsplash.com/photo-1624793937500-0fb8e767f13c?w=900&h=700&fit=crop&auto=format&q=82', category: 'Vegetarian Curries', vegetarian: true },
  { id: 'soi7', restaurantId: '9', name: 'Mango Lassi', description: 'Chilled mango and yogurt drink scented with cardamom', price: 15.9, image: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?w=900&h=700&fit=crop&auto=format&q=82', category: 'Drinks', vegetarian: true },
  { id: 'soi8', restaurantId: '9', name: 'Dal Makhani', description: 'Black lentils slow-cooked with tomato, butter, and gentle spices', price: 32.9, image: 'https://images.unsplash.com/photo-1742599361451-3f6608b212f0?w=900&h=700&fit=crop&auto=format&q=82', category: 'Vegetarian Curries', vegetarian: true },

  // Thai Delight (ID: 10)
  { id: 'td1', restaurantId: '10', name: 'Pad Thai', description: 'Rice noodles with tamarind, egg, bean sprouts, peanuts, and lime', price: 39.9, image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=900&h=700&fit=crop&auto=format&q=82', category: 'Noodles', popular: true },
  { id: 'td2', restaurantId: '10', name: 'Thai Green Curry', description: 'Green curry with coconut milk, bamboo shoots, Thai basil, and jasmine rice', price: 42.9, image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=900&h=700&fit=crop&auto=format&q=82', category: 'Curries', spicy: true, popular: true },
  { id: 'td3', restaurantId: '10', name: 'Thai Red Curry', description: 'Fragrant red curry, coconut milk, vegetables, basil, and steamed rice', price: 41.9, image: 'https://images.unsplash.com/photo-1791983915679-f51123e292a5?w=900&h=700&fit=crop&auto=format&q=82', category: 'Curries', spicy: true },
  { id: 'td4', restaurantId: '10', name: 'Tom Yum Soup', description: 'Hot and sour lemongrass broth with shrimp, mushrooms, lime, and chilli', price: 27.9, image: 'https://images.unsplash.com/photo-1672933036331-e27ffae157bd?w=900&h=700&fit=crop&auto=format&q=82', category: 'Soups', spicy: true },
  { id: 'td5', restaurantId: '10', name: 'Pad See Ew', description: 'Wide rice noodles with chicken, egg, Chinese broccoli, and dark soy', price: 38.9, image: 'https://images.unsplash.com/photo-1705056508042-8d1cc145ace1?w=900&h=700&fit=crop&auto=format&q=82', category: 'Noodles' },
  { id: 'td6', restaurantId: '10', name: 'Thai Fried Rice', description: 'Jasmine rice wok-fried with chicken, egg, vegetables, and Thai seasoning', price: 36.9, image: 'https://images.unsplash.com/photo-1741231953125-96d4ab264d96?w=900&h=700&fit=crop&auto=format&q=82', category: 'Rice Dishes' },
  { id: 'td7', restaurantId: '10', name: 'Mango Sticky Rice', description: 'Coconut sticky rice with ripe mango, sesame, and coconut cream', price: 24.9, image: 'https://images.unsplash.com/photo-1705234384751-84081009588e?w=900&h=700&fit=crop&auto=format&q=82', category: 'Desserts', vegan: true, vegetarian: true, popular: true },
  { id: 'td8', restaurantId: '10', name: 'Thai Iced Tea', description: 'Sweet spiced Thai tea over ice with creamy milk', price: 16.9, image: 'https://images.unsplash.com/photo-1503788105720-433331157fad?w=900&h=700&fit=crop&auto=format&q=82', category: 'Drinks', vegetarian: true },

  // Coffee & Co (ID: 12) - 50+ items
  { id: 'c1', restaurantId: '12', name: 'Espresso', description: 'Rich, bold single shot of espresso', price: 2.99, image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400', category: 'Coffee', popular: true },
  { id: 'c2', restaurantId: '12', name: 'Double Espresso', description: 'Double shot of rich espresso', price: 3.99, image: 'https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=400', category: 'Coffee', popular: true },
  { id: 'c3', restaurantId: '12', name: 'Americano', description: 'Espresso with hot water', price: 3.49, image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400', category: 'Coffee' },
  { id: 'c4', restaurantId: '12', name: 'Latte', description: 'Espresso with steamed milk and foam', price: 4.99, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400', category: 'Coffee', popular: true },
  { id: 'c5', restaurantId: '12', name: 'Cappuccino', description: 'Espresso with equal parts steamed milk and foam', price: 4.99, image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400', category: 'Coffee', popular: true },
  { id: 'c6', restaurantId: '12', name: 'Flat White', description: 'Espresso with micro-foam steamed milk', price: 4.99, image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&h=700&fit=crop&auto=format&q=82', category: 'Coffee' },
  { id: 'c7', restaurantId: '12', name: 'Mocha', description: 'Espresso, chocolate, steamed milk, whipped cream', price: 5.49, image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=900&h=700&fit=crop&auto=format&q=82', category: 'Coffee', popular: true },
  { id: 'c8', restaurantId: '12', name: 'Caramel Macchiato', description: 'Espresso, vanilla, milk, caramel drizzle', price: 5.99, image: 'https://images.unsplash.com/photo-1599639957043-f3aa5c986398?w=400', category: 'Coffee', popular: true },
  { id: 'c9', restaurantId: '12', name: 'Vanilla Latte', description: 'Latte with vanilla syrup', price: 5.49, image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400', category: 'Coffee' },
  { id: 'c10', restaurantId: '12', name: 'Hazelnut Latte', description: 'Latte with hazelnut syrup', price: 5.49, image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=400', category: 'Coffee' },
  { id: 'c11', restaurantId: '12', name: 'Iced Coffee', description: 'Cold brewed coffee over ice', price: 4.49, image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400', category: 'Iced Coffee', popular: true },
  { id: 'c12', restaurantId: '12', name: 'Iced Latte', description: 'Espresso with cold milk over ice', price: 5.49, image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400', category: 'Iced Coffee', popular: true },
  { id: 'c13', restaurantId: '12', name: 'Iced Mocha', description: 'Iced chocolate espresso with milk', price: 5.99, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400', category: 'Iced Coffee' },
  { id: 'c14', restaurantId: '12', name: 'Iced Caramel Macchiato', description: 'Iced vanilla latte with caramel drizzle', price: 6.49, image: 'https://images.unsplash.com/photo-1506619216599-9d16d0903dfd?w=400', category: 'Iced Coffee', popular: true },
  { id: 'c15', restaurantId: '12', name: 'Cold Brew', description: 'Smooth cold brewed coffee', price: 4.99, image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400', category: 'Iced Coffee', popular: true },
  { id: 'c16', restaurantId: '12', name: 'Nitro Cold Brew', description: 'Cold brew infused with nitrogen', price: 5.99, image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=900&h=700&fit=crop&auto=format&q=82', category: 'Iced Coffee' },
  { id: 'c17', restaurantId: '12', name: 'Frappuccino', description: 'Blended coffee drink with ice and whipped cream', price: 6.49, image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=400', category: 'Frozen Drinks', popular: true },
  { id: 'c18', restaurantId: '12', name: 'Matcha Latte', description: 'Japanese green tea with steamed milk', price: 5.99, image: 'https://images.unsplash.com/photo-1749104953222-9d6ed76e4bf0?w=900&h=700&fit=crop&auto=format&q=82', category: 'Tea', vegetarian: true, popular: true },
  { id: 'c19', restaurantId: '12', name: 'Chai Latte', description: 'Spiced tea with steamed milk', price: 5.49, image: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=900&h=700&fit=crop&auto=format&q=82', category: 'Tea', vegetarian: true },
  { id: 'c20', restaurantId: '12', name: 'English Breakfast Tea', description: 'Classic black tea', price: 3.49, image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=900&h=700&fit=crop&auto=format&q=82', category: 'Tea' },
  { id: 'c21', restaurantId: '12', name: 'Croissant', description: 'Buttery, flaky French pastry', price: 3.99, image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400', category: 'Bakery', vegetarian: true, popular: true },
  { id: 'c22', restaurantId: '12', name: 'Chocolate Croissant', description: 'Croissant filled with chocolate', price: 4.49, image: 'https://images.unsplash.com/photo-1623334044303-241021148842?w=400', category: 'Bakery', vegetarian: true, popular: true },
  { id: 'c23', restaurantId: '12', name: 'Almond Croissant', description: 'Croissant with almond cream filling', price: 4.99, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400', category: 'Bakery', vegetarian: true },
  { id: 'c24', restaurantId: '12', name: 'Blueberry Muffin', description: 'Fresh baked muffin with blueberries', price: 3.99, image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400', category: 'Bakery', vegetarian: true },
  { id: 'c25', restaurantId: '12', name: 'Banana Bread', description: 'Moist banana bread slice', price: 4.49, image: 'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=400', category: 'Bakery', vegetarian: true },
  { id: 'c26', restaurantId: '12', name: 'Cinnamon Roll', description: 'Sweet roll with cinnamon and cream cheese frosting', price: 4.99, image: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=900&h=700&fit=crop&auto=format&q=82', category: 'Bakery', vegetarian: true, popular: true },
  { id: 'c27', restaurantId: '12', name: 'Bagel with Cream Cheese', description: 'Fresh bagel with cream cheese', price: 4.49, image: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=400', category: 'Breakfast', vegetarian: true },
  { id: 'c28', restaurantId: '12', name: 'Avocado Toast', description: 'Whole grain toast with smashed avocado, everything seasoning', price: 7.99, image: 'https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?w=400', category: 'Breakfast', vegetarian: true, popular: true },
  { id: 'c29', restaurantId: '12', name: 'Breakfast Sandwich', description: 'Egg, cheese, bacon on English muffin', price: 6.99, image: 'https://images.unsplash.com/photo-1606319350465-8d72a4002b13?w=900&h=700&fit=crop&auto=format&q=82', category: 'Breakfast', popular: true },
  { id: 'c30', restaurantId: '12', name: 'Yogurt Parfait', description: 'Greek yogurt, granola, fresh berries', price: 6.49, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400', category: 'Breakfast', vegetarian: true },
];

const menuBlueprints: Record<string, Array<Omit<MenuItem, 'id' | 'restaurantId'>>> = {
  Italian: [
    { name: 'Burrata Pomodoro', description: 'Creamy burrata, heirloom tomato, basil oil, sea salt', price: 12.5, image: 'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=900&h=700&fit=crop&auto=format&q=82', category: 'Antipasti', vegetarian: true, popular: true },
    { name: 'Tagliatelle al Ragù', description: 'Hand-cut pasta with slow-braised beef and parmesan', price: 19.5, image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?w=900&h=700&fit=crop&auto=format&q=82', category: 'Pasta', popular: true },
    { name: 'Wild Mushroom Ravioli', description: 'Brown butter, sage, roasted mushroom, pecorino', price: 18.5, image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=900&h=700&fit=crop&auto=format&q=82', category: 'Pasta', vegetarian: true },
    { name: 'Tiramisu Classico', description: 'Espresso-soaked ladyfingers and mascarpone cream', price: 7.5, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=900&h=700&fit=crop&auto=format&q=82', category: 'Dolci', vegetarian: true }
  ],
  Mexican: [
    { name: 'Birria Tacos', description: 'Slow-braised beef, Oaxaca cheese, onion, consommé', price: 14.5, image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=900&h=700&fit=crop&auto=format&q=82', category: 'Tacos', popular: true },
    { name: 'Charred Corn Esquites', description: 'Fire-roasted corn, lime crema, cotija, chilli', price: 7.5, image: 'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=900&h=700&fit=crop&auto=format&q=82', category: 'Small Plates', vegetarian: true },
    { name: 'Pollo Asado Bowl', description: 'Citrus chicken, rice, black beans, pico, avocado', price: 13.9, image: 'https://images.unsplash.com/photo-1700625916627-16ad4fb0553c?w=900&h=700&fit=crop&auto=format&q=82', category: 'Bowls', popular: true },
    { name: 'Churros & Cacao', description: 'Cinnamon sugar churros with dark chocolate sauce', price: 6.9, image: 'https://images.unsplash.com/photo-1624371414361-e670edf4898d?w=900&h=700&fit=crop&auto=format&q=82', category: 'Desserts', vegetarian: true }
  ],
  Chinese: [
    { name: 'Crispy Chilli Dumplings', description: 'Hand-folded dumplings, black vinegar, chilli crisp', price: 10.5, image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=900&h=700&fit=crop&auto=format&q=82', category: 'Dumplings', popular: true },
    { name: 'Wok-Seared Beef', description: 'Tender beef, scallion, pepper, fragrant soy glaze', price: 17.5, image: 'https://images.unsplash.com/photo-1605491380645-776c5374200d?w=900&h=700&fit=crop&auto=format&q=82', category: 'Wok', popular: true },
    { name: 'Dan Dan Noodles', description: 'Sesame-chilli sauce, pickled greens, crushed peanut', price: 13.5, image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=900&h=700&fit=crop&auto=format&q=82', category: 'Noodles', spicy: true },
    { name: 'Garlic Bok Choy', description: 'Market greens, toasted garlic, light soy', price: 8.5, image: 'https://images.unsplash.com/photo-1612015560048-01e451370ee1?w=900&h=700&fit=crop&auto=format&q=82', category: 'Vegetables', vegan: true, vegetarian: true }
  ],
  Healthy: [
    { name: 'Green Goddess Bowl', description: 'Avocado, quinoa, cucumber, herbs, tahini', price: 13.5, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&h=700&fit=crop&auto=format&q=82', category: 'Signature Bowls', vegan: true, vegetarian: true, popular: true },
    { name: 'Miso Salmon Bowl', description: 'Roasted salmon, brown rice, edamame, sesame greens', price: 16.5, image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=900&h=700&fit=crop&auto=format&q=82', category: 'Protein Bowls', popular: true },
    { name: 'Roasted Harvest Salad', description: 'Sweet potato, kale, feta, seeds, maple vinaigrette', price: 12.5, image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=900&h=700&fit=crop&auto=format&q=82', category: 'Salads', vegetarian: true },
    { name: 'Berry Protein Smoothie', description: 'Berries, banana, almond butter, plant protein', price: 7.5, image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=900&h=700&fit=crop&auto=format&q=82', category: 'Drinks', vegan: true, vegetarian: true }
  ],
  Desserts: [
    { name: 'Basque Cheesecake', description: 'Caramelized top, vanilla cream, berry compote', price: 8.5, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900&h=700&fit=crop&auto=format&q=82', category: 'Cakes', vegetarian: true, popular: true },
    { name: 'Pistachio Choux', description: 'Crisp choux pastry with pistachio diplomat cream', price: 6.5, image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=900&h=700&fit=crop&auto=format&q=82', category: 'Patisserie', vegetarian: true },
    { name: 'Salted Caramel Tart', description: 'Dark chocolate shell, caramel, flaky sea salt', price: 7.5, image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=900&h=700&fit=crop&auto=format&q=82', category: 'Tarts', vegetarian: true, popular: true },
    { name: 'Strawberry Cloud', description: 'Vanilla sponge, fresh strawberry, whipped mascarpone', price: 8, image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=900&h=700&fit=crop&auto=format&q=82', category: 'Cakes', vegetarian: true }
  ],
  Indian: [
    { name: 'Butter Chicken', description: 'Tandoori chicken, tomato, fenugreek, cultured butter', price: 17.5, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=900&h=700&fit=crop&auto=format&q=82', category: 'Curries', popular: true },
    { name: 'Paneer Tikka', description: 'Charred paneer, pepper, onion, mint chutney', price: 14.5, image: 'https://images.unsplash.com/photo-1542263287-f0bd3078f3fb?w=900&h=700&fit=crop&auto=format&q=82', category: 'Tandoor', vegetarian: true },
    { name: 'Lamb Rogan Josh', description: 'Slow-cooked lamb, Kashmiri chilli, aromatic spices', price: 19, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=900&h=700&fit=crop&auto=format&q=82', category: 'Curries', spicy: true, popular: true },
    { name: 'Garlic Naan', description: 'Tandoor-baked flatbread, garlic ghee, cilantro', price: 4.5, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900&h=700&fit=crop&auto=format&q=82', category: 'Breads', vegetarian: true }
  ],
  Thai: [
    { name: 'Pad Thai', description: 'Rice noodles, tamarind, egg, peanut, lime', price: 14.5, image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=900&h=700&fit=crop&auto=format&q=82', category: 'Noodles', popular: true },
    { name: 'Green Curry', description: 'Coconut curry, Thai basil, bamboo shoot, jasmine rice', price: 16.5, image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=900&h=700&fit=crop&auto=format&q=82', category: 'Curries', spicy: true, popular: true },
    { name: 'Crispy Papaya Salad', description: 'Green papaya, long bean, peanut, chilli-lime dressing', price: 11.5, image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=900&h=700&fit=crop&auto=format&q=82', category: 'Salads', spicy: true },
    { name: 'Mango Sticky Rice', description: 'Coconut sticky rice, ripe mango, sesame', price: 7.5, image: 'https://images.unsplash.com/photo-1711161988375-da7eff032e45?w=900&h=700&fit=crop&auto=format&q=82', category: 'Desserts', vegan: true, vegetarian: true }
  ],
  Steakhouse: [
    { name: 'Charred Ribeye', description: '12oz ribeye, peppercorn jus, roasted garlic', price: 34, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=900&h=700&fit=crop&auto=format&q=82', category: 'Steaks', popular: true },
    { name: 'Filet Mignon', description: '8oz center cut, red wine jus, herb butter', price: 38, image: 'https://images.unsplash.com/photo-1428259067396-2d6bd3827878?w=900&h=700&fit=crop&auto=format&q=82', category: 'Steaks', popular: true },
    { name: 'Truffle Mash', description: 'Yukon potato, cultured butter, black truffle', price: 9, image: 'https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=900&h=700&fit=crop&auto=format&q=82', category: 'Sides', vegetarian: true },
    { name: 'Ember-Roasted Broccolini', description: 'Charred lemon, parmesan, toasted almond', price: 10, image: 'https://images.unsplash.com/photo-1612015560048-01e451370ee1?w=900&h=700&fit=crop&auto=format&q=82', category: 'Sides', vegetarian: true }
  ]
};

const expandedMenuItems = restaurants
  .filter((restaurant) => Number(restaurant.id) >= 13)
  .flatMap((restaurant) =>
    (menuBlueprints[restaurant.category] ?? [])
      .filter((item) => item.name !== 'Mango Sticky Rice')
      .map((item, index) => ({
        ...item,
        id: `r${restaurant.id}-${index + 1}`,
        restaurantId: restaurant.id,
        prepTime: restaurant.deliveryTime
      }))
  );

export const menuItems: MenuItem[] = [...baseMenuItems, ...expandedMenuItems];

export const sampleOrders: Order[] = [
  {
    id: 'ord1',
    restaurantName: 'Pizza Paradise',
    items: [
      { name: 'Margherita Pizza', quantity: 1, price: 12.99 },
      { name: 'Garlic Bread', quantity: 1, price: 5.99 }
    ],
    total: 21.97,
    status: 'delivered',
    date: '2026-05-20',
    address: '123 Main St, Apt 4B'
  },
  {
    id: 'ord2',
    restaurantName: 'Burger House',
    items: [
      { name: 'Double Bacon Burger', quantity: 2, price: 29.98 },
      { name: 'Bacon Cheese Fries', quantity: 1, price: 7.99 }
    ],
    total: 39.96,
    status: 'delivering',
    date: '2026-05-26',
    address: '123 Main St, Apt 4B'
  },
  {
    id: 'ord3',
    restaurantName: 'Sushi Master',
    items: [
      { name: 'Rainbow Roll', quantity: 1, price: 15.99 },
      { name: 'Salmon Sashimi', quantity: 1, price: 12.99 }
    ],
    total: 32.97,
    status: 'preparing',
    date: '2026-05-26',
    address: '123 Main St, Apt 4B'
  }
];

export const deliveryOrders: DeliveryOrder[] = [
  {
    id: 'del1',
    restaurantName: 'Pizza Paradise',
    customerName: 'John Smith',
    address: '456 Oak Avenue, Apt 2C',
    total: 28.50,
    status: 'assigned',
    orderTime: '14:30'
  },
  {
    id: 'del2',
    restaurantName: 'Burger House',
    customerName: 'Sarah Johnson',
    address: '789 Elm Street, House 12',
    total: 39.96,
    status: 'picked_up',
    orderTime: '14:45'
  },
  {
    id: 'del3',
    restaurantName: 'Sushi Master',
    customerName: 'Mike Chen',
    address: '321 Pine Road, Unit 5A',
    total: 32.97,
    status: 'in_transit',
    orderTime: '15:00'
  }
];
