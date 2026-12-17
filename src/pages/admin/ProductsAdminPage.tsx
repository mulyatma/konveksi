import { useState, type FormEvent, type ChangeEvent } from "react";
import { Pencil, Trash2, ImagePlus, X, Eye, EyeOff } from "lucide-react";
import { formatRupiah } from "../../data/products";
import { useCatalog } from "../../context/catalogContext";
import type { ImageRef, Product } from "../../types";

const MAX_IMAGES = 8;
const inputClass =
  "w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none";

interface FormState {
  name: string;
  categoryId: string;
  description: string;
  startingPrice: string;
  minOrder: string;
  estimatedDays: string;
  images: ImageRef[];
  isActive: boolean;
}

export default function ProductsAdminPage() {
  const {
    products,
    categories,
    addProduct,
    updateProduct,
    deleteProduct,
    uploadImage,
    error: loadError,
  } = useCatalog();

  const emptyForm = (): FormState => ({
    name: "",
    categoryId: categories[0]?.id ?? "",
    description: "",
    startingPrice: "",
    minOrder: "1",
    estimatedDays: "1",
    images: [],
    isActive: true,
  });

  const [form, setForm] = useState<FormState>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const reset = () => {
    setForm(emptyForm());
    setEditingId(null);
    setError("");
  };

  const onFiles = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (files.length === 0) return;
    if (form.images.length + files.length > MAX_IMAGES) {
      setError(`Maksimal ${MAX_IMAGES} gambar per produk.`);
      return;
    }
    setError("");
    setUploading(true);
    try {
      const uploaded: ImageRef[] = [];
      for (const file of files) {
        uploaded.push(await uploadImage(file, "products"));
      }
      setForm((f) => ({ ...f, images: [...f.images, ...uploaded] }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal mengunggah gambar.");
    } finally {
      setUploading(false);
    }
  };

  const removeImage = (publicId: string) =>
    setForm((f) => ({ ...f, images: f.images.filter((img) => img.publicId !== publicId) }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const startingPrice = Number(form.startingPrice);
    const minOrder = Number(form.minOrder);
    const estimatedDays = Number(form.estimatedDays);

    if (!form.categoryId) {
      setError("Tambahkan kategori terlebih dahulu di menu Kategori.");
      return;
    }
    if (!Number.isFinite(startingPrice) || startingPrice < 0) {
      setError("Harga mulai dari harus berupa angka 0 atau lebih.");
      return;
    }
    if (!Number.isInteger(minOrder) || minOrder < 1) {
      setError("Minimal order harus bilangan bulat 1 atau lebih.");
      return;
    }
    if (!Number.isInteger(estimatedDays) || estimatedDays < 1) {
      setError("Estimasi pengerjaan harus bilangan bulat 1 atau lebih.");
      return;
    }

    setError("");
    setBusy(true);
    try {
      const payload = {
        name: form.name.trim(),
        category: form.categoryId,
        description: form.description.trim(),
        startingPrice,
        minOrder,
        estimatedDays,
        images: form.images,
        isActive: form.isActive,
      };
      if (editingId) await updateProduct(editingId, payload);
      else await addProduct(payload);
      reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan produk.");
    } finally {
      setBusy(false);
    }
  };

  const startEdit = (p: Product) => {
    setEditingId(p.id);
    setDeletingId(null);
    setError("");
    setForm({
      name: p.name,
      categoryId: p.categoryId ?? categories[0]?.id ?? "",
      description: p.description,
      startingPrice: String(p.startingPrice),
      minOrder: String(p.minOrder),
      estimatedDays: String(p.estimatedDays),
      images: p.images,
      isActive: p.isActive,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleActive = async (p: Product) => {
    setError("");
    setBusy(true);
    try {
      await updateProduct(p.id, { isActive: !p.isActive });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal mengubah status produk.");
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id: string) => {
    setError("");
    setBusy(true);
    try {
      await deleteProduct(id);
      setDeletingId(null);
      if (editingId === id) reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menghapus produk.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800">Produk</h2>
        <p className="text-gray-600 mt-1">Kelola daftar produk yang dijual.</p>
      </div>

      <form onSubmit={submit} className="bg-white rounded-2xl shadow-sm p-6 mb-8">
        <h3 className="text-lg font-bold text-gray-800 mb-4">
          {editingId ? "Ubah Produk" : "Tambah Produk"}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="p-name" className="block text-sm text-gray-700 mb-1 font-medium">
              Nama Produk
            </label>
            <input
              id="p-name"
              required
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="p-cat" className="block text-sm text-gray-700 mb-1 font-medium">
              Kategori
            </label>
            <select
              id="p-cat"
              value={form.categoryId}
              onChange={(e) => set("categoryId", e.target.value)}
              className={inputClass}
            >
              {categories.length === 0 && <option value="">Belum ada kategori</option>}
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="p-price" className="block text-sm text-gray-700 mb-1 font-medium">
              Harga Mulai Dari (Rp)
            </label>
            <input
              id="p-price"
              type="number"
              required
              min={0}
              value={form.startingPrice}
              onChange={(e) => set("startingPrice", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="p-min" className="block text-sm text-gray-700 mb-1 font-medium">
              Minimal Order (pcs)
            </label>
            <input
              id="p-min"
              type="number"
              required
              min={1}
              value={form.minOrder}
              onChange={(e) => set("minOrder", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="p-days" className="block text-sm text-gray-700 mb-1 font-medium">
              Estimasi Pengerjaan (hari)
            </label>
            <input
              id="p-days"
              type="number"
              required
              min={1}
              value={form.estimatedDays}
              onChange={(e) => set("estimatedDays", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="p-desc" className="block text-sm text-gray-700 mb-1 font-medium">
              Deskripsi
            </label>
            <input
              id="p-desc"
              required
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div className="mt-4">
          <span className="block text-sm text-gray-700 mb-1 font-medium">
            Gambar ({form.images.length}/{MAX_IMAGES})
          </span>
          <div className="flex flex-wrap items-center gap-3">
            {form.images.map((img) => (
              <div key={img.publicId} className="relative w-24 h-24 rounded-lg overflow-hidden bg-gray-100">
                <img src={img.url} alt="Pratinjau" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(img.publicId)}
                  className="absolute top-1 right-1 bg-white/90 rounded-full p-1 text-red-500 hover:text-red-600"
                  aria-label="Hapus gambar"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
            {form.images.length < MAX_IMAGES && (
              <label className="w-24 h-24 rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center gap-1 cursor-pointer text-gray-500 hover:border-blue-400 hover:text-blue-600">
                <ImagePlus size={20} />
                <span className="text-xs">{uploading ? "..." : "Tambah"}</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  className="hidden"
                  onChange={onFiles}
                  disabled={uploading}
                />
              </label>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-2">JPG, PNG, atau WebP, maksimal 4 MB per gambar.</p>
        </div>

        <label className="flex items-center gap-2 mt-4 text-sm text-gray-700">
          <input
            type="checkbox"
            checked={form.isActive}
            onChange={(e) => set("isActive", e.target.checked)}
          />
          Tampilkan produk di situs
        </label>

        {(error || loadError) && (
          <p role="alert" className="text-sm text-red-600 mt-3">
            {error || loadError}
          </p>
        )}

        <div className="flex gap-3 mt-5">
          <button
            type="submit"
            disabled={busy || uploading}
            className="font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors px-6 py-2.5 disabled:opacity-60"
          >
            {editingId ? "Simpan Perubahan" : "Tambah"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={reset}
              className="font-medium rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors px-6 py-2.5"
            >
              Batal
            </button>
          )}
        </div>
      </form>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead className="bg-blue-50 text-gray-600">
              <tr>
                <th className="px-6 py-4 font-medium">Produk</th>
                <th className="px-4 py-4 font-medium">Kategori</th>
                <th className="px-4 py-4 font-medium">Harga Mulai</th>
                <th className="px-4 py-4 font-medium">Status</th>
                <th className="px-4 py-4 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-gray-500">
                    Belum ada produk.
                  </td>
                </tr>
              )}
              {products.map((p) => (
                <tr key={p.id}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 shrink-0 rounded-md overflow-hidden bg-gray-100 flex items-center justify-center text-2xl">
                        {p.images[0]?.url ? (
                          <img src={p.images[0].url} alt={p.name} className="w-full h-full object-cover" />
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
                  <td className="px-4 py-4">
                    <span
                      className={
                        p.isActive
                          ? "inline-block bg-green-100 text-green-700 text-xs px-2.5 py-1 rounded-full"
                          : "inline-block bg-gray-200 text-gray-600 text-xs px-2.5 py-1 rounded-full"
                      }
                    >
                      {p.isActive ? "Aktif" : "Disembunyikan"}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex justify-end items-center gap-2">
                      {deletingId === p.id ? (
                        <>
                          <span className="text-sm text-gray-600">Hapus?</span>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => remove(p.id)}
                            className="text-sm font-medium rounded-lg bg-red-600 text-white hover:bg-red-700 px-3 py-1.5 disabled:opacity-60"
                          >
                            Ya
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeletingId(null)}
                            className="text-sm font-medium rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 px-3 py-1.5"
                          >
                            Tidak
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => toggleActive(p)}
                            className={
                              p.isActive
                                ? "p-2 rounded-lg text-green-600 hover:bg-green-50 disabled:opacity-50"
                                : "p-2 rounded-lg text-gray-400 hover:bg-gray-100 disabled:opacity-50"
                            }
                            title={p.isActive ? "Sembunyikan dari situs" : "Tampilkan di situs"}
                            aria-label={
                              p.isActive
                                ? `Sembunyikan ${p.name}`
                                : `Tampilkan ${p.name}`
                            }
                          >
                            {p.isActive ? <Eye size={18} /> : <EyeOff size={18} />}
                          </button>
                          <button
                            type="button"
                            onClick={() => startEdit(p)}
                            className="p-2 rounded-lg text-blue-600 hover:bg-blue-50"
                            aria-label={`Ubah ${p.name}`}
                          >
                            <Pencil size={18} />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeletingId(p.id)}
                            className="p-2 rounded-lg text-red-500 hover:bg-red-50"
                            aria-label={`Hapus ${p.name}`}
                          >
                            <Trash2 size={18} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
