// Add Sample Products Script
// Run this with: node add-sample-products.js

const { initializeApp } = require('firebase/app');
const { getAuth, signInWithEmailAndPassword } = require('firebase/auth');
const { getFirestore, collection, addDoc, serverTimestamp } = require('firebase/firestore');

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCwTawYwGD19WsOzjG2zt8E-KlmhIV6O7s",
  authDomain: "gelcastore.firebaseapp.com",
  projectId: "gelcastore",
  storageBucket: "gelcastore.appspot.com",
  messagingSenderId: "556257405254",
  appId: "1:556257405254:web:c19f2dacba14241a251d47"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const sampleProducts = [
  {
    name: "Nike Air Max 270",
    brand: "Nike",
    category: "shoes",
    subcategory: "sneakers",
    price: 150,
    originalPrice: 180,
    description: "The Nike Air Max 270 delivers visible cushioning under every step. The design draws inspiration from Air Max icons, showcasing Nike's greatest innovation with its large window and fresh array of colors.",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500"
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
    category: "shoes",
    subcategory: "heels",
    price: 89,
    originalPrice: 120,
    description: "Elegant leather heels perfect for any occasion. Features a comfortable 3-inch heel and premium leather construction.",
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500",
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500"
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
    category: "shoes",
    subcategory: "boots",
    price: 200,
    originalPrice: 250,
    description: "Rugged and durable boots made for adventure. Waterproof leather construction with premium comfort technology.",
    images: [
      "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=500",
      "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=500"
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
    category: "shoes",
    subcategory: "sandals",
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
  }
];

const addSampleProducts = async () => {
  try {
    console.log('🛍️ Adding sample products to database...');

    // Sign in as admin to add products
    await signInWithEmailAndPassword(auth, 'admin@shopease.com', 'admin123');
    console.log('✅ Signed in as admin');

    // Add each product to the products collection
    for (const product of sampleProducts) {
      const productData = {
        ...product,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };

      const docRef = await addDoc(collection(db, 'products'), productData);
      console.log(`✅ Added product: ${product.name} (ID: ${docRef.id})`);
    }

    console.log('🎉 All sample products added successfully!');
    console.log('You can now see products in the shoes category.');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error adding sample products:', error.message);
    process.exit(1);
  }
};

addSampleProducts();
