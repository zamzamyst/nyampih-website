import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useState } from "react";
import { Send, Phone, MessageCircle, Mail, MapPin, Clock } from "lucide-react";
import { usePageTitle } from "@/hooks/use-page-title";

export default function KontakPage() {
  usePageTitle("Kontak");
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const contactCards = [
    {
      id: 1,
      icon: Phone,
      title: "Telepon",
      detail: "+62 812-3456-7890",
      info: "Senin - Jumat: 08:00 - 17:00 WIB",
      bgColor: "bg-nyampih-primary-500",
    },
    {
      id: 2,
      icon: MessageCircle,
      title: "WhatsApp Business",
      detail: "+62 812-3456-7890",
      info: "Respon cepat 24/7",
      bgColor: "bg-nyampih-primary-500",
    },
    {
      id: 3,
      icon: Mail,
      title: "Email",
      detail: "info@nyampih.id",
      info: "Respon dalam 24 jam",
      bgColor: "bg-nyampih-primary-500",
    },
    {
      id: 4,
      icon: MapPin,
      title: "Alamat Kantor",
      detail: "Jl. Lingkungan Hijau No. 123",
      info: "Jakarta Selatan, DKI Jakarta 12345",
      bgColor: "bg-nyampih-primary-500",
    },
  ];

  const operationalHours = [
    { day: "Senin - Jumat", time: "08:00 - 17:00 WIB" },
    { day: "Sabtu", time: "09:00 - 14:00 WIB" },
    { day: "Minggu & Libur", time: "Tutup" },
  ];

  const socialMedia = [
    { name: "Facebook", handle: "@nyampih.id", icon: "f" },
    { name: "Instagram", handle: "@nyampih.id", icon: "i" },
    { name: "LinkedIn", handle: "NYAMPIH Indonesia", icon: "in" },
    { name: "YouTube", handle: "NYAMPIH Channel", icon: "yt" },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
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
    // Handle form submission
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      {/* Breadcrumb */}
      <div className="border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-gray-700">Beranda</span>
            <svg
              className="w-4 h-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
            <span className="text-gray-900">Kontak</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-emerald-50 to-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-4 flex justify-center">
              <span className="inline-block rounded-md border border-nyampih-primary-600 px-3 py-1 text-xs font-medium text-nyampih-primary-700">
                Hubungi Kami
              </span>
            </div>
            <h1 className="mb-4 text-3xl font-light text-gray-900 sm:text-4xl">
              Kami Siap Membantu Anda
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Ada pertanyaan atau ingin memulai layanan? Tim NYAMPIH siap
              membantu Anda dengan senang hati
            </p>
          </div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {contactCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.id}
                  className="rounded-lg border-2 border-gray-200 p-6"
                >
                  <div className="mb-4 flex justify-center">
                    <div className={`rounded-full ${card.bgColor} p-4`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <h3 className="mb-3 text-center text-lg font-light text-gray-900">
                    {card.title}
                  </h3>
                  <p className="mb-2 text-center text-base font-light text-nyampih-primary-500">
                    {card.detail}
                  </p>
                  <p className="text-center text-sm text-gray-600">
                    {card.info}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form and Hours Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Form */}
            <div className="lg:col-span-2">
              <div className="rounded-lg border-2 border-gray-200 p-6 sm:p-8 bg-white">
                <h2 className="mb-2 text-2xl font-light text-gray-900">
                  Kirim Pesan
                </h2>
                <p className="mb-6 text-gray-600">
                  Isi formulir di bawah ini dan kami akan menghubungi Anda
                  segera
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-medium text-gray-900 mb-2">
                        Nama Lengkap *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        required
                        className="w-full rounded-md border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-nyampih-primary-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-900 mb-2">
                        Nomor Telepon *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full rounded-md border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-nyampih-primary-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full rounded-md border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-nyampih-primary-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Subjek
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="Apa yang ingin Anda tanyakan?"
                      className="w-full rounded-md border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-nyampih-primary-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Pesan *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      placeholder="Tulis pesan Anda di sini..."
                      className="w-full rounded-md border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-nyampih-primary-500 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 rounded-md bg-nyampih-primary-600 px-6 py-3 text-white font-medium hover:bg-nyampih-primary-700 transition-colors"
                  >
                    <Send className="h-4 w-4" />
                    Kirim Pesan
                  </button>
                </form>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Operating Hours */}
              <div className="rounded-lg border-2 border-gray-200 p-6 bg-white">
                <div className="mb-4 flex items-center gap-3">
                  <div className="rounded-lg bg-nyampih-primary-500 p-3">
                    <Clock className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-light text-gray-900">
                    Jam Operasional
                  </h3>
                </div>
                <div className="space-y-3">
                  {operationalHours.map((item, index) => (
                    <div
                      key={index}
                      className={`flex justify-between items-center py-2 ${
                        index !== operationalHours.length - 1
                          ? "border-b border-gray-200"
                          : ""
                      }`}
                    >
                      <span className="text-sm text-gray-700">{item.day}</span>
                      <span className="text-sm font-medium text-nyampih-primary-500">
                        {item.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Media */}
              <div className="rounded-lg border-2 border-gray-200 p-6 bg-white">
                <h3 className="mb-4 text-lg font-light text-gray-900">
                  Media Sosial
                </h3>
                <p className="mb-4 text-sm text-gray-600">
                  Ikuti kami untuk update terbaru
                </p>
                <div className="space-y-3">
                  {socialMedia.map((social, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 rounded-lg border border-gray-200 p-3 hover:bg-gray-50 cursor-pointer transition-colors"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200">
                        {social.icon === "f" && (
                          <svg
                            className="h-5 w-5 text-gray-600"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M15.0002 1.66602H12.5002C11.3951 1.66602 10.3353 2.105 9.55388 2.8864C8.77248 3.66781 8.3335 4.72761 8.3335 5.83268V8.33268H5.8335V11.666H8.3335V18.3327H11.6668V11.666H14.1668L15.0002 8.33268H11.6668V5.83268C11.6668 5.61167 11.7546 5.39971 11.9109 5.24343C12.0672 5.08715 12.2791 4.99935 12.5002 4.99935H15.0002V1.66602Z" />
                          </svg>
                        )}
                        {social.icon === "i" && (
                          <svg
                            className="h-5 w-5 text-gray-600"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M14.1665 1.66602H5.83317C3.53198 1.66602 1.6665 3.5315 1.6665 5.83268V14.166C1.6665 16.4672 3.53198 18.3327 5.83317 18.3327H14.1665C16.4677 18.3327 18.3332 16.4672 18.3332 14.166V5.83268C18.3332 3.5315 16.4677 1.66602 14.1665 1.66602Z" />
                          </svg>
                        )}
                        {social.icon === "in" && (
                          <svg
                            className="h-5 w-5 text-gray-600"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M13.3335 6.66602C14.6596 6.66602 15.9313 7.1928 16.869 8.13048C17.8067 9.06816 18.3335 10.3399 18.3335 11.666V17.4993H15.0002V11.666C15.0002 11.224 14.8246 10.8001 14.512 10.4875C14.1994 10.1749 13.7755 9.99935 13.3335 9.99935C12.8915 9.99935 12.4675 10.1749 12.155 10.4875C11.8424 10.8001 11.6668 11.224 11.6668 11.666V17.4993H8.3335V11.666C8.3335 10.3399 8.86028 9.06816 9.79796 8.13048C10.7356 7.1928 12.0074 6.66602 13.3335 6.66602Z" />
                          </svg>
                        )}
                        {social.icon === "yt" && (
                          <svg
                            className="h-5 w-5 text-gray-600"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M2.08358 14.1667C1.50144 11.4194 1.50144 8.58061 2.08358 5.83333C2.16007 5.55434 2.30786 5.30006 2.51242 5.09551C2.71698 4.89095 2.97126 4.74316 3.25025 4.66667C7.71979 3.92622 12.2807 3.92622 16.7503 4.66667C17.0292 4.74316 17.2835 4.89095 17.4881 5.09551C17.6926 5.30006 17.8404 5.55434 17.9169 5.83333C18.4991 8.58061 18.4991 11.4194 17.9169 14.1667C17.8404 14.4457 17.6926 14.6999 17.4881 14.9045C17.2835 15.1091 17.0292 15.2568 16.7503 15.3333C12.2807 16.0739 7.71978 16.0739 3.25025 15.3333C2.97126 15.2568 2.71698 15.1091 2.51242 14.9045C2.30786 14.6999 2.16007 14.4457 2.08358 14.1667Z" />
                          </svg>
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {social.name}
                        </p>
                        <p className="text-xs text-gray-600">{social.handle}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="mb-2 text-2xl font-light text-gray-900">
              Lokasi Kami
            </h2>
            <p className="text-gray-600">Kunjungi kantor kami di Jakarta</p>
          </div>
          <div className="rounded-lg border-2 border-gray-200 bg-gradient-to-b from-emerald-100 to-emerald-50 p-12">
            <div className="flex flex-col items-center justify-center">
              <MapPin className="mb-4 h-20 w-20 text-gray-300" />
              <p className="mb-6 text-center text-gray-600">
                Google Maps akan ditampilkan di sini
              </p>
              <button className="rounded-md border border-nyampih-primary-600 px-6 py-2 text-sm font-medium text-nyampih-primary-700 hover:bg-nyampih-primary-50 transition-colors">
                Buka di Google Maps
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="mb-4 text-2xl font-light text-gray-900">
              Butuh Bantuan Segera?
            </h2>
            <p className="mb-8 text-gray-600">
              Tim customer service kami siap membantu Anda melalui berbagai
              channel
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <button className="flex items-center justify-center gap-2 rounded-md bg-nyampih-primary-600 px-6 py-3 text-white font-medium hover:bg-nyampih-primary-700 transition-colors">
                <MessageCircle className="h-4 w-4" />
                Chat via WhatsApp
              </button>
              <button className="flex items-center justify-center gap-2 rounded-md border border-nyampih-primary-600 px-6 py-3 text-nyampih-primary-700 font-medium hover:bg-nyampih-primary-50 transition-colors">
                <Phone className="h-4 w-4" />
                Telepon Sekarang
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
