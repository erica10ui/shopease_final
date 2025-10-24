import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebaseConfig';
import { Shoe } from '../types';

export const sampleShoes: Omit<Shoe, 'id' | 'createdAt' | 'updatedAt'>[] = [
  {
    name: "Air Max 270",
    brand: "Nike",
    category: "sneakers",
    price: 150,
    originalPrice: 180,
    description: "The Nike Air Max 270 delivers visible cushioning under every step. The design draws inspiration from Air Max icons, showcasing Nike's greatest innovation with its large window and fresh array of colors.",
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500'
    ],
    sizes: ["7", "8", "9", "10", "11", "12"],
    colors: ["Black", "White", "Blue", "Red"],
    rating: 4.5,
    reviewCount: 128,
    inStock: true,
    featured: true,
  },
  {
    name: "Classic Leather Heels",
    brand: "Steve Madden",
    category: "heels",
    price: 89,
    originalPrice: 120,
    description: "Elegant leather heels perfect for any occasion. Features a comfortable 3-inch heel and premium leather construction.",
    images: [
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500'
    ],
    sizes: ["6", "7", "8", "9", "10"],
    colors: ["Black", "Nude", "Red"],
    rating: 4.3,
    reviewCount: 95,
    inStock: true,
    featured: true,
  },
  {
    name: "Timberland Boots",
    brand: "Timberland",
    category: "boots",
    price: 200,
    originalPrice: 250,
    description: "Rugged and durable boots made for adventure. Waterproof leather construction with premium comfort technology.",
    images: [
      'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=500',
      'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=500'
    ],
    sizes: ["7", "8", "9", "10", "11", "12"],
    colors: ["Brown", "Black", "Tan"],
    rating: 4.7,
    reviewCount: 203,
    inStock: true,
    featured: false,
  },
  {
    name: "Summer Sandals",
    brand: "Birkenstock",
    category: "sandals",
    price: 75,
    originalPrice: 95,
    description: "Comfortable and stylish sandals perfect for summer. Features contoured footbed for all-day comfort.",
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500",
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500"
    ],
    sizes: ["6", "7", "8", "9", "10", "11"],
    colors: ["Brown", "Black", "White"],
    rating: 4.4,
    reviewCount: 156,
    inStock: true,
    featured: true,
  },
  {
    name: "Retro Sneakers",
    brand: "Adidas",
    category: "sneakers",
    price: 120,
    originalPrice: 150,
    description: "Classic retro design with modern comfort. Perfect for casual wear and light athletic activities.",
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    ],
    sizes: ["7", "8", "9", "10", "11", "12"],
    colors: ["White", "Black", "Blue", "Green"],
    rating: 4.2,
    reviewCount: 87,
    inStock: true,
    featured: false,
  },
  {
    name: "Stiletto Heels",
    brand: "Jimmy Choo",
    category: "heels",
    price: 450,
    originalPrice: 500,
    description: "Luxury stiletto heels with premium materials and exquisite craftsmanship. Perfect for special occasions.",
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500",
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500"
    ],
    sizes: ["6", "7", "8", "9", "10"],
    colors: ["Black", "Red", "Gold"],
    rating: 4.8,
    reviewCount: 45,
    inStock: true,
    featured: true,
  },
  {
    name: "Hiking Boots",
    brand: "Merrell",
    category: "boots",
    price: 180,
    originalPrice: 220,
    description: "Professional hiking boots designed for outdoor adventures. Waterproof and breathable with excellent traction.",
    images: [
      "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=500",
      "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=500"
    ],
    sizes: ["7", "8", "9", "10", "11", "12"],
    colors: ["Brown", "Black", "Green"],
    rating: 4.6,
    reviewCount: 134,
    inStock: true,
    featured: false,
  },
  {
    name: "Flip Flops",
    brand: "Havaianas",
    category: "sandals",
    price: 25,
    originalPrice: 30,
    description: "Classic flip flops perfect for beach and pool. Made from high-quality rubber with comfortable footbed.",
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500",
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500"
    ],
    sizes: ["6", "7", "8", "9", "10", "11"],
    colors: ["Blue", "Green", "Yellow", "Pink", "Black"],
    rating: 4.1,
    reviewCount: 298,
    inStock: true,
    featured: false,
  }
];

export const seedDatabase = async () => {
  try {
    console.log('Starting to seed database...');
    
    for (const shoe of sampleShoes) {
      await addDoc(collection(db, 'shoes'), {
        ...shoe,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    
    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

