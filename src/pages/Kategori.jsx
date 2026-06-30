import React, { useState } from 'react';
import { Eye, ChevronDown } from 'lucide-react';

const CATEGORIES = ["Semua", "Komik", "Novel", "Fiksi", "Edukasi", "Romansa", "Sejarah", "Self-Help"];

const BOOKS = [
  { id: 1, title: "Milk and Honey", views: 20104, category: "Novel", image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=400&auto=format&fit=crop" },
  { id: 2, title: "Seni Melipat Kertas", views: 8939, category: "Self-Help", image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=400&auto=format&fit=crop" },
  { id: 3, title: "Tumpukan Buku Klasik", views: 8083, category: "Edukasi", image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=400&auto=format&fit=crop" },
  { id: 4, title: "Buku dan Secangkir Kopi", views: 7880, category: "Self-Help", image: "https://images.unsplash.com/photo-1474932430478-367dbb6832c1?q=80&w=400&auto=format&fit=crop" },
  { id: 5, title: "Buku Merah Tua", views: 7062, category: "Fiksi", image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=400&auto=format&fit=crop" },
  { id: 6, title: "Buku Terbuka di Meja", views: 6936, category: "Edukasi", image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=400&auto=format&fit=crop" },
  { id: 7, title: "Langit Malam Berbintang", views: 6521, category: "Fiksi", image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=400&auto=format&fit=crop" },
  { id: 8, title: "Bunga Mawar Putih", views: 5890, category: "Romansa", image: "https://images.unsplash.com/photo-1495640388908-05fa85288e61?q=80&w=400&auto=format&fit=crop" },
  { id: 9, title: "Perpustakaan Tua", views: 5432, category: "Sejarah", image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=400&auto=format&fit=crop" },
  { id: 10, title: "Rak Buku Antik", views: 4987, category: "Sejarah", image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=400&auto=format&fit=crop" },
  { id: 11, title: "Ruang Baca Klasik", views: 4750, category: "Sejarah", image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=400&auto=format&fit=crop" },
  { id: 12, title: "Buku Pelajaran Sekolah", views: 4321, category: "Edukasi", image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=400&auto=format&fit=crop" },
  { id: 13, title: "Catatan dan Pena", views: 3980, category: "Edukasi", image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=400&auto=format&fit=crop" },
  { id: 14, title: "Daun dan Buku", views: 3654, category: "Novel", image: "https://images.unsplash.com/photo-1491841573634-28140fc7eedc?q=80&w=400&auto=format&fit=crop" },
  { id: 15, title: "Buku Puisi Cinta", views: 3210, category: "Romansa", image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?q=80&w=400&auto=format&fit=crop" },
  { id: 16, title: "Jurnal Perjalanan", views: 2987, category: "Self-Help", image: "https://images.unsplash.com/photo-1524578271613-d550eacf6090?q=80&w=400&auto=format&fit=crop" },
  { id: 17, title: "Buku dan Pensil Warna", views: 2750, category: "Edukasi", image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=400&auto=format&fit=crop" },
  { id: 18, title: "Headphone dan Musik", views: 2543, category: "Self-Help", image: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?q=80&w=400&auto=format&fit=crop" },
];

export default function Kategori() {
  const [activeCategory, setActiveCategory] = useState("Semua");

  const filteredBooks = activeCategory === "Semua"
    ? BOOKS
    : BOOKS.filter(book => book.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-8" data-aos="fade-up">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
              activeCategory === cat
                ? 'bg-[#008BDC] text-white shadow-md'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-[#008BDC] hover:text-[#008BDC]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Book Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
        {filteredBooks.map((book, index) => (
          <div
            key={book.id}
            data-aos="fade-up"
            data-aos-delay={index * 40}
            className="group cursor-pointer"
          >
            {/* Cover */}
            <div className="aspect-[3/4] rounded-lg overflow-hidden bg-slate-100 shadow-sm group-hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
              <img
                src={book.image}
                alt={book.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* Info */}
            <div className="mt-2.5 px-0.5">
              <h3 className="text-sm font-semibold text-slate-800 line-clamp-2 leading-snug group-hover:text-[#008BDC] transition-colors">
                {book.title}
              </h3>
              <div className="flex items-center gap-1 mt-1 text-slate-400">
                <Eye className="w-3.5 h-3.5" />
                <span className="text-xs">{book.views.toLocaleString('id-ID')} x dilihat</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center mt-12" data-aos="fade-up">
        <button className="inline-flex items-center gap-2 px-8 py-3 bg-white border border-slate-200 rounded-full text-slate-600 font-semibold hover:border-[#008BDC] hover:text-[#008BDC] transition-all duration-200 hover:shadow-md">
          Muat Lebih Banyak
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
