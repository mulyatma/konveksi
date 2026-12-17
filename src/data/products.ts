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
