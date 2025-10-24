import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { collection, getDocs } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useAuth } from '../../contexts/AuthContext';
import { db } from '../../firebaseConfig';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalUsers: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);
  const { user, signOut } = useAuth();

  const loadStats = async () => {
    try {
      // Get products count from shoes collection (our main products collection)
      const shoesSnapshot = await getDocs(collection(db, 'shoes'));
      const totalProducts = shoesSnapshot.size;

      // Get users count
      const usersSnapshot = await getDocs(collection(db, 'users'));
      const totalUsers = usersSnapshot.size;

      // Get orders count from orders collection
      const ordersSnapshot = await getDocs(collection(db, 'orders'));
      const totalOrders = ordersSnapshot.size;

      // Calculate total revenue from orders
      let totalRevenue = 0;
      ordersSnapshot.forEach(doc => {
        const data = doc.data();
        totalRevenue += data.total || 0;
      });

      setStats({
        totalProducts,
        totalUsers,
        totalOrders,
        totalRevenue,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
      // Don't show alert for permission errors, just set default values
      setStats({
        totalProducts: 0,
        totalUsers: 0,
        totalOrders: 0,
        totalRevenue: 0,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut();
      router.replace('/login');
    } catch (error) {
      console.error('Sign out error:', error);
      Alert.alert('Error', 'Failed to sign out');
    }
  };

  const StatCard = ({ title, value, icon, color, isCurrency = false }: { title: string; value: number; icon: string; color: string; isCurrency?: boolean }) => (
    <View style={[styles.statCard, { borderLeftColor: color }]}>
      <View style={styles.statHeader}>
        <Ionicons name={icon as any} size={24} color={color} />
        <Text style={styles.statValue}>
          {isCurrency ? `₱${value.toFixed(2)}` : value}
        </Text>
      </View>
      <Text style={styles.statTitle}>{title}</Text>
    </View>
  );

  const MenuButton = ({ title, icon, onPress, color = '#FF6B35' }: { title: string; icon: string; onPress: () => void; color?: string }) => (
    <TouchableOpacity style={[styles.menuButton, { borderLeftColor: color }]} onPress={onPress}>
      <View style={styles.menuButtonContent}>
        <Ionicons name={icon as any} size={24} color={color} />
        <Text style={styles.menuButtonText}>{title}</Text>
        <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FF6B35" />
        <Text style={styles.loadingText}>Loading dashboard...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome, Admin!</Text>
          <Text style={styles.userName}>{user?.displayName}</Text>
        </View>
        <TouchableOpacity onPress={handleSignOut} style={styles.signOutButton}>
          <Ionicons name="log-out-outline" size={20} color="#FFFFFF" />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <Text style={styles.sectionTitle}>Dashboard Overview</Text>
          <View style={styles.statsGrid}>
            <StatCard
              title="Total Products"
              value={stats.totalProducts}
              icon="cube-outline"
              color="#FF6B35"
            />
            <StatCard
              title="Total Users"
              value={stats.totalUsers}
              icon="people-outline"
              color="#10B981"
            />
            <StatCard
              title="Total Orders"
              value={stats.totalOrders}
              icon="receipt-outline"
              color="#F59E0B"
            />
            <StatCard
              title="Total Revenue"
              value={stats.totalRevenue}
              icon="cash-outline"
              color="#EF4444"
              isCurrency={true}
            />
          </View>
        </View>

        {/* Admin Menu */}
        <View style={styles.menuContainer}>
          <Text style={styles.sectionTitle}>Admin Functions</Text>
          <View style={styles.menuList}>
            <MenuButton
              title="Manage Products"
              icon="cube-outline"
              onPress={() => router.push('/products')}
              color="#FF6B35"
            />
            <MenuButton
              title="View Orders"
              icon="receipt-outline"
              onPress={() => router.push('/orders')}
              color="#F59E0B"
            />
            <MenuButton
              title="Manage Users"
              icon="people-outline"
              onPress={() => router.push('/users')}
              color="#10B981"
            />
            <MenuButton
              title="Analytics"
              icon="analytics-outline"
              onPress={() => Alert.alert('Coming Soon', 'Analytics feature will be available soon')}
              color="#8B5CF6"
            />
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsContainer}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            <TouchableOpacity style={styles.quickActionButton} onPress={() => router.push('/products')}>
              <Ionicons name="add-circle-outline" size={32} color="#FF6B35" />
              <Text style={styles.quickActionText}>Add Product</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionButton} onPress={() => router.push('/orders')}>
              <Ionicons name="eye-outline" size={32} color="#F59E0B" />
              <Text style={styles.quickActionText}>View Orders</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionButton} onPress={() => router.push('/users')}>
              <Ionicons name="person-add-outline" size={32} color="#10B981" />
              <Text style={styles.quickActionText}>Manage Users</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionButton} onPress={() => router.push('/(tabs)')}>
              <Ionicons name="storefront-outline" size={32} color="#8B5CF6" />
              <Text style={styles.quickActionText}>View Store</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  loadingText: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#FF6B35',
    paddingTop: 60,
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
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EF4444',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  signOutText: {
    color: '#FFFFFF',
    fontWeight: '600',
    marginLeft: 8,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  statsContainer: {
    marginBottom: 32,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  statTitle: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  menuContainer: {
    marginBottom: 32,
  },
  menuList: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  menuButton: {
    borderLeftWidth: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  menuButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  menuButtonText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginLeft: 16,
  },
  quickActionsContainer: {
    marginBottom: 32,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  quickActionButton: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  quickActionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginTop: 8,
    textAlign: 'center',
  },
});
