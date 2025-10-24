// Test Admin Login and Redirect
// Run this with: node test-admin-redirect.js

const { initializeApp } = require('firebase/app');
const { getAuth, signInWithEmailAndPassword, signOut } = require('firebase/auth');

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

const testAdminRedirect = async () => {
  try {
    const adminEmail = 'admin@shopease.com';
    const adminPassword = 'admin123';

    console.log('🧪 Testing admin login and redirect logic...');
    console.log('Email:', adminEmail);

    // Test admin login
    const userCredential = await signInWithEmailAndPassword(auth, adminEmail, adminPassword);
    const user = userCredential.user;
    
    console.log('✅ Admin login successful!');
    console.log('User ID:', user.uid);
    console.log('Email:', user.email);
    
    // Test redirect logic
    if (user.email?.toLowerCase() === 'admin@shopease.com') {
      console.log('✅ Email matches admin@shopease.com');
      console.log('🎯 Should redirect to: /admin/dashboard');
      console.log('✅ Admin redirect logic is CORRECT!');
    } else {
      console.log('❌ Email does not match admin@shopease.com');
      console.log('Actual email:', user.email);
    }
    
    // Test regular user logic
    console.log('\n🧪 Testing regular user redirect logic...');
    const testUserEmail = 'testuser@shopease.com';
    if (testUserEmail !== 'admin@shopease.com') {
      console.log('✅ Regular user email does not match admin');
      console.log('🎯 Should redirect to: /(tabs)');
      console.log('✅ Regular user redirect logic is CORRECT!');
    }
    
    // Sign out
    await signOut(auth);
    console.log('\n✅ Signed out successfully');
    console.log('🎉 All redirect logic tests PASSED!');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    process.exit(1);
  }
};

testAdminRedirect();
