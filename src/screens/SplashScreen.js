// src/screens/SplashScreen.js — logo beo muncul "melompat"
import { useEffect, useState } from 'react';
import { Animated, Platform, StyleSheet, Text, View } from 'react-native';
import TombolLembut from '../components/TombolLembut';
import { bunyiPembuka } from '../suara';

export default function SplashScreen({ onSelesai }) {
  // nilai animasi: ukuran dimulai kecil, logo dimulai transparan
  const [skala] = useState(() => new Animated.Value(0.3));
  const [muat] = useState(() => new Animated.Value(0)); // isi bilah loading
  const [opasitas] = useState(() => new Animated.Value(0));

  // browser melarang suara otomatis, jadi di web perlu tombol Mulai
  const diWeb = Platform.OS === 'web';
  const [siap, setSiap] = useState(false); // true setelah loading penuh

  const mulai = () => {
    bunyiPembuka();
    onSelesai();
  };

  useEffect(() => {
    // jalankan dua animasi bersamaan: membesar (memantul) dan memudar masuk
    Animated.parallel([
      Animated.spring(skala, { toValue: 1, friction: 4, useNativeDriver: true }),
      Animated.timing(opasitas, { toValue: 1, duration: 600, useNativeDriver: true }),
    ]).start();

    // bilah loading terisi selama 2,5 detik
    Animated.timing(muat, { toValue: 1, duration: 2500, useNativeDriver: false }).start();

    // pindah ke beranda setelah 2,5 detik
    // di Android suara langsung diputar saat aplikasi dibuka
    if (!diWeb) bunyiPembuka();
    const timer = setTimeout(() => (diWeb ? setSiap(true) : onSelesai()), 2500);
    return () => clearTimeout(timer); // bersihkan timer
  }, []); // [] = hanya dijalankan sekali

  return (
    <View style={styles.layar}>
      <Animated.Image
        source={require('../../assets/images/logo1.png')} // logo Tringlis
        style={[styles.logo, { opacity: opasitas, transform: [{ scale: skala }] }]}
        resizeMode="contain" // gambar utuh, tidak terpotong
      />
      {/* bilah loading di bawah logo */}
      <View style={styles.jalur}>
        <Animated.View
          style={[styles.isiJalur, { width: muat.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }]}
        />
      </View>

      {siap && (
        <TombolLembut onPress={mulai} style={styles.mulai}>
          <Text style={styles.teksMulai}>Mulai</Text>
        </TombolLembut>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  // memenuhi layar dan menaruh logo di tengah
  layar: { flex: 1, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  jalur: { width: 200, height: 10, borderRadius: 999, backgroundColor: '#96E4D1', overflow: 'hidden', marginTop: 24 },
  isiJalur: { height: '100%', borderRadius: 999, backgroundColor: '#007DCC' },
  mulai: { marginTop: 24, backgroundColor: '#FE8504', borderRadius: 999, paddingVertical: 16, paddingHorizontal: 56 },
  teksMulai: { fontSize: 20, fontWeight: 'bold', color: '#FFFFFF' },
  // lebar 80% layar, bentuk persegi, maksimal 360
  logo: { width: '80%', maxWidth: 360, height: undefined, aspectRatio: 1 },
});