import { useState, type FormEvent } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "../../context/authContext";

const inputClass =
  "w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none";

interface AdminRow {
  id: string;
  name: string;
  email: string;
  phone: string;
  saved: boolean;
}

const emptyForm = { name: "", email: "", phone: "", password: "" };

export default function AdminsPage() {
  const { user } = useAuth();
  const [admins, setAdmins] = useState<AdminRow[]>(() =>
    user
      ? [
          {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            saved: true,
          },
        ]
      : [],
  );
  const [form, setForm] = useState(emptyForm);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const set = (k: keyof typeof emptyForm, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (form.password.length < 6) {
      setError("Password minimal 6 karakter.");
      return;
    }
    if (admins.some((a) => a.email.toLowerCase() === form.email.toLowerCase())) {
      setError("Email sudah terdaftar.");
      return;
    }
    setError("");

    // TODO: kirim ke endpoint backend untuk membuat akun admin (nama, email,
    // telepon, password, role: "admin"). Password tidak disimpan di state daftar.
    setAdmins((prev) => [
      ...prev,
      {
        id: `local-${Date.now()}`,
        name: form.name,
        email: form.email,
        phone: form.phone,
        saved: false,
      },
    ]);
    setForm(emptyForm);
    setShowPassword(false);
  };

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800">Akun Admin</h2>
        <p className="text-gray-600 mt-1">Kelola akun yang bisa masuk ke panel admin.</p>
      </div>

      <div className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-2xl px-5 py-4 mb-6">
        Penambahan admin belum terhubung ke backend. Akun yang ditambahkan di sini
        hanya muncul di daftar sementara dan belum bisa dipakai untuk login.
      </div>

      <form onSubmit={submit} className="bg-white rounded-2xl shadow-sm p-6 mb-8">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Tambah Admin</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="a-name" className="block text-sm text-gray-700 mb-1 font-medium">
              Nama Lengkap
            </label>
            <input
              id="a-name"
              required
              autoComplete="off"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="a-email" className="block text-sm text-gray-700 mb-1 font-medium">
              Email
            </label>
            <input
              id="a-email"
              type="email"
              required
              autoComplete="off"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="a-phone" className="block text-sm text-gray-700 mb-1 font-medium">
              Nomor Telepon
            </label>
            <input
              id="a-phone"
              type="tel"
              required
              autoComplete="off"
              value={form.phone}
              onChange={(e) => set("phone", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="a-password" className="block text-sm text-gray-700 mb-1 font-medium">
              Password
            </label>
            <div className="relative">
              <input
                id="a-password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="new-password"
                value={form.password}
                onChange={(e) => set("password", e.target.value)}
                placeholder="Minimal 6 karakter"
                className={`${inputClass} pr-12`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute inset-y-0 right-0 px-4 flex items-center text-gray-500 hover:text-blue-600 transition-colors"
                aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
              >
                {showPassword ? (
                  <EyeOff size={20} aria-hidden="true" />
                ) : (
                  <Eye size={20} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {error && (
          <p role="alert" className="text-sm text-red-600 mt-3">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="mt-5 font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors px-6 py-2.5"
        >
          Tambah Admin
        </button>
      </form>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left">
            <thead className="bg-blue-50 text-gray-600">
              <tr>
                <th className="px-6 py-4 font-medium">Nama</th>
                <th className="px-4 py-4 font-medium">Email</th>
                <th className="px-4 py-4 font-medium">Telepon</th>
                <th className="px-4 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {admins.map((a) => (
                <tr key={a.id}>
                  <td className="px-6 py-4 font-medium text-gray-800">{a.name}</td>
                  <td className="px-4 py-4 text-gray-700">{a.email}</td>
                  <td className="px-4 py-4 text-gray-700">{a.phone}</td>
                  <td className="px-4 py-4">
                    {a.saved ? (
                      <span className="inline-block bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full font-medium">
                        Aktif
                      </span>
                    ) : (
                      <span className="inline-block bg-amber-100 text-amber-800 text-xs px-3 py-1 rounded-full font-medium">
                        Belum tersimpan
                      </span>
                    )}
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
