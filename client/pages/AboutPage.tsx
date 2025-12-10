import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { usePageTitle } from "@/hooks/use-page-title";

export default function AboutPage() {
  usePageTitle("Tentang Kami");
  const teamMembers = [
    {
      name: "Budi Santoso",
      role: "CEO & Founder",
      background: "Environmental Engineering",
    },
    {
      name: "Siti Nurhaliza",
      role: "COO",
      background: "Operations Management",
    },
    {
      name: "Ahmad Wijaya",
      role: "Head of Technology",
      background: "IT & Digital Innovation",
    },
    {
      name: "Rina Kusuma",
      role: "Community Manager",
      background: "Community Development",
    },
  ];

  const timeline = [
    {
      year: "2020",
      description:
        "NYAMPIH didirikan dengan visi pengelolaan sampah berkelanjutan",
    },
    {
      year: "2021",
      description: "Melayani 1000+ rumah tangga di Jakarta",
    },
    {
      year: "2022",
      description: "Ekspansi ke 5 kota besar di Indonesia",
    },
    {
      year: "2023",
      description: "Partnership dengan 50+ perusahaan untuk program CSR",
    },
    {
      year: "2024",
      description: "Mencapai 250 ton sampah diolah dan 5000+ pelanggan aktif",
    },
  ];

  const testimonials = [
    {
      quote:
        '"NYAMPIH sangat membantu saya mengelola sampah rumah tangga. Pelayanannya profesional dan tepat waktu."',
      name: "Ibu Maria",
      location: "Jakarta Selatan",
      highlight: "Sudah 2 tahun menggunakan layanan NYAMPIH",
    },
    {
      quote:
        '"Partnership CSR bersama NYAMPIH memberikan impact positif untuk lingkungan dan komunitas."',
      name: "PT. Green Corp",
      location: "Tangerang",
      highlight: "Mengelola 10 ton sampah perusahaan per bulan",
    },
    {
      quote:
        '"Program edukasi NYAMPIH sangat bermanfaat untuk meningkatkan kesadaran warga di komplek kami."',
      name: "Pak Hendra",
      location: "Bekasi",
      highlight: "Komplek dengan 200+ KK sekarang lebih hijau",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-white">
      <Header />

      {/* Breadcrumb */}
      <div className="w-full border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="font-roboto text-sm font-normal text-gray-600 hover:text-gray-900"
            >
              Beranda
            </Link>
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              className="text-gray-600"
            >
              <path
                d="M5.25 10.5L8.75 7L5.25 3.5"
                stroke="currentColor"
                strokeWidth="1.16667"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-roboto text-sm font-normal text-gray-900">
              Tentang Kami
            </span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="w-full bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col items-center text-center space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center rounded-lg border border-nyampih-primary-600 bg-white px-3 py-1">
              <span className="font-roboto text-xs sm:text-sm font-medium text-nyampih-primary-500">
                Tentang NYAMPIH
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-gray-900 max-w-3xl">
              Membangun Indonesia yang Lebih Hijau
            </h1>

            {/* Description */}
            <p className="max-w-3xl text-base sm:text-lg text-gray-600 leading-relaxed">
              NYAMPIH adalah platform pengelolaan sampah terpadu yang berfokus
              pada daur ulang, edukasi lingkungan, dan pemberdayaan komunitas
              untuk masa depan berkelanjutan.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="w-full bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Vision Card */}
            <div className="rounded-xl border-2 border-nyampih-primary-200 bg-white p-6 sm:p-8 space-y-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-nyampih-primary-500">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2.06202 12.3479C1.97868 12.1234 1.97868 11.8764 2.06202 11.6519C2.87372 9.68373 4.25153 8.00091 6.02079 6.81677C7.79004 5.63263 9.87106 5.00049 12 5.00049C14.129 5.00049 16.21 5.63263 17.9792 6.81677C19.7485 8.00091 21.1263 9.68373 21.938 11.6519C22.0214 11.8764 22.0214 12.1234 21.938 12.3479C21.1263 14.316 19.7485 15.9988 17.9792 17.183C16.21 18.3671 14.129 18.9993 12 18.9993C9.87106 18.9993 7.79004 18.3671 6.02079 17.183C4.25153 15.9988 2.87372 14.316 2.06202 12.3479Z"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-normal text-gray-900 mb-4">
                  Visi Kami
                </h3>
                <p className="text-base text-gray-600 leading-relaxed">
                  Menjadi platform pengelolaan sampah terdepan di Indonesia yang
                  mengubah cara masyarakat memandang dan mengelola sampah,
                  menciptakan ekosistem berkelanjutan untuk generasi mendatang.
                </p>
              </div>
            </div>

            {/* Mission Card */}
            <div className="rounded-xl border-2 border-blue-200 bg-white p-6 sm:p-8 space-y-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18Z"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 14C13.1046 14 14 13.1046 14 12C14 10.8954 13.1046 10 12 10C10.8954 10 10 10.8954 10 12C10 13.1046 10.8954 14 12 14Z"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-normal text-gray-900 mb-4">
                  Misi Kami
                </h3>
                <ul className="space-y-3">
                  {[
                    "Menyediakan layanan pengelolaan sampah yang mudah dan terpercaya",
                    "Mengedukasi masyarakat tentang pentingnya pemilahan sampah",
                    "Menciptakan nilai ekonomi dari sampah melalui daur ulang",
                    "Membangun komunitas peduli lingkungan yang berkelanjutan",
                  ].map((item, idx) => (
                    <li
                      key={idx}
                      className="flex gap-3 text-base text-gray-600 leading-relaxed"
                    >
                      <span className="text-blue-500 flex-shrink-0">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="w-full bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mb-12 flex flex-col items-center text-center space-y-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-gray-900">
              Tim Kami
            </h2>
            <p className="max-w-2xl text-base sm:text-lg text-gray-600">
              Profesional berpengalaman yang berkomitmen untuk lingkungan
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-gray-200 bg-white p-6 text-center hover:shadow-md transition-shadow"
              >
                <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gray-200 mx-auto">
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 48 48"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M32 42V38C32 35.8783 31.1571 33.8434 29.6569 32.3431C28.1566 30.8429 26.1217 30 24 30H12C9.87827 30 7.84344 30.8429 6.34315 32.3431C4.84285 33.8434 4 35.8783 4 38V42"
                      stroke="white"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M32 6.2561C33.7155 6.70084 35.2348 7.70263 36.3194 9.10423C37.4039 10.5058 37.9924 12.2279 37.9924 14.0001C37.9924 15.7723 37.4039 17.4944 36.3194 18.896C35.2348 20.2976 33.7155 21.2994 32 21.7441"
                      stroke="white"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M44 42V38C43.9987 36.2275 43.4087 34.5056 42.3227 33.1046C41.2368 31.7037 39.7163 30.7031 38 30.26"
                      stroke="white"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M18 22C22.4183 22 26 18.4183 26 14C26 9.58172 22.4183 6 18 6C13.5817 6 10 9.58172 10 14C10 18.4183 13.5817 22 18 22Z"
                      stroke="white"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-normal text-gray-900 mb-2">
                  {member.name}
                </h3>
                <p className="text-sm font-normal text-nyampih-primary-500 mb-3">
                  {member.role}
                </p>
                <p className="text-xs text-gray-600">{member.background}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="w-full bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mb-12 flex flex-col items-center text-center space-y-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-gray-900">
              Perjalanan Kami
            </h2>
            <p className="max-w-2xl text-base sm:text-lg text-gray-600">
              Milestone penting dalam perjalanan NYAMPIH
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            {timeline.map((item, idx) => (
              <div key={idx} className="flex gap-4 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-nyampih-primary-600">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M8 2V6"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M16 2V6"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M19 4H5C3.89543 4 3 4.89543 3 6V20C3 21.1046 3.89543 22 5 22H19C20.1046 22 21 21.1046 21 20V6C21 4.89543 20.1046 4 19 4Z"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M3 10H21"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  {idx < timeline.length - 1 && (
                    <div className="w-1 h-12 bg-gray-200 mt-2"></div>
                  )}
                </div>
                <div className="pt-2 pb-8">
                  <p className="text-lg font-normal text-nyampih-primary-500 mb-2">
                    {item.year}
                  </p>
                  <p className="text-base text-gray-700">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="w-full bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mb-12 flex flex-col items-center text-center space-y-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-gray-900">
              Cerita dari Mitra Kami
            </h2>
            <p className="max-w-2xl text-base sm:text-lg text-gray-600">
              Impact nyata yang dirasakan oleh pelanggan dan mitra NYAMPIH
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="rounded-xl border-2 border-nyampih-primary-300 bg-white p-6 sm:p-8"
              >
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="none"
                  className="mb-6"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M21.3332 4C20.6259 4 19.9476 4.28095 19.4476 4.78105C18.9475 5.28115 18.6665 5.95942 18.6665 6.66667V14.6667C18.6665 15.3739 18.9475 16.0522 19.4476 16.5523C19.9476 17.0524 20.6259 17.3333 21.3332 17.3333C21.6868 17.3333 22.0259 17.4738 22.276 17.7239C22.526 17.9739 22.6665 18.313 22.6665 18.6667V20C22.6665 20.7072 22.3856 21.3855 21.8855 21.8856C21.3854 22.3857 20.7071 22.6667 19.9998 22.6667C19.6462 22.6667 19.3071 22.8071 19.057 23.0572C18.807 23.3072 18.6665 23.6464 18.6665 24V26.6667C18.6665 27.0203 18.807 27.3594 19.057 27.6095C19.3071 27.8595 19.6462 28 19.9998 28C22.1216 28 24.1564 27.1571 25.6567 25.6569C27.157 24.1566 27.9998 22.1217 27.9998 20V6.66667C27.9998 5.95942 27.7189 5.28115 27.2188 4.78105C26.7187 4.28095 26.0404 4 25.3332 4H21.3332Z"
                    stroke="#00a9a9"
                    strokeWidth="2.66667"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M6.66667 4C5.95942 4 5.28115 4.28095 4.78105 4.78105C4.28095 5.28115 4 5.95942 4 6.66667V14.6667C4 15.3739 4.28095 16.0522 4.78105 16.5523C5.28115 17.0524 5.95942 17.3333 6.66667 17.3333C7.02029 17.3333 7.35943 17.4738 7.60948 17.7239C7.85952 17.9739 8 18.313 8 18.6667V20C8 20.7072 7.71905 21.3855 7.21895 21.8856C6.71885 22.3857 6.04058 22.6667 5.33333 22.6667C4.97971 22.6667 4.64057 22.8071 4.39052 23.0572C4.14048 23.3072 4 23.6464 4 24V26.6667C4 27.0203 4.14048 27.3594 4.39052 27.6095C4.64057 27.8595 4.97971 28 5.33333 28C7.45507 28 9.4899 27.1571 10.9902 25.6569C12.4905 24.1566 13.3333 22.1217 13.3333 20V6.66667C13.3333 5.95942 13.0524 5.28115 12.5523 4.78105C12.0522 4.28095 11.3739 4 10.6667 4H6.66667Z"
                    stroke="#00a9a9"
                    strokeWidth="2.66667"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <p className="text-base italic text-gray-700 mb-6">
                  {testimonial.quote}
                </p>
                <div className="border-t border-gray-200 pt-6">
                  <p className="text-base font-normal text-gray-900 mb-1">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-gray-600 mb-4">
                    {testimonial.location}
                  </p>
                  <div className="inline-flex items-center gap-2 rounded-lg border border-nyampih-primary-600 bg-white px-3 py-1">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M7.73838 6.44495L8.49588 10.7079C8.50436 10.7581 8.49732 10.8097 8.47569 10.8558C8.45406 10.9019 8.41887 10.9403 8.37484 10.9658C8.33081 10.9914 8.28002 11.0029 8.22928 10.9988C8.17853 10.9947 8.13025 10.9752 8.09088 10.9429L6.30088 9.59945C6.21446 9.53489 6.10949 9.50001 6.00163 9.50001C5.89376 9.50001 5.78879 9.53489 5.70238 9.59945L3.90938 10.9424C3.87004 10.9747 3.82181 10.9941 3.77112 10.9982C3.72044 11.0023 3.66971 10.9909 3.62571 10.9654C3.5817 10.9399 3.54651 10.9016 3.52484 10.8556C3.50316 10.8096 3.49602 10.7581 3.50438 10.7079L4.26138 6.44495"
                        stroke="#00a9a9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M6 7C7.65685 7 9 5.65685 9 4C9 2.34315 7.65685 1 6 1C4.34315 1 3 2.34315 3 4C3 5.65685 4.34315 7 6 7Z"
                        stroke="#00a9a9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="text-xs font-medium text-nyampih-primary-500">
                      {testimonial.highlight}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
