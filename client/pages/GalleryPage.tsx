import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { X } from "lucide-react";
import { usePageTitle } from "@/hooks/use-page-title";

interface GalleryItem {
  id: number;
  title: string;
  description: string;
  category: string;
  date: string;
  location: string;
  fullDescription: string;
  categoryColor: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: "Workshop Composting untuk Ibu-ibu PKK",
    description:
      "Pelatihan pembuatan kompos dari sampah organik rumah tangga di Jakarta Selatan",
    category: "Edukasi",
    date: "15 Januari 2024",
    location: "Jakarta Selatan",
    fullDescription:
      "Pelatihan pembuatan kompos dari sampah organik rumah tangga di Jakarta Selatan",
    categoryColor:
      "bg-nyampih-primary-50 border-nyampih-primary-200 text-nyampih-primary-700",
  },
  {
    id: 2,
    title: "Pengumpulan Sampah Terpilah",
    description:
      "Kegiatan rutin pengumpulan sampah organik dan non-organik di perumahan",
    category: "Pengelolaan Sampah",
    date: "20 Januari 2024",
    location: "Tangerang",
    fullDescription:
      "Kegiatan rutin pengumpulan sampah organik dan non-organik di perumahan",
    categoryColor: "bg-blue-50 border-blue-200 text-blue-700",
  },
  {
    id: 3,
    title: "Kampanye Bebas Plastik",
    description:
      "Event komunitas untuk mengurangi penggunaan plastik sekali pakai",
    category: "Komunitas",
    date: "5 Februari 2024",
    location: "Bekasi",
    fullDescription:
      "Event komunitas untuk mengurangi penggunaan plastik sekali pakai",
    categoryColor: "bg-purple-50 border-purple-200 text-purple-700",
  },
  {
    id: 4,
    title: "Fasilitas Pengolah Sampah",
    description: "Pusat Pengolahan dan Pemilahan Sampah yang Modern",
    category: "Fasilitas",
    date: "15 Februari 2024",
    location: "Bandung",
    fullDescription: "Pusat Pengolahan dan Pemilahan Sampah yang Modern",
    categoryColor: "bg-orange-50 border-orange-200 text-orange-700",
  },
];

interface SelectedItem {
  id: number;
  title: string;
  description: string;
  category: string;
  date: string;
  location: string;
}

export default function GalleryPage() {
  usePageTitle("Galeri");
  const [selectedItem, setSelectedItem] = useState<SelectedItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("Semua");

  const categories = [
    "Semua",
    "Edukasi",
    "Pengelolaan Sampah",
    "Komunitas",
    "Fasilitas",
  ];

  const filteredItems =
    activeCategory === "Semua"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      {/* Breadcrumb */}
      <div className="border-b border-gray-200 bg-white px-4 py-3 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Link to="/" className="text-gray-600 hover:text-gray-900">
              Beranda
            </Link>
            <svg
              className="h-4 w-4 text-gray-600"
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
            <span className="text-gray-900">Galeri</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="border-b border-gray-200 bg-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <div className="mb-4 inline-block rounded-full border border-nyampih-primary-200 bg-nyampih-primary-50 px-4 py-2">
            <span className="text-sm font-medium text-nyampih-primary-500">
              Galeri Kegiatan
            </span>
          </div>
          <h1 className="mb-4 text-2xl font-semibold text-gray-900 sm:text-3xl">
            Dokumentasi & Kegiatan NYAMPIH
          </h1>
          <p className="text-lg text-gray-600">
            Lihat dokumentasi berbagai kegiatan, event, dan fasilitas
            pengelolaan sampah kami
          </p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="border-b border-gray-200 bg-white px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  activeCategory === category
                    ? "bg-nyampih-primary-500 text-white"
                    : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <button
                key={item.id}
                onClick={() =>
                  setSelectedItem({
                    id: item.id,
                    title: item.title,
                    description: item.description,
                    category: item.category,
                    date: item.date,
                    location: item.location,
                  })
                }
                className="overflow-hidden rounded-lg border-2 border-gray-200 bg-white text-left transition-all hover:shadow-lg"
              >
                {/* Image Container */}
                <div className="relative flex h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-cyan-100 via-cyan-50 to-blue-50">
                  <svg
                    className="h-20 w-20 text-gray-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 80 80"
                  >
                    <path
                      d="M63.3333 10H16.6667C12.9848 10 10 12.9848 10 16.6667V63.3333C10 67.0152 12.9848 70 16.6667 70H63.3333C67.0152 70 70 67.0152 70 63.3333V16.6667C70 12.9848 67.0152 10 63.3333 10Z"
                      strokeWidth="6.66667"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M30.0002 36.6666C33.6821 36.6666 36.6668 33.6818 36.6668 29.9999C36.6668 26.318 33.6821 23.3333 30.0002 23.3333C26.3183 23.3333 23.3335 26.318 23.3335 29.9999C23.3335 33.6818 26.3183 36.6666 30.0002 36.6666Z"
                      strokeWidth="6.66667"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M70 50L59.7133 39.7134C58.4631 38.4636 56.7678 37.7615 55 37.7615C53.2322 37.7615 51.5369 38.4636 50.2867 39.7134L20 70"
                      strokeWidth="6.66667"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 hover:bg-black/10 transition-colors">
                    <p className="text-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      Klik untuk melihat detail
                    </p>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span
                      className={`inline-block rounded-full border px-3 py-1 text-xs font-medium ${item.categoryColor}`}
                    >
                      {item.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col gap-2 p-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                  <div className="flex items-center justify-between text-xs text-gray-500 pt-2">
                    <span>{item.date}</span>
                    <span>{item.location}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-lg border border-gray-200 bg-white shadow-lg">
            {/* Modal Header with Close Button */}
            <div className="relative border-b border-gray-200 p-6">
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 rounded p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                aria-label="Close dialog"
              >
                <X className="h-5 w-5" />
              </button>
              <h2 className="pr-8 text-xl font-semibold text-gray-900">
                {selectedItem.title}
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                {selectedItem.description}
              </p>
            </div>

            {/* Modal Content */}
            <div className="flex flex-col gap-4 p-6">
              {/* Image Container */}
              <div className="flex h-80 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-cyan-100 via-cyan-50 to-blue-50">
                <svg
                  className="h-32 w-32 text-gray-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 128 128"
                >
                  <path
                    d="M101.333 16H26.6667C20.7756 16 16 20.7756 16 26.6667V101.333C16 107.224 20.7756 112 26.6667 112H101.333C107.224 112 112 107.224 112 101.333V26.6667C112 20.7756 107.224 16 101.333 16Z"
                    strokeWidth="10.6667"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M48 58.6667C53.891 58.6667 58.6666 53.8911 58.6666 48C58.6666 42.109 53.891 37.3334 48 37.3334C42.1089 37.3334 37.3333 42.109 37.3333 48C37.3333 53.8911 42.1089 58.6667 48 58.6667Z"
                    strokeWidth="10.6667"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M112 79.9999L95.5413 63.5413C93.541 61.5416 90.8284 60.4182 88 60.4182C85.1716 60.4182 82.459 61.5416 80.4587 63.5413L32 112"
                    strokeWidth="10.6667"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-4 border-t border-gray-200 pt-4">
                <div>
                  <p className="text-xs font-medium text-gray-500 uppercase">
                    Kategori
                  </p>
                  <div className="mt-2">
                    <span className="inline-block rounded-full border border-nyampih-primary-200 bg-nyampih-primary-50 px-3 py-1 text-xs font-medium text-nyampih-primary-700">
                      {selectedItem.category}
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-500 uppercase">
                    Tanggal
                  </p>
                  <p className="mt-2 text-base font-medium text-gray-900">
                    {selectedItem.date}
                  </p>
                </div>
                <div className="col-span-2">
                  <p className="text-xs font-medium text-gray-500 uppercase">
                    Lokasi
                  </p>
                  <p className="mt-2 text-base font-medium text-gray-900">
                    {selectedItem.location}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
