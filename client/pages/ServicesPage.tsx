import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PackageModal from "@/components/PackageModal";
import { usePageTitle } from "@/hooks/use-page-title";

interface SelectedPackage {
  name: string;
  description: string;
}

export default function ServicesPage() {
  usePageTitle("Layanan");
  const [activeTab, setActiveTab] = useState(0);
  const [selectedPackage, setSelectedPackage] =
    useState<SelectedPackage | null>(null);

  const serviceTabs = [
    { id: 0, name: "Sampah", icon: "🗑️" },
    { id: 1, name: "Sampah", icon: "🌱" },
    { id: 2, name: "Edukasi", icon: "📚" },
    { id: 3, name: "Partnership", icon: "🤝" },
  ];

  const services = [
    {
      id: 0,
      title: "Pengelolaan Sampah Organik",
      description:
        "Layanan pengumpulan dan pengolahan sampah organik menjadi kompos berkualitas tinggi",
      icon: "🗑️",
      features: [
        "Pengumpulan sampah organik rutin (mingguan)",
        "Pengolahan menjadi kompos berkualitas",
        "Edukasi pemilahan sampah organik",
        "Laporan dampak lingkungan bulanan",
      ],
      processSteps: [
        { step: 1, name: "Permintaan Layanan" },
        { step: 2, name: "Penjadwalan Pickup" },
        { step: 3, name: "Pengumpulan Sampah" },
        { step: 4, name: "Proses Pengolahan" },
        { step: 5, name: "Laporan & Impact", completed: true },
      ],
    },
    {
      id: 1,
      title: "Pengelolaan Sampah Non-Organik",
      description:
        "Layanan pengumpulan dan pemilahan sampah anorganik untuk didaur ulang secara bertanggung jawab",
      icon: "🌱",
      features: [
        "Pengumpulan sampah non-organik 2x/minggu",
        "Pemilahan dan sorting otomatis",
        "Pengiriman ke pusat daur ulang bersertifikat",
        "Laporan dampak pengurangan limbah",
      ],
      processSteps: [
        { step: 1, name: "Permintaan Layanan" },
        { step: 2, name: "Penjadwalan Pickup" },
        { step: 3, name: "Pengumpulan Sampah" },
        { step: 4, name: "Sorting & Pemilahan" },
        { step: 5, name: "Laporan & Impact", completed: true },
      ],
    },
    {
      id: 2,
      title: "Program Edukasi Lingkungan",
      description:
        "Workshop, seminar, dan pelatihan tentang pengelolaan sampah dan lingkungan",
      icon: "📚",
      features: [
        "Workshop pemilahan sampah",
        "Seminar lingkungan untuk komunitas",
        "Pelatihan composting praktis",
        "Program sekolah ramah lingkungan",
      ],
      processSteps: [
        { step: 1, name: "Permintaan Layanan" },
        { step: 2, name: "Penjadwalan Program" },
        { step: 3, name: "Pelaksanaan Workshop" },
        { step: 4, name: "Evaluasi & Feedback" },
        { step: 5, name: "Sertifikat & Report", completed: true },
      ],
    },
    {
      id: 3,
      title: "Partnership & Kolaborasi",
      description:
        "Program kemitraan strategis untuk perusahaan, komunitas, dan organisasi yang peduli lingkungan",
      icon: "🤝",
      features: [
        "Customized waste management solutions",
        "CSR program implementation",
        "Community engagement initiatives",
        "Environmental impact reporting",
      ],
      processSteps: [
        { step: 1, name: "Konsultasi Awal" },
        { step: 2, name: "Desain Program" },
        { step: 3, name: "Implementasi" },
        { step: 4, name: "Monitoring & Evaluation" },
        { step: 5, name: "Impact Report", completed: true },
      ],
    },
  ];

  const pricingPlans = [
    {
      id: "personal",
      name: "Personal",
      price: "50.000",
      description: "Untuk rumah tangga individual",
      features: [
        "Pickup sampah organik 2x/minggu",
        "Pickup sampah non-organik 1x/minggu",
        "Laporan dampak bulanan",
        "Customer support",
      ],
      button: "Pilih Paket",
      isPrimary: false,
    },
    {
      id: "keluarga",
      name: "Keluarga",
      price: "120.000",
      description: "Untuk keluarga besar",
      badge: "Paling Populer",
      features: [
        "Pickup sampah organik 3x/minggu",
        "Pickup sampah non-organik 2x/minggu",
        "Kompos gratis setiap bulan",
        "Laporan dampak bulanan",
        "Priority customer support",
      ],
      button: "Pilih Paket",
      isPrimary: true,
    },
    {
      id: "komunitas",
      name: "Komunitas",
      price: "Custom",
      description: "Untuk komplek/RT/RW",
      features: [
        "Pickup harian",
        "Program edukasi gratis",
        "Dedicated account manager",
        "Laporan dampak & statistik",
        "Sertifikasi komunitas hijau",
      ],
      button: "Hubungi Kami",
      isPrimary: false,
    },
  ];

  return (
    <div className="w-full min-h-screen flex flex-col bg-white">
      <Header />

      {/* Breadcrumb */}
      <div className="w-full border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="text-sm font-normal text-gray-600 hover:text-nyampih-primary-500"
            >
              Beranda
            </Link>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path
                d="M5.25 10.5L8.75 7L5.25 3.5"
                stroke="#6B7280"
                strokeWidth="1.16667"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-sm font-normal text-gray-900">Layanan</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="w-full bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col items-center gap-6 text-center">
            <div className="inline-flex items-center justify-center rounded-md border border-nyampih-primary-600 px-3 py-1">
              <span className="text-xs font-medium text-nyampih-primary-500">
                Layanan Kami
              </span>
            </div>
            <h1 className="font-roboto text-2xl font-normal text-gray-900 sm:text-3xl lg:text-4xl">
              Solusi Lengkap Pengelolaan Sampah
            </h1>
            <p className="font-roboto max-w-2xl text-base font-normal text-gray-700 sm:text-lg">
              Kami menyediakan berbagai layanan pengelolaan sampah yang ramah
              lingkungan, berkelanjutan, dan disesuaikan dengan kebutuhan Anda.
            </p>
          </div>
        </div>
      </section>

      {/* Service Tabs and Details */}
      <section className="w-full bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          {/* Tabs */}
          <div className="mb-12 flex flex-col gap-8 lg:gap-12">
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              {serviceTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 rounded-lg border px-4 py-2 transition-all ${
                    activeTab === tab.id
                      ? "border-gray-300 bg-white text-gray-900"
                      : "border-transparent text-gray-900 hover:border-gray-200"
                  }`}
                >
                  <span className="text-lg">{tab.icon}</span>
                  <span className="font-roboto text-sm font-medium">
                    {tab.name}
                  </span>
                </button>
              ))}
            </div>

            {/* Service Card */}
            {services
              .filter((service) => service.id === activeTab)
              .map((service) => (
                <div
                  key={service.id}
                  className="rounded-lg border-2 border-gray-200"
                >
                  {/* Card Header */}
                  <div className="border-b border-gray-200 p-6">
                    <div className="flex flex-col gap-4">
                      <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-nyampih-primary-600">
                        <span className="text-2xl">{service.icon}</span>
                      </div>
                      <div>
                        <h2 className="font-roboto text-2xl font-normal text-gray-900">
                          {service.title}
                        </h2>
                        <p className="font-roboto mt-2 text-base font-normal text-gray-700">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6">
                    <div className="grid gap-6 lg:grid-cols-2">
                      {/* Features */}
                      <div>
                        <h3 className="font-roboto mb-4 text-lg font-normal text-gray-900">
                          Fitur Layanan:
                        </h3>
                        <ul className="space-y-3">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                              <svg
                                width="20"
                                height="20"
                                viewBox="0 0 20 20"
                                fill="none"
                                className="mt-1 flex-shrink-0"
                              >
                                <path
                                  d="M18.1673 8.33332C18.5479 10.2011 18.2767 12.1428 17.3989 13.8348C16.5211 15.5268 15.0897 16.8667 13.3436 17.6311C11.5975 18.3955 9.64203 18.5381 7.80342 18.0353C5.96482 17.5325 4.35417 16.4145 3.24007 14.8678C2.12597 13.3212 1.57577 11.4394 1.68123 9.53615C1.78668 7.63294 2.5414 5.8234 3.81955 4.4093C5.09769 2.9952 6.82199 2.06202 8.70489 1.76537C10.5878 1.46872 12.5155 1.82654 14.1665 2.77916"
                                  stroke="#00a9a9"
                                  strokeWidth="1.66667"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                <path
                                  d="M7.5 9.16665L10 11.6666L18.3333 3.33331"
                                  stroke="#00a9a9"
                                  strokeWidth="1.66667"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              <span className="font-roboto text-base font-normal text-gray-700">
                                {feature}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Process Steps */}
                      <div className="rounded-lg border border-gray-200 p-4">
                        <h3 className="font-roboto mb-4 text-lg font-normal text-gray-900">
                          Visualisasi Proses:
                        </h3>
                        <div className="space-y-4">
                          {service.processSteps.map((step) => (
                            <div
                              key={step.step}
                              className="flex items-center gap-3"
                            >
                              <div
                                className={`flex h-10 w-10 items-center justify-center rounded-full ${
                                  step.completed
                                    ? "bg-nyampih-primary-500"
                                    : "bg-white border border-gray-300"
                                }`}
                              >
                                <span
                                  className={`font-roboto font-medium ${
                                    step.completed
                                      ? "text-white"
                                      : "text-nyampih-primary-500"
                                  }`}
                                >
                                  {step.completed ? "✓" : step.step}
                                </span>
                              </div>
                              <span className="font-roboto text-base font-normal text-gray-700">
                                {step.name}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="w-full bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mb-12 flex flex-col items-center gap-4 text-center">
            <h2 className="font-roboto text-2xl font-normal text-gray-900 sm:text-3xl">
              Paket Layanan & Harga
            </h2>
            <p className="font-roboto max-w-lg text-base font-normal text-gray-700">
              Pilih paket yang sesuai dengan kebutuhan Anda
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <div
                key={plan.id}
                className={`rounded-lg border-2 transition-all ${
                  plan.isPrimary
                    ? "border-nyampih-primary-500 bg-white shadow-lg lg:-mt-4 lg:scale-105"
                    : "border-gray-200 bg-white"
                }`}
              >
                {/* Card Header */}
                <div className="border-b border-gray-200 p-6">
                  {plan.badge && (
                    <div className="mb-3 inline-flex items-center rounded-md bg-nyampih-primary-500 px-3 py-1">
                      <span className="font-roboto text-xs font-medium text-white">
                        {plan.badge}
                      </span>
                    </div>
                  )}
                  <h3 className="font-roboto text-lg font-normal text-gray-900">
                    {plan.name}
                  </h3>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-roboto text-4xl font-normal text-gray-900">
                      Rp {plan.price}
                    </span>
                    {plan.price !== "Custom" && (
                      <span className="font-roboto text-base font-normal text-gray-700">
                        /bulan
                      </span>
                    )}
                  </div>
                  <p className="font-roboto mt-3 text-base font-normal text-gray-700">
                    {plan.description}
                  </p>
                </div>

                {/* Card Content */}
                <div className="flex flex-col p-6">
                  <ul className="mb-6 space-y-3 flex-1">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          className="mt-1 flex-shrink-0"
                        >
                          <path
                            d="M18.1673 8.33332C18.5479 10.2011 18.2767 12.1428 17.3989 13.8348C16.5211 15.5268 15.0897 16.8667 13.3436 17.6311C11.5975 18.3955 9.64203 18.5381 7.80342 18.0353C5.96482 17.5325 4.35417 16.4145 3.24007 14.8678C2.12597 13.3212 1.57577 11.4394 1.68123 9.53615C1.78668 7.63294 2.5414 5.8234 3.81955 4.4093C5.09769 2.9952 6.82199 2.06202 8.70489 1.76537C10.5878 1.46872 12.5155 1.82654 14.1665 2.77916"
                            stroke="#00a9a9"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M7.5 9.16665L10 11.6666L18.3333 3.33331"
                            stroke="#00a9a9"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span className="font-roboto text-sm font-normal text-gray-700">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() =>
                      setSelectedPackage({
                        name: plan.name,
                        description: plan.description,
                      })
                    }
                    className={`rounded-md px-4 py-2 font-roboto text-sm font-medium transition-colors ${
                      plan.isPrimary
                        ? "bg-nyampih-primary-600 text-white hover:bg-nyampih-primary-700"
                        : "bg-gray-900 text-white hover:bg-gray-800"
                    }`}
                  >
                    {plan.button}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="w-full bg-white">
        <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mb-8 text-center">
            <h2 className="font-roboto text-2xl font-normal text-gray-900 sm:text-3xl">
              Permintaan Layanan
            </h2>
            <p className="font-roboto mt-2 text-base font-normal text-gray-700">
              Isi formulir di bawah untuk kontak cepat dengan tim kami
            </p>
          </div>

          <div className="rounded-lg border-2 border-gray-200 p-6 sm:p-8">
            <form className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="font-roboto block text-sm font-medium text-gray-900">
                    Nama Lengkap *
                  </label>
                  <input
                    type="text"
                    className="font-roboto mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-500 focus:border-nyampih-primary-600 focus:outline-none focus:ring-1 focus:ring-nyampih-primary-600"
                    placeholder="Nama lengkap Anda"
                  />
                </div>
                <div>
                  <label className="font-roboto block text-sm font-medium text-gray-900">
                    Nomor Telepon *
                  </label>
                  <input
                    type="tel"
                    className="font-roboto mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-500 focus:border-nyampih-primary-600 focus:outline-none focus:ring-1 focus:ring-nyampih-primary-600"
                    placeholder="Nomor telepon"
                  />
                </div>
              </div>

              <div>
                <label className="font-roboto block text-sm font-medium text-gray-900">
                  Email
                </label>
                <input
                  type="email"
                  className="font-roboto mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-500 focus:border-nyampih-primary-600 focus:outline-none focus:ring-1 focus:ring-nyampih-primary-600"
                  placeholder="Email Anda"
                />
              </div>

              <div>
                <label className="font-roboto block text-sm font-medium text-gray-900">
                  Layanan yang Diminati *
                </label>
                <select
                  className="font-roboto mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-nyampih-primary-600 focus:outline-none focus:ring-1 focus:ring-nyampih-primary-600"
                  defaultValue=""
                >
                  <option value="">Pilih layanan</option>
                  <option value="organic">Sampah Organik</option>
                  <option value="inorganic">Sampah Non-Organik</option>
                  <option value="education">Edukasi</option>
                  <option value="partnership">Partnership</option>
                </select>
              </div>

              <div>
                <label className="font-roboto block text-sm font-medium text-gray-900">
                  Alamat
                </label>
                <input
                  type="text"
                  className="font-roboto mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-500 focus:border-nyampih-primary-600 focus:outline-none focus:ring-1 focus:ring-nyampih-primary-600"
                  placeholder="Alamat Anda"
                />
              </div>

              <div>
                <label className="font-roboto block text-sm font-medium text-gray-900">
                  Pesan/Pertanyaan
                </label>
                <textarea
                  rows={4}
                  className="font-roboto mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-500 focus:border-nyampih-primary-600 focus:outline-none focus:ring-1 focus:ring-nyampih-primary-600"
                  placeholder="Tulis pesan Anda di sini..."
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-md bg-nyampih-primary-600 px-4 py-2 font-roboto text-sm font-medium text-white hover:bg-nyampih-primary-700 transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M5.3335 1.33337V4.00004"
                      stroke="white"
                      strokeWidth="1.33333"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M10.6665 1.33337V4.00004"
                      stroke="white"
                      strokeWidth="1.33333"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12.6667 2.66663H3.33333C2.59695 2.66663 2 3.26358 2 3.99996V13.3333C2 14.0697 2.59695 14.6666 3.33333 14.6666H12.6667C13.403 14.6666 14 14.0697 14 13.3333V3.99996C14 3.26358 13.403 2.66663 12.6667 2.66663Z"
                      stroke="white"
                      strokeWidth="1.33333"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M2 6.66663H14"
                      stroke="white"
                      strokeWidth="1.33333"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Kirim Permintaan
                </button>
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 rounded-md border-2 border-nyampih-primary-600 px-4 py-2 font-roboto text-sm font-medium text-nyampih-primary-700 hover:bg-nyampih-primary-50 transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <g clipPath="url(#clip0)">
                      <path
                        d="M9.2215 11.0454C9.35918 11.1086 9.5143 11.1231 9.66129 11.0863C9.80828 11.0496 9.93839 10.9639 10.0302 10.8434L10.2668 10.5334C10.391 10.3678 10.5521 10.2334 10.7372 10.1408C10.9224 10.0482 11.1265 10 11.3335 10H13.3335C13.6871 10 14.0263 10.1405 14.2763 10.3906C14.5264 10.6406 14.6668 10.9798 14.6668 11.3334V13.3334C14.6668 13.687 14.5264 14.0261 14.2763 14.2762C14.0263 14.5262 13.6871 14.6667 13.3335 14.6667C10.1509 14.6667 7.09865 13.4024 4.84821 11.152C2.59778 8.90155 1.3335 5.8493 1.3335 2.66671C1.3335 2.31309 1.47397 1.97395 1.72402 1.7239C1.97407 1.47385 2.31321 1.33337 2.66683 1.33337H4.66683C5.02045 1.33337 5.35959 1.47385 5.60964 1.7239C5.85969 1.97395 6.00016 2.31309 6.00016 2.66671V4.66671C6.00016 4.8737 5.95197 5.07785 5.8594 5.26299C5.76683 5.44813 5.63242 5.60918 5.46683 5.73337L5.15483 5.96737C5.03244 6.06083 4.94618 6.19376 4.91069 6.34361C4.8752 6.49345 4.89268 6.65096 4.96016 6.78937C5.87128 8.63995 7.36978 10.1366 9.2215 11.0454Z"
                        stroke="#00a9a9"
                        strokeWidth="1.33333"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                  </svg>
                  Hubungi
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <PackageModal
        isOpen={selectedPackage !== null}
        packageName={selectedPackage?.name || ""}
        packageDescription={selectedPackage?.description || ""}
        onClose={() => setSelectedPackage(null)}
      />

      <Footer />
    </div>
  );
}
