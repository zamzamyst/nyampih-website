import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ShoppingCart, X } from "lucide-react";
import { usePageTitle } from "@/hooks/use-page-title";

interface Product {
  id: number;
  name: string;
  description: string;
  category: string;
  price: number;
  unit: string;
  status: "Tersedia" | "Pre-order";
  categoryColor: string;
}

interface OrderFormData {
  quantity: number;
  name: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Kompos Organik Premium",
    description: "Kompos berkualitas tinggi dari sampah organik terpilah",
    category: "Kompos & Pupuk",
    price: 25000,
    unit: "per kg",
    status: "Tersedia",
    categoryColor:
      "bg-nyampih-primary-50 border-nyampih-primary-200 text-nyampih-primary-700",
  },
  {
    id: 2,
    name: "Maggot BSF Kering",
    description: "Maggot Black Soldier Fly untuk pakan ternak berkualitas",
    category: "Maggot BSF",
    price: 45000,
    unit: "per kg",
    status: "Tersedia",
    categoryColor: "bg-blue-50 border-blue-200 text-blue-700",
  },
  {
    id: 3,
    name: "Meja Kayu Palet Daur Ulang",
    description: "Meja unik dari kayu palet daur ulang, ramah lingkungan",
    category: "Furniture Daur Ulang",
    price: 750000,
    unit: "",
    status: "Pre-order",
    categoryColor: "bg-purple-50 border-purple-200 text-purple-700",
  },
  {
    id: 4,
    name: "Tas Belanja Ecobag",
    description: "Tas belanja ramah lingkungan dari kain daur ulang",
    category: "Kerajinan",
    price: 35000,
    unit: "",
    status: "Tersedia",
    categoryColor: "bg-orange-50 border-orange-200 text-orange-700",
  },
  {
    id: 5,
    name: "Pupuk Cair Organik",
    description: "Pupuk cair premium dari ekstrak bahan organik alami",
    category: "Kompos & Pupuk",
    price: 55000,
    unit: "per liter",
    status: "Tersedia",
    categoryColor:
      "bg-nyampih-primary-50 border-nyampih-primary-200 text-nyampih-primary-700",
  },
  {
    id: 6,
    name: "Maggot BSF Hidup",
    description: "Maggot BSF segar untuk pakan ikan dan unggas",
    category: "Maggot BSF",
    price: 65000,
    unit: "per kg",
    status: "Tersedia",
    categoryColor: "bg-blue-50 border-blue-200 text-blue-700",
  },
];

const categories = [
  "Semua Produk",
  "Kompos & Pupuk",
  "Maggot BSF",
  "Furniture Daur Ulang",
  "Kerajinan",
];

const BuyProductModal = ({
  isOpen,
  product,
  onClose,
}: {
  isOpen: boolean;
  product: Product | null;
  onClose: () => void;
}) => {
  const [formData, setFormData] = useState<OrderFormData>({
    quantity: 1,
    name: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "quantity" ? parseInt(value) || 1 : value,
    }));
  };

  const handleSubmit = () => {
    console.log("Order submitted:", { product, ...formData });
    alert("Pesanan berhasil dikonfirmasi!");
    onClose();
  };

  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-auto">
      <div className="bg-white rounded-lg border border-gray-200 w-full max-w-sm shadow-lg my-auto max-h-[calc(100vh-2rem)] flex flex-col">
        {/* Header */}
        <div className="border-b border-gray-200 p-4 flex items-start justify-between flex-shrink-0">
          <div>
            <h2 className="text-base font-semibold text-gray-900">
              Beli Produk
            </h2>
            <p className="text-xs text-gray-600 mt-0.5">
              Masukkan detail pembelian Anda
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 opacity-70 hover:opacity-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Product Card */}
          <div className="p-4 border-b border-gray-200">
            <div className="rounded-lg border-2 border-gray-200 overflow-hidden">
              <div className="flex h-24 items-center justify-center bg-gradient-to-br from-cyan-100 via-cyan-50 to-blue-50">
                <svg
                  className="h-8 w-8 text-gray-300"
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
              <div className="p-3">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span
                    className={`inline-block rounded-full border px-2 py-0.5 text-xs font-medium ${product.categoryColor}`}
                  >
                    {product.category}
                  </span>
                  <span
                    className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${product.status === "Tersedia" ? "bg-nyampih-primary-100 text-nyampih-primary-700" : "bg-yellow-100 text-yellow-700"}`}
                  >
                    {product.status}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 text-sm">
                  {product.name}
                </h3>
                <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                  {product.description}
                </p>
                <div className="mt-2">
                  <p className="text-lg font-semibold text-nyampih-primary-500">
                    Rp {product.price.toLocaleString("id-ID")}
                  </p>
                  {product.unit && (
                    <p className="text-xs text-gray-600">{product.unit}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Form Fields */}
          <div className="p-4 space-y-3">
            <div>
              <label className="text-xs font-medium text-gray-700 block mb-1">
                Jumlah
              </label>
              <input
                type="number"
                name="quantity"
                min="1"
                value={formData.quantity}
                onChange={handleChange}
                className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-nyampih-primary-600"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-gray-700 block mb-1">
                Nama
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-nyampih-primary-600"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-gray-700 block mb-1">
                Telepon
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-nyampih-primary-600"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-gray-700 block mb-1">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-nyampih-primary-600"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-gray-700 block mb-1">
                Alamat
              </label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows={2}
                className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-nyampih-primary-600"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-gray-700 block mb-1">
                Catatan
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={2}
                className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-nyampih-primary-600"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-4 flex gap-2 flex-shrink-0">
          <button
            onClick={handleSubmit}
            className="flex-1 bg-nyampih-primary-600 text-white py-1.5 px-3 rounded-lg hover:bg-nyampih-primary-700 font-medium flex items-center justify-center gap-1 text-sm"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            Konfirmasi
          </button>
          <button
            onClick={onClose}
            className="flex-1 border border-gray-300 text-gray-700 py-1.5 px-3 rounded-lg hover:bg-gray-50 font-medium text-sm"
          >
            Batal
          </button>
        </div>
      </div>
    </div>
  );
};

const ProductDetailModal = ({
  isOpen,
  product,
  onClose,
}: {
  isOpen: boolean;
  product: Product | null;
  onClose: () => void;
}) => {
  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-auto">
      <div className="bg-white rounded-lg border border-gray-200 w-full max-w-sm shadow-lg my-auto max-h-[calc(100vh-2rem)] flex flex-col">
        {/* Header */}
        <div className="border-b border-gray-200 p-4 flex items-start justify-between flex-shrink-0">
          <div>
            <h2 className="text-base font-semibold text-gray-900">
              Detail Produk
            </h2>
            <p className="text-xs text-gray-600 mt-0.5">
              Informasi lebih lanjut tentang produk yang Anda pilih
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 opacity-70 hover:opacity-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Product Card */}
          <div className="p-4">
            <div className="rounded-lg border-2 border-gray-200 overflow-hidden">
              <div className="flex h-40 items-center justify-center bg-gradient-to-br from-cyan-100 via-cyan-50 to-blue-50">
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
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className={`inline-block rounded-full border px-2 py-0.5 text-xs font-medium ${product.categoryColor}`}
                  >
                    {product.category}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">
                  {product.name}
                </h3>
                <p className="text-xs text-gray-600 mb-3 line-clamp-3">
                  {product.description}
                </p>
                <div className="mb-4">
                  <p className="text-xl font-semibold text-nyampih-primary-500">
                    Rp {product.price.toLocaleString("id-ID")}
                  </p>
                  {product.unit && (
                    <p className="text-xs text-gray-600">{product.unit}</p>
                  )}
                </div>
                <button className="w-full bg-nyampih-primary-600 text-white py-2 px-3 rounded-lg hover:bg-nyampih-primary-700 font-medium flex items-center justify-center gap-2 text-sm">
                  <ShoppingCart className="h-4 w-4" />
                  Beli Sekarang
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function MarketplacePage() {
  usePageTitle("Marketplace");
  const [activeCategory, setActiveCategory] = useState("Semua Produk");
  const [buyModalOpen, setBuyModalOpen] = useState(false);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts =
    activeCategory === "Semua Produk"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const handleBuyClick = (product: Product) => {
    setSelectedProduct(product);
    setBuyModalOpen(true);
  };

  const handleDetailClick = (product: Product) => {
    setSelectedProduct(product);
    setDetailModalOpen(true);
  };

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
            <span className="text-gray-900">Marketplace</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="border-b border-gray-200 bg-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <div className="mb-4 inline-block rounded-full border border-nyampih-primary-200 bg-nyampih-primary-50 px-4 py-2">
            <span className="text-sm font-medium text-nyampih-primary-500">
              Marketplace
            </span>
          </div>
          <h1 className="mb-4 text-2xl font-semibold text-gray-900 sm:text-3xl">
            Produk Hasil Daur Ulang
          </h1>
          <p className="text-lg text-gray-600">
            Belanja produk ramah lingkungan hasil daur ulang sampah - dari
            kompos, maggot, hingga furniture dan kerajinan unik
          </p>
        </div>
      </div>

      {/* Filter Section */}
      <div className="border-b border-gray-200 bg-white px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-2 mb-6">
            <svg
              className="h-5 w-5 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
              />
            </svg>
            <span className="text-gray-700 font-medium">Filter Produk:</span>
          </div>

          <div className="flex flex-wrap justify-start gap-3">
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

      {/* Products Grid */}
      <div className="flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="overflow-hidden rounded-xl border-2 border-gray-200 bg-white transition-all hover:shadow-lg"
              >
                {/* Product Image */}
                <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br from-cyan-100 via-cyan-50 to-blue-50">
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
                  <div className="absolute top-4 right-4">
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                        product.status === "Tersedia"
                          ? "bg-nyampih-primary-500 text-white"
                          : "bg-yellow-500 text-white"
                      }`}
                    >
                      {product.status}
                    </span>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <div className="mb-3">
                    <span
                      className={`inline-block rounded-full border px-3 py-1 text-xs font-medium ${product.categoryColor}`}
                    >
                      {product.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {product.name}
                  </h3>

                  <p className="text-sm text-gray-600 mb-4">
                    {product.description}
                  </p>

                  <div className="mb-4">
                    <p className="text-2xl font-semibold text-nyampih-primary-500">
                      Rp {product.price.toLocaleString("id-ID")}
                    </p>
                    {product.unit && (
                      <p className="text-xs text-gray-600">{product.unit}</p>
                    )}
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => handleBuyClick(product)}
                      className="flex-1 bg-nyampih-primary-600 text-white py-2 px-4 rounded-lg hover:bg-nyampih-primary-700 font-medium flex items-center justify-center gap-2 transition-colors"
                    >
                      <ShoppingCart className="h-4 w-4" />
                      Beli Sekarang
                    </button>
                    <button
                      onClick={() => handleDetailClick(product)}
                      className="flex-1 border border-nyampih-primary-600 text-nyampih-primary-600 py-2 px-4 rounded-lg hover:bg-nyampih-primary-50 font-medium transition-colors"
                    >
                      Detail
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="border-t border-gray-200 bg-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-xl font-semibold text-gray-900 mb-8">
            Kenapa Belanja di NYAMPIH Marketplace?
          </h2>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-lg border border-gray-200 p-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-nyampih-primary-100 mx-auto mb-4">
                <svg
                  className="h-6 w-6 text-nyampih-primary-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Produk Berkualitas
              </h3>
              <p className="text-sm text-gray-600">
                Semua produk melalui kontrol kualitas ketat
              </p>
            </div>

            <div className="rounded-lg border border-gray-200 p-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-nyampih-primary-100 mx-auto mb-4">
                <svg
                  className="h-6 w-6 text-nyampih-primary-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Ramah Lingkungan
              </h3>
              <p className="text-sm text-gray-600">
                Produk dari hasil daur ulang sampah
              </p>
            </div>

            <div className="rounded-lg border border-gray-200 p-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-nyampih-primary-100 mx-auto mb-4">
                <svg
                  className="h-6 w-6 text-nyampih-primary-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Harga Terjangkau
              </h3>
              <p className="text-sm text-gray-600">
                Harga kompetitif dengan kualitas terbaik
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />

      {/* Modals */}
      <BuyProductModal
        isOpen={buyModalOpen}
        product={selectedProduct}
        onClose={() => setBuyModalOpen(false)}
      />
      <ProductDetailModal
        isOpen={detailModalOpen}
        product={selectedProduct}
        onClose={() => setDetailModalOpen(false)}
      />
    </div>
  );
}
