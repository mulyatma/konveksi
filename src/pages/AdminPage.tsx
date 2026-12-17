import { formatRupiah } from "../data/products";
import { useAuth } from "../context/authContext";
import { useCatalog } from "../context/catalogContext";

export default function AdminPage() {
  const { user } = useAuth();
  const { products, categories, error } = useCatalog();

  const stats = [
    { label: "Total Produk", value: products.length },
    { label: "Total Kategori", value: categories.length },
  ];

  return (
    <section className="pt-28 pb-16 bg-gray-50 min-h-[80vh]">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-gray-800">Dashboard Admin</h2>
          <p className="text-gray-600 mt-2">
            Selamat datang, {user?.name}.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
          <div className="bg-white rounded-2xl shadow-md p-6 lg:col-span-1">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Profil Admin</h3>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-gray-500">Nama</dt>
                <dd className="font-medium text-gray-800">{user?.name}</dd>
              </div>
              <div>
                <dt className="text-gray-500">Email</dt>
                <dd className="font-medium text-gray-800 break-all">
                  {user?.email}
                </dd>
              </div>
              <div>
                <dt className="text-gray-500">Telepon</dt>
                <dd className="font-medium text-gray-800">{user?.phone}</dd>
              </div>
              <div>
                <dt className="text-gray-500">Role</dt>
                <dd>
                  <span className="inline-block bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full font-medium">
                    {user?.role}
                  </span>
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8 content-start">
            {stats.map((s) => (
              <div key={s.label} className="bg-white rounded-2xl shadow-md p-6">
                <div className="text-gray-500 text-sm mb-2">{s.label}</div>
                <div className="text-4xl font-bold text-blue-600">{s.value}</div>
              </div>
            ))}
            {error && (
              <div className="sm:col-span-2 text-sm text-red-700 bg-red-50 border border-red-200 rounded-2xl px-5 py-4">
                Gagal memuat data: {error}
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100">
            <h3 className="text-lg font-bold text-gray-800">Daftar Produk</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left">
              <thead className="bg-blue-50 text-gray-600">
                <tr>
                  <th className="px-6 py-4 font-medium">Produk</th>
                  <th className="px-4 py-4 font-medium">Kategori</th>
                  <th className="px-4 py-4 font-medium">Harga Mulai</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.map((p) => (
                  <tr key={p.id}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 shrink-0 rounded-md overflow-hidden bg-gray-100 flex items-center justify-center text-2xl">
                          {p.images[0]?.url ? (
                            <img
                              src={p.images[0].url}
                              alt={p.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            "👕"
                          )}
                        </div>
                        <span className="font-medium text-gray-800">{p.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-gray-700">{p.category ?? "-"}</td>
                    <td className="px-4 py-4 font-bold text-gray-900 whitespace-nowrap">
                      {formatRupiah(p.startingPrice)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
