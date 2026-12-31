// src/components/UmpanBalik.js — reaksi beo saat jawaban benar atau salah
import { useEffect } from 'react';
import { Modal, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image'; // mendukung animasi GIF

import TombolLembut from './TombolLembut';
import { bunyiBenar, bunyiSalah } from '../suara';

export default function UmpanBalik({ hasil, onTutup }) {
  // bunyikan suara setiap kali muncul hasil baru
  useEffect(() => {
    if (hasil === 'benar') bunyiBenar();
    if (hasil === 'salah') bunyiSalah();
  }, [hasil]);

  if (!hasil) return null; // belum ada jawaban yang diperiksa
  const benar = hasil === 'benar';

  return (
    <Modal transparent animationType="fade" onRequestClose={onTutup}>
      <View style={styles.latar}>
        <View style={styles.kartu}>
          <Image
            source={benar ? require('../../assets/images/benar.gif') : require('../../assets/images/salah.gif')}
            style={styles.gif}
            contentFit="contain"
          />
          <Text style={[styles.judul, { color: benar ? '#007DCC' : '#FE8504' }]}>
            {benar ? 'Hebat, benar!' : 'Yah, coba lagi ya'}
          </Text>
          <TombolLembut onPress={onTutup} style={styles.tombol}>
            <Text style={styles.teks}>{benar ? 'Lanjut' : 'Coba lagi'}</Text>
          </TombolLembut>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  latar: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', alignItems: 'center', justifyContent: 'center', padding: 24 },
  kartu: { width: '100%', maxWidth: 340, backgroundColor: '#FFFFFF', borderRadius: 32, padding: 24, alignItems: 'center', gap: 16 },
  gif: { width: 220, height: 220 },
  judul: { fontSize: 24, fontWeight: 'bold' },
  tombol: { width: '100%', backgroundColor: '#007DCC', borderRadius: 999, padding: 16, alignItems: 'center' },
  teks: { fontSize: 18, fontWeight: 'bold', color: '#FFFFFF' },
});