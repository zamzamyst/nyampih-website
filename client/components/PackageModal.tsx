import { useState } from "react";

interface PackageModalProps {
  isOpen: boolean;
  packageName: string;
  packageDescription: string;
  onClose: () => void;
}

export default function PackageModal({
  isOpen,
  packageName,
  packageDescription,
  onClose,
}: PackageModalProps) {
  const [formData, setFormData] = useState({
    namaLengkap: "",
    nomorTelepon: "",
    email: "",
    layananDiminati: "",
    alamat: "",
    pesan: "",
  });

  const handleInputChange = (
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
    // Here you can add API call or form submission logic
    setFormData({
      namaLengkap: "",
      nomorTelepon: "",
      email: "",
      layananDiminati: "",
      alamat: "",
      pesan: "",
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-lg border border-gray-200 bg-white shadow-lg">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-gray-200 p-6">
          <div>
            <h2 className="font-roboto text-lg font-semibold text-gray-900">
              Paket Layanan {packageName}
            </h2>
            <p className="font-roboto mt-1 text-sm font-normal text-gray-600">
              {packageDescription}
            </p>
          </div>
          <button
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-md p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
            aria-label="Close modal"
          >
            <svg width="20" height="20" viewBox="0 0 16 16" fill="none">
              <path
                d="M12 4L4 12"
                stroke="currentColor"
                strokeWidth="1.33333"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M4 4L12 12"
                stroke="currentColor"
                strokeWidth="1.33333"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          {/* Name and Phone Grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="font-roboto block text-sm font-medium text-gray-900">
                Nama Lengkap *
              </label>
              <input
                type="text"
                name="namaLengkap"
                value={formData.namaLengkap}
                onChange={handleInputChange}
                required
                className="font-roboto mt-1 block w-full rounded-md border border-gray-200 px-3 py-2 text-sm text-gray-900 placeholder-gray-500 focus:border-nyampih-primary-500 focus:outline-none focus:ring-1 focus:ring-nyampih-primary-500"
                placeholder="Nama Anda"
              />
            </div>
            <div>
              <label className="font-roboto block text-sm font-medium text-gray-900">
                Nomor Telepon *
              </label>
              <input
                type="tel"
                name="nomorTelepon"
                value={formData.nomorTelepon}
                onChange={handleInputChange}
                required
                className="font-roboto mt-1 block w-full rounded-md border border-gray-200 px-3 py-2 text-sm text-gray-900 placeholder-gray-500 focus:border-nyampih-primary-500 focus:outline-none focus:ring-1 focus:ring-nyampih-primary-500"
                placeholder="Nomor telepon"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="font-roboto block text-sm font-medium text-gray-900">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="font-roboto mt-1 block w-full rounded-md border border-gray-200 px-3 py-2 text-sm text-gray-900 placeholder-gray-500 focus:border-green-600 focus:outline-none focus:ring-1 focus:ring-green-600"
              placeholder="Email Anda"
            />
          </div>

          {/* Service Selection */}
          <div>
            <label className="font-roboto block text-sm font-medium text-gray-900">
              Layanan yang Diminati *
            </label>
            <select
              name="layananDiminati"
              value={formData.layananDiminati}
              onChange={handleInputChange}
              required
              className="font-roboto mt-1 block w-full rounded-md border border-gray-200 px-3 py-2 text-sm text-gray-900 focus:border-green-600 focus:outline-none focus:ring-1 focus:ring-green-600"
            >
              <option value="">Pilih layanan</option>
              <option value="organic">Sampah Organik</option>
              <option value="inorganic">Sampah Non-Organik</option>
              <option value="education">Edukasi</option>
              <option value="partnership">Partnership</option>
            </select>
          </div>

          {/* Address */}
          <div>
            <label className="font-roboto block text-sm font-medium text-gray-900">
              Alamat
            </label>
            <input
              type="text"
              name="alamat"
              value={formData.alamat}
              onChange={handleInputChange}
              className="font-roboto mt-1 block w-full rounded-md border border-gray-200 px-3 py-2 text-sm text-gray-900 placeholder-gray-500 focus:border-green-600 focus:outline-none focus:ring-1 focus:ring-green-600"
              placeholder="Alamat Anda"
            />
          </div>

          {/* Message */}
          <div>
            <label className="font-roboto block text-sm font-medium text-gray-900">
              Pesan/Pertanyaan
            </label>
            <textarea
              name="pesan"
              value={formData.pesan}
              onChange={handleInputChange}
              rows={4}
              className="font-roboto mt-1 block w-full rounded-md border border-gray-200 px-3 py-2 text-sm text-gray-900 placeholder-gray-500 focus:border-green-600 focus:outline-none focus:ring-1 focus:ring-green-600"
              placeholder="Tulis pesan atau pertanyaan Anda..."
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-md bg-nyampih-primary-500 px-4 py-2 font-roboto text-sm font-medium text-white hover:bg-nyampih-primary-600 transition-colors flex-1"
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
              onClick={onClose}
              className="flex items-center justify-center gap-2 rounded-md border-2 border-nyampih-primary-500 px-4 py-2 font-roboto text-sm font-medium text-nyampih-primary-500 hover:bg-nyampih-primary-50 transition-colors"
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
  );
}
