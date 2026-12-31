// src/components/KanvasTulis.js — area menjiplak huruf dengan jari atau mouse
import { useRef, useState } from 'react';
import { PanResponder, StyleSheet, Text, View } from 'react-native';

export default function KanvasTulis({ huruf, onCoret }) {
  const [titik, setTitik] = useState([]); // semua titik coretan
  const terakhir = useRef(null);          // posisi sentuhan sebelumnya

  // menambah titik dan mengisi celah agar terlihat seperti garis
  const tambah = (x, y) => {
    const awal = terakhir.current || { x, y };
    const langkah = Math.max(1, Math.ceil(Math.hypot(x - awal.x, y - awal.y) / 5));
    const baru = [];
    for (let i = 1; i <= langkah; i++) {
      baru.push({ x: awal.x + ((x - awal.x) * i) / langkah, y: awal.y + ((y - awal.y) * i) / langkah });
    }
    terakhir.current = { x, y };
    setTitik((lama) => [...lama, ...baru]);
  };

  // pendeteksi gerakan sentuhan
  const [pan] = useState(() =>
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false, // jangan diambil alih komponen lain
      onPanResponderGrant: (e) => {
        terakhir.current = null; // coretan baru
        tambah(e.nativeEvent.locationX, e.nativeEvent.locationY);
        onCoret(); // beri tahu layar bahwa sudah ada coretan
      },
      onPanResponderMove: (e) => tambah(e.nativeEvent.locationX, e.nativeEvent.locationY),
    })
  );

  return (
    <View style={styles.kanvas} {...pan.panHandlers}>
      {/* isi tidak menerima sentuhan, supaya posisi jari selalu dihitung dari kanvas */}
      <View style={styles.isi}>
        <Text selectable={false} style={styles.contoh}>{huruf} {huruf.toLowerCase()}</Text>
        {titik.map((t, i) => (
          <View key={i} style={[styles.titik, { left: t.x - 6, top: t.y - 6 }]} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  kanvas: { width: 300, height: 220, borderWidth: 3, borderColor: '#96E4D1', backgroundColor: '#FFFFFF', borderRadius: 32, overflow: 'hidden' },
  isi: { flex: 1, alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' },
  contoh: { fontSize: 130, fontWeight: 'bold', color: '#DDDDDD' }, // huruf bayangan
  titik: { position: 'absolute', width: 12, height: 12, borderRadius: 6, backgroundColor: '#FE8504' },
});