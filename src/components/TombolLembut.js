// src/components/TombolLembut.js — tombol yang mengecil halus saat ditekan, bisa bergetar
import { useState } from 'react';
import { Animated, Pressable } from 'react-native';

const TekanAnimasi = Animated.createAnimatedComponent(Pressable);

export default function TombolLembut({ children, style, onPress, getar, disabled }) {
  const [skala] = useState(() => new Animated.Value(1));   // ukuran tombol
  const [geser] = useState(() => new Animated.Value(0));   // posisi kiri-kanan

  // memantulkan ukuran tombol ke nilai tertentu
  const pantul = (nilai) =>
    Animated.spring(skala, { toValue: nilai, useNativeDriver: true }).start();

  const tekan = () => {
    if (getar) {
      // getaran: geser cepat bergantian lalu kembali ke tengah
      Animated.sequence(
        [-8, 8, -6, 6, -3, 0].map((x) =>
          Animated.timing(geser, { toValue: x, duration: 45, useNativeDriver: true })
        )
      ).start();
    }
    onPress?.();
  };

  return (
    <TekanAnimasi
      disabled={disabled}
      onPress={tekan}
      onPressIn={() => pantul(0.93)}
      onPressOut={() => pantul(1)}
      style={[style, { transform: [{ translateX: geser }, { scale: skala }] }]}
    >
      {children}
    </TekanAnimasi>
  );
}