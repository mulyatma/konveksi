import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { ApiError, login } from "../lib/api";
import { useAuth } from "../context/authContext";

const inputClass =
  "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const location = useLocation();
  const registered = (location.state as { registered?: boolean } | null)
    ?.registered;
  const from = (location.state as { from?: string } | null)?.from;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await login({ email, password });
      signIn(res.data);
      navigate(from ?? (res.data.role === "admin" ? "/admin" : "/"));
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Login gagal. Coba lagi.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-[80vh] pt-28 pb-16 bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg p-8">
          <div className="text-center mb-8">
            <div className="inline-block bg-blue-600 text-white p-3 rounded-xl mb-4">
              <span className="text-2xl">👕</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Masuk</h2>
            <p className="text-gray-600 mt-2">
              Masuk ke akun Dani Konveksi Anda
            </p>
          </div>

          <form onSubmit={submit} className="space-y-5" noValidate={false}>
            <div>
              <label
                htmlFor="login-email"
                className="block text-gray-700 mb-2 font-medium"
              >
                Email
              </label>
              <input
                id="login-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-gray-700 mb-2 font-medium"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className={`${inputClass} pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute inset-y-0 right-0 px-4 flex items-center text-gray-500 hover:text-blue-600 transition-colors"
                  aria-label={
                    showPassword ? "Sembunyikan password" : "Tampilkan password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={20} aria-hidden="true" />
                  ) : (
                    <Eye size={20} aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p role="alert" className="text-sm text-red-600">
                {error}
              </p>
            )}
            {registered && !error && (
              <p
                role="status"
                className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-4 py-3"
              >
                Pendaftaran berhasil. Silakan masuk.
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full font-medium rounded-lg transition-colors bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed px-6 py-3 text-base"
            >
              {loading ? "Memproses..." : "Masuk"}
            </button>
          </form>

          <p className="text-center text-sm text-gray-600 mt-6">
            Belum punya akun?{" "}
            <Link
              to="/register"
              className="text-blue-600 font-medium hover:text-blue-800"
            >
              Daftar
            </Link>
          </p>

          <p className="text-center text-sm text-gray-500 mt-3">
            <Link to="/" className="text-blue-600 hover:text-blue-800">
              ← Kembali ke Beranda
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
