import { useSearchParams } from 'react-router-dom'
import { useCatalog } from '../context/catalogContext'
import ProductCard from '../components/ProductCard'
import SectionHeading from '../components/SectionHeading'

export default function ProductsPage() {
  const { categories, products, loading, error } = useCatalog()
  const [params, setParams] = useSearchParams()
  const requested = params.get('kategori') ?? 'semua'
  const active = requested
  const shown = active === 'semua' ? products : products.filter(p => p.categorySlug === active)

  const choose = (slug: string) => {
    if (slug === 'semua') setParams({})
    else setParams({ kategori: slug })
  }

  return (
    <section className="pt-28 pb-16 bg-gray-50">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <SectionHeading
          title="Produk Kami"
          subtitle="Produk-produk terbaik kami yang dibuat dengan bahan premium dan jahitan berkualitas"
        />

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          <button
            type="button"
            onClick={() => choose('semua')}
            className={
              active === 'semua'
                ? 'px-5 py-2 rounded-full text-sm font-medium bg-blue-600 text-white'
                : 'px-5 py-2 rounded-full text-sm font-medium bg-white text-gray-700 border border-gray-200 hover:border-blue-400 hover:text-blue-600 transition-colors'
            }
          >
            Semua
          </button>
          {categories.map(c => (
            <button
              key={c.id}
              type="button"
              onClick={() => choose(c.slug)}
              className={
                active === c.slug
                  ? 'px-5 py-2 rounded-full text-sm font-medium bg-blue-600 text-white'
                  : 'px-5 py-2 rounded-full text-sm font-medium bg-white text-gray-700 border border-gray-200 hover:border-blue-400 hover:text-blue-600 transition-colors'
              }
            >
              {c.name}
            </button>
          ))}
        </div>

        {error && (
          <p role="alert" className="text-center text-red-600 mb-6">
            {error}
          </p>
        )}

        {loading && products.length === 0 ? (
          <p className="text-center text-gray-500">Memuat produk...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {shown.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}

        {shown.length === 0 && !loading && (
          <p className="text-center text-gray-500 mt-4">Belum ada produk di kategori ini.</p>
        )}

      </div>
    </section>
  )
}
