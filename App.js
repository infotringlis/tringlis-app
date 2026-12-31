// App.js — pintu masuk aplikasi Tringlis
import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';

import SplashScreen from './src/screens/SplashScreen'; // layar pembuka
import HomeScreen from './src/screens/HomeScreen';     // beranda (peta phase)
import AlphabetScreen from './src/screens/AlphabetScreen'; // pelajaran abjad
import LatihanScreen from './src/screens/LatihanScreen';   // tulis, eja, arti

export default function App() {
  // true = logo pembuka sedang tampil
  const [tampilSplash, setTampilSplash] = useState(true);

  // layar yang sedang dibuka: 'beranda', 'abjad', atau 'latihan'
  const [layar, setLayar] = useState('beranda');
  const [item, setItem] = useState(null); // huruf yang sedang dilatih

  return (
    <>
      {/* ikon jam dan baterai berwarna gelap karena latar terang */}
      <StatusBar style="dark" />

      {tampilSplash ? (
        // setelah animasi selesai, splash ditutup
        <SplashScreen onSelesai={() => setTampilSplash(false)} />
      ) : layar === 'latihan' ? (
        <LatihanScreen item={item} onKembali={() => setLayar('abjad')} />
      ) : layar === 'abjad' ? (
        <AlphabetScreen
          onKembali={() => setLayar('beranda')}
          onLatihan={(huruf) => { setItem(huruf); setLayar('latihan'); }}
        />
      ) : (
        <HomeScreen onBukaPhase1={() => setLayar('abjad')} />
      )}
    </>
  );
}