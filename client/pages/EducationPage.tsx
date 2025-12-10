import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Search, ArrowRight } from "lucide-react";
import { usePageTitle } from "@/hooks/use-page-title";

interface Article {
  id: number;
  title: string;
  description: string;
  category: string;
  readTime: string;
  author: string;
  date: string;
  categoryColor: string;
}

const articles: Article[] = [
  {
    id: 1,
    title: "Cara Mudah Membuat Kompos dari Sampah Dapur",
    description:
      "Pelajari langkah-langkah sederhana mengubah sampah organik dapur menjadi kompos berkualitas untuk tanaman Anda.",
    category: "Organik",
    readTime: "5 menit",
    author: "Tim NYAMPIH",
    date: "10 Maret 2024",
    categoryColor:
      "bg-nyampih-primary-50 border-nyampih-primary-200 text-nyampih-primary-700",
  },
  {
    id: 2,
    title: "10 Tips Mengurangi Sampah Plastik di Rumah",
    description:
      "Mulai gaya hidup zero waste dengan tips praktis mengurangi penggunaan plastik sekali pakai dalam keseharian.",
    category: "Non-Organik",
    readTime: "7 menit",
    author: "Siti Nurhaliza",
    date: "8 Maret 2024",
    categoryColor: "bg-blue-50 border-blue-200 text-blue-700",
  },
  {
    id: 3,
    title: "Manfaat Pemilahan Sampah untuk Lingkungan",
    description:
      "Memahami dampak positif pemilahan sampah terhadap lingkungan dan bagaimana Anda bisa berkontribusi.",
    category: "Lifestyle",
    readTime: "6 menit",
    author: "Ahmad Wijaya",
    date: "5 Maret 2024",
    categoryColor: "bg-purple-50 border-purple-200 text-purple-700",
  },
];

const categories = ["Semua", "Organik", "Non-Organik", "Lifestyle"];

export default function EducationPage() {
  usePageTitle("Edukasi");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua");

  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      activeCategory === "Semua" || article.category === activeCategory;
    const matchesSearch = article.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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
            <span className="text-gray-900">Edukasi & Blog</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="border-b border-gray-200 bg-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <div className="mb-4 inline-block rounded-full border border-nyampih-primary-200 bg-nyampih-primary-50 px-4 py-2">
            <span className="text-sm font-medium text-nyampih-primary-500">
              Edukasi & Artikel
            </span>
          </div>
          <h1 className="mb-4 text-2xl font-semibold text-gray-900 sm:text-3xl">
            Belajar Tentang Pengelolaan Sampah
          </h1>
          <p className="text-lg text-gray-600">
            Artikel, tips, dan panduan lengkap tentang pengelolaan sampah dan
            gaya hidup berkelanjutan
          </p>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="border-b border-gray-200 bg-white px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Search Input */}
          <div className="mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Cari artikel..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border-2 border-gray-300 bg-white py-3 pl-12 pr-4 text-gray-900 placeholder-gray-500 focus:border-nyampih-primary-600 focus:outline-none"
              />
            </div>
          </div>

          {/* Category Filter */}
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

      {/* Articles Grid */}
      <div className="flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article) => (
                <div
                  key={article.id}
                  className="overflow-hidden rounded-xl border-2 border-gray-200 bg-white transition-all hover:shadow-lg"
                >
                  {/* Article Image Placeholder */}
                  <div className="flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br from-cyan-100 via-cyan-50 to-blue-50">
                    <svg
                      className="h-16 w-16 text-gray-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 64 64"
                    >
                      <path
                        d="M32 18.6665V55.9998"
                        strokeWidth="5.33333"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M8.00016 48C7.29292 48 6.61464 47.7191 6.11454 47.219C5.61445 46.7189 5.3335 46.0406 5.3335 45.3333V10.6667C5.3335 9.95942 5.61445 9.28115 6.11454 8.78105C6.61464 8.28095 7.29292 8 8.00016 8H21.3335C24.1625 8 26.8756 9.12381 28.876 11.1242C30.8764 13.1246 32.0002 15.8377 32.0002 18.6667C32.0002 15.8377 33.124 13.1246 35.1244 11.1242C37.1247 9.12381 39.8379 8 42.6668 8H56.0002C56.7074 8 57.3857 8.28095 57.8858 8.78105C58.3859 9.28115 58.6668 9.95942 58.6668 10.6667V45.3333C58.6668 46.0406 58.3859 46.7189 57.8858 47.219C57.3857 47.7191 56.7074 48 56.0002 48H40.0002C37.8784 48 35.8436 48.8429 34.3433 50.3431C32.843 51.8434 32.0002 53.8783 32.0002 56C32.0002 53.8783 31.1573 51.8434 29.657 50.3431C28.1567 48.8429 26.1219 48 24.0002 48H8.00016Z"
                        strokeWidth="5.33333"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  {/* Article Content */}
                  <div className="flex flex-col gap-4 p-6">
                    {/* Category and Meta */}
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-block rounded-full border px-3 py-1 text-xs font-medium ${article.categoryColor}`}
                      >
                        {article.category}
                      </span>
                      <span className="text-xs text-gray-600">
                        {article.readTime}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-semibold text-gray-900">
                      {article.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-gray-600">
                      {article.description}
                    </p>

                    {/* Author and Date */}
                    <div className="flex flex-col gap-2 border-t border-gray-200 pt-4 text-xs text-gray-600">
                      <div className="flex items-center gap-2">
                        <svg
                          className="h-4 w-4 flex-shrink-0"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 16 16"
                        >
                          <path
                            d="M12.6668 14V12.6667C12.6668 11.9594 12.3859 11.2811 11.8858 10.781C11.3857 10.281 10.7074 10 10.0002 10H6.00016C5.29292 10 4.61464 10.281 4.11454 10.781C3.61445 11.2811 3.3335 11.9594 3.3335 12.6667V14"
                            strokeWidth="1.33333"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M8.00016 7.33333C9.47292 7.33333 10.6668 6.13943 10.6668 4.66667C10.6668 3.19391 9.47292 2 8.00016 2C6.5274 2 5.3335 3.19391 5.3335 4.66667C5.3335 6.13943 6.5274 7.33333 8.00016 7.33333Z"
                            strokeWidth="1.33333"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span>{article.author}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <svg
                          className="h-4 w-4 flex-shrink-0"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 16 16"
                        >
                          <path
                            d="M5.3335 1.3335V4.00016"
                            strokeWidth="1.33333"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M10.6665 1.3335V4.00016"
                            strokeWidth="1.33333"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M12.6667 2.6665H3.33333C2.59695 2.6665 2 3.26346 2 3.99984V13.3332C2 14.0696 2.59695 14.6665 3.33333 14.6665H12.6667C13.403 14.6665 14 14.0696 14 13.3332V3.99984C14 3.26346 13.403 2.6665 12.6667 2.6665Z"
                            strokeWidth="1.33333"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M2 6.6665H14"
                            strokeWidth="1.33333"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span>{article.date}</span>
                      </div>
                    </div>

                    {/* Read More Button */}
                    <Link
                      to={`/edukasi/${article.id}`}
                      className="mt-4 inline-flex items-center gap-2 text-nyampih-primary-600 hover:text-nyampih-primary-700 transition-colors"
                    >
                      <span className="font-medium">Baca Selengkapnya</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center">
              <p className="text-gray-600">
                Tidak ada artikel yang sesuai dengan pencarian Anda.
              </p>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
