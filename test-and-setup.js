// Test Login and Setup Sample Data
// Run this with: node test-and-setup.js

const { initializeApp } = require('firebase/app');
const { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword } = require('firebase/auth');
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
  }
];

const testAndSetup = async () => {
  try {
    console.log('🧪 Testing authentication and setting up sample data...');

    // Test 1: Admin Login
    console.log('\n👑 Testing admin login...');
    try {
      const adminCredential = await signInWithEmailAndPassword(auth, 'admin@shopease.com', 'admin123');
      console.log('✅ Admin login successful!');
      console.log('Admin ID:', adminCredential.user.uid);
      console.log('Admin Email:', adminCredential.user.email);
    } catch (adminError) {
      console.log('❌ Admin login failed:', adminError.message);
    }

    // Test 2: Check existing products
    console.log('\n📦 Checking existing products...');
    try {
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
      } else {
        console.log('ℹ️  Products already exist, skipping addition');
      }
    } catch (productsError) {
      console.log('❌ Error with products:', productsError.message);
    }

    // Test 3: Create test user
    console.log('\n👤 Testing user creation...');
    try {
      const testEmail = 'testuser@shopease.com';
      const testPassword = 'test123';
      
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, testEmail, testPassword);
        console.log('✅ Test user created successfully!');
        console.log('User ID:', userCredential.user.uid);
      } catch (createError) {
        if (createError.code === 'auth/email-already-in-use') {
          console.log('ℹ️  Test user already exists');
        } else {
          throw createError;
        }
      }
    } catch (userError) {
      console.log('❌ Error with user creation:', userError.message);
    }

    console.log('\n🎉 Setup completed successfully!');
    console.log('You can now test the app with:');
    console.log('Admin: admin@shopease.com / admin123');
    console.log('User: testuser@shopease.com / test123');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Setup failed:', error.message);
    process.exit(1);
  }
};

testAndSetup();
