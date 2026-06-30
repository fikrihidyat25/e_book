import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function Faq() {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      question: "Bagaimana cara mendaftar akun?",
      answer: "Anda dapat mendaftar dengan mengklik tombol 'Login' di pojok kanan atas, kemudian pilih tab 'Daftar'. Isi nama lengkap, email, dan kata sandi Anda."
    },
    {
      question: "Apakah semua buku gratis untuk dibaca?",
      answer: "Kami menyediakan buku gratis dan premium. Untuk membaca buku premium tanpa batas, Anda bisa berlangganan Paket Selamanya."
    },
    {
      question: "Bagaimana cara berlangganan Paket Selamanya?",
      answer: "Kunjungi halaman 'Paket' melalui menu navigasi di atas, lalu klik tombol 'Pilih Paket' pada kartu Paket Selamanya dan ikuti instruksi pembayarannya."
    },
    {
      question: "Apakah akun saya bisa diakses di beberapa perangkat?",
      answer: "Ya, Anda bisa login menggunakan email dan kata sandi yang sama di berbagai perangkat (komputer, tablet, ponsel)."
    }
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12" data-aos="fade-up">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">FAQ</h1>
        <p className="text-slate-500">Pertanyaan yang sering diajukan seputar layanan Perpus.org</p>
      </div>

      <div className="space-y-4" data-aos="fade-up" data-aos-delay="100">
        {faqs.map((faq, index) => (
          <div 
            key={index} 
            className="bg-white border border-slate-200 rounded-xl overflow-hidden transition-all duration-300 hover:border-[#008BDC]"
          >
            <button
              onClick={() => setOpenFaq(openFaq === index ? null : index)}
              className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none"
            >
              <span className="font-semibold text-slate-700">{faq.question}</span>
              {openFaq === index ? (
                <ChevronUp className="w-5 h-5 text-[#008BDC]" />
              ) : (
                <ChevronDown className="w-5 h-5 text-slate-400" />
              )}
            </button>
            <div 
              className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                openFaq === index ? 'max-h-40 pb-4 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <p className="text-slate-500 text-sm leading-relaxed">{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
