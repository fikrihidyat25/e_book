import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const MOCK_BOOKS = [
  {
    id: 1,
    title: "Laskar Pelangi",
    author: "Andrea Hirata",
    price: "Rp 85.000",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Bumi Manusia",
    author: "Pramoedya Ananta Toer",
    price: "Rp 115.000",
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Cantik Itu Luka",
    author: "Eka Kurniawan",
    price: "Rp 105.000",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Hujan",
    author: "Tere Liye",
    price: "Rp 95.000",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 5,
    title: "Laut Bercerita",
    author: "Leila S. Chudori",
    price: "Rp 110.000",
    image: "https://images.unsplash.com/photo-1495640388908-05fa85288e61?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 6,
    title: "Pulang",
    author: "Leila S. Chudori",
    price: "Rp 98.000",
    image: "https://images.unsplash.com/photo-1474932430478-367dbb6832c1?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 7,
    title: "Gadis Kretek",
    author: "Ratih Kumala",
    price: "Rp 89.000",
    image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 8,
    title: "Supernova: Ksatria, Puteri, dan Bintang Jatuh",
    author: "Dee Lestari",
    price: "Rp 120.000",
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=600&auto=format&fit=crop"
  }
];

export default function Home() {
  return (
    <div className="-mt-28">

      {/* Section 1: Full Page Hero */}
      <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=2000&auto=format&fit=crop"
          alt="Perpustakaan"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-slate-50"></div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center mt-20" data-aos="fade-up" data-aos-duration="1000">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
            Filosofi Teras: Panduan Hidup Ala Stoikisme
          </h1>
          <p className="text-xl md:text-2xl text-slate-200 mb-10 max-w-2xl mx-auto font-light">
            Oleh Henry Manampiring. Temukan ketenangan di tengah hiruk-pikuk dunia modern melalui kebijaksanaan kuno.
          </p>
          <Link to="/paket" className="flex items-center gap-2 bg-white text-slate-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-[#FFC107] hover:text-black transition-all hover:scale-105 shadow-2xl">
            Mulai Membaca <ChevronRight className="w-6 h-6" />
          </Link>
        </div>
      </section>

      {/* Section 2: Koleksi Terbaru (Catalog) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-20">
        <div className="flex justify-between items-center mb-12" data-aos="fade-up">
          <h2 className="text-3xl font-bold text-slate-900">Koleksi Terbaru</h2>
          <a href="#" className="text-[#008BDC] font-semibold hover:underline flex items-center text-lg">
            Lihat Semua <ChevronRight className="w-5 h-5 ml-1" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {MOCK_BOOKS.map((book, index) => (
            <div key={book.id} data-aos="fade-up" data-aos-delay={index * 100} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-slate-100 flex flex-col group cursor-pointer hover:-translate-y-2">
              <div className="aspect-[3/4] overflow-hidden bg-slate-100 relative">
                <img
                  src={book.image}
                  alt={book.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-bold text-slate-900 text-lg line-clamp-1 mb-1 group-hover:text-[#008BDC] transition-colors">{book.title}</h3>
                <p className="text-slate-500 text-sm mb-4 font-medium">{book.author}</p>

                <div className="mt-auto flex items-center justify-between">
                  <span className="font-bold text-slate-900 text-lg">{book.price}</span>
                  <button className="text-sm font-semibold bg-blue-50 text-[#008BDC] group-hover:bg-[#008BDC] group-hover:text-white px-4 py-2 rounded-full transition-colors duration-300">
                    Detail
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
