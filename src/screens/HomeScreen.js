// src/screens/HomeScreen.js — beranda sementara: daftar phase
import { Image, ScrollView, StyleSheet, Text } from 'react-native';
import TombolLembut from '../components/TombolLembut';

// data phase; "terbuka: false" berarti masih terkunci
const DAFTAR_PHASE = [
  { id: 1, gambar: require('../../assets/images/phase1.png'), terbuka: true },
  { id: 2, gambar: require('../../assets/images/phase2.png'), terbuka: false },
  { id: 3, gambar: require('../../assets/images/phase3.png'), terbuka: false },
];

export default function HomeScreen({ onBukaPhase1 }) {
  return (
    // ScrollView supaya daftar bisa digulir
    <ScrollView style={styles.layar} contentContainerStyle={styles.isi}>
      <Text style={styles.judul}>Halo! Ayo belajar</Text>

      {/* tampilkan satu kartu untuk setiap phase */}
      {DAFTAR_PHASE.map((phase) => (
        <TombolLembut
          key={phase.id}
          style={styles.kartu}
          disabled={!phase.terbuka} // phase terkunci tidak bisa ditekan
          onPress={onBukaPhase1}    // untuk sekarang hanya Phase 1 yang terbuka
        >
          {/* phase terkunci dibuat pudar */}
          <Image source={phase.gambar} style={[styles.ikon, !phase.terbuka && styles.pudar]} />
          <Text style={styles.status}>{phase.terbuka ? 'Siap dimulai' : 'Terkunci'}</Text>
        </TombolLembut>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  layar: { flex: 1, backgroundColor: '#EAF9F6' },
  isi: { alignItems: 'center', paddingTop: 64, paddingBottom: 48 }, // jarak dari status bar
  judul: { fontSize: 28, fontWeight: 'bold', color: '#007DCC' },     // oranye Tringlis
  kartu: { alignItems: 'center', marginTop: 20, width: 260, padding: 16, borderRadius: 32, backgroundColor: '#FFFFFF', boxShadow: '0px 8px 20px rgba(0,125,204,0.15)' },
  ikon: { width: 180, height: 180 },
  pudar: { opacity: 0.3 },
  status: { fontSize: 18, fontWeight: '600', color: '#222222' },
});