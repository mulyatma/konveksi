import type { Product } from '../types'
import kaosPanjang from '../assets/kaos-panjang.jpg'
import modelRompi1 from '../assets/model-rompi1.jpg'
import modelRompi2 from '../assets/model-rompi2.jpg'
import modelRompi3 from '../assets/model-rompi3.jpg'
import kaosOlahraga from '../assets/kaos-olahraga.jpg'

export const products: Product[] = [
  { id: 'kaos-panjang-polos', name: 'Kaos Panjang Polos', category: 'Kaos Panjang', price: 75000,
    description: 'Bahan katun combed 30s, nyaman dipakai sehari-hari.', emoji: '👕', image: kaosPanjang },
  { id: 'rompi-basic', name: 'Model Rompi 1', category: 'Rompi', price: 150000,
    description: 'Model rompi berkualitas dengan jahitan rapi.', emoji: '🧥', image: modelRompi1 },
  { id: 'rompi-trendy', name: 'Model Rompi 2', category: 'Rompi', price: 225000,
    description: 'Model rompi berkualitas dengan desain trendy dan modern.', emoji: '🧥', image: modelRompi2 },
  { id: 'rompi-adem', name: 'Model Rompi 3', category: 'Rompi', price: 180000,
    description: 'Model rompi berkualitas dengan bahan adem.', emoji: '🧥', image: modelRompi3 },
  { id: 'kaos-olahraga-custom', name: 'Kaos Olahraga Custom', category: 'Kaos Olahraga', price: 140000,
    description: 'Kaos olahraga dengan desain custom sesuai kebutuhan.', emoji: '⚽', image: kaosOlahraga },
]

export const categories = [
  { name: 'Kaos Panjang', emoji: '👕', image: kaosPanjang, description: 'Kaos lengan panjang berbagai bahan.' },
  { name: 'Rompi', emoji: '🧥', image: modelRompi1, description: 'Rompi untuk seragam, komunitas, dan kegiatan.' },
  { name: 'Kaos Olahraga', emoji: '⚽', image: kaosOlahraga, description: 'Kaos olahraga custom untuk tim dan sekolah.' },
]

export const CONTACT = {
  // ⚠️ Ganti dengan nomor WhatsApp asli Anda, format 62xxxxxxxxxx (tanpa + / spasi)
  whatsapp: '6281234567890',
  whatsappDisplay: '+62 812-3456-7890',
  email: 'danikonveksi@gmail.com',
  address: 'Desa Tiparkidul RT 04/01, Kec. Ajibarang, Kab. Banyumas, Jawa Tengah 53162',
  hours: [
    { day: 'Senin - Jumat', time: '08.00 - 17.00 WIB' },
    { day: 'Sabtu', time: '08.00 - 15.00 WIB' },
    { day: 'Minggu', time: 'Libur' },
  ],
  mapsEmbed: 'https://www.google.com/maps?q=Tiparkidul,Ajibarang,Banyumas,Jawa+Tengah&output=embed',
}

export function formatRupiah(n: number): string {
  return 'Rp ' + n.toLocaleString('id-ID')
}