import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  MessageCircle,
  Phone,
  MapPin,
} from "lucide-react";
import { usePageTitle } from "@/hooks/use-page-title";

export default function PickupPage() {
  usePageTitle("Pickup");
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    wasteTypes: [] as string[],
    pickupDate: "",
    pickupTime: "",
    weight: "",
    notes: "",
  });

  const wasteTypes = [
    "Sampah Organik",
    "Plastik",
    "Kertas",
    "Logam",
    "Kaca",
    "Elektronik",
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

  const handleWasteTypeChange = (type: string) => {
    setFormData((prev) => ({
      ...prev,
      wasteTypes: prev.wasteTypes.includes(type)
        ? prev.wasteTypes.filter((t) => t !== type)
        : [...prev.wasteTypes, type],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Pickup scheduled:", formData);
  };

  const benefits = [
    {
      icon: Clock,
      title: "Fleksibel",
      description: "Pilih waktu yang sesuai dengan jadwal Anda",
    },
    {
      icon: MessageCircle,
      title: "Praktis",
      description: "Kami datang langsung ke lokasi Anda",
    },
    {
      icon: CheckCircle2,
      title: "Terpercaya",
      description: "Tim profesional dan terlatih",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-nyampih-primary-500 to-nyampih-primary-600 py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
              <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10.6665 2.66602V7.99935"
                  stroke="white"
                  strokeWidth="2.66667"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M21.3335 2.66602V7.99935"
                  stroke="white"
                  strokeWidth="2.66667"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M25.3333 5.33398H6.66667C5.19391 5.33398 4 6.52789 4 8.00065V26.6673C4 28.1401 5.19391 29.334 6.66667 29.334H25.3333C26.8061 29.334 28 28.1401 28 26.6673V8.00065C28 6.52789 26.8061 5.33398 25.3333 5.33398Z"
                  stroke="white"
                  strokeWidth="2.66667"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M4 13.334H28"
                  stroke="white"
                  strokeWidth="2.66667"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h1 className="text-2xl sm:text-3xl font-light text-white">
              Jadwalkan Pickup Sampah
            </h1>
            <p className="max-w-2xl text-base sm:text-lg text-white">
              Atur jadwal pengambilan sampah Anda dengan mudah dan cepat. Kami
              siap melayani Anda!
            </p>
          </div>
        </div>
      </section>

      {/* Main Form Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Left Column - Form */}
            <div className="lg:col-span-3 space-y-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information Card */}
                <div className="rounded-lg border border-gray-200 bg-white p-6">
                  <div className="mb-6">
                    <div className="flex items-center gap-3 mb-4">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M15.8332 17.5V15.8333C15.8332 14.9493 15.482 14.1014 14.8569 13.4763C14.2317 12.8512 13.3839 12.5 12.4998 12.5H7.49984C6.61578 12.5 5.76794 12.8512 5.14281 13.4763C4.51769 14.1014 4.1665 14.9493 4.1665 15.8333V17.5"
                          stroke="#00a9a9"
                          strokeWidth="1.66667"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M9.99984 9.16667C11.8408 9.16667 13.3332 7.67428 13.3332 5.83333C13.3332 3.99238 11.8408 2.5 9.99984 2.5C8.15889 2.5 6.6665 3.99238 6.6665 5.83333C6.6665 7.67428 8.15889 9.16667 9.99984 9.16667Z"
                          stroke="#00a9a9"
                          strokeWidth="1.66667"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <h3 className="text-lg font-light text-gray-900">
                        Informasi Pribadi
                      </h3>
                    </div>
                    <p className="text-gray-600">Data diri dan kontak Anda</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-900 mb-2">
                        Nama Lengkap *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="Masukkan nama lengkap"
                        required
                        className="w-full rounded-md border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-nyampih-primary-500 focus:outline-none"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Nama sesuai identitas untuk keperluan administrasi
                      </p>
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
                        placeholder="08xxxxxxxxxx"
                        required
                        className="w-full rounded-md border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-nyampih-primary-500 focus:outline-none"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Nomor yang bisa dihubungi via WhatsApp
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="email@example.com"
                      className="w-full rounded-md border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-nyampih-primary-500 focus:outline-none"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Opsional: Untuk menerima konfirmasi dan notifikasi via
                      email
                    </p>
                  </div>
                </div>

                {/* Address Card */}
                <div className="rounded-lg border border-gray-200 bg-white p-6">
                  <div className="mb-6">
                    <div className="flex items-center gap-3 mb-4">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M16.6668 8.33268C16.6668 12.4935 12.051 16.8268 10.501 18.1652C10.3566 18.2738 10.1808 18.3325 10.0002 18.3325C9.8195 18.3325 9.64373 18.2738 9.49933 18.1652C7.94933 16.8268 3.3335 12.4935 3.3335 8.33268C3.3335 6.56457 4.03588 4.86888 5.28612 3.61864C6.53636 2.36839 8.23205 1.66602 10.0002 1.66602C11.7683 1.66602 13.464 2.36839 14.7142 3.61864C15.9645 4.86888 16.6668 6.56457 16.6668 8.33268Z"
                          stroke="#00a9a9"
                          strokeWidth="1.66667"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M10 10.834C11.3807 10.834 12.5 9.7147 12.5 8.33398C12.5 6.95327 11.3807 5.83398 10 5.83398C8.61929 5.83398 7.5 6.95327 7.5 8.33398C7.5 9.7147 8.61929 10.834 10 10.834Z"
                          stroke="#00a9a9"
                          strokeWidth="1.66667"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <h3 className="text-lg font-light text-gray-900">
                        Alamat Pickup
                      </h3>
                    </div>
                    <p className="text-gray-600">Lokasi pengambilan sampah</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Alamat Lengkap *
                    </label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="Contoh: Jl. Merdeka No. 123, RT 05/RW 02, Kelurahan Sukamaju, Kecamatan Bandung Selatan"
                      rows={4}
                      required
                      className="w-full rounded-md border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-nyampih-primary-500 focus:outline-none"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Sertakan patokan atau detail lokasi agar tim kami mudah
                      menemukan alamat Anda
                    </p>
                  </div>
                </div>

                {/* Waste Type Card */}
                <div className="rounded-lg border border-gray-200 bg-white p-6">
                  <div className="mb-6">
                    <div className="flex items-center gap-3 mb-4">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M8.3335 9.16602V14.166"
                          stroke="#00a9a9"
                          strokeWidth="1.66667"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M11.6665 9.16602V14.166"
                          stroke="#00a9a9"
                          strokeWidth="1.66667"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M15.8332 5V16.6667C15.8332 17.1087 15.6576 17.5326 15.345 17.8452C15.0325 18.1577 14.6085 18.3333 14.1665 18.3333H5.83317C5.39114 18.3333 4.96722 18.1577 4.65466 17.8452C4.3421 17.5326 4.1665 17.1087 4.1665 16.6667V5"
                          stroke="#00a9a9"
                          strokeWidth="1.66667"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M2.5 5H17.5"
                          stroke="#00a9a9"
                          strokeWidth="1.66667"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M6.6665 4.99935V3.33268C6.6665 2.89065 6.8421 2.46673 7.15466 2.15417C7.46722 1.84161 7.89114 1.66602 8.33317 1.66602H11.6665C12.1085 1.66602 12.5325 1.84161 12.845 2.15417C13.1576 2.46673 13.3332 2.89065 13.3332 3.33268V4.99935"
                          stroke="#00a9a9"
                          strokeWidth="1.66667"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <h3 className="text-lg font-light text-gray-900">
                        Jenis Sampah
                      </h3>
                    </div>
                    <p className="text-gray-600">
                      Pilih jenis sampah yang akan diambil *
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {wasteTypes.map((type) => (
                      <label
                        key={type}
                        className="flex items-center gap-3 rounded-lg border-2 border-gray-200 p-3 cursor-pointer hover:border-nyampih-primary-300 transition-colors"
                      >
                        <input
                          type="checkbox"
                          checked={formData.wasteTypes.includes(type)}
                          onChange={() => handleWasteTypeChange(type)}
                          className="w-4 h-4 rounded border-gray-300 text-nyampih-primary-500"
                        />
                        <span className="text-sm font-medium text-gray-900">
                          {type}
                        </span>
                      </label>
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 mt-4">
                    Anda bisa memilih lebih dari satu jenis sampah sesuai
                    kebutuhan
                  </p>
                </div>

                {/* Schedule Card */}
                <div className="rounded-lg border border-gray-200 bg-white p-6">
                  <div className="mb-6">
                    <div className="flex items-center gap-3 mb-4">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M10 5V10L13.3333 11.6667"
                          stroke="#00a9a9"
                          strokeWidth="1.66667"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M9.99984 18.3327C14.6022 18.3327 18.3332 14.6017 18.3332 9.99935C18.3332 5.39698 14.6022 1.66602 9.99984 1.66602C5.39746 1.66602 1.6665 5.39698 1.6665 9.99935C1.6665 14.6017 5.39746 18.3327 9.99984 18.3327Z"
                          stroke="#00a9a9"
                          strokeWidth="1.66667"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <h3 className="text-lg font-light text-gray-900">
                        Jadwal & Detail
                      </h3>
                    </div>
                    <p className="text-gray-600">
                      Pilih waktu pickup yang sesuai
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-900 mb-2">
                        Tanggal Pickup *
                      </label>
                      <input
                        type="date"
                        name="pickupDate"
                        value={formData.pickupDate}
                        onChange={handleInputChange}
                        required
                        className="w-full rounded-md border border-gray-300 px-4 py-2 text-gray-900 focus:border-nyampih-primary-600 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-900 mb-2">
                        Jam Pickup *
                      </label>
                      <select
                        name="pickupTime"
                        value={formData.pickupTime}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            pickupTime: e.target.value,
                          }))
                        }
                        required
                        className="w-full rounded-md border border-gray-300 px-4 py-2 text-gray-900 focus:border-nyampih-primary-500 focus:outline-none"
                      >
                        <option value="">Pilih jam</option>
                        <option value="08:00-09:00">08:00 - 09:00</option>
                        <option value="09:00-10:00">09:00 - 10:00</option>
                        <option value="10:00-11:00">10:00 - 11:00</option>
                        <option value="11:00-12:00">11:00 - 12:00</option>
                        <option value="13:00-14:00">13:00 - 14:00</option>
                        <option value="14:00-15:00">14:00 - 15:00</option>
                        <option value="15:00-16:00">15:00 - 16:00</option>
                        <option value="16:00-17:00">16:00 - 17:00</option>
                      </select>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Estimasi Berat (kg)
                    </label>
                    <input
                      type="number"
                      name="weight"
                      value={formData.weight}
                      onChange={handleInputChange}
                      placeholder="Contoh: 5"
                      className="w-full rounded-md border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-nyampih-primary-500 focus:outline-none"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Perkiraan berat total sampah dalam kilogram (kg)
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Catatan Tambahan
                    </label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      placeholder="Contoh: Sampah berada di depan rumah, atau Mohon hubungi sebelum datang"
                      rows={4}
                      className="w-full rounded-md border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-nyampih-primary-500 focus:outline-none"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Informasi penting seperti lokasi sampah, akses jalan, atau
                      instruksi khusus lainnya
                    </p>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 rounded-md bg-nyampih-primary-500 px-6 py-3 text-white font-medium hover:bg-nyampih-primary-600 transition-colors"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Konfirmasi Jadwal Pickup
                </button>
              </form>
            </div>

            {/* Right Column - Summary & Help */}
            <div className="space-y-6">
              {/* Summary Card */}
              <div className="rounded-lg border-2 border-nyampih-primary-300 bg-nyampih-primary-50 p-6">
                <h3 className="text-base font-light text-nyampih-primary-900 mb-4">
                  Ringkasan
                </h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-nyampih-primary-700 font-medium">
                      Tanggal
                    </p>
                    <p className="text-base text-nyampih-primary-900">
                      {formData.pickupDate || "-"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-nyampih-primary-700 font-medium">
                      Waktu
                    </p>
                    <p className="text-base text-nyampih-primary-900">
                      {formData.pickupTime || "-"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-nyampih-primary-700 font-medium">
                      Jenis Sampah
                    </p>
                    <p className="text-base text-nyampih-primary-900">
                      {formData.wasteTypes.length > 0
                        ? formData.wasteTypes.join(", ")
                        : "-"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Help Card */}
              <div className="rounded-lg border border-gray-200 bg-white p-6">
                <h3 className="text-base font-medium text-gray-900 mb-4">
                  Butuh Bantuan?
                </h3>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <Phone className="h-4 w-4 text-nyampih-primary-500 flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-xs text-gray-500">Telepon</p>
                      <p className="text-sm font-medium text-gray-900">
                        0811-2222-3333
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <MapPin className="h-4 w-4 text-nyampih-primary-500 flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-xs text-gray-500">Email</p>
                      <p className="text-sm font-medium text-gray-900">
                        info@nyampih.id
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tips Card */}
              <div className="rounded-lg border-2 border-blue-200 bg-blue-50 p-6">
                <div className="flex gap-2 mb-4">
                  <span className="text-lg">💡</span>
                  <p className="font-bold text-blue-900">Tips:</p>
                </div>
                <ul className="space-y-2 text-sm text-blue-800">
                  <li>• Pisahkan sampah berdasarkan jenisnya</li>
                  <li>• Bersihkan wadah sebelum dibuang</li>
                  <li>• Pastikan area pickup mudah diakses</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-light text-gray-900 mb-12">
            Mengapa Gunakan Layanan Pickup Kami?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={index}
                  className="rounded-lg border border-gray-200 bg-white p-6"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-nyampih-primary-50 mb-4">
                    <Icon className="h-6 w-6 text-nyampih-primary-500" />
                  </div>
                  <h3 className="text-lg font-light text-gray-900 mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
