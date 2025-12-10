import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { CheckCircle2, Send } from "lucide-react";
import { useState } from "react";
import { usePageTitle } from "@/hooks/use-page-title";

export default function PartnershipPage() {
  usePageTitle("Partnership");
  const [formData, setFormData] = useState({
    companyName: "",
    contactPerson: "",
    email: "",
    phone: "",
    partnershipType: "",
    message: "",
  });

  const partnershipTypes = [
    {
      id: 1,
      icon: "🤝",
      title: "Corporate CSR",
      description:
        "Program tanggung jawab sosial perusahaan dengan fokus lingkungan",
      features: [
        "Program CSR customized sesuai nilai perusahaan",
        "Laporan dampak lingkungan berkala",
        "Dokumentasi kegiatan profesional",
        "Sertifikat apresiasi dan recognition",
      ],
      bgColor: "#00a9a9",
    },
    {
      id: 2,
      icon: "🎓",
      title: "Educational Partnership",
      description:
        "Kolaborasi program edukasi lingkungan untuk institusi pendidikan",
      features: [
        "Workshop dan seminar lingkungan",
        "Modul pembelajaran interaktif",
        "Program green school",
        "Kompetisi dan event sekolah hijau",
      ],
      bgColor: "#3B82F6",
    },
    {
      id: 3,
      icon: "♻️",
      title: "Corporate Waste Service",
      description: "Layanan pengelolaan sampah kantor/pabrik terintegrasi",
      features: [
        "Pengelolaan sampah B3 dan non-B3",
        "Sertifikasi green office",
        "Reporting dan analitik",
        "Dedicated account manager",
      ],
      bgColor: "#A855F7",
    },
  ];

  const benefits = [
    {
      title: "Impact Measurement",
      description:
        "Laporan dampak lingkungan yang terukur dan transparan untuk CSR reporting",
      icon: "📊",
    },
    {
      title: "Brand Enhancement",
      description:
        "Meningkatkan citra perusahaan sebagai organisasi peduli lingkungan",
      icon: "🏢",
    },
    {
      title: "Employee Engagement",
      description:
        "Program yang melibatkan karyawan dalam aktivitas sosial dan lingkungan",
      icon: "👥",
    },
    {
      title: "Sustainability Goals",
      description:
        "Mendukung pencapaian target sustainability dan SDGs perusahaan",
      icon: "🌱",
    },
  ];

  const partners = [
    { name: "PT Green Energy Indonesia", logo: "🏭" },
    { name: "Bank Mandiri", logo: "🏦" },
    { name: "Unilever Indonesia", logo: "🏢" },
    { name: "Pertamina", logo: "⛽" },
    { name: "Telkom Indonesia", logo: "📡" },
    { name: "Universitas Indonesia", logo: "🎓" },
  ];

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Terima kasih! Kami akan segera menghubungi Anda.");
    setFormData({
      companyName: "",
      contactPerson: "",
      email: "",
      phone: "",
      partnershipType: "",
      message: "",
    });
  };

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
            <span className="text-gray-900 font-medium">Partnership & CSR</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-b from-nyampih-primary-50 to-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-nyampih-primary-500 px-4 py-2">
            <span className="text-sm font-medium text-nyampih-primary-500">
              Partnership & CSR
            </span>
          </div>
          <h1 className="mb-6 text-3xl font-bold text-gray-900 sm:text-4xl">
            Berkolaborasi untuk Masa Depan Hijau
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            Mari bergabung dengan NYAMPIH dalam menciptakan dampak positif untuk
            lingkungan melalui program kemitraan strategis
          </p>
        </div>
      </div>

      {/* Partnership Types Section */}
      <div className="border-t border-gray-200 bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              Jenis Kemitraan
            </h2>
            <p className="text-gray-600">
              Pilih jenis kemitraan yang sesuai dengan kebutuhan organisasi Anda
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {partnershipTypes.map((type) => (
              <div
                key={type.id}
                className="rounded-xl border-2 border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
              >
                {/* Card Header with colored background */}
                <div
                  className="px-6 py-8 text-white"
                  style={{ backgroundColor: type.bgColor }}
                >
                  <div className="mb-4 text-4xl">{type.icon}</div>
                  <h3 className="mb-3 text-xl font-semibold">{type.title}</h3>
                  <p className="text-sm opacity-95">{type.description}</p>
                </div>

                {/* Card Body */}
                <div className="px-6 py-6">
                  <ul className="space-y-3">
                    {type.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-nyampih-primary-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="border-t border-gray-200 bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              Manfaat Kemitraan dengan NYAMPIH
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
            {benefits.map((benefit, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-gray-200 p-6 hover:border-nyampih-primary-300 transition-colors"
              >
                <div className="mb-4 text-4xl">{benefit.icon}</div>
                <h3 className="mb-3 text-lg font-semibold text-gray-900">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Partners Section */}
      <div className="border-t border-gray-200 bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              Mitra Kami
            </h2>
            <p className="text-gray-600">
              Perusahaan dan institusi yang telah bermitra dengan NYAMPIH
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {partners.map((partner, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center justify-center rounded-lg border-2 border-gray-200 p-6 text-center hover:border-nyampih-primary-300 transition-colors"
              >
                <div className="mb-3 text-5xl">{partner.logo}</div>
                <p className="text-xs sm:text-sm font-medium text-gray-700">
                  {partner.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Partnership Form Section */}
      <div className="border-t border-gray-200 bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              Form Pengajuan Kerjasama
            </h2>
            <p className="text-gray-600">
              Isi formulir di bawah ini untuk memulai diskusi kemitraan
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-xl border-2 border-gray-200 p-6 sm:p-8"
          >
            {/* Two Column Row */}
            <div className="mb-6 grid gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-900">
                  Nama Perusahaan/Institusi *
                </label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-nyampih-primary-500 focus:outline-none"
                  placeholder="Masukkan nama perusahaan"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-900">
                  Nama Contact Person *
                </label>
                <input
                  type="text"
                  name="contactPerson"
                  value={formData.contactPerson}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-nyampih-primary-500 focus:outline-none"
                  placeholder="Masukkan nama kontak"
                />
              </div>
            </div>

            {/* Two Column Row */}
            <div className="mb-6 grid gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-900">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-nyampih-primary-500 focus:outline-none"
                  placeholder="Masukkan email"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-900">
                  Nomor Telepon *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-nyampih-primary-500 focus:outline-none"
                  placeholder="Masukkan nomor telepon"
                />
              </div>
            </div>

            {/* Partnership Type */}
            <div className="mb-6">
              <label className="mb-2 block text-sm font-medium text-gray-900">
                Jenis Kemitraan *
              </label>
              <select
                name="partnershipType"
                value={formData.partnershipType}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-nyampih-primary-500 focus:outline-none"
              >
                <option value="">Pilih jenis kemitraan</option>
                <option value="corporate-csr">Corporate CSR</option>
                <option value="educational">Educational Partnership</option>
                <option value="waste-service">Corporate Waste Service</option>
              </select>
            </div>

            {/* Message */}
            <div className="mb-6">
              <label className="mb-2 block text-sm font-medium text-gray-900">
                Pesan/Proposal Singkat
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-nyampih-primary-500 focus:outline-none"
                placeholder="Ceritakan tentang organisasi Anda dan tujuan kemitraan..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-nyampih-primary-600 py-3 font-medium text-white hover:bg-nyampih-primary-700 transition-colors"
            >
              <Send className="h-5 w-5" />
              Kirim Pengajuan
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
}
