// components/ParallaxHeader.tsx
import React from 'react';
import { Dimensions, Image, StyleSheet, Text, View } from 'react-native';

const { width } = Dimensions.get('window');
const HEADER_HEIGHT = 240;

export default function ParallaxHeader({ title, subtitle, imageSrc }: any) {
  // For a more advanced parallax you'd wire up Animated.ScrollView scrollY.
  // For this minimal implementation we just render a decorative header.
  return (
    <View>
      <Image source={imageSrc} style={styles.image} />
      <View style={styles.overlay}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  image: { width, height: HEADER_HEIGHT },
  overlay: {
    position: 'absolute',
    left: 18,
    top: 60,
    backgroundColor: 'rgba(255,255,255,0.85)',
    padding: 12,
    borderRadius: 12,
  },
  title: { fontWeight: '700', fontSize: 16 },
  subtitle: { marginTop: 6, color: '#666' },
});
