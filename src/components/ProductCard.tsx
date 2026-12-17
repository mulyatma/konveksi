import type { Product } from '../types'
import { formatRupiah } from '../data/products'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()
  const image = product.images[0]?.url

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="h-56 overflow-hidden bg-gray-50 flex items-center justify-center p-4 text-7xl">
        {image ? (
          <img
            src={image}
            alt={product.name}
            className="max-w-full max-h-full object-contain transition-transform hover:scale-110"
          />
        ) : (
          '👕'
        )}
      </div>
      <div className="p-5 text-center">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
        {product.category && (
          <span className="inline-block bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full mb-3">
            {product.category}
          </span>
        )}
        <p className="text-blue-600 font-bold text-2xl mb-3">
          {formatRupiah(product.startingPrice)}
        </p>
        <p className="text-gray-600 mb-4 text-sm">{product.description}</p>
        <p className="text-xs text-gray-500 mb-4">
          Min. order {product.minOrder} pcs · Estimasi {product.estimatedDays} hari
        </p>
        <button
          type="button"
          onClick={() => addItem(product)}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
        >
          <span>➕</span>
          <span>Tambah ke Keranjang</span>
        </button>
      </div>
    </div>
  )
}
