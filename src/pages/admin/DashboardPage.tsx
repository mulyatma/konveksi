import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  EyeOff,
  ImageOff,
  Layers,
  Package,
  RefreshCw,
  Tags,
  TrendingUp,
} from "lucide-react";
import { useAuth } from "../../context/authContext";
import { useCatalog } from "../../context/catalogContext";
import { formatRupiah } from "../../data/products";

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "-";
  }
}

interface KpiProps {
  label: string;
  value: string | number;
  hint?: string;
  icon: React.ReactNode;
  accent: string;
  iconWrap: string;
}

function Kpi({ label, value, hint, icon, accent, iconWrap }: KpiProps) {
  return (
    <div className="relative overflow-hidden bg-white rounded-2xl shadow-sm p-5">
      <div className={`absolute inset-x-0 top-0 h-1 ${accent}`} />
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-gray-500 text-sm">{label}</div>
          <div className="text-3xl font-bold text-gray-800 mt-1 truncate">{value}</div>
          {hint && <div className="text-xs text-gray-500 mt-1">{hint}</div>}
        </div>
        <div className={`shrink-0 p-3 rounded-xl ${iconWrap}`}>{icon}</div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  const { products, categories, loading, error, refresh } = useCatalog();

  const stats = useMemo(() => {
    const total = products.length;
    const active = products.filter((p) => p.isActive).length;
    const hidden = total - active;
    const withoutImage = products.filter((p) => p.images.length === 0).length;
    const prices = products.map((p) => p.startingPrice);
    const minPrice = prices.length ? Math.min(...prices) : 0;
    const maxPrice = prices.length ? Math.max(...prices) : 0;
    const avgPrice = prices.length
      ? Math.round(prices.reduce((s, n) => s + n, 0) / prices.length)
      : 0;
    const avgMinOrder = total
      ? Math.round(products.reduce((s, p) => s + p.minOrder, 0) / total)
      : 0;
    const avgDays = total
      ? Math.round(products.reduce((s, p) => s + p.estimatedDays, 0) / total)
      : 0;

    const categoryCounts = categories.map((c) => ({
      id: c.id,
      name: c.name,
      count:
        c.productCount ?? products.filter((p) => p.categoryId === c.id).length,
    }));
    const maxCount = Math.max(1, ...categoryCounts.map((c) => c.count));
    const emptyCategories = categoryCounts.filter((c) => c.count === 0);

    const recent = [...products]
      .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
      .slice(0, 5);

    return {
      total,
      active,
      hidden,
      withoutImage,
      minPrice,
      maxPrice,
      avgPrice,
      avgMinOrder,
      avgDays,
      categoryCounts,
      maxCount,
      emptyCategories,
      recent,
    };
  }, [products, categories]);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Dashboard</h2>
          <p className="text-gray-600 mt-1">
            Selamat datang{user?.name ? `, ${user.name}` : ""}. Ringkasan katalog toko Anda.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void refresh()}
          disabled={loading}
          className="inline-flex items-center gap-2 font-medium rounded-lg border border-gray-300 text-gray-700 hover:bg-white px-4 py-2.5 disabled:opacity-60"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : undefined} />
          {loading ? "Memuat..." : "Muat ulang"}
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-2xl px-5 py-4"
        >
          <AlertTriangle size={18} className="shrink-0 mt-0.5" />
          <span>Gagal memuat data: {error}</span>
        </div>
      )}

      {/* KPI */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <Kpi
          label="Total Produk"
          value={stats.total}
          hint={`${stats.active} tampil · ${stats.hidden} disembunyikan`}
          accent="bg-blue-500"
          iconWrap="bg-blue-50 text-blue-600"
          icon={<Package size={22} />}
        />
        <Kpi
          label="Kategori"
          value={categories.length}
          hint={
            stats.emptyCategories.length
              ? `${stats.emptyCategories.length} kategori kosong`
              : "Semua kategori terisi"
          }
          accent="bg-indigo-500"
          iconWrap="bg-indigo-50 text-indigo-600"
          icon={<Tags size={22} />}
        />
        <Kpi
          label="Rata-rata Harga"
          value={formatRupiah(stats.avgPrice)}
          hint={`Rentang ${formatRupiah(stats.minPrice)} – ${formatRupiah(stats.maxPrice)}`}
          accent="bg-emerald-500"
          iconWrap="bg-emerald-50 text-emerald-600"
          icon={<TrendingUp size={22} />}
        />
        <Kpi
          label="Rata-rata Produksi"
          value={`${stats.avgDays} hari`}
          hint={`Min. order rata-rata ${stats.avgMinOrder} pcs`}
          accent="bg-amber-500"
          iconWrap="bg-amber-50 text-amber-600"
          icon={<BarChart3 size={22} />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Distribusi produk per kategori */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <Layers size={18} className="text-blue-600" />
              Distribusi Produk per Kategori
            </h3>
            <Link
              to="/admin/kategori"
              className="text-sm font-medium text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
            >
              Kelola <ArrowRight size={14} />
            </Link>
          </div>

          {stats.categoryCounts.length === 0 ? (
            <p className="text-sm text-gray-500">Belum ada kategori.</p>
          ) : (
            <ul className="space-y-4">
              {stats.categoryCounts
                .slice()
                .sort((a, b) => b.count - a.count)
                .map((c) => {
                  const pct = Math.round((c.count / stats.maxCount) * 100);
                  return (
                    <li key={c.id}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="font-medium text-gray-700">{c.name}</span>
                        <span className="text-gray-500">{c.count} produk</span>
                      </div>
                      <div className="h-2.5 rounded-full bg-gray-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </li>
                  );
                })}
            </ul>
          )}
        </div>

        {/* Profil admin */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Profil Admin</h3>
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="text-gray-500">Nama</dt>
              <dd className="font-medium text-gray-800">{user?.name}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Email</dt>
              <dd className="font-medium text-gray-800 break-all">{user?.email}</dd>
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
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Produk terbaru */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
            <h3 className="text-lg font-bold text-gray-800">Produk Terbaru</h3>
            <Link
              to="/admin/produk"
              className="text-sm font-medium text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
            >
              Semua produk <ArrowRight size={14} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left">
              <thead className="bg-blue-50 text-gray-600">
                <tr>
                  <th className="px-6 py-3 font-medium">Produk</th>
                  <th className="px-4 py-3 font-medium">Kategori</th>
                  <th className="px-4 py-3 font-medium">Harga Mulai</th>
                  <th className="px-4 py-3 font-medium">Dibuat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {stats.recent.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                      Belum ada produk.
                    </td>
                  </tr>
                )}
                {stats.recent.map((p) => (
                  <tr key={p.id}>
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 shrink-0 rounded-md overflow-hidden bg-gray-100 flex items-center justify-center text-xl">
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
                    <td className="px-4 py-3 text-gray-700">{p.category ?? "-"}</td>
                    <td className="px-4 py-3 font-bold text-gray-900 whitespace-nowrap">
                      {formatRupiah(p.startingPrice)}
                    </td>
                    <td className="px-4 py-3 text-gray-600 whitespace-nowrap">
                      {formatDate(p.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Perlu perhatian */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Perlu Perhatian</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <span className="shrink-0 p-2 rounded-lg bg-amber-50 text-amber-600">
                <ImageOff size={18} />
              </span>
              <div>
                <div className="font-medium text-gray-800">
                  {stats.withoutImage} produk tanpa gambar
                </div>
                <div className="text-gray-500">
                  Tambahkan foto agar produk lebih menarik.
                </div>
                <Link
                  to="/admin/produk"
                  className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center gap-1 mt-1"
                >
                  Perbaiki <ArrowRight size={14} />
                </Link>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="shrink-0 p-2 rounded-lg bg-gray-100 text-gray-600">
                <EyeOff size={18} />
              </span>
              <div>
                <div className="font-medium text-gray-800">
                  {stats.hidden} produk disembunyikan
                </div>
                <div className="text-gray-500">
                  Produk ini tidak tampil di halaman publik.
                </div>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="shrink-0 p-2 rounded-lg bg-indigo-50 text-indigo-600">
                <Tags size={18} />
              </span>
              <div>
                <div className="font-medium text-gray-800">
                  {stats.emptyCategories.length} kategori tanpa produk
                </div>
                {stats.emptyCategories.length > 0 ? (
                  <div className="text-gray-500">
                    {stats.emptyCategories.map((c) => c.name).join(", ")}
                  </div>
                ) : (
                  <div className="text-gray-500">Semua kategori sudah berisi produk.</div>
                )}
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
