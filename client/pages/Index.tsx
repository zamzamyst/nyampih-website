import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { usePageTitle } from "@/hooks/use-page-title";

export default function Index() {
  usePageTitle("Beranda");
  const stats = [
    { icon: "👥", number: "5,000+", label: "Pelanggan Aktif" },
    { icon: "♻️", number: "250", label: "Ton Sampah Diolah" },
    { icon: "🌍", number: "1,200", label: "Ton CO₂ Berkurang" },
    { icon: "📈", number: "95%", label: "Tingkat Kepuasan" },
  ];

  const services = [
    {
      title: "Sampah Organik",
      description: "Pengelolaan sampah organik menjadi kompos berkualitas",
      icon: "🍃",
    },
    {
      title: "Sampah Non-Organik",
      description: "Daur ulang sampah non-organik menjadi produk bernilai",
      icon: "♻️",
    },
    {
      title: "Edukasi Lingkungan",
      description: "Program edukasi dan pelatihan pengelolaan sampah",
      icon: "📚",
    },
    {
      title: "CSR Partnership",
      description: "Kolaborasi dengan perusahaan untuk program CSR",
      icon: "🤝",
    },
  ];

  const articles = [
    {
      tag: "Organik",
      title: "Tips Mengelola Sampah Organik di Rumah",
      description:
        "Pelajari cara mudah mengolah sampah organik menjadi kompos berkualitas...",
    },
    {
      tag: "Organik",
      title: "Tips Mengelola Sampah Organik di Rumah",
      description:
        "Pelajari cara mudah mengolah sampah organik menjadi kompos berkualitas...",
    },
    {
      tag: "Organik",
      title: "Tips Mengelola Sampah Organik di Rumah",
      description:
        "Pelajari cara mudah mengolah sampah organik menjadi kompos berkualitas...",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="w-full">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6 lg:space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center rounded-full border border-nyampih-primary-100 bg-nyampih-primary-50 px-4 py-2">
                <span className="text-sm font-normal text-nyampih-primary-500">
                  ♻️ Platform Pengelolaan Sampah Terpadu
                </span>
              </div>

              {/* Heading */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-gray-900 leading-tight">
                NYAMPIH - Nyampah Pilih-pilih
              </h1>

              {/* Paragraph */}
              <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
                Bersama NYAMPIH, kelola sampah Anda dengan bijak. Dari organik
                hingga non-organik, kami mengubah sampah menjadi sumber daya
                bernilai untuk masa depan yang lebih hijau.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  to="/pickup"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-nyampih-primary-500 px-6 py-3 font-roboto text-sm font-medium text-white hover:bg-nyampih-primary-600 transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M5.3335 1.3335V4.00016"
                      stroke="white"
                      strokeWidth="1.33333"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M10.6665 1.3335V4.00016"
                      stroke="white"
                      strokeWidth="1.33333"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12.6667 2.6665H3.33333C2.59695 2.6665 2 3.26346 2 3.99984V13.3332C2 14.0696 2.59695 14.6665 3.33333 14.6665H12.6667C13.403 14.6665 14 14.0696 14 13.3332V3.99984C14 3.26346 13.403 2.6665 12.6667 2.6665Z"
                      stroke="white"
                      strokeWidth="1.33333"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M2 6.6665H14"
                      stroke="white"
                      strokeWidth="1.33333"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Jadwalkan Pickup Sekarang
                </Link>
                <Link
                  to="/layanan"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-nyampih-primary-500 px-6 py-3 font-roboto text-sm font-medium text-nyampih-primary-500 hover:bg-nyampih-primary-50 transition-colors"
                >
                  Pelajari Layanan Kami
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M3.3335 8H12.6668"
                      stroke="currentColor"
                      strokeWidth="1.33333"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M8 3.3335L12.6667 8.00016L8 12.6668"
                      stroke="currentColor"
                      strokeWidth="1.33333"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Right Side - Placeholder for image */}
            <div className="hidden lg:block bg-gradient-to-br from-nyampih-primary-50 to-blue-50 rounded-lg h-96"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="w-full border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="rounded-lg border-2 border-nyampih-primary-300 bg-white p-6 sm:p-8"
              >
                <div className="flex items-start justify-center mb-4">
                  <span className="text-3xl sm:text-4xl">{stat.icon}</span>
                </div>
                <div className="text-2xl sm:text-3xl font-normal text-gray-900 text-center mb-2">
                  {stat.number}
                </div>
                <div className="text-sm sm:text-base text-gray-600 text-center">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="w-full bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          {/* Header */}
          <div className="mb-12 flex flex-col items-center text-center space-y-4">
            <div className="inline-flex items-center rounded-full border border-nyampih-primary-100 bg-nyampih-primary-50 px-4 py-2">
              <span className="text-sm font-normal text-nyampih-primary-500">
                Layanan Kami
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-gray-900">
              Solusi Lengkap Pengelolaan Sampah
            </h2>
            <p className="max-w-2xl text-base sm:text-lg text-gray-600">
              Kami menyediakan berbagai layanan pengelolaan sampah yang ramah
              lingkungan dan berkelanjutan
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="rounded-xl border-2 border-gray-200 bg-white p-6 sm:p-8 hover:shadow-md transition-shadow"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-nyampih-primary-500">
                  <span className="text-2xl text-white">{service.icon}</span>
                </div>
                <h3 className="mb-3 text-lg font-normal text-gray-900">
                  {service.title}
                </h3>
                <p className="text-base text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>

          {/* View All Button */}
          <div className="flex justify-center">
            <button className="inline-flex items-center justify-center gap-2 rounded-md border border-nyampih-primary-500 px-6 py-3 font-roboto text-sm font-medium text-nyampih-primary-500 hover:bg-nyampih-primary-50 transition-colors">
              Lihat Semua Layanan
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3.3335 8H12.6668"
                  stroke="currentColor"
                  strokeWidth="1.33333"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M8 3.3335L12.6667 8.00016L8 12.6668"
                  stroke="currentColor"
                  strokeWidth="1.33333"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full bg-nyampih-primary-500 text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col items-center text-center space-y-6">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal leading-tight">
              Mulai Kelola Sampah Anda Hari Ini
            </h2>
            <p className="max-w-2xl text-base sm:text-lg text-white">
              Bergabunglah dengan ribuan pelanggan yang telah mempercayai
              NYAMPIH untuk pengelolaan sampah yang lebih baik
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                to="/pickup"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-3 font-roboto text-sm font-medium text-nyampih-primary-500 hover:bg-gray-100 transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M5.3335 1.3335V4.00016"
                    stroke="#00a9a9"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M10.6665 1.3335V4.00016"
                    stroke="#00a9a9"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12.6667 2.6665H3.33333C2.59695 2.6665 2 3.26346 2 3.99984V13.3332C2 14.0696 2.59695 14.6665 3.33333 14.6665H12.6667C13.403 14.6665 14 14.0696 14 13.3332V3.99984C14 3.26346 13.403 2.6665 12.6667 2.6665Z"
                    stroke="#00a9a9"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M2 6.6665H14"
                    stroke="#00a9a9"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Jadwalkan Pickup
              </Link>
              <Link
                to="/kontak"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-white px-6 py-3 font-roboto text-sm font-medium text-white hover:bg-nyampih-primary-600 transition-colors"
              >
                Hubungi Kami
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Articles Section */}
      <section className="w-full bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          {/* Header */}
          <div className="mb-12 flex flex-col items-center text-center space-y-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-gray-900">
              Artikel & Edukasi Terbaru
            </h2>
            <p className="max-w-2xl text-base sm:text-lg text-gray-600">
              Pelajari lebih lanjut tentang pengelolaan sampah dan lingkungan
            </p>
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {articles.map((article, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-gray-200 bg-white overflow-hidden hover:shadow-md transition-shadow"
              >
                {/* Article Image Placeholder */}
                <div className="w-full h-48 bg-gradient-to-br from-nyampih-primary-100 to-blue-100"></div>

                {/* Article Content */}
                <div className="p-6 sm:p-8">
                  <div className="inline-flex items-center rounded-full bg-nyampih-primary-50 px-3 py-1 mb-4">
                    <span className="text-xs sm:text-sm font-normal text-nyampih-primary-500">
                      {article.tag}
                    </span>
                  </div>
                  <h3 className="mb-3 text-lg sm:text-xl font-normal text-gray-900">
                    {article.title}
                  </h3>
                  <p className="mb-4 text-base text-gray-600">
                    {article.description}
                  </p>
                  <button className="inline-flex items-center justify-center gap-2 font-roboto text-sm font-medium text-nyampih-primary-500 hover:text-nyampih-primary-600 transition-colors">
                    Baca Selengkapnya
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M3.3335 8H12.6668"
                        stroke="currentColor"
                        strokeWidth="1.33333"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M8 3.3335L12.6667 8.00016L8 12.6668"
                        stroke="currentColor"
                        strokeWidth="1.33333"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* View All Button */}
          <div className="flex justify-center">
            <button className="inline-flex items-center justify-center gap-2 rounded-md border border-nyampih-primary-500 px-6 py-3 font-roboto text-sm font-medium text-nyampih-primary-500 hover:bg-nyampih-primary-50 transition-colors">
              Lihat Semua Artikel
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3.3335 8H12.6668"
                  stroke="currentColor"
                  strokeWidth="1.33333"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M8 3.3335L12.6667 8.00016L8 12.6668"
                  stroke="currentColor"
                  strokeWidth="1.33333"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
