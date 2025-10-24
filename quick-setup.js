// Quick Setup Script - Add Sample Products
// Run this with: node quick-setup.js

const { initializeApp } = require('firebase/app');
const { getAuth, signInWithEmailAndPassword } = require('firebase/auth');
const { getFirestore, collection, addDoc, getDocs, serverTimestamp } = require('firebase/firestore');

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
    description: "The Nike Air Max 270 delivers visible cushioning under every step.",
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
    description: "Elegant leather heels perfect for any occasion.",
    images: [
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
    description: "Rugged and durable boots made for adventure.",
    images: [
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
    description: "Comfortable and stylish sandals perfect for summer.",
    images: [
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
    name: "iPhone 15 Pro",
    brand: "Apple",
    category: "electronics",
    subcategory: "phones",
    price: 999,
    originalPrice: 1099,
    description: "The latest iPhone with advanced camera system and A17 Pro chip.",
    images: [
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500"
    ],
    sizes: ["128GB", "256GB", "512GB", "1TB"],
    colors: ["Natural Titanium", "Blue Titanium", "White Titanium", "Black Titanium"],
    rating: 4.8,
    reviewCount: 342,
    inStock: true,
    featured: true,
  },
  {
    name: "Wireless Headphones",
    brand: "Sony",
    category: "electronics",
    subcategory: "audio",
    price: 199,
    originalPrice: 249,
    description: "High-quality wireless headphones with noise cancellation.",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    ],
    sizes: [],
    colors: ["Black", "White", "Blue"],
    rating: 4.6,
    reviewCount: 189,
    inStock: true,
    featured: false,
  }
];

const quickSetup = async () => {
  try {
    console.log('🚀 Quick setup - Adding sample products...');

    // Sign in as admin
    await signInWithEmailAndPassword(auth, 'admin@shopease.com', 'admin123');
    console.log('✅ Signed in as admin');

    // Check existing products
    const productsSnapshot = await getDocs(collection(db, 'products'));
    console.log(`📊 Found ${productsSnapshot.size} existing products`);
    
    if (productsSnapshot.size === 0) {
      console.log('📝 No products found, adding sample products...');
      
      // Add sample products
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
    } else {
      console.log('ℹ️  Products already exist, skipping addition');
    }

    console.log('\n📱 Your app is ready!');
    console.log('Login credentials:');
    console.log('Admin: admin@shopease.com / admin123');
    console.log('User: testuser@shopease.com / test123');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Setup failed:', error.message);
    if (error.message.includes('permission')) {
      console.log('💡 Note: Firestore rules may need to be deployed to Firebase Console');
    }
    process.exit(1);
  }
};

quickSetup();
