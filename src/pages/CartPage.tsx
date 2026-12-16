import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import CartTable from '../components/CartTable'
import SectionHeading from '../components/SectionHeading'

export default function CartPage() {
  const { items } = useCart()

  return (
    <section className="pt-28 pb-16 bg-gray-50">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <SectionHeading
          title="Keranjang Belanja"
          subtitle="Periksa item yang ingin Anda pesan. Kami siap memproduksi sesuai kebutuhan Anda!"
        />

        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
          {items.length === 0 ? (
            <div className="p-12 text-center">
              <div className="text-5xl mb-4">🛒</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Keranjang Anda Kosong</h3>
              <p className="text-gray-600 mb-6">Tambahkan produk untuk memulai pesanan Anda</p>
              <Link
                to="/produk"
                className="inline-block font-medium rounded-lg transition-colors bg-blue-600 text-white hover:bg-blue-700 px-6 py-3 text-base"
              >
                Lihat Produk
              </Link>
            </div>
          ) : (
            <CartTable />
          )}
        </div>
      </div>
    </section>
  )
}
