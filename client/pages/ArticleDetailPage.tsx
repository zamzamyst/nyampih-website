import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeft, Calendar, User, Clock } from "lucide-react";

interface Article {
  id: number;
  title: string;
  description: string;
  category: string;
  readTime: string;
  author: string;
  date: string;
  categoryColor: string;
  content: string;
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
    categoryColor: "bg-green-50 border-green-200 text-green-700",
    content: `
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Pengenalan</h2>
      <p className="text-gray-700 mb-6">
        Kompos adalah hasil penguraian bahan organik yang dapat digunakan sebagai pupuk alami. Membuat kompos dari sampah dapur 
        adalah cara yang sangat mudah dan ramah lingkungan untuk mengurangi sampah sekaligus mendapatkan pupuk berkualitas untuk tanaman Anda.
      </p>

      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Bahan-bahan yang Dibutuhkan</h2>
      <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
        <li>Sampah dapur organik (sisa makanan, kulit sayur, buah)</li>
        <li>Daun-daun kering</li>
        <li>Tanah atau kompos yang sudah jadi sebagai starter</li>
        <li>Air</li>
        <li>Wadah atau ember dengan lubang drainase</li>
      </ul>

      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Langkah-langkah Pembuatan</h2>
      <h3 className="text-xl font-semibold text-gray-900 mb-3">1. Siapkan Wadah</h3>
      <p className="text-gray-700 mb-6">
        Pilih wadah atau ember yang memiliki lubang drainase di bagian bawah. Wadah ini akan membantu mengeluarkan air berlebih 
        dari proses penguraian.
      </p>

      <h3 className="text-xl font-semibold text-gray-900 mb-3">2. Lapisan Pertama</h3>
      <p className="text-gray-700 mb-6">
        Masukkan lapisan pertama berupa daun-daun kering atau rumput kering setinggi 10 cm di dasar wadah. Ini akan membantu 
        aerasi dan mencegah bau tidak sedap.
      </p>

      <h3 className="text-xl font-semibold text-gray-900 mb-3">3. Masukkan Sampah Organik</h3>
      <p className="text-gray-700 mb-6">
        Masukkan sampah dapur organik secara merata. Potong-potong besar sampah menjadi lebih kecil untuk mempercepat proses 
        penguraian. Hindari daging, ikan, dan produk susu karena dapat menimbulkan bau tidak sedap.
      </p>

      <h3 className="text-xl font-semibold text-gray-900 mb-3">4. Tambahkan Mikroorganisme</h3>
      <p className="text-gray-700 mb-6">
        Taburkan kompos yang sudah jadi atau tanah subur sebagai starter untuk mempercepat penguraian oleh mikroorganisme.
      </p>

      <h3 className="text-xl font-semibold text-gray-900 mb-3">5. Sirami dan Aduk</h3>
      <p className="text-gray-700 mb-6">
        Sirami lapisan dengan air hingga lembab seperti spons yang diperas. Ulangi proses berlapis sampai wadah penuh. 
        Aduk kompos secara berkala untuk mempercepat penguraian.
      </p>

      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Waktu Penguraian</h2>
      <p className="text-gray-700 mb-6">
        Proses penguraian biasanya memakan waktu 2-3 bulan tergantung dari kondisi lingkungan, kelembaban, dan ukuran bahan. 
        Kompos siap digunakan ketika warna berubah menjadi gelap dan strukturnya halus.
      </p>

      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Keuntungan Membuat Kompos</h2>
      <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
        <li>Mengurangi volume sampah dapur</li>
        <li>Menghasilkan pupuk alami yang berkualitas</li>
        <li>Menghemat biaya pembelian pupuk kimia</li>
        <li>Ramah lingkungan dan berkelanjutan</li>
        <li>Meningkatkan kesehatan tanaman</li>
      </ul>

      <p className="text-gray-700 mb-6">
        Dengan mengikuti langkah-langkah di atas, Anda dapat dengan mudah membuat kompos dari sampah dapur dan berkontribusi 
        pada kelestarian lingkungan.
      </p>
    `,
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
    content: `
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Pentingnya Mengurangi Sampah Plastik</h2>
      <p className="text-gray-700 mb-6">
        Plastik adalah salah satu material yang paling sulit untuk didaur ulang dan dapat bertahan di lingkungan selama ratusan tahun. 
        Mengurangi penggunaan plastik di rumah adalah langkah kecil yang dapat memberikan dampak besar terhadap lingkungan.
      </p>

      <h2 className="text-2xl font-semibold text-gray-900 mb-4">10 Tips Praktis</h2>

      <h3 className="text-xl font-semibold text-gray-900 mb-3">1. Gunakan Tas Belanja Kain Daur Ulang</h3>
      <p className="text-gray-700 mb-6">
        Bawa tas belanja kain atau tas yang dapat digunakan kembali ke toko saat berbelanja. Ini akan mengurangi penggunaan 
        tas plastik sekali pakai.
      </p>

      <h3 className="text-xl font-semibold text-gray-900 mb-3">2. Gunakan Botol Minum Reusable</h3>
      <p className="text-gray-700 mb-6">
        Ganti botol plastik sekali pakai dengan botol minum yang dapat digunakan kembali. Ini akan menghemat uang dan mengurangi 
        sampah plastik.
      </p>

      <h3 className="text-xl font-semibold text-gray-900 mb-3">3. Hindari Sedotan Plastik</h3>
      <p className="text-gray-700 mb-6">
        Gunakan sedotan stainless steel atau sedotan bambu sebagai pengganti sedotan plastik. Ini sangat mudah untuk dibawa 
        dan bisa digunakan berkali-kali.
      </p>

      <h3 className="text-xl font-semibold text-gray-900 mb-3">4. Pilih Kemasan Ramah Lingkungan</h3>
      <p className="text-gray-700 mb-6">
        Saat berbelanja, pilih produk dengan kemasan yang ramah lingkungan seperti kemasan kertas atau kemasan yang dapat didaur ulang.
      </p>

      <h3 className="text-xl font-semibold text-gray-900 mb-3">5. Gunakan Tupperware Daur Ulang</h3>
      <p className="text-gray-700 mb-6">
        Ganti tas plastik untuk menyimpan makanan dengan menggunakan tupperware yang dapat digunakan berkali-kali.
      </p>

      <h3 className="text-xl font-semibold text-gray-900 mb-3">6. Hindari Microbeads pada Produk Perawatan</h3>
      <p className="text-gray-700 mb-6">
        Hindari menggunakan produk perawatan yang mengandung microbeads plastik karena dapat mencemari lautan.
      </p>

      <h3 className="text-xl font-semibold text-gray-900 mb-3">7. Gunakan Kemasan Beras dalam Jumlah Besar</h3>
      <p className="text-gray-700 mb-6">
        Belanja beras dan barang pokok lainnya dalam jumlah besar untuk mengurangi kemasan plastik yang digunakan.
      </p>

      <h3 className="text-xl font-semibold text-gray-900 mb-3">8. Gunakan Sikat Gigi Bamboo</h3>
      <p className="text-gray-700 mb-6">
        Ganti sikat gigi plastik dengan sikat gigi berbahan bamboo yang dapat terurai secara alami.
      </p>

      <h3 className="text-xl font-semibold text-gray-900 mb-3">9. Hindari Barang-barang Sekali Pakai</h3>
      <p className="text-gray-700 mb-6">
        Hindari membeli barang-barang yang dirancang hanya untuk digunakan sekali pakai seperti pelastik wrap atau cling film.
      </p>

      <h3 className="text-xl font-semibold text-gray-900 mb-3">10. Dukung Bisnis yang Ramah Lingkungan</h3>
      <p className="text-gray-700 mb-6">
        Belanja dari bisnis atau toko yang berkomitmen untuk mengurangi penggunaan plastik dan menyediakan alternatif ramah lingkungan.
      </p>

      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Kesimpulan</h2>
      <p className="text-gray-700 mb-6">
        Mengurangi penggunaan plastik di rumah adalah investasi untuk masa depan yang lebih baik. Dengan menerapkan tips-tips di atas, 
        Anda dapat membuat perbedaan nyata dalam melindungi lingkungan kita.
      </p>
    `,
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
    content: `
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Apa itu Pemilahan Sampah?</h2>
      <p className="text-gray-700 mb-6">
        Pemilahan sampah adalah proses memisahkan sampah berdasarkan jenisnya seperti organik, non-organik, dan sampah berbahaya. 
        Proses ini adalah langkah pertama yang penting dalam manajemen sampah yang berkelanjutan.
      </p>

      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Jenis-jenis Sampah</h2>
      <h3 className="text-xl font-semibold text-gray-900 mb-3">Sampah Organik</h3>
      <p className="text-gray-700 mb-6">
        Sampah organik adalah sampah yang berasal dari makhluk hidup dan dapat terurai secara alami. Contohnya: sisa makanan, 
        daun-daunan, ranting, dan kotoran hewan.
      </p>

      <h3 className="text-xl font-semibold text-gray-900 mb-3">Sampah Non-Organik</h3>
      <p className="text-gray-700 mb-6">
        Sampah non-organik adalah sampah yang berasal dari bahan anorganik dan sulit atau tidak bisa terurai secara alami. 
        Contohnya: plastik, kertas, logam, dan kaca.
      </p>

      <h3 className="text-xl font-semibold text-gray-900 mb-3">Sampah Berbahaya</h3>
      <p className="text-gray-700 mb-6">
        Sampah berbahaya adalah sampah yang mengandung zat beracun atau berbahaya bagi lingkungan dan kesehatan manusia. 
        Contohnya: baterai bekas, lampu neon, dan kemasan pestisida.
      </p>

      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Manfaat Pemilahan Sampah</h2>
      <h3 className="text-xl font-semibold text-gray-900 mb-3">1. Mengurangi Beban TPA</h3>
      <p className="text-gray-700 mb-6">
        Dengan memilah sampah, volume sampah yang masuk ke Tempat Pembuangan Akhir (TPA) dapat berkurang hingga 60%. 
        Ini memperpanjang usia TPA dan mengurangi biaya operasional.
      </p>

      <h3 className="text-xl font-semibold text-gray-900 mb-3">2. Memudahkan Daur Ulang</h3>
      <p className="text-gray-700 mb-6">
        Sampah yang telah dipilah akan memudahkan proses daur ulang karena tidak tercampur dengan jenis sampah lain.
      </p>

      <h3 className="text-xl font-semibold text-gray-900 mb-3">3. Mengurangi Pencemaran Lingkungan</h3>
      <p className="text-gray-700 mb-6">
        Pemilahan yang baik mencegah pencampuran sampah berbahaya dengan sampah organik, sehingga mengurangi risiko pencemaran.
      </p>

      <h3 className="text-xl font-semibold text-gray-900 mb-3">4. Menciptakan Lapangan Kerja</h3>
      <p className="text-gray-700 mb-6">
        Industri daur ulang membutuhkan tenaga kerja untuk memproses sampah yang telah dipilah, menciptakan lapangan kerja baru.
      </p>

      <h3 className="text-xl font-semibold text-gray-900 mb-3">5. Menghemat Sumber Daya Alam</h3>
      <p className="text-gray-700 mb-6">
        Daur ulang mengurangi kebutuhan untuk mengekstrak bahan baku baru dari alam, sehingga menghemat sumber daya alam.
      </p>

      <h3 className="text-xl font-semibold text-gray-900 mb-3">6. Menurunkan Emisi Gas Rumah Kaca</h3>
      <p className="text-gray-700 mb-6">
        Daur ulang membutuhkan energi lebih sedikit dibandingkan dengan produksi baru, sehingga mengurangi emisi gas rumah kaca.
      </p>

      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Bagaimana Memulai Pemilahan Sampah?</h2>
      <ol className="list-decimal list-inside text-gray-700 mb-6 space-y-2">
        <li>Sediakan tempat sampah terpisah untuk setiap jenis sampah</li>
        <li>Beri label yang jelas pada setiap tempat sampah</li>
        <li>Edukasi keluarga tentang pentingnya pemilahan</li>
        <li>Letakkan tempat sampah di tempat yang mudah diakses</li>
        <li>Lakukan pemilahan secara konsisten</li>
      </ol>

      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Kesimpulan</h2>
      <p className="text-gray-700 mb-6">
        Pemilahan sampah adalah kunci untuk manajemen sampah yang berkelanjutan. Dengan melakukan pemilahan yang benar, 
        kita tidak hanya membantu melindungi lingkungan tetapi juga berkontribusi pada ekonomi sirkular yang lebih sehat.
      </p>
    `,
  },
];

export default function ArticleDetailPage() {
  const { id } = useParams<{ id: string }>();
  const article = articles.find((a) => a.id === parseInt(id || "0"));

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Header />
        <div className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="text-center">
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">
              Artikel tidak ditemukan
            </h1>
            <p className="text-gray-600 mb-6">
              Maaf, artikel yang Anda cari tidak tersedia.
            </p>
            <Link
              to="/edukasi"
              className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 font-medium"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Edukasi
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      {/* Back Button */}
      <div className="border-b border-gray-200 bg-white px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <Link
            to="/edukasi"
            className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 font-medium transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Edukasi
          </Link>
        </div>
      </div>

      {/* Article Hero */}
      <div className="border-b border-gray-200 bg-white px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          {/* Category Badge */}
          <div className="mb-4">
            <span
              className={`inline-block rounded-full border px-3 py-1 text-xs font-medium ${article.categoryColor}`}
            >
              {article.category}
            </span>
          </div>

          {/* Title */}
          <h1 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl">
            {article.title}
          </h1>

          {/* Meta Information */}
          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>{article.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>{article.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{article.readTime}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Article Image Placeholder */}
      <div className="border-b border-gray-200 bg-gradient-to-br from-cyan-100 via-cyan-50 to-blue-50 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="flex h-96 items-center justify-center overflow-hidden rounded-lg bg-white">
            <svg
              className="h-24 w-24 text-gray-300"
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
        </div>
      </div>

      {/* Article Content */}
      <div className="flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl prose prose-sm max-w-none text-gray-700">
          {article.content.split("\n").map((paragraph, index) => {
            if (paragraph.startsWith("<h2")) {
              const titleMatch = paragraph.match(/>(.+?)<\/h2>/);
              const title = titleMatch ? titleMatch[1] : "";
              return (
                <h2
                  key={index}
                  className="text-2xl font-semibold text-gray-900 mb-4 mt-8"
                >
                  {title}
                </h2>
              );
            }
            if (paragraph.startsWith("<h3")) {
              const titleMatch = paragraph.match(/>(.+?)<\/h3>/);
              const title = titleMatch ? titleMatch[1] : "";
              return (
                <h3
                  key={index}
                  className="text-xl font-semibold text-gray-900 mb-3 mt-6"
                >
                  {title}
                </h3>
              );
            }
            if (paragraph.startsWith("<p")) {
              const textMatch = paragraph.match(/>(.+?)<\/p>/);
              const text = textMatch ? textMatch[1] : "";
              return (
                <p key={index} className="text-gray-700 mb-6 leading-relaxed">
                  {text}
                </p>
              );
            }
            if (paragraph.startsWith("<ul")) {
              const itemsMatch = paragraph.match(/<li>(.+?)<\/li>/g);
              if (itemsMatch) {
                return (
                  <ul
                    key={index}
                    className="list-disc list-inside text-gray-700 mb-6 space-y-2"
                  >
                    {itemsMatch.map((item, i) => {
                      const text = item.replace(/<li>|<\/li>/g, "");
                      return <li key={i}>{text}</li>;
                    })}
                  </ul>
                );
              }
            }
            if (paragraph.startsWith("<ol")) {
              const itemsMatch = paragraph.match(/<li>(.+?)<\/li>/g);
              if (itemsMatch) {
                return (
                  <ol
                    key={index}
                    className="list-decimal list-inside text-gray-700 mb-6 space-y-2"
                  >
                    {itemsMatch.map((item, i) => {
                      const text = item.replace(/<li>|<\/li>/g, "");
                      return <li key={i}>{text}</li>;
                    })}
                  </ol>
                );
              }
            }
            return null;
          })}
        </div>

        {/* Related Articles Section */}
        <div className="mx-auto max-w-3xl mt-16 border-t border-gray-200 pt-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8">
            Artikel Terkait
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {articles
              .filter((a) => a.id !== article.id)
              .slice(0, 2)
              .map((relatedArticle) => (
                <Link
                  key={relatedArticle.id}
                  to={`/edukasi/${relatedArticle.id}`}
                  className="overflow-hidden rounded-lg border-2 border-gray-200 bg-white transition-all hover:shadow-lg"
                >
                  <div className="flex h-32 items-center justify-center overflow-hidden bg-gradient-to-br from-cyan-100 via-cyan-50 to-blue-50">
                    <svg
                      className="h-12 w-12 text-gray-300"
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
                    <h3 className="font-semibold text-gray-900 line-clamp-2">
                      {relatedArticle.title}
                    </h3>
                    <p className="text-xs text-gray-600 mt-1">
                      {relatedArticle.readTime}
                    </p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
