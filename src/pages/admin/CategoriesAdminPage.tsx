import { useState, type FormEvent, type ChangeEvent } from "react";
import { Pencil, Trash2, ImagePlus, X } from "lucide-react";
import { useCatalog } from "../../context/catalogContext";
import type { Category, ImageRef } from "../../types";

const inputClass =
  "w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none";

interface FormState {
  name: string;
  description: string;
  image: ImageRef | null;
}

const emptyForm: FormState = { name: "", description: "", image: null };

export default function CategoriesAdminPage() {
  const { categories, addCategory, updateCategory, deleteCategory, uploadImage, error: loadError } =
    useCatalog();

  const [form, setForm] = useState<FormState>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const reset = () => {
    setForm(emptyForm);
    setEditingId(null);
    setError("");
  };

  const onFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      const image = await uploadImage(file, "categories");
      set("image", image);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal mengunggah gambar.");
    } finally {
      setUploading(false);
    }
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const name = form.name.trim();
    const description = form.description.trim();
    if (!name || !description) {
      setError("Nama dan deskripsi wajib diisi.");
      return;
    }

    setError("");
    setBusy(true);
    try {
      if (editingId) {
        await updateCategory(editingId, {
          name,
          description,
          image: form.image ?? null,
        });
      } else {
        await addCategory({
          name,
          description,
          ...(form.image ? { image: form.image } : {}),
        });
      }
      reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan kategori.");
    } finally {
      setBusy(false);
    }
  };

  const startEdit = (c: Category) => {
    setEditingId(c.id);
    setDeletingId(null);
    setError("");
    setForm({
      name: c.name,
      description: c.description,
      image: c.image ?? null,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const remove = async (id: string) => {
    setError("");
    setBusy(true);
    try {
      await deleteCategory(id);
      setDeletingId(null);
      if (editingId === id) reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menghapus kategori.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800">Kategori</h2>
        <p className="text-gray-600 mt-1">
          Kategori yang ditambahkan akan langsung muncul di situs.
        </p>
      </div>

      <form onSubmit={submit} className="bg-white rounded-2xl shadow-sm p-6 mb-8">
        <h3 className="text-lg font-bold text-gray-800 mb-4">
          {editingId ? "Ubah Kategori" : "Tambah Kategori"}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="c-name" className="block text-sm text-gray-700 mb-1 font-medium">
              Nama Kategori
            </label>
            <input
              id="c-name"
              required
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="c-desc" className="block text-sm text-gray-700 mb-1 font-medium">
              Deskripsi
            </label>
            <input
              id="c-desc"
              required
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div className="mt-4">
          <span className="block text-sm text-gray-700 mb-1 font-medium">Gambar</span>
          <div className="flex items-center gap-4">
            <div className="w-24 h-24 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center text-3xl">
              {form.image ? (
                <img src={form.image.url} alt="Pratinjau" className="w-full h-full object-cover" />
              ) : (
                "👕"
              )}
            </div>
            <label className="inline-flex items-center gap-2 cursor-pointer font-medium rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 px-4 py-2.5">
              <ImagePlus size={18} />
              {uploading ? "Mengunggah..." : form.image ? "Ganti Gambar" : "Unggah Gambar"}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={onFile}
                disabled={uploading}
              />
            </label>
            {form.image && (
              <button
                type="button"
                onClick={() => set("image", null)}
                className="inline-flex items-center gap-1 text-sm text-red-500 hover:text-red-600"
              >
                <X size={16} /> Hapus gambar
              </button>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-2">JPG, PNG, atau WebP, maksimal 4 MB.</p>
        </div>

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
          <table className="w-full min-w-[560px] text-left">
            <thead className="bg-blue-50 text-gray-600">
              <tr>
                <th className="px-6 py-4 font-medium">Kategori</th>
                <th className="px-4 py-4 font-medium">Deskripsi</th>
                <th className="px-4 py-4 font-medium">Produk</th>
                <th className="px-4 py-4 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {categories.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-10 text-center text-gray-500">
                    Belum ada kategori.
                  </td>
                </tr>
              )}
              {categories.map((c) => {
                const used = c.productCount ?? 0;
                return (
                  <tr key={c.id}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 shrink-0 rounded-md overflow-hidden bg-gray-100 flex items-center justify-center text-2xl">
                          {c.image ? (
                            <img src={c.image.url} alt={c.name} className="w-full h-full object-cover" />
                          ) : (
                            "👕"
                          )}
                        </div>
                        <span className="font-medium text-gray-800">{c.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-gray-700">{c.description}</td>
                    <td className="px-4 py-4 text-gray-700">{used}</td>
                    <td className="px-4 py-4">
                      <div className="flex justify-end items-center gap-2">
                        {deletingId === c.id ? (
                          <>
                            <span className="text-sm text-gray-600">Hapus?</span>
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => remove(c.id)}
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
                              onClick={() => startEdit(c)}
                              className="p-2 rounded-lg text-blue-600 hover:bg-blue-50"
                              aria-label={`Ubah ${c.name}`}
                            >
                              <Pencil size={18} />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeletingId(c.id)}
                              disabled={used > 0}
                              title={used > 0 ? "Masih dipakai oleh produk" : undefined}
                              className="p-2 rounded-lg text-red-500 hover:bg-red-50 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                              aria-label={`Hapus ${c.name}`}
                            >
                              <Trash2 size={18} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
