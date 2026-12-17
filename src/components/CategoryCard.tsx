import { Link } from "react-router-dom";

interface Props {
  name: string;
  slug: string;
  image?: string;
  description: string;
  count: number;
}

export default function CategoryCard({
  name,
  slug,
  image,
  description,
  count,
}: Props) {
  return (
    <Link
      to={`/produk?kategori=${encodeURIComponent(slug)}`}
      className="group block bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      <div className="aspect-[4/3] overflow-hidden bg-gray-100 flex items-center justify-center text-7xl">
        {image ? (
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <span aria-hidden="true">👕</span>
        )}
      </div>
      <div className="p-5 text-center">
        <h3 className="text-xl font-bold text-gray-800">{name}</h3>
        <p className="text-xs text-blue-600 font-medium mt-1">{count} produk</p>
        <p className="text-gray-600 text-sm mt-2">{description}</p>
        <span className="inline-block mt-3 text-blue-600 font-medium group-hover:text-blue-800 transition-colors">
          Lihat Produk →
        </span>
      </div>
    </Link>
  );
}
