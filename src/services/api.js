
// Mock product data
const productsData = [
  {
    id: 1,
    name: 'Premium Wireless Headphones',
    price: 299.99,
    description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300',
    category: 'Electronics',
    rating: 4.5,
  },
  {
    id: 2,
    name: 'Smart Watch Pro',
    price: 249.99,
    description: 'Fitness tracker with heart rate monitoring, GPS, and water resistance.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300',
    category: 'Electronics',
    rating: 4.3,
  },
  {
    id: 3,
    name: 'Minimalist Backpack',
    price: 79.99,
    description: 'Water-resistant laptop backpack with USB charging port.',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300',
    category: 'Fashion',
    rating: 4.7,
  },
  {
    id: 4,
    name: 'Ceramic Coffee Mug',
    price: 19.99,
    description: 'Handcrafted ceramic mug with heat-resistant design.',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=300',
    category: 'Home',
    rating: 4.2,
  },
  {
    id: 5,
    name: 'Mechanical Keyboard',
    price: 159.99,
    description: 'RGB mechanical keyboard with customizable switches.',
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=300',
    category: 'Electronics',
    rating: 4.8,
  },
  {
    id: 6,
    name: 'Yoga Mat',
    price: 39.99,
    description: 'Eco-friendly non-slip yoga mat with carrying strap.',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=300',
    category: 'Sports',
    rating: 4.4,
  },
];

// API service class
class ApiService {
  // Fetch products list (simulated API call)
  static async getProducts() {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    return productsData;
  }
  
  // Fetch single product by ID
  static async getProductById(id) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return productsData.find(product => product.id === parseInt(id));
  }
}

export default ApiService;