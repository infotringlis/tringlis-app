// src/screens/LatihanScreen.js — tiga latihan: tulis, eja, arti
import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import TombolLembut from '../components/TombolLembut';

import UmpanBalik from '../components/UmpanBalik';
import KanvasTulis from '../components/KanvasTulis';

export default function LatihanScreen({ item, onKembali }) {
  const kata = item.kata.toUpperCase();

  const [tahap, setTahap] = useState('tulis');        // tulis → eja → arti → selesai
  const [sudahCoret, setSudahCoret] = useState(false);
  const [ulang, setUlang] = useState(0);              // diubah untuk mengosongkan kanvas
  const [dipakai, setDipakai] = useState([]);         // urutan tombol huruf yang ditekan
  const [jawaban, setJawaban] = useState('');
  const [hasil, setHasil] = useState(null);           // null, 'benar', atau 'salah'

  // huruf kata diacak satu kali saja
  const [acak] = useState(() => kata.split('').sort(() => Math.random() - 0.5));
  const ejaan = dipakai.map((i) => acak[i]).join('');

  const lanjut = (berikut) => setTahap(berikut);

  const cekEjaan = () => setHasil(ejaan === kata ? 'benar' : 'salah');

  // trim dan toLowerCase: spasi dan huruf besar tidak dipermasalahkan
  const cekArti = () => setHasil(jawaban.trim().toLowerCase() === item.arti ? 'benar' : 'salah');

  // setelah beo bereaksi: maju jika benar, ulangi jika salah
  const tutupHasil = () => {
    if (hasil === 'benar') lanjut(tahap === 'eja' ? 'arti' : 'selesai');
    else setDipakai([]);
    setHasil(null);
  };

  return (
    <View style={styles.layar}>
      <TombolLembut onPress={onKembali} style={styles.kembali}>
        <Text style={styles.link}>Kembali</Text>
      </TombolLembut>

      {tahap === 'tulis' && (
        <>
          <Text style={styles.judul}>Jiplak huruf {item.huruf}</Text>
          <KanvasTulis
            key={ulang}
            huruf={item.huruf}
            onCoret={() => setSudahCoret(true)}
          />
          <TombolLembut onPress={() => { setUlang(ulang + 1); setSudahCoret(false); }}>
            <Text style={styles.link}>Hapus coretan</Text>
          </TombolLembut>
          <TombolLembut disabled={!sudahCoret} onPress={() => lanjut('eja')} style={[styles.aksi, !sudahCoret && styles.pudar]}>
            <Text style={styles.teksAksi}>Lanjut</Text>
          </TombolLembut>
        </>
      )}

      {tahap === 'eja' && (
        <>
          <Text style={styles.judul}>Eja kata untuk "{item.arti}"</Text>
          <Text style={styles.hasil}>{ejaan || '...'}</Text>
          <View style={styles.baris}>
            {acak.map((h, i) => (
              <TombolLembut
                key={i}
                disabled={dipakai.includes(i)} // satu tombol hanya sekali
                onPress={() => setDipakai([...dipakai, i])}
                style={[styles.tombol, dipakai.includes(i) && styles.pudar]}
              >
                <Text style={styles.huruf}>{h}</Text>
              </TombolLembut>
            ))}
          </View>
          <TombolLembut onPress={() => { setDipakai([]); }}>
            <Text style={styles.link}>Ulangi</Text>
          </TombolLembut>
          <TombolLembut onPress={cekEjaan} style={styles.aksi}>
            <Text style={styles.teksAksi}>Periksa</Text>
          </TombolLembut>
        </>
      )}

      {tahap === 'arti' && (
        <>
          <Text style={styles.judul}>Apa arti "{item.kata}"?</Text>
          <TextInput
            value={jawaban}
            onChangeText={setJawaban}
            onSubmitEditing={cekArti} // tombol Enter juga memeriksa
            placeholder="Tulis dalam bahasa Indonesia"
            autoCapitalize="none"
            style={styles.input}
          />
          <TombolLembut onPress={cekArti} style={styles.aksi}>
            <Text style={styles.teksAksi}>Periksa</Text>
          </TombolLembut>
        </>
      )}

      {tahap === 'selesai' && (
        <>
          <Text style={styles.judul}>Hebat! Huruf {item.huruf} selesai</Text>
          <TombolLembut onPress={onKembali} style={styles.aksi}>
            <Text style={styles.teksAksi}>Pilih huruf lain</Text>
          </TombolLembut>
        </>
      )}

      <UmpanBalik hasil={hasil} onTutup={tutupHasil} />
    </View>
  );
}

const styles = StyleSheet.create({
  layar: { flex: 1, backgroundColor: '#EAF9F6', alignItems: 'center', padding: 24, paddingTop: 48, gap: 16 },
  kembali: { alignSelf: 'flex-start' },
  link: { fontSize: 16, fontWeight: '600', color: '#007DCC', padding: 8 },
  judul: { fontSize: 24, fontWeight: 'bold', color: '#222222', textAlign: 'center' },
  hasil: { fontSize: 36, fontWeight: 'bold', color: '#007DCC', letterSpacing: 6 },
  baris: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10 },
  tombol: { width: 56, height: 56, borderRadius: 999, backgroundColor: '#007DCC', alignItems: 'center', justifyContent: 'center' },
  huruf: { fontSize: 26, fontWeight: 'bold', color: '#FFFFFF' },
  input: { width: '100%', maxWidth: 320, borderWidth: 2, borderColor: '#96E4D1', backgroundColor: '#FFFFFF', borderRadius: 999, padding: 14, fontSize: 18 },
  aksi: { width: '100%', maxWidth: 320, backgroundColor: '#FE8504', borderRadius: 999, padding: 16, alignItems: 'center' },
  teksAksi: { fontSize: 18, fontWeight: 'bold', color: '#FFFFFF' },
  pudar: { opacity: 0.3 },
});