import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

const Loader = ({ type = 'default', style }) => {
  if (type === 'card') {
    return (
      <View className={`w-64 ${style}`}>
        <SkeletonPlaceholder borderRadius={16}>
          <View style={styles.cardContainer}>
            <SkeletonPlaceholder.Item width="100%" height={192} borderRadius={12} />
            <SkeletonPlaceholder.Item marginTop={12}>
              <SkeletonPlaceholder.Item width="80%" height={20} borderRadius={4} />
              <SkeletonPlaceholder.Item marginTop={8} width="60%" height={16} borderRadius={4} />
              <SkeletonPlaceholder.Item marginTop={12} width="50%" height={24} borderRadius={4} />
            </SkeletonPlaceholder.Item>
          </View>
        </SkeletonPlaceholder>
      </View>
    );
  }

  if (type === 'list') {
    return (
      <View className={style}>
        <SkeletonPlaceholder borderRadius={12}>
          <View style={styles.listContainer}>
            <SkeletonPlaceholder.Item width={96} height={96} borderRadius={8} />
            <View style={styles.listContent}>
              <SkeletonPlaceholder.Item width="70%" height={20} borderRadius={4} />
              <SkeletonPlaceholder.Item marginTop={8} width="50%" height={16} borderRadius={4} />
              <SkeletonPlaceholder.Item marginTop={8} width="40%" height={16} borderRadius={4} />
              <SkeletonPlaceholder.Item marginTop={12} width="30%" height={24} borderRadius={4} />
            </View>
          </View>
        </SkeletonPlaceholder>
      </View>
    );
  }

  if (type === 'detail') {
    return (
      <View className={style}>
        <SkeletonPlaceholder borderRadius={16}>
          <View>
            <SkeletonPlaceholder.Item width="100%" height={320} borderRadius={0} />
            <View style={styles.detailContent}>
              <SkeletonPlaceholder.Item width="80%" height={32} borderRadius={4} />
              <SkeletonPlaceholder.Item marginTop={16} width="100%" height={120} borderRadius={8} />
              <SkeletonPlaceholder.Item marginTop={16} width="60%" height={24} borderRadius={4} />
              <SkeletonPlaceholder.Item marginTop={24} width="100%" height={200} borderRadius={8} />
            </View>
          </View>
        </SkeletonPlaceholder>
      </View>
    );
  }

  // Default spinner
  return (
    <View style={[styles.container, style]}>
      <ActivityIndicator size="large" color="#0ea5e9" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  cardContainer: {
    padding: 12,
  },
  listContainer: {
    flexDirection: 'row',
    padding: 12,
  },
  listContent: {
    flex: 1,
    marginLeft: 12,
  },
  detailContent: {
    padding: 24,
  },
});

export default Loader;

