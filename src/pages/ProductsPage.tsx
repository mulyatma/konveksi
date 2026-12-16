import { useState } from 'react'
import { Link } from 'react-router-dom'
import { categories, products } from '../data/products'
import ProductCard from '../components/ProductCard'
import SectionHeading from '../components/SectionHeading'

export default function ProductsPage() {
  const [active, setActive] = useState<string>('Semua')
  const filters = ['Semua', ...categories.map(c => c.name)]
  const shown = active === 'Semua' ? products : products.filter(p => p.category === active)

  return (
    <section className="pt-28 pb-16 bg-gray-50">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <SectionHeading
          title="Produk Kami"
          subtitle="Produk-produk terbaik kami yang dibuat dengan bahan premium dan jahitan berkualitas"
        />

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {filters.map(f => (
            <button
              key={f}
              type="button"
              onClick={() => setActive(f)}
              className={
                f === active
                  ? 'px-5 py-2 rounded-full text-sm font-medium bg-blue-600 text-white'
                  : 'px-5 py-2 rounded-full text-sm font-medium bg-white text-gray-700 border border-gray-200 hover:border-blue-400 hover:text-blue-600 transition-colors'
              }
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {shown.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/keranjang"
            className="inline-block font-medium rounded-lg transition-opacity bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:opacity-90 px-8 py-4 text-lg"
          >
            Pesan Sekarang
          </Link>
        </div>
      </div>
    </section>
  )
}
