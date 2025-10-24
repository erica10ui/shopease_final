import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { collection, getDocs, limit, onSnapshot, orderBy, query } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    Image,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import AuthWrapper from '../../components/AuthWrapper';
import ProductModal from '../../components/ProductModal';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import { db } from '../../firebaseConfig';
import { Product } from '../../types';

// Mock products for when Firestore is not accessible
const mockProducts: Product[] = [
  {
    id: 'mock-1',
    name: 'Nike Air Max 270',
    brand: 'Nike',
    category: 'shoes',
    subcategory: 'sneakers',
    price: 150,
    originalPrice: 180,
    description: 'The Nike Air Max 270 delivers visible cushioning under every step.',
    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500'],
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: ['Black', 'White', 'Blue', 'Red'],
    rating: 4.5,
    reviewCount: 128,
    inStock: true,
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'mock-electronics-1',
    name: 'iPhone 15 Pro',
    brand: 'Apple',
    category: 'electronics',
    price: 999,
    originalPrice: 1099,
    description: 'The most advanced iPhone with titanium design and A17 Pro chip.',
    images: ['https://images.unsplash.com/photo-1592899677977-9d26b9d4b4b7?w=500'],
    colors: ['Natural Titanium', 'Blue Titanium', 'White Titanium', 'Black Titanium'],
    rating: 4.8,
    reviewCount: 256,
    inStock: true,
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'mock-clothing-1',
    name: 'Classic Denim Jacket',
    brand: 'Levi\'s',
    category: 'clothing',
    price: 89,
    originalPrice: 120,
    description: 'Timeless denim jacket made from premium cotton denim.',
    images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Blue', 'Black', 'White'],
    rating: 4.3,
    reviewCount: 89,
    inStock: true,
    featured: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'mock-2',
    name: 'Classic Leather Heels',
    brand: 'Steve Madden',
    category: 'shoes',
    subcategory: 'heels',
    price: 89,
    originalPrice: 120,
    description: 'Elegant leather heels perfect for any occasion.',
    images: ['https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500'],
    sizes: ['6', '7', '8', '9', '10'],
    colors: ['Black', 'Nude', 'Red'],
    rating: 4.3,
    reviewCount: 95,
    inStock: true,
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'mock-3',
    name: 'Timberland Boots',
    brand: 'Timberland',
    category: 'shoes',
    subcategory: 'boots',
    price: 200,
    originalPrice: 250,
    description: 'Rugged and durable boots made for adventure.',
    images: ['https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=500'],
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: ['Brown', 'Black', 'Tan'],
    rating: 4.7,
    reviewCount: 203,
    inStock: true,
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'mock-4',
    name: 'Adidas Ultraboost 22',
    brand: 'Adidas',
    category: 'shoes',
    subcategory: 'sneakers',
    price: 180,
    originalPrice: 220,
    description: 'Premium running shoes with responsive cushioning.',
    images: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500'],
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: ['White', 'Black', 'Blue'],
    rating: 4.6,
    reviewCount: 156,
    inStock: true,
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'mock-5',
    name: 'Summer Sandals',
    brand: 'Birkenstock',
    category: 'shoes',
    subcategory: 'sandals',
    price: 75,
    originalPrice: 95,
    description: 'Comfortable and stylish sandals perfect for summer.',
    images: ['https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500'],
    sizes: ['6', '7', '8', '9', '10', '11'],
    colors: ['Brown', 'Black', 'White'],
    rating: 4.4,
    reviewCount: 89,
    inStock: true,
    featured: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'mock-6',
    name: 'Converse Chuck Taylor',
    brand: 'Converse',
    category: 'shoes',
    subcategory: 'sneakers',
    price: 65,
    originalPrice: 80,
    description: 'Classic canvas sneakers that never go out of style.',
    images: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500'],
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    colors: ['White', 'Black', 'Red', 'Blue'],
    rating: 4.2,
    reviewCount: 234,
    inStock: true,
    featured: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'mock-7',
    name: 'iPhone 15 Pro',
    brand: 'Apple',
    category: 'electronics',
    subcategory: 'phones',
    price: 999,
    originalPrice: 1099,
    description: 'The latest iPhone with advanced camera system.',
    images: ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500'],
    sizes: ['128GB', '256GB', '512GB'],
    colors: ['Natural Titanium', 'Blue Titanium', 'White Titanium'],
    rating: 4.8,
    reviewCount: 342,
    inStock: true,
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'mock-8',
    name: 'Wireless Headphones',
    brand: 'Sony',
    category: 'electronics',
    subcategory: 'audio',
    price: 199,
    originalPrice: 249,
    description: 'High-quality wireless headphones with noise cancellation.',
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'],
    sizes: [],
    colors: ['Black', 'White', 'Blue'],
    rating: 4.6,
    reviewCount: 189,
    inStock: true,
    featured: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  }
];

export default function HomeScreen() {
  const [products, setProducts] = useState<Product[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [useMockData, setUseMockData] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const { user } = useAuth();
  const { cartCount, refreshCart } = useCart();

  const categories = [
    { id: 'all', name: 'All', icon: '🛍️' },
    { id: 'electronics', name: 'Electronics', icon: '📱' },
    { id: 'clothing', name: 'Clothing', icon: '👕' },
    { id: 'shoes', name: 'Shoes', icon: '👟' },
    { id: 'accessories', name: 'Accessories', icon: '👜' },
    { id: 'home', name: 'Home', icon: '🏠' },
    { id: 'sports', name: 'Sports', icon: '⚽' },
    { id: 'beauty', name: 'Beauty', icon: '💄' },
    { id: 'books', name: 'Books', icon: '📚' },
  ];

  const loadProducts = async () => {
    try {
      console.log('Loading products...');
      const productsRef = collection(db, 'products');
      const q = query(productsRef, orderBy('createdAt', 'desc'), limit(20));
      const querySnapshot = await getDocs(q);
      
      console.log('Products query result:', querySnapshot.docs.length, 'products');
      const productsData = querySnapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          name: data.name || 'Unknown Product',
          brand: data.brand || 'Unknown Brand',
          category: data.category || 'shoes',
          subcategory: data.subcategory || '',
          price: data.price || 0,
          originalPrice: data.originalPrice || 0,
          description: data.description || 'No description available',
          images: data.images || [],
          sizes: data.sizes || [],
          colors: data.colors || [],
          rating: data.rating || 0,
          reviewCount: data.reviewCount || 0,
          inStock: data.inStock !== undefined ? data.inStock : true,
          featured: data.featured || false,
          createdAt: data.createdAt?.toDate() || new Date(),
          updatedAt: data.updatedAt?.toDate() || new Date(),
        } as Product;
      });
      setProducts(productsData);
      console.log('Products loaded successfully:', productsData.length);
    } catch (error) {
      console.error('Error loading products:', error);
      // Use mock data when Firestore fails
      console.log('Using mock data due to Firestore error');
      setProducts(mockProducts);
      setUseMockData(true);
    }
  };

  // Real-time listener for products
  useEffect(() => {
    console.log('Setting up products listener...');
    
    try {
      const productsRef = collection(db, 'products');
      const q = query(productsRef, orderBy('createdAt', 'desc'), limit(20));

      const unsubscribe = onSnapshot(q, (querySnapshot) => {
        try {
          console.log('Products snapshot received:', querySnapshot.docs.length, 'products');
          const productsData = querySnapshot.docs.map(doc => {
            const data = doc.data();
            return {
              id: doc.id,
              name: data.name || 'Unknown Product',
              brand: data.brand || 'Unknown Brand',
              category: data.category || 'shoes',
              subcategory: data.subcategory || '',
              price: data.price || 0,
              originalPrice: data.originalPrice || 0,
              description: data.description || 'No description available',
              images: data.images || [],
              sizes: data.sizes || [],
              colors: data.colors || [],
              rating: data.rating || 0,
              reviewCount: data.reviewCount || 0,
              inStock: data.inStock !== undefined ? data.inStock : true,
              featured: data.featured || false,
              createdAt: data.createdAt?.toDate() || new Date(),
              updatedAt: data.updatedAt?.toDate() || new Date(),
            } as Product;
          });
          setProducts(productsData);
          console.log('Products loaded successfully:', productsData.length);
        } catch (error) {
          console.error('Error processing products snapshot:', error);
          // Use mock data on error
          console.log('Using mock data due to snapshot error');
          setProducts(mockProducts);
          setUseMockData(true);
        } finally {
          setRefreshing(false);
        }
      }, (error) => {
        console.error('Error with products listener:', error);
        // Use mock data on permission error
        console.log('Using mock data due to listener error');
        setProducts(mockProducts);
        setUseMockData(true);
        setRefreshing(false);
      });

      return () => {
        console.log('Cleaning up products listener');
        unsubscribe();
      };
    } catch (error) {
      console.error('Error setting up products listener:', error);
      // Use mock data when setup fails
      console.log('Using mock data due to setup error');
      setProducts(mockProducts);
      setUseMockData(true);
      setRefreshing(false);
    }
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.all([loadProducts(), refreshCart()]);
    setRefreshing(false);
  };

  const handleProductPress = (product: Product) => {
    setSelectedProduct(product);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedProduct(null);
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const renderProductCard = (product: Product, isFeatured: boolean = false) => (
    <TouchableOpacity
      key={product.id}
      style={[styles.productCard, isFeatured && styles.featuredProductCard]}
      onPress={() => handleProductPress(product)}
    >
      <Image source={{ uri: product.images[0] }} style={[styles.productImage, isFeatured && styles.featuredProductImage]} />
      {product.featured && (
        <View style={styles.featuredBadge}>
          <Text style={styles.featuredText}>Featured</Text>
        </View>
      )}
      <View style={styles.productInfo}>
        <Text style={styles.productBrand}>{product.brand}</Text>
        <Text style={styles.productName} numberOfLines={2}>{product.name}</Text>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>₱{product.price}</Text>
          {product.originalPrice && product.originalPrice > product.price && (
            <Text style={styles.originalPrice}>₱{product.originalPrice}</Text>
          )}
        </View>
        <View style={styles.ratingContainer}>
          <Ionicons name="star" size={12} color="#F59E0B" />
          <Text style={styles.rating}>{product.rating.toFixed(1)}</Text>
          <Text style={styles.reviewCount}>({product.reviewCount})</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <AuthWrapper>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome back!</Text>
            <Text style={styles.userName}>{user?.displayName}</Text>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.cartButton}
              onPress={() => router.push('/(tabs)/cart')}
            >
              <Ionicons name="cart" size={24} color="#FFFFFF" />
              {cartCount > 0 && (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{cartCount}</Text>
                </View>
              )}
            </TouchableOpacity>
            <TouchableOpacity style={styles.notificationButton}>
              <Ionicons name="notifications" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search for products..."
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesContainer}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryButton,
                selectedCategory === category.id && styles.selectedCategoryButton
              ]}
              onPress={() => setSelectedCategory(category.id)}
            >
              <Text style={styles.categoryIcon}>{category.icon}</Text>
              <Text style={[
                styles.categoryText,
                selectedCategory === category.id && styles.selectedCategoryText
              ]}>
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Featured Section */}
        <View style={styles.featuredSection}>
          <Text style={styles.sectionTitle}>Featured Products</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.featuredScroll}
          >
            {filteredProducts.slice(0, 5).map((product) => renderProductCard(product, true))}
          </ScrollView>
        </View>

        {/* All Products */}
        <View style={styles.allProductsSection}>
          <Text style={styles.sectionTitle}>All Products</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.allProductsScroll}
          >
            {filteredProducts.map((product) => renderProductCard(product, false))}
          </ScrollView>
        </View>
      </ScrollView>

      {/* Product Modal */}
      <ProductModal
        visible={modalVisible}
        onClose={closeModal}
        product={selectedProduct}
      />
    </AuthWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#FF6B35',
    paddingTop: 60,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  cartButton: {
    position: 'relative',
    padding: 8,
  },
  cartBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#EF4444',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  greeting: {
    fontSize: 16,
    color: '#E5E7EB',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  notificationButton: {
    padding: 8,
  },
  searchContainer: {
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
  searchInput: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  categoriesContainer: {
    paddingLeft: 20,
    marginBottom: 20,
  },
  categoryButton: {
    alignItems: 'center',
    padding: 12,
    marginRight: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    minWidth: 80,
  },
  selectedCategoryButton: {
    backgroundColor: '#FF6B35',
    borderColor: '#FF6B35',
  },
  categoryIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
  },
  selectedCategoryText: {
    color: '#FFFFFF',
  },
  featuredSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginLeft: 20,
    marginBottom: 16,
  },
  featuredScroll: {
    paddingLeft: 20,
  },
  allProductsSection: {
    flex: 1,
  },
  allProductsScroll: {
    paddingLeft: 20,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    justifyContent: 'space-between',
  },
  productCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    position: 'relative',
  },
  featuredProductCard: {
    width: 160,
    marginRight: 16,
  },
  featuredBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#FF6B35',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    zIndex: 1,
  },
  featuredText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  productImage: {
    width: '100%',
    height: 120,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    resizeMode: 'cover',
  },
  featuredProductImage: {
    height: 140,
  },
  productInfo: {
    padding: 12,
  },
  productBrand: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  productName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginVertical: 4,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF6B35',
  },
  originalPrice: {
    fontSize: 14,
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
    marginLeft: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 12,
    color: '#F59E0B',
    fontWeight: '600',
    marginLeft: 4,
  },
  reviewCount: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
  },
});
