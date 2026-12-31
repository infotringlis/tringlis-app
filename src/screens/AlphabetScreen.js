// src/screens/AlphabetScreen.js — pilih huruf lalu dengarkan pengucapannya
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import TombolLembut from '../components/TombolLembut';
import * as Speech from 'expo-speech'; // membacakan teks menjadi suara

import { ALFABET } from '../data/alfabet';

// fungsi pembantu: hentikan suara lama, lalu bacakan teks dalam bahasa Inggris
function ucapkan(teks) {
  Speech.stop();
  Speech.speak(teks, { language: 'en-US', rate: 0.8 }); // rate < 1 = lebih pelan
}

export default function AlphabetScreen({ onKembali, onLatihan }) {
  const [dipilih, setDipilih] = useState(null); // huruf yang sedang dibuka

  // saat tombol huruf ditekan
  const pilihHuruf = (item) => {
    setDipilih(item);
    ucapkan(`${item.huruf}.`);
  };

  return (
    <ScrollView style={styles.layar} contentContainerStyle={styles.isi}>
      <TombolLembut onPress={onKembali} style={styles.kembali}>
        <Text style={styles.teksKembali}>Kembali</Text>
      </TombolLembut>

      <Text style={styles.judul}>Tekan hurufnya</Text>

      {/* tombol A sampai E */}
      <View style={styles.baris}>
        {ALFABET.map((item) => (
          <TombolLembut
            key={item.huruf}
            getar // huruf bergetar saat diklik
            onPress={() => pilihHuruf(item)}
            style={[styles.tombol, dipilih?.huruf === item.huruf && styles.tombolAktif]}
          >
            <Text style={styles.huruf}>{item.huruf}</Text>
          </TombolLembut>
        ))}
      </View>

      {/* kartu detail hanya muncul jika sudah ada huruf dipilih */}
      {dipilih && (
        <View style={styles.kartu}>
          <Text style={styles.besar}>{dipilih.huruf} {dipilih.huruf.toLowerCase()}</Text>
          <Text style={styles.teks}>Dibaca: {dipilih.baca}</Text>
          <Text style={styles.teks}>{dipilih.kata} artinya {dipilih.arti}</Text>

          <TombolLembut style={styles.aksi} onPress={() => ucapkan(`${dipilih.huruf}. ${dipilih.kata}.`)}>
            <Text style={styles.teksAksi}>Dengar kata</Text>
          </TombolLembut>

          {/* titik di antara huruf membuatnya dieja satu per satu */}
          <TombolLembut
            style={styles.aksi}
            onPress={() => ucapkan(dipilih.kata.toUpperCase().split('').join('. ') + '.')}
          >
            <Text style={styles.teksAksi}>Dengar ejaan</Text>
          </TombolLembut>

          {/* buka latihan tulis, eja, dan arti */}
          <TombolLembut style={styles.aksi} onPress={() => onLatihan(dipilih)}>
            <Text style={styles.teksAksi}>Mulai latihan</Text>
          </TombolLembut>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  layar: { flex: 1, backgroundColor: '#EAF9F6' },
  isi: { alignItems: 'center', padding: 24, paddingTop: 48 },
  kembali: { alignSelf: 'flex-start', padding: 8 },
  teksKembali: { fontSize: 16, color: '#007DCC', fontWeight: '600' },
  judul: { fontSize: 28, fontWeight: 'bold', color: '#222222', marginVertical: 16 },
  // flexWrap: tombol pindah baris jika layar sempit
  baris: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 12 },
  tombol: { width: 72, height: 72, borderRadius: 999, backgroundColor: '#007DCC', alignItems: 'center', justifyContent: 'center' },
  tombolAktif: { backgroundColor: '#FE8504' },
  huruf: { fontSize: 36, fontWeight: 'bold', color: '#FFFFFF' },
  kartu: { alignItems: 'center', marginTop: 32, width: '100%', maxWidth: 360 },
  besar: { fontSize: 72, fontWeight: 'bold', color: '#007DCC' },
  teks: { fontSize: 20, color: '#222222', marginBottom: 8 },
  aksi: { width: '100%', backgroundColor: '#FE8504', borderRadius: 999, padding: 16, marginTop: 12, alignItems: 'center' },
  teksAksi: { fontSize: 18, fontWeight: 'bold', color: '#FFFFFF' },
});