import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import homeImage from "../assets/home-image.jpg";
import tentangKami from "../assets/tentang-kami.jpg";
import { CONTACT } from "../data/products";
import { useCatalog } from "../context/catalogContext";
import CategoryCard from "../components/CategoryCard";
import ProductCard from "../components/ProductCard";
import SectionHeading from "../components/SectionHeading";

const stats = [
  { value: "10+", label: "Tahun Pengalaman" },
  { value: "5000+", label: "Pelanggan Puas" },
  { value: "100%", label: "Garansi Kualitas" },
  { value: "24 Jam", label: "Respon Cepat" },
];

const inputClass =
  "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none";

export default function HomePage() {
  const { categories, products, loading, error } = useCatalog();
  const [showAllCategories, setShowAllCategories] = useState(false);
  const visibleCategories = showAllCategories
    ? categories
    : categories.slice(0, 3);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const text = [
      "Halo Dani Konveksi,",
      `Nama: ${name}`,
      `Email: ${email}`,
      "",
      message,
    ].join("\n");
    window.open(
      `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <>
      {/* HERO */}
      <section
        id="home"
        className="pt-28 pb-16 bg-gradient-to-r from-blue-50 to-indigo-100"
      >
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 flex flex-col md:flex-row items-center gap-8">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6 leading-tight">
              Produksi Baju Berkualitas{" "}
              <span className="text-blue-600">Custom</span>
              <br className="hidden md:block" />
              Sesuai Keinginan Anda
            </h1>
            <p className="text-base md:text-lg text-gray-600 mb-8 max-w-lg">
              Konveksi baju dengan pengalaman 10+ tahun, melayani pesanan partai
              besar maupun satuan dengan kualitas terbaik dan harga kompetitif.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#products"
                className="text-center font-medium rounded-lg transition-colors bg-blue-600 text-white hover:bg-blue-700 px-8 py-4 text-lg flex-1 sm:flex-none"
              >
                Lihat Produk
              </a>
              <a
                href="#contact"
                className="text-center font-medium rounded-lg transition-colors bg-white text-blue-600 border-2 border-blue-600 hover:bg-blue-50 px-8 py-4 text-lg flex-1 sm:flex-none"
              >
                Hubungi Kami
              </a>
            </div>
          </div>

          <div className="md:w-1/2 flex justify-center">
            <div className="relative bg-white rounded-2xl shadow-2xl p-6 overflow-hidden border border-gray-100 w-full max-w-md">
              <div className="relative">
                <img
                  src={homeImage}
                  alt="Workshop Dani Konveksi"
                  className="rounded-xl w-full h-80 object-cover"
                />
                <div className="absolute top-4 right-4 bg-blue-600 text-white text-xs font-medium px-3 py-1 rounded-full shadow-lg">
                  Workshop Kami
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KATEGORI */}
      <section id="categories" className="scroll-mt-20 py-16 bg-white">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <SectionHeading
            title="Kategori Produk"
            subtitle="Temukan berbagai jenis pakaian yang kami produksi dengan kualitas terbaik dan harga terjangkau"
          />
          {error && (
            <p role="alert" className="text-center text-red-600 mb-6">
              {error}
            </p>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleCategories.map((c) => (
              <CategoryCard
                key={c.id}
                name={c.name}
                slug={c.slug}
                description={c.description}
                image={
                  c.image?.url ??
                  products.find((p) => p.categoryId === c.id && p.images[0])?.images[0]?.url
                }
                count={
                  c.productCount ??
                  products.filter((p) => p.categoryId === c.id).length
                }
              />
            ))}
          </div>
          {categories.length > 3 && (
            <div className="text-center mt-10">
              <button
                type="button"
                onClick={() => setShowAllCategories((s) => !s)}
                className="font-medium rounded-lg border-2 border-blue-600 text-blue-600 hover:bg-blue-50 transition-colors px-8 py-3"
              >
                {showAllCategories
                  ? "Tampilkan Lebih Sedikit"
                  : `Lihat Semua Kategori (${categories.length})`}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* PRODUK */}
      <section id="products" className="scroll-mt-20 py-16 bg-gray-50">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <SectionHeading
            title="Produk Unggulan"
            subtitle="Produk-produk terbaik kami yang dibuat dengan bahan premium dan jahitan berkualitas"
          />
          {loading && products.length === 0 ? (
            <p className="text-center text-gray-500">Memuat produk...</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
          <div className="text-center mt-12">
            <Link
              to="/keranjang"
              className="inline-block font-medium rounded-lg transition-opacity bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:opacity-90 px-8 py-4 text-lg"
            >
              Pesan Sekarang
            </Link>
          </div>
        </div>
      </section>

      {/* TENTANG */}
      <section id="about" className="scroll-mt-20 py-16 bg-white">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-amber-300 to-amber-500 rounded-3xl blur opacity-20"></div>
              <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 h-96">
                <img
                  src={tentangKami}
                  alt="Workshop Dani Konveksi"
                  className="w-full h-full object-cover rounded-xl"
                />
                <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                  Workshop Kami
                </div>
              </div>
            </div>
          </div>

          <div className="md:w-1/2 md:pl-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Tentang Dani Konveksi
            </h2>
            <p className="text-gray-600 mb-6">
              Berdiri sejak 2010, Dani Konveksi telah melayani ribuan pelanggan
              dari berbagai kalangan, mulai dari perusahaan besar, komunitas,
              hingga perorangan. Kami berkomitmen untuk memberikan produk
              berkualitas dengan harga terbaik.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="text-3xl font-bold text-blue-600">
                    {s.value}
                  </div>
                  <div className="text-gray-600">{s.label}</div>
                </div>
              ))}
            </div>
            <a
              href="#contact"
              className="inline-block font-medium rounded-lg transition-colors bg-blue-600 text-white hover:bg-blue-700 px-6 py-3 text-base"
            >
              Hubungi Kami
            </a>
          </div>
        </div>
      </section>

      {/* KONTAK */}
      <section
        id="contact"
        className="scroll-mt-20 py-16 bg-gradient-to-br from-blue-50 to-indigo-100"
      >
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <SectionHeading
            title="Hubungi Kami"
            subtitle="Siap memproduksi baju sesuai kebutuhan Anda? Hubungi kami sekarang untuk konsultasi gratis!"
          />
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <form onSubmit={submit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-gray-700 mb-2 font-medium"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Masukkan nama Anda"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-gray-700 mb-2 font-medium"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Masukkan email Anda"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-gray-700 mb-2 font-medium"
                  >
                    Pesan
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tulis pesan Anda di sini..."
                    className={inputClass}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full font-medium rounded-lg transition-colors bg-blue-600 text-white hover:bg-blue-700 px-6 py-3 text-base"
                >
                  Kirim Pesan
                </button>
              </form>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">
                    Informasi Kontak
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-4">
                      <div className="mt-1">📍</div>
                      <div>
                        <p className="font-medium">Alamat</p>
                        <p className="text-gray-600">{CONTACT.address}</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="mt-1">📱</div>
                      <div>
                        <p className="font-medium">Telepon</p>
                        <p className="text-gray-600">
                          {CONTACT.whatsappDisplay} (WhatsApp)
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="mt-1">✉️</div>
                      <div>
                        <p className="font-medium">Email</p>
                        <p className="text-gray-600">{CONTACT.email}</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="mt-1">🕒</div>
                      <div>
                        <p className="font-medium">Jam Operasional</p>
                        {CONTACT.hours.map((h) => (
                          <p key={h.day} className="text-gray-600">
                            {h.day}: {h.time}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">
                    Lokasi Workshop
                  </h3>
                  <iframe
                    title="Lokasi Dani Konveksi"
                    src={CONTACT.mapsEmbed}
                    className="w-full h-64 rounded-xl border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
