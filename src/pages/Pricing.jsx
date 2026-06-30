import React from 'react';
import { Check } from 'lucide-react';

const TIERS = [
  {
    name: "Basic",
    price: "Gratis",
    period: "selamanya",
    description: "Akses terbatas ke koleksi buku gratis kami.",
    highlighted: false,
    features: [
      "Akses 1.000+ buku domain publik",
      "Membaca secara online",
      "Kualitas standar",
      "Iklan di sela halaman"
    ]
  },
  {
    name: "Premium",
    price: "Rp 49.000",
    period: "/ bulan",
    description: "Akses penuh ke semua koleksi buku terbaru.",
    highlighted: false,
    features: [
      "Akses ke 100.000+ judul buku",
      "Bebas iklan sepenuhnya",
      "Download untuk baca offline",
      "Kualitas resolusi tinggi",
      "Dapat diakses di 3 perangkat"
    ]
  },
  {
    name: "Selamanya",
    price: "Rp 499.000",
    period: "sekali bayar",
    description: "Investasi terbaik untuk pecinta literasi sejati.",
    highlighted: true,
    badge: "Paling Populer",
    features: [
      "Semua fitur Premium",
      "Akses seumur hidup",
      "Akses lebih awal ke buku baru",
      "Dukungan prioritas 24/7",
      "Dapat diakses di 10 perangkat",
      "Eksklusif merchandise tahunan"
    ]
  }
];

export default function Pricing() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Pilih Paket Membaca Anda</h1>
        <p className="text-lg text-slate-500">
          Tingkatkan pengalaman literasi Anda. Bebas pilih paket yang sesuai dengan kebutuhan dan gaya hidup Anda.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
        {TIERS.map((tier) => (
          <div 
            key={tier.name}
            className={`relative bg-white rounded-2xl p-8 flex flex-col h-full transition-all duration-300 ${
              tier.highlighted 
                ? 'border-2 border-[#FFC107] shadow-xl lg:scale-105 z-10 animate-float' 
                : 'border border-slate-200 shadow-sm hover:shadow-md'
            }`}
          >
            {tier.badge && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#FFC107] text-slate-900 font-bold px-4 py-1 rounded-full text-sm shadow-sm">
                {tier.badge}
              </div>
            )}
            
            <div className="mb-8">
              <h3 className="text-xl font-bold text-slate-900 mb-2">{tier.name}</h3>
              <p className="text-slate-500 text-sm h-10">{tier.description}</p>
            </div>
            
            <div className="mb-8">
              <div className="flex items-end gap-1">
                <span className="text-4xl font-extrabold text-slate-900">{tier.price}</span>
                <span className="text-slate-500 font-medium mb-1">{tier.period}</span>
              </div>
            </div>

            <ul className="space-y-4 mb-8 flex-grow">
              {tier.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#008BDC] shrink-0 mt-0.5" />
                  <span className="text-slate-700">{feature}</span>
                </li>
              ))}
            </ul>

            <button 
              className={`relative overflow-hidden w-full py-3 px-6 rounded-xl font-bold transition-all duration-300 mt-auto ${
                tier.highlighted
                  ? 'bg-[#FFC107] hover:bg-yellow-500 text-slate-900 shadow-lg hover:shadow-xl hover:scale-105'
                  : 'bg-[#008BDC] hover:bg-blue-600 text-white'
              }`}
            >
              <span className="relative z-10">Pilih Paket</span>
              {tier.highlighted && (
                <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/60 to-transparent skew-x-[-20deg] animate-shimmer pointer-events-none"></div>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
