import { useCart } from '../context/CartContext'
import { CONTACT, formatRupiah } from '../data/products'

export default function CartTable() {
  const { items, updateQuantity, removeItem, clearCart, totalItems, totalPrice } = useCart()

  const checkout = () => {
    const lines = items.map(
      i => `- ${i.name} x${i.quantity} = ${formatRupiah(i.startingPrice * i.quantity)}`,
    )
    const text = [
      'Halo Dani Konveksi, saya ingin memesan:',
      ...lines,
      `Total: ${formatRupiah(totalPrice)}`,
    ].join('\n')
    window.open(
      `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center px-6 sm:px-8 py-6 border-b border-gray-100">
        <h3 className="text-lg font-bold text-gray-800">{totalItems} Item dalam keranjang</h3>
        <button
          type="button"
          onClick={clearCart}
          className="text-sm text-red-500 hover:text-red-600 transition-colors"
        >
          Kosongkan Keranjang
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left">
          <thead className="bg-blue-50 text-gray-600">
            <tr>
              <th className="px-6 sm:px-8 py-4 font-medium">Produk</th>
              <th className="px-4 py-4 font-medium">Harga</th>
              <th className="px-4 py-4 font-medium">Jumlah</th>
              <th className="px-4 py-4 font-medium">Total</th>
              <th className="px-4 py-4">
                <span className="sr-only">Hapus</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {items.map(i => (
              <tr key={i.id}>
                <td className="px-6 sm:px-8 py-5">
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 shrink-0 rounded-md overflow-hidden bg-gray-100 flex items-center justify-center text-3xl">
                      {i.images[0]?.url ? (
                        <img src={i.images[0].url} alt={i.name} className="w-full h-full object-cover" />
                      ) : (
                        '👕'
                      )}
                    </div>
                    <span className="font-medium text-gray-800">{i.name}</span>
                  </div>
                </td>
                <td className="px-4 py-5 text-gray-700 whitespace-nowrap">{formatRupiah(i.startingPrice)}</td>
                <td className="px-4 py-5">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => updateQuantity(i.id, i.quantity - 1)}
                      className="w-7 h-7 rounded bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold leading-none"
                      aria-label={`Kurangi ${i.name}`}
                    >
                      -
                    </button>
                    <span className="w-4 text-center font-medium text-gray-800">{i.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(i.id, i.quantity + 1)}
                      className="w-7 h-7 rounded bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold leading-none"
                      aria-label={`Tambah ${i.name}`}
                    >
                      +
                    </button>
                  </div>
                </td>
                <td className="px-4 py-5 font-bold text-gray-900 whitespace-nowrap">
                  {formatRupiah(i.startingPrice * i.quantity)}
                </td>
                <td className="px-4 py-5 text-center">
                  <button
                    type="button"
                    onClick={() => removeItem(i.id)}
                    className="text-red-500 hover:text-red-600 text-lg"
                    aria-label={`Hapus ${i.name}`}
                  >
                    ✕
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-6 sm:px-8 py-6 bg-gray-50 border-t border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <span className="text-lg text-gray-700">Total Keseluruhan:</span>
          <span className="text-3xl font-bold text-blue-600">{formatRupiah(totalPrice)}</span>
        </div>
        <button
          type="button"
          onClick={checkout}
          className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-4 rounded-lg text-lg font-medium hover:opacity-90 transition-opacity"
        >
          Lanjutkan ke Pemesanan
        </button>
        <p className="text-center text-sm text-gray-500 mt-4">
          * Harga belum termasuk ongkos kirim dan biaya custom desain
        </p>
      </div>
    </div>
  )
}
