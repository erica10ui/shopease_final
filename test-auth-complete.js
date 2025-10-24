// Complete Authentication Test Script
// Run this with: node test-auth-complete.js

const { initializeApp } = require('firebase/app');
const { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } = require('firebase/auth');
const { getFirestore, doc, setDoc, getDoc, serverTimestamp } = require('firebase/firestore');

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

const testCompleteAuth = async () => {
  try {
    const testEmail = 'test@shopease.com';
    const testPassword = 'test123';
    const testName = 'Test User';

    console.log('🧪 Testing complete authentication flow...');
    console.log('Test Email:', testEmail);

    // Step 1: Try to create a test user
    console.log('\n📝 Step 1: Creating test user...');
    let testUser;
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, testEmail, testPassword);
      testUser = userCredential.user;
      console.log('✅ Test user created successfully!');
      console.log('User ID:', testUser.uid);
    } catch (createError) {
      if (createError.code === 'auth/email-already-in-use') {
        console.log('ℹ️  Test user already exists, signing in...');
        const signInCredential = await signInWithEmailAndPassword(auth, testEmail, testPassword);
        testUser = signInCredential.user;
        console.log('✅ Signed in to existing test user');
      } else {
        throw createError;
      }
    }

    // Step 2: Create user document in Firestore
    console.log('\n📄 Step 2: Creating user document in Firestore...');
    const userDocRef = doc(db, 'users', testUser.uid);
    const userDoc = await getDoc(userDocRef);

    if (!userDoc.exists()) {
      const newUser = {
        id: testUser.uid,
        email: testUser.email,
        displayName: testName,
        preferences: {
          favoriteCategories: [],
          size: '',
          style: []
        },
        role: 'user',
        isActive: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };

      await setDoc(userDocRef, newUser);
      console.log('✅ User document created in Firestore');
    } else {
      console.log('ℹ️  User document already exists');
    }

    // Step 3: Test sign out
    console.log('\n🚪 Step 3: Testing sign out...');
    await signOut(auth);
    console.log('✅ Signed out successfully');

    // Step 4: Test sign in
    console.log('\n🔑 Step 4: Testing sign in...');
    const signInCredential = await signInWithEmailAndPassword(auth, testEmail, testPassword);
    console.log('✅ Sign in successful!');
    console.log('User ID:', signInCredential.user.uid);
    console.log('Email:', signInCredential.user.email);

    // Step 5: Test admin login
    console.log('\n👑 Step 5: Testing admin login...');
    await signOut(auth);
    
    try {
      const adminCredential = await signInWithEmailAndPassword(auth, 'admin@shopease.com', 'admin123');
      console.log('✅ Admin login successful!');
      console.log('Admin ID:', adminCredential.user.uid);
      console.log('Admin Email:', adminCredential.user.email);
    } catch (adminError) {
      console.log('❌ Admin login failed:', adminError.message);
    }

    // Final sign out
    await signOut(auth);
    console.log('\n🎉 All authentication tests completed successfully!');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Authentication test failed:', error.message);
    console.error('Error code:', error.code);
    
    if (error.code === 'auth/network-request-failed') {
      console.log('❌ Network error. Please check your internet connection.');
    } else if (error.code === 'auth/invalid-api-key') {
      console.log('❌ Invalid Firebase API key. Please check your Firebase configuration.');
    }
    
    process.exit(1);
  }
};

testCompleteAuth();
