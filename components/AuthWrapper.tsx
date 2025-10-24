import { router } from 'expo-router';
import React, { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useAuth } from '../contexts/AuthContext';

interface AuthWrapperProps {
  children: React.ReactNode;
}

export default function AuthWrapper({ children }: AuthWrapperProps) {
  const { user, loading } = useAuth();

  useEffect(() => {
    console.log('AuthWrapper - user:', user ? 'exists' : 'null', 'loading:', loading);
    if (!loading && !user) {
      console.log('AuthWrapper - redirecting to login');
      // Add a small delay to prevent redirect loops
      setTimeout(() => {
        router.replace('/login');
      }, 100);
    }
  }, [user, loading]);

  if (loading) {
    console.log('AuthWrapper - showing loading');
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FF6B35" />
      </View>
    );
  }

  if (!user) {
    console.log('AuthWrapper - no user, returning null');
    return null;
  }

  console.log('AuthWrapper - rendering children');
  return <>{children}</>;
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FF6B35',
  },
});

