import { Link } from 'react-router-dom'

interface Props {
  name: string
  emoji: string
  image?: string
  description: string
}

export default function CategoryCard({ name, emoji, image, description }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="h-56 overflow-hidden bg-gray-50 flex items-center justify-center p-4 text-7xl">
        {image ? (
          <img
            src={image}
            alt={name}
            className="max-w-full max-h-full object-contain transition-transform hover:scale-110"
          />
        ) : (
          emoji
        )}
      </div>
      <div className="p-5 text-center">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{name}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
        <Link
          to="/produk"
          className="inline-block mt-3 text-blue-600 font-medium hover:text-blue-800 transition-colors"
        >
          Lihat Produk →
        </Link>
      </div>
    </div>
  )
}
