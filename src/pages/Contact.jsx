import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12" data-aos="fade-up">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Hubungi Kami</h1>
        <p className="text-slate-500">Punya pertanyaan lain? Tim kami siap membantu Anda kapan saja.</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm" data-aos="fade-up" data-aos-delay="100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-4 rounded-full text-[#008BDC]">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-slate-900">Email</h4>
                <p className="text-slate-500 mt-1">support@perpus.org</p>
                <p className="text-sm text-slate-400 mt-1">Kami akan membalas 1x24 jam</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="bg-green-50 p-4 rounded-full text-green-600">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-slate-900">Telepon / WhatsApp</h4>
                <p className="text-slate-500 mt-1">+62 812-3456-7890</p>
                <p className="text-sm text-slate-400 mt-1">Senin - Jumat (09:00 - 17:00)</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-yellow-50 p-4 rounded-full text-[#FFC107]">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-slate-900">Alamat Kantor</h4>
                <p className="text-slate-500 mt-1">Jl. Literasi No. 123<br/>Jakarta Selatan, Indonesia 12345</p>
              </div>
            </div>
          </div>
          
          <form className="space-y-5 bg-slate-50 p-6 rounded-xl" onSubmit={(e) => { e.preventDefault(); alert('Pesan telah dikirim! (Simulasi)'); }}>
            <h3 className="font-semibold text-slate-800 mb-4 text-lg">Kirim Pesan Langsung</h3>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Nama Lengkap</label>
              <input type="text" placeholder="Masukkan nama Anda" className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#008BDC] focus:border-transparent outline-none transition-all" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Alamat Email</label>
              <input type="email" placeholder="nama@email.com" className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#008BDC] focus:border-transparent outline-none transition-all" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Pesan</label>
              <textarea rows="4" placeholder="Tulis pesan Anda di sini..." className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#008BDC] focus:border-transparent outline-none transition-all resize-none" required></textarea>
            </div>
            <button type="submit" className="w-full bg-[#008BDC] text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg hover:-translate-y-0.5">
              Kirim Pesan Sekarang
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
