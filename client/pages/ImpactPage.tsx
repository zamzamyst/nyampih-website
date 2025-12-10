import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import {
  Recycle,
  Wind,
  Users,
  TrendingUp,
  Award,
  BarChart3,
} from "lucide-react";
import { usePageTitle } from "@/hooks/use-page-title";

export default function ImpactPage() {
  usePageTitle("Impact");
  const impactStats = [
    {
      icon: Recycle,
      number: "250",
      unit: "Ton",
      title: "Sampah Diolah",
      description: "Total sampah yang berhasil didaur ulang tahun ini",
      color: "bg-nyampih-primary-100",
    },
    {
      icon: Wind,
      number: "1,200",
      unit: "Ton",
      title: "CO₂ Berkurang",
      description: "Pengurangan emisi karbon setara dengan...",
      color: "bg-nyampih-primary-100",
    },
    {
      icon: Users,
      number: "5,000+",
      unit: "",
      title: "Pelanggan Aktif",
      description: "Rumah tangga dan bisnis yang bergabung",
      color: "bg-nyampih-primary-100",
    },
    {
      icon: TrendingUp,
      number: "95%",
      unit: "",
      title: "Tingkat Kepuasan",
      description: "Rating dari pelanggan kami",
      color: "bg-nyampih-primary-100",
    },
  ];

  const communityPartners = [
    {
      id: 1,
      name: "Kelurahan Menteng",
      category: "Pemerintah Lokal",
      since: "Sejak 2022",
      description: "Program pengelolaan sampah terpadu untuk 500 KK",
      impact: "15 ton/bulan sampah terolah",
      icon: Award,
    },
    {
      id: 2,
      name: "Komplek Graha Hijau",
      category: "Komunitas Perumahan",
      since: "Sejak 2023",
      description: "Implementasi bank sampah dan composting komunal",
      impact: "8 ton/bulan sampah terolah",
      icon: Award,
    },
    {
      id: 3,
      name: "RT 05 RW 08 Cijantung",
      category: "Komunitas RT/RW",
      since: "Sejak 2023",
      description: "Edukasi dan pengelolaan sampah organik warga",
      impact: "5 ton/bulan sampah terolah",
      icon: Award,
    },
    {
      id: 4,
      name: "Sekolah Hijau Nusantara",
      category: "Institusi Pendidikan",
      since: "Sejak 2024",
      description: "Program zero waste dan edukasi lingkungan siswa",
      impact: "3 ton/bulan sampah terolah",
      icon: Award,
    },
  ];

  const successStories = [
    {
      id: 1,
      title: "Komplek Graha Hijau Menjadi Percontohan",
      location: "Komplek Graha Hijau",
      description:
        "Dalam 1 tahun, komplek dengan 200 KK ini berhasil mengurangi 80% sampah yang dibuang ke TPA. Program composting komunal menghasilkan pupuk yang dibagikan gratis untuk taman komplek.",
      achievement: "Penghargaan Lingkungan Hidup Kota Tangerang 2023",
      type: "Video",
    },
    {
      id: 2,
      title: "Bank Sampah RT 05 Raih Pendapatan Tambahan",
      location: "RT 05 RW 08 Cijantung",
      description:
        "Bank sampah yang dikelola ibu-ibu PKK berhasil menghasilkan pendapatan Rp 5 juta per bulan dari penjualan sampah daur ulang. Dana digunakan untuk kegiatan sosial warga.",
      achievement: "Peningkatan ekonomi komunitas 30%",
      type: "Video",
    },
    {
      id: 3,
      title: "Sekolah Hijau: Generasi Peduli Lingkungan",
      location: "Sekolah Hijau Nusantara",
      description:
        "Program edukasi lingkungan NYAMPIH mengubah mindset 500 siswa. Kini sekolah memiliki kebun organik dari kompos sendiri dan kantin bebas plastik sekali pakai.",
      achievement: "Sertifikasi Sekolah Adiwiyata 2024",
      type: "Video",
    },
  ];

  const environmentalData = [
    {
      label: "Setara dengan",
      number: "50,000",
      unit: "Pohon ditanam",
      color: "text-nyampih-primary-500",
    },
    {
      label: "Menyelamatkan",
      number: "100 TPA",
      unit: "Dari overflow",
      color: "text-blue-600",
    },
    {
      label: "Menghemat",
      number: "500M",
      unit: "Liter air",
      color: "text-purple-600",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Breadcrumb */}
      <div className="border-b border-gray-200 px-4 py-3 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-2 text-sm">
            <Link
              to="/"
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Beranda
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">
              Impact & Komunitas
            </span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-b from-blue-50 to-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-nyampih-primary-500 px-4 py-2">
            <span className="text-sm font-medium text-nyampih-primary-500">
              Impact & Komunitas
            </span>
          </div>
          <h1 className="mb-6 text-3xl font-bold text-gray-900 sm:text-4xl">
            Dampak Nyata untuk Lingkungan
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            Bersama mitra komunitas, kami menciptakan perubahan positif untuk
            lingkungan yang lebih hijau dan berkelanjutan
          </p>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="border-t border-gray-200 bg-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              Statistik Dampak NYAMPIH
            </h2>
            <p className="text-gray-600">
              Data impact lingkungan yang kami ciptakan bersama
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {impactStats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div
                  key={index}
                  className="rounded-xl border-2 border-nyampih-primary-300 bg-white p-6"
                >
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-nyampih-primary-100">
                    <IconComponent className="h-8 w-8 text-nyampih-primary-500" />
                  </div>
                  <div className="mb-2 flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-nyampih-primary-500">
                      {stat.number}
                    </span>
                    {stat.unit && (
                      <span className="text-lg font-semibold text-nyampih-primary-500">
                        {stat.unit}
                      </span>
                    )}
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-gray-900">
                    {stat.title}
                  </h3>
                  <p className="text-sm text-gray-600">{stat.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Environmental Impact Visualization */}
      <div className="border-t border-gray-200 bg-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 rounded-xl border-2 border-gray-200 p-8">
            <h3 className="mb-6 text-center text-xl font-semibold text-gray-900">
              Visualisasi Dampak Lingkungan
            </h3>

            {/* Placeholder Chart */}
            <div className="mb-8 flex items-center justify-center rounded-lg bg-gradient-to-r from-cyan-100 to-blue-100 py-16">
              <BarChart3 className="h-32 w-32 text-gray-300" />
            </div>

            {/* Environmental Data Grid */}
            <div className="grid gap-6 sm:grid-cols-3">
              {environmentalData.map((item, index) => (
                <div key={index} className="rounded-lg bg-gradient-to-br p-6">
                  <p className="mb-2 text-center text-sm text-gray-600">
                    {item.label}
                  </p>
                  <p
                    className={`mb-1 text-center text-2xl font-bold ${item.color}`}
                  >
                    {item.number}
                  </p>
                  <p className="text-center text-sm text-gray-700">
                    {item.unit}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Community Partners Section */}
      <div className="border-t border-gray-200 bg-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              Profil Mitra Komunitas
            </h2>
            <p className="text-gray-600">
              Komunitas dan institusi yang bermitra dengan NYAMPIH
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
            {communityPartners.map((partner) => (
              <div
                key={partner.id}
                className="rounded-xl border-2 border-gray-200 p-6"
              >
                <div className="mb-4 flex items-start justify-between">
                  <div>
                    <h3 className="mb-2 text-lg font-semibold text-gray-900">
                      {partner.name}
                    </h3>
                    <div className="inline-block rounded-full border border-nyampih-primary-500 px-3 py-1 text-xs font-medium text-nyampih-primary-600">
                      {partner.category}
                    </div>
                  </div>
                  <div className="rounded-full bg-nyampih-primary-500 px-3 py-1 text-xs font-medium text-white">
                    {partner.since}
                  </div>
                </div>

                <p className="mb-4 text-gray-600">{partner.description}</p>

                <div className="rounded-lg border border-nyampih-primary-300 p-3">
                  <Award className="mb-2 h-6 w-6 text-nyampih-primary-500" />
                  <p className="text-sm text-gray-700">
                    <span className="text-xs text-gray-600">Impact:</span>
                  </p>
                  <p className="font-semibold text-nyampih-primary-500">
                    {partner.impact}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Success Stories Section */}
      <div className="border-t border-gray-200 bg-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              Cerita Keberhasilan
            </h2>
            <p className="text-gray-600">
              Success stories dan dokumentasi video dari mitra kami
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {successStories.map((story) => (
              <div
                key={story.id}
                className="overflow-hidden rounded-xl border-2 border-gray-200"
              >
                {/* Story Card Image Area */}
                <div className="relative flex h-48 items-center justify-center bg-gradient-to-br from-cyan-100 to-blue-100">
                  <BarChart3 className="h-16 w-16 text-gray-300" />
                  <div className="absolute bottom-4 right-4 rounded-full bg-nyampih-primary-600 px-3 py-1 text-xs font-medium text-white">
                    {story.type}
                  </div>
                </div>

                {/* Story Card Content */}
                <div className="p-6">
                  <h3 className="mb-2 text-lg font-semibold text-gray-900">
                    {story.title}
                  </h3>
                  <div className="mb-3 inline-block rounded-full border border-nyampih-primary-500 px-3 py-1 text-xs font-medium text-nyampih-primary-600">
                    {story.location}
                  </div>

                  <p className="mb-4 text-sm text-gray-600">
                    {story.description}
                  </p>

                  <div className="rounded-lg border border-nyampih-primary-300 p-3">
                    <Award className="mb-2 h-5 w-5 text-nyampih-primary-500" />
                    <p className="text-xs text-gray-700">Achievement:</p>
                    <p className="text-sm font-semibold text-nyampih-primary-500">
                      {story.achievement}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
