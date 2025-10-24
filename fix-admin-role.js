// Fix Admin Role Script
// Run this with: node fix-admin-role.js

const { initializeApp } = require('firebase/app');
const { getAuth, signInWithEmailAndPassword, signOut } = require('firebase/auth');
const { getFirestore, doc, getDoc, setDoc, updateDoc, serverTimestamp } = require('firebase/firestore');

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

const fixAdminRole = async () => {
  try {
    const adminEmail = 'admin@shopease.com';
    const adminPassword = 'admin123';

    console.log('🔧 Fixing admin role...');
    console.log('Email:', adminEmail);

    // Sign in as admin
    const userCredential = await signInWithEmailAndPassword(auth, adminEmail, adminPassword);
    const adminUser = userCredential.user;
    
    console.log('✅ Signed in as admin user!');
    console.log('User ID:', adminUser.uid);

    // Check if user document exists in Firestore
    const userDocRef = doc(db, 'users', adminUser.uid);
    const userDoc = await getDoc(userDocRef);

    if (userDoc.exists()) {
      const userData = userDoc.data();
      console.log('📄 Current user data:', userData);
      
      if (userData.role === 'admin') {
        console.log('✅ User already has admin role!');
      } else {
        console.log('🔧 Updating user role to admin...');
        await updateDoc(userDocRef, {
          role: 'admin',
          displayName: 'Admin',
          updatedAt: serverTimestamp()
        });
        console.log('✅ User role updated to admin!');
      }
    } else {
      console.log('📄 Creating new admin user document...');
      const adminUserData = {
        id: adminUser.uid,
        email: adminUser.email,
        displayName: 'Admin',
        preferences: {
          favoriteCategories: [],
          size: '',
          style: []
        },
        role: 'admin',
        isActive: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };

      await setDoc(userDocRef, adminUserData);
      console.log('✅ Admin user document created!');
    }
    
    // Sign out
    await signOut(auth);
    console.log('✅ Signed out successfully');
    console.log('');
    console.log('🎉 Admin role fixed! You can now login with:');
    console.log('Email: admin@shopease.com');
    console.log('Password: admin123');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error fixing admin role:', error.message);
    
    if (error.code === 'auth/user-not-found') {
      console.log('❌ Admin account does not exist. Please create it first.');
    } else if (error.code === 'auth/wrong-password') {
      console.log('❌ Wrong password for admin account.');
    } else if (error.code === 'auth/invalid-email') {
      console.log('❌ Invalid email format');
    }
    
    process.exit(1);
  }
};

fixAdminRole();
