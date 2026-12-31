// src/suara.js — semua suara aplikasi dikumpulkan di sini
import { createAudioPlayer } from 'expo-audio';

// satu pemutar untuk setiap file suara
const benar = createAudioPlayer(require('../assets/sounds/correct.mp3'));
const salah = createAudioPlayer(require('../assets/sounds/wrong.mp3'));
const sambutan = createAudioPlayer(require('../assets/sounds/welcom.wav'));
const latar = createAudioPlayer(require('../assets/sounds/welcome2.mp3'));

latar.loop = true;    // diulang hanya selama sambutan masih berbunyi
latar.volume = 0.15;  // pelan, supaya pengucapan huruf tetap jelas

// saat sambutan selesai, musik latar ikut dihentikan
sambutan.addListener('playbackStatusUpdate', (status) => {
  if (status.didJustFinish) latar.pause();
});

// putar dari awal
function putar(pemutar) {
  pemutar.seekTo(0);
  pemutar.play();
}

export const bunyiBenar = () => putar(benar);
export const bunyiSalah = () => putar(salah);

// dipanggil sekali saat aplikasi dibuka
export function bunyiPembuka() {
  putar(sambutan);
  putar(latar);
}