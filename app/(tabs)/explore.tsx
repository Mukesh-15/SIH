// app/(tabs)/explore.tsx
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, StatusBar, StyleSheet, Text, View } from 'react-native';
import IconCard from '../../components/IconCard';
import ParallaxHeader from '../../components/ParallaxHeader';

const items = [
  { id: '1', title: 'My Farm', icon: 'barn' },
  { id: '2', title: 'Crops', icon: 'sprout' },
  { id: '3', title: 'Inventory', icon: 'clipboard-list' },
  { id: '4', title: 'Balance', icon: 'currency-usd' },
];

export default function Explore() {
  const router = useRouter();

  return (
    <View style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" />
      <ParallaxHeader
        title="Oakdale Ranch"
        subtitle="18°C • Cloudy"
        imageSrc={require('../../assets/farm-header.png')}
      />
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Manage your fields</Text>

        <FlatList
          data={items}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => (
            <IconCard
              title={item.title}
              icon={item.icon}
              onPress={() => {
                if (item.title === 'My Farm') router.push('/modal');
                // otherwise - navigate or open stack
              }}
            />
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingTop: 16,
    backgroundColor: '#F7F7F7',
    flex: 1,
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12 },
});
