import { useState, type FormEvent } from "react";
import { KeyRound, MapPin, UserRound } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import AddressManager from "../components/AddressManager";
import { ApiError, changePassword, updateProfile } from "../lib/api";
import { useAuth } from "../context/authContext";

const inputClass =
  "w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none";

type Tab = "account" | "addresses" | "password";

const tabs: { id: Tab; label: string; icon: typeof UserRound }[] = [
  { id: "account", label: "Akun", icon: UserRound },
  { id: "addresses", label: "Alamat", icon: MapPin },
  { id: "password", label: "Password", icon: KeyRound },
];

export default function ProfilePage() {
  const { user, signIn } = useAuth();
  const [tab, setTab] = useState<Tab>("account");

  // --- Tab Akun ---
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [accountError, setAccountError] = useState("");
  const [accountSuccess, setAccountSuccess] = useState("");
  const [accountBusy, setAccountBusy] = useState(false);

  const submitAccount = async (e: FormEvent) => {
    e.preventDefault();
    setAccountError("");
    setAccountSuccess("");

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setAccountError("Nama, email, dan nomor HP wajib diisi.");
      return;
    }

    setAccountBusy(true);
    try {
      const res = await updateProfile({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
      });
      signIn(res.data);
      setAccountSuccess("Profil berhasil diperbarui.");
    } catch (err) {
      setAccountError(
        err instanceof ApiError ? err.message : "Gagal memperbarui profil.",
      );
    } finally {
      setAccountBusy(false);
    }
  };

  // --- Tab Password ---
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");
  const [passwordBusy, setPasswordBusy] = useState(false);

  const submitPassword = async (e: FormEvent) => {
    e.preventDefault();
    setPasswordError("");
    setPasswordSuccess("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError("Semua field password wajib diisi.");
      return;
    }
    if (newPassword.length < 6) {
      setPasswordError("Password baru minimal 6 karakter.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError("Konfirmasi password tidak cocok.");
      return;
    }

    setPasswordBusy(true);
    try {
      await changePassword({ currentPassword, newPassword });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setPasswordSuccess("Password berhasil diperbarui.");
    } catch (err) {
      setPasswordError(
        err instanceof ApiError ? err.message : "Gagal memperbarui password.",
      );
    } finally {
      setPasswordBusy(false);
    }
  };

  return (
    <section className="pt-28 pb-16 bg-gray-50 min-h-[80vh]">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 max-w-4xl">
        <SectionHeading
          title="Profil Saya"
          subtitle="Kelola informasi akun, alamat pengiriman, dan password Anda."
        />

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          {/* Tab */}
          <div className="flex border-b border-gray-200 overflow-x-auto">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`flex items-center gap-2 px-6 py-4 font-medium whitespace-nowrap transition-colors border-b-2 ${
                  tab === id
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-800"
                }`}
              >
                <Icon size={18} />
                {label}
              </button>
            ))}
          </div>

          <div className="p-6 sm:p-8">
            {tab === "account" && (
              <form onSubmit={submitAccount} className="max-w-xl">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Informasi Akun</h3>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="p-name" className="block text-sm text-gray-700 mb-1 font-medium">
                      Nama Lengkap
                    </label>
                    <input
                      id="p-name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="p-email" className="block text-sm text-gray-700 mb-1 font-medium">
                      Email
                    </label>
                    <input
                      id="p-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="p-phone" className="block text-sm text-gray-700 mb-1 font-medium">
                      Nomor HP
                    </label>
                    <input
                      id="p-phone"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="08xxxxxxxxxx"
                      className={inputClass}
                    />
                  </div>
                </div>

                {accountError && (
                  <p role="alert" className="text-sm text-red-600 mt-4">
                    {accountError}
                  </p>
                )}
                {accountSuccess && (
                  <p role="status" className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-4 py-3 mt-4">
                    {accountSuccess}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={accountBusy}
                  className="mt-5 font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors px-6 py-2.5 disabled:opacity-60"
                >
                  {accountBusy ? "Menyimpan..." : "Simpan Perubahan"}
                </button>
              </form>
            )}

            {tab === "addresses" && (
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-1">Alamat Pengiriman</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Alamat utama akan dipakai sebagai alamat pengiriman default.
                </p>
                <AddressManager />
              </div>
            )}

            {tab === "password" && (
              <form onSubmit={submitPassword} className="max-w-xl">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Ubah Password</h3>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="p-current" className="block text-sm text-gray-700 mb-1 font-medium">
                      Password Saat Ini
                    </label>
                    <input
                      id="p-current"
                      type="password"
                      required
                      autoComplete="current-password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="p-new" className="block text-sm text-gray-700 mb-1 font-medium">
                      Password Baru
                    </label>
                    <input
                      id="p-new"
                      type="password"
                      required
                      autoComplete="new-password"
                      minLength={6}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className={inputClass}
                    />
                    <p className="text-xs text-gray-500 mt-1">Minimal 6 karakter.</p>
                  </div>
                  <div>
                    <label htmlFor="p-confirm" className="block text-sm text-gray-700 mb-1 font-medium">
                      Konfirmasi Password Baru
                    </label>
                    <input
                      id="p-confirm"
                      type="password"
                      required
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                {passwordError && (
                  <p role="alert" className="text-sm text-red-600 mt-4">
                    {passwordError}
                  </p>
                )}
                {passwordSuccess && (
                  <p role="status" className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-4 py-3 mt-4">
                    {passwordSuccess}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={passwordBusy}
                  className="mt-5 font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors px-6 py-2.5 disabled:opacity-60"
                >
                  {passwordBusy ? "Menyimpan..." : "Ubah Password"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
