// app/modal.tsx
import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function FarmModal() {
  const router = useRouter();
  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity style={styles.back} onPress={() => router.back()}>
        <Text>←</Text>
      </TouchableOpacity>
      <Image
        source={require('../assets/banana.png')}
        style={styles.headerImage}
        resizeMode="cover"
      />
      <View style={styles.card}>
        <Text style={styles.title}>Pisang king farms</Text>
        <Text style={styles.desc}>
          33 acres farmland property to provide an escape from the urban lifestyle...
        </Text>

        <View style={styles.sizes}>
          <View style={styles.sizeBox}>
            <Text style={styles.sizeNum}>0.25</Text>
            <Text style={styles.sizeLabel}>Acre</Text>
          </View>
          <View style={styles.sizeBox}>
            <Text style={styles.sizeNum}>0.5</Text>
            <Text style={styles.sizeLabel}>Acre</Text>
          </View>
          <View style={styles.sizeBox}>
            <Text style={styles.sizeNum}>1</Text>
            <Text style={styles.sizeLabel}>Acre</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.tour}>
          <Text style={{ color: '#fff', fontWeight: '700' }}>Take virtual tour</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EAF6F0' },
  back: { padding: 16 },
  headerImage: { width: '100%', height: 260 },
  card: { backgroundColor: '#fff', marginTop: -36, borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20 },
  title: { fontSize: 20, fontWeight: '700' },
  desc: { color: '#666', marginTop: 8, lineHeight: 20 },
  sizes: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 16 },
  sizeBox: { backgroundColor: '#F0FFF4', padding: 12, borderRadius: 10, alignItems: 'center', flex: 1, marginHorizontal: 6 },
  sizeNum: { fontWeight: '700' },
  sizeLabel: { color: '#666', marginTop: 4 },
  tour: { backgroundColor: '#1F2937', padding: 14, borderRadius: 12, marginTop: 18, alignItems: 'center' },
});
