import { Link } from 'react-router-dom'
import { CONTACT } from '../data/products'
import { useCatalog } from '../context/catalogContext'

const services = [
  'Custom Desain',
  'Sablon Digital',
  'Bordir Komputer',
  'Pemesanan Grosir',
  'Konsultasi Gratis',
]

export default function Footer() {
  const { categories } = useCatalog()
  const linkClass = 'hover:text-white transition-colors'

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-blue-600 text-white p-2 rounded-lg">
                <span className="text-xl font-bold">👕</span>
              </div>
              <h3 className="text-2xl font-bold">Dani Konveksi</h3>
            </div>
            <p className="text-gray-400">
              Konveksi baju berkualitas dengan harga terjangkau untuk kebutuhan pribadi, komunitas,
              maupun perusahaan.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Produk</h4>
            <ul className="space-y-2 text-gray-400">
              {categories.map(c => (
                <li key={c.id}>
                  <Link
                    to={`/produk?kategori=${encodeURIComponent(c.slug)}`}
                    className={linkClass}
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Layanan</h4>
            <ul className="space-y-2 text-gray-400">
              {services.map(s => (
                <li key={s}>
                  <Link to="/#contact" className={linkClass}>
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Kontak</h4>
            <ul className="space-y-2 text-gray-400">
              <li>{CONTACT.whatsappDisplay}</li>
              <li>{CONTACT.email}</li>
              <li>
                {CONTACT.hours[0].day}: {CONTACT.hours[0].time}
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
          <p>© 2026 Dani Konveksi. All rights reserved. | Produksi Baju Berkualitas Sejak 2010</p>
        </div>
      </div>
    </footer>
  )
}
