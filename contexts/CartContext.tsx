import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDoc,
    getDocs,
    onSnapshot,
    query,
    serverTimestamp,
    Timestamp,
    updateDoc,
    where,
    writeBatch
} from 'firebase/firestore';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { db } from '../firebaseConfig';
import { CartItem, Product } from '../types';
import { useAuth } from './AuthContext';

interface CartContextType {
  cartItems: CartItem[];
  cartCount: number;
  totalPrice: number;
  loading: boolean;
  addToCart: (product: Product, size: string, color: string, quantity?: number) => Promise<void>;
  removeFromCart: (itemId: string) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  refreshCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const loadCartItems = async () => {
    if (!user) {
      setCartItems([]);
      setLoading(false);
      return;
    }
    
    try {
      console.log('Loading cart items for user:', user.id);
      const cartRef = collection(db, 'cart');
      const q = query(cartRef, where('userId', '==', user.id));
      const querySnapshot = await getDocs(q);
      
      console.log('Found cart documents:', querySnapshot.docs.length);
      
      const items = await Promise.all(
        querySnapshot.docs.map(async (cartDoc) => {
          const cartData = cartDoc.data();
          console.log('Processing cart item:', cartData.productId);
          
          try {
            const productDoc = await getDoc(doc(db, 'shoes', cartData.productId));
            
            if (!productDoc.exists()) {
              throw new Error('Product not found');
            }
            
            const product = productDoc.data() as Product;
            
            return {
              id: cartDoc.id,
              ...cartData,
              product: {
                ...product,
                createdAt: (product?.createdAt as unknown as Timestamp)?.toDate() || new Date(),
                updatedAt: (product?.updatedAt as unknown as Timestamp)?.toDate() || new Date(),
              }
            } as CartItem;
          } catch (productError) {
            console.error('Error loading product for cart item:', productError);
            // Return a basic cart item without product details
            return {
              id: cartDoc.id,
              ...cartData,
              product: {
                id: cartData.productId,
                name: 'Product',
                brand: 'Unknown',
                category: 'shoes' as const,
                price: cartData.price || 0,
                description: 'Product details unavailable',
                images: [],
                rating: 0,
                reviewCount: 0,
                inStock: true,
                featured: false,
                createdAt: new Date(),
                updatedAt: new Date(),
              }
            } as CartItem;
          }
        })
      );
      
      setCartItems(items);
    } catch (error) {
      console.error('Error loading cart:', error);
      // Don't show error to user, just set empty cart
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  };

  // Real-time listener for cart changes
  useEffect(() => {
    if (!user) {
      setCartItems([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    
    // Try to set up the real-time listener, but handle permission errors gracefully
    try {
      const cartRef = collection(db, 'cart');
      const q = query(cartRef, where('userId', '==', user.id));
      
      const unsubscribe = onSnapshot(q, async (querySnapshot) => {
        try {
          console.log('Cart snapshot received:', querySnapshot.docs.length, 'items');
          const items = await Promise.all(
            querySnapshot.docs.map(async (cartDoc) => {
              const cartData = cartDoc.data();
              console.log('Processing cart item in snapshot:', cartData.productId);
              
              try {
                const productDoc = await getDoc(doc(db, 'shoes', cartData.productId));
                
                if (!productDoc.exists()) {
                  throw new Error('Product not found');
                }
                
                const product = productDoc.data() as Product;
                
                return {
                  id: cartDoc.id,
                  ...cartData,
                  product: {
                    ...product,
                    createdAt: (product?.createdAt as unknown as Timestamp)?.toDate() || new Date(),
                    updatedAt: (product?.updatedAt as unknown as Timestamp)?.toDate() || new Date(),
                  }
                } as CartItem;
              } catch (productError) {
                console.error('Error loading product in snapshot:', productError);
                // Return a basic cart item without product details
                return {
                  id: cartDoc.id,
                  ...cartData,
                  product: {
                    id: cartData.productId,
                    name: 'Product',
                    brand: 'Unknown',
                    category: 'shoes' as const,
                    price: cartData.price || 0,
                    description: 'Product details unavailable',
                    images: [],
                    rating: 0,
                    reviewCount: 0,
                    inStock: true,
                    featured: false,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                  }
                } as CartItem;
              }
            })
          );
          
          setCartItems(items);
        } catch (error) {
          console.error('Error processing cart snapshot:', error);
          setCartItems([]);
        } finally {
          setLoading(false);
        }
      }, (error) => {
        console.error('Error with cart listener:', error);
        console.log('Cart listener failed, falling back to empty cart');
        setLoading(false);
        setCartItems([]);
      });

      return () => {
        console.log('Cleaning up cart listener');
        unsubscribe();
      };
    } catch (error) {
      console.error('Error setting up cart listener:', error);
      console.log('Cart listener setup failed, using empty cart');
      setLoading(false);
      setCartItems([]);
    }
  }, [user]);

  const addToCart = async (product: Product, size: string, color: string, quantity: number = 1) => {
    if (!user) {
      throw new Error('User must be logged in to add items to cart');
    }

    try {
      // Check if item already exists in cart
      const existingItem = cartItems.find(
        item => item.productId === product.id && item.size === size && item.color === color
      );

      if (existingItem) {
        // Update existing item quantity
        await updateQuantity(existingItem.id, existingItem.quantity + quantity);
      } else {
        // Add new item to cart
        const cartRef = collection(db, 'cart');
        const newItem = {
          userId: user.id,
          productId: product.id,
          size,
          color,
          quantity,
          price: product.price * quantity,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };

        const docRef = await addDoc(cartRef, newItem);
        
        const cartItem: CartItem = {
          id: docRef.id,
          ...newItem,
          product,
        };

        setCartItems(prev => [...prev, cartItem]);
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      throw error;
    }
  };

  const removeFromCart = async (itemId: string) => {
    try {
      await deleteDoc(doc(db, 'cart', itemId));
      setCartItems(prev => prev.filter(item => item.id !== itemId));
    } catch (error) {
      console.error('Error removing from cart:', error);
      throw error;
    }
  };

  const updateQuantity = async (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      await removeFromCart(itemId);
      return;
    }

    try {
      const itemRef = doc(db, 'cart', itemId);
      const item = cartItems.find(item => item.id === itemId);
      
      if (!item) return;

      await updateDoc(itemRef, { 
        quantity,
        price: item.product.price * quantity,
        updatedAt: serverTimestamp()
      });
      
      setCartItems(prev => 
        prev.map(item => 
          item.id === itemId 
            ? { ...item, quantity, price: item.product.price * quantity }
            : item
        )
      );
    } catch (error) {
      console.error('Error updating quantity:', error);
      throw error;
    }
  };

  const clearCart = async () => {
    if (!user) return;

    try {
      const batch = writeBatch(db);
      cartItems.forEach(item => {
        const itemRef = doc(db, 'cart', item.id);
        batch.delete(itemRef);
      });
      await batch.commit();
      
      setCartItems([]);
    } catch (error) {
      console.error('Error clearing cart:', error);
      throw error;
    }
  };

  const refreshCart = async () => {
    setLoading(true);
    await loadCartItems();
  };

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = cartItems.reduce((total, item) => total + item.price, 0);

  const value: CartContextType = {
    cartItems,
    cartCount,
    totalPrice,
    loading,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    refreshCart,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
