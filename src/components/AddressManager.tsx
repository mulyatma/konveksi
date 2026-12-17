import { useEffect, useState, type FormEvent } from "react";
import { MapPin, Pencil, Plus, Star, Trash2, X } from "lucide-react";
import {
  ApiError,
  addAddress,
  deleteAddress,
  fetchAddresses,
  setDefaultAddress,
  updateAddress,
} from "../lib/api";
import type { Address, AddressPayload } from "../types";

const inputClass =
  "w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none";

interface FormState {
  label: string;
  recipientName: string;
  phone: string;
  province: string;
  city: string;
  district: string;
  village: string;
  postalCode: string;
  street: string;
  isDefault: boolean;
}

const emptyForm: FormState = {
  label: "Rumah",
  recipientName: "",
  phone: "",
  province: "",
  city: "",
  district: "",
  village: "",
  postalCode: "",
  street: "",
  isDefault: false,
};

export default function AddressManager() {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState<FormState>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchAddresses()
      .then((res) => {
        if (!cancelled) {
          setAddresses(res.data ?? []);
          setError("");
        }
      })
      .catch((err) => {
        if (!cancelled)
          setError(err instanceof ApiError ? err.message : "Gagal memuat alamat.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const reset = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
    setError("");
  };

  const startEdit = (a: Address) => {
    setEditingId(a._id);
    setShowForm(true);
    setError("");
    setForm({
      label: a.label,
      recipientName: a.recipientName,
      phone: a.phone ?? "",
      province: a.province,
      city: a.city,
      district: a.district,
      village: a.village,
      postalCode: a.postalCode,
      street: a.street,
      isDefault: a.isDefault,
    });
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const required = [
      form.recipientName,
      form.province,
      form.city,
      form.district,
      form.village,
      form.postalCode,
      form.street,
    ];
    if (required.some((v) => !v.trim())) {
      setError("Nama penerima dan seluruh detail alamat wajib diisi.");
      return;
    }

    const payload: AddressPayload = {
      label: form.label.trim() || "Rumah",
      recipientName: form.recipientName.trim(),
      phone: form.phone.trim(),
      province: form.province.trim(),
      city: form.city.trim(),
      district: form.district.trim(),
      village: form.village.trim(),
      postalCode: form.postalCode.trim(),
      street: form.street.trim(),
      isDefault: form.isDefault,
    };

    setError("");
    setBusy(true);
    try {
      const res = editingId
        ? await updateAddress(editingId, payload)
        : await addAddress(payload);
      setAddresses(res.data ?? []);
      reset();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Gagal menyimpan alamat.");
    } finally {
      setBusy(false);
    }
  };

  const makeDefault = async (id: string) => {
    setError("");
    setBusy(true);
    try {
      const res = await setDefaultAddress(id);
      setAddresses(res.data ?? []);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Gagal mengubah alamat utama.");
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id: string) => {
    setError("");
    setBusy(true);
    try {
      const res = await deleteAddress(id);
      setAddresses(res.data ?? []);
      setDeletingId(null);
      if (editingId === id) reset();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Gagal menghapus alamat.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <div className="mb-4">
        <button
          type="button"
          onClick={() => {
            reset();
            setShowForm(true);
          }}
          className="inline-flex items-center gap-2 font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 px-5 py-2.5 transition-colors"
        >
          <Plus size={18} /> Tambah Alamat
        </button>
      </div>

      {error && (
        <p role="alert" className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
          {error}
        </p>
      )}

      {showForm && (
        <form onSubmit={submit} className="bg-gray-50 rounded-2xl border border-gray-200 p-5 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-base font-bold text-gray-800">
              {editingId ? "Ubah Alamat" : "Tambah Alamat"}
            </h4>
            <button
              type="button"
              onClick={reset}
              className="p-2 rounded-lg text-gray-500 hover:bg-gray-200"
              aria-label="Tutup form"
            >
              <X size={18} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="a-label" className="block text-sm text-gray-700 mb-1 font-medium">
                Label
              </label>
              <input
                id="a-label"
                value={form.label}
                onChange={(e) => set("label", e.target.value)}
                placeholder="Rumah, Kantor, dll."
                className={`${inputClass} bg-white`}
              />
            </div>
            <div>
              <label htmlFor="a-recipient" className="block text-sm text-gray-700 mb-1 font-medium">
                Nama Penerima
              </label>
              <input
                id="a-recipient"
                required
                value={form.recipientName}
                onChange={(e) => set("recipientName", e.target.value)}
                className={`${inputClass} bg-white`}
              />
            </div>
            <div>
              <label htmlFor="a-phone" className="block text-sm text-gray-700 mb-1 font-medium">
                Telepon
              </label>
              <input
                id="a-phone"
                value={form.phone}
                onChange={(e) => set("phone", e.target.value)}
                placeholder="Kosongkan untuk memakai nomor akun"
                className={`${inputClass} bg-white`}
              />
            </div>
            <div>
              <label htmlFor="a-postal" className="block text-sm text-gray-700 mb-1 font-medium">
                Kode Pos
              </label>
              <input
                id="a-postal"
                required
                value={form.postalCode}
                onChange={(e) => set("postalCode", e.target.value)}
                className={`${inputClass} bg-white`}
              />
            </div>
            <div>
              <label htmlFor="a-province" className="block text-sm text-gray-700 mb-1 font-medium">
                Provinsi
              </label>
              <input
                id="a-province"
                required
                value={form.province}
                onChange={(e) => set("province", e.target.value)}
                className={`${inputClass} bg-white`}
              />
            </div>
            <div>
              <label htmlFor="a-city" className="block text-sm text-gray-700 mb-1 font-medium">
                Kota / Kabupaten
              </label>
              <input
                id="a-city"
                required
                value={form.city}
                onChange={(e) => set("city", e.target.value)}
                className={`${inputClass} bg-white`}
              />
            </div>
            <div>
              <label htmlFor="a-district" className="block text-sm text-gray-700 mb-1 font-medium">
                Kecamatan
              </label>
              <input
                id="a-district"
                required
                value={form.district}
                onChange={(e) => set("district", e.target.value)}
                className={`${inputClass} bg-white`}
              />
            </div>
            <div>
              <label htmlFor="a-village" className="block text-sm text-gray-700 mb-1 font-medium">
                Kelurahan / Desa
              </label>
              <input
                id="a-village"
                required
                value={form.village}
                onChange={(e) => set("village", e.target.value)}
                className={`${inputClass} bg-white`}
              />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="a-street" className="block text-sm text-gray-700 mb-1 font-medium">
                Alamat Lengkap
              </label>
              <textarea
                id="a-street"
                required
                rows={3}
                value={form.street}
                onChange={(e) => set("street", e.target.value)}
                placeholder="Nama jalan, nomor rumah, RT/RW"
                className={`${inputClass} bg-white`}
              />
            </div>
          </div>

          <label className="flex items-center gap-2 mt-4 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={form.isDefault}
              onChange={(e) => set("isDefault", e.target.checked)}
            />
            Jadikan alamat utama
          </label>

          <div className="flex gap-3 mt-5">
            <button
              type="submit"
              disabled={busy}
              className="font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors px-6 py-2.5 disabled:opacity-60"
            >
              {editingId ? "Simpan Perubahan" : "Simpan Alamat"}
            </button>
            <button
              type="button"
              onClick={reset}
              className="font-medium rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors px-6 py-2.5"
            >
              Batal
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <p className="text-center text-gray-500">Memuat alamat...</p>
      ) : addresses.length === 0 ? (
        <div className="bg-gray-50 rounded-2xl border border-dashed border-gray-300 p-10 text-center">
          <div className="flex justify-center text-gray-300 mb-3">
            <MapPin size={44} />
          </div>
          <h3 className="text-lg font-bold text-gray-800 mb-1">Belum ada alamat</h3>
          <p className="text-gray-600 text-sm">
            Tambahkan alamat pengiriman agar proses pemesanan lebih cepat.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {addresses.map((a) => (
            <li
              key={a._id}
              className={`bg-gray-50 rounded-2xl p-4 border-2 ${
                a.isDefault ? "border-blue-500" : "border-gray-200"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-gray-800">{a.label}</span>
                    {a.isDefault && (
                      <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-700 text-xs px-2.5 py-1 rounded-full font-medium">
                        <Star size={12} fill="currentColor" /> Utama
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-700 font-medium">
                    {a.recipientName}
                    {a.phone ? ` · ${a.phone}` : ""}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    {a.street}, {a.village}, {a.district}, {a.city}, {a.province} {a.postalCode}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  {deletingId === a._id ? (
                    <>
                      <span className="text-sm text-gray-600">Hapus?</span>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => remove(a._id)}
                        className="text-sm font-medium rounded-lg bg-red-600 text-white hover:bg-red-700 px-3 py-1.5 disabled:opacity-60"
                      >
                        Ya
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeletingId(null)}
                        className="text-sm font-medium rounded-lg border border-gray-300 text-gray-700 hover:bg-white px-3 py-1.5"
                      >
                        Tidak
                      </button>
                    </>
                  ) : (
                    <>
                      {!a.isDefault && (
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => makeDefault(a._id)}
                          className="p-2 rounded-lg text-amber-500 hover:bg-amber-50 disabled:opacity-50"
                          title="Jadikan alamat utama"
                          aria-label={`Jadikan ${a.label} alamat utama`}
                        >
                          <Star size={18} />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => startEdit(a)}
                        className="p-2 rounded-lg text-blue-600 hover:bg-blue-50"
                        title="Ubah alamat"
                        aria-label={`Ubah ${a.label}`}
                      >
                        <Pencil size={18} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeletingId(a._id)}
                        className="p-2 rounded-lg text-red-500 hover:bg-red-50"
                        title="Hapus alamat"
                        aria-label={`Hapus ${a.label}`}
                      >
                        <Trash2 size={18} />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
