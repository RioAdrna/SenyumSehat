import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  ArrowLeft, 
  BookOpen, 
  Heart, 
  ChevronDown, 
  ChevronUp, 
  Menu, 
  X,
  Sparkles
} from 'lucide-react';

export default function MateriPage() {
  // Mode: null (Dashboard Utama) | 1 (Detail Materi 1) | 2 (Detail Materi 2) | 3 (Detail Materi 3)
  const [detailMateri, setDetailMateri] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Baca parameter URL jika ada (?detail=1, dll.)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const detailParam = params.get('detail');
    if (detailParam && ['1', '2', '3'].includes(detailParam)) {
      setDetailMateri(parseInt(detailParam));
    }
  }, []);

  const openDetail = (id) => {
    setDetailMateri(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeDetail = () => {
    setDetailMateri(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Accordion dashboard
  const [openAccordions, setOpenAccordions] = useState({
    'c1-1': true,
    'c1-2': false,
    'c2-1': true,
    'c3-1': true,
  });

  // Accordion detail pages
  const [detailAccordions, setDetailAccordions] = useState({
    'm1-extra1': true,
    'm1-extra2': false,
    'm2-extra1': true,
    'm3-extra1': true,
  });

  const toggleAccordion = (key) => {
    setOpenAccordions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleDetailAccordion = (key) => {
    setDetailAccordions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="min-h-screen bg-[#FFF9F6] text-[#45151B] flex flex-col selection:bg-[#EA9DAE] selection:text-[#45151B]">
      
      {/* ================= NAVBAR (RESPONSIVE DESKTOP & MOBILE) ================= */}
      <header className="sticky top-0 z-40 bg-[#FFF9F6]/95 backdrop-blur-md border-b border-[#F5E6E1]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          
          {/* Logo Kiri */}
          <a href="index.html" className="flex items-center gap-2.5 font-extrabold text-xl sm:text-2xl tracking-tight text-[#45151B] hover:opacity-90 transition">
            <div className="w-9 h-9 rounded-2xl bg-[#EA9DAE] flex items-center justify-center text-[#45151B] shadow-sm flex-shrink-0"><svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M7 2c-2.8 0-5 2.2-5 5 0 2.2 1.3 4.1 3.2 4.8.4 2.8 1.8 7.2 3.8 10.2.6.9 1.9 1.1 2.8.5.3-.2.6-.5.7-.9 1-2.9 2-7.2 2-7.6 0 .4 1 4.7 2 7.6.3.8 1.1 1.3 2 1.1.5-.1 1-.4 1.3-.9 2-3 3.4-7.4 3.8-10.2 1.9-.7 3.2-2.6 3.2-4.8 0-2.8-2.2-5-5-5-2.2 0-3.6 1.4-4.8 2.6C12.8 3.5 11.5 2 7 2z" /></svg></div>
            <span>Senyum<span className="text-[#C74E51]">Sehat</span></span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 sm:gap-2">
            <a 
              href="index.html" 
              className="px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium text-[#45151B]/80 hover:text-[#45151B] hover:bg-white/60 transition"
            >
              Beranda
            </a>
            <button 
              onClick={closeDetail}
              className="px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold text-[#45151B] bg-[#EA9DAE] shadow-sm transition"
            >
              Materi Edukasi
            </button>
            <a 
              href="video.html" 
              className="px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium text-[#45151B]/80 hover:text-[#45151B] hover:bg-white/60 transition"
            >
              Video
            </a>
            <a 
              href="quiz.html" 
              className="px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium text-[#45151B]/80 hover:text-[#45151B] hover:bg-white/60 transition"
            >
              Quiz
            </a>
          </nav>

          {/* Kanan: Tombol Materi (jika di detail) atau Badge 3 Topik (jika di dashboard) */}
          <div className="hidden sm:flex items-center">
            {detailMateri !== null ? (
              <button 
                onClick={closeDetail}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold bg-white text-[#45151B] border border-[#F0DFD8] shadow-sm hover:bg-[#FFF8F6] transition active:scale-95"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Materi</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-[#FBDE9C]/80 text-[#45151B] border border-amber-300/40 shadow-sm">
                <BookOpen className="w-3.5 h-3.5 text-[#45151B]" />
                <span>3 Topik</span>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center gap-2">
            {detailMateri !== null && (
              <button 
                onClick={closeDetail}
                className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-white text-[#45151B] border border-[#F0DFD8]"
              >
                <ArrowLeft className="w-3 h-3" />
                <span>Materi</span>
              </button>
            )}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-white border border-[#F0DFD8] text-[#45151B] transition-all duration-300 active:scale-90"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown Menu */}
        <div className={`md:hidden grid transition-all duration-300 ease-out ${mobileMenuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none'}`}><div className="overflow-hidden"><div className="bg-white/95 border-b border-[#F5E6E1] px-4 py-3 space-y-2 shadow-lg">
            <a href="index.html" className="block px-4 py-2 rounded-xl text-sm font-medium text-[#45151B] hover:bg-[#FFF9F6]">
              Beranda
            </a>
            <button onClick={() => { closeDetail(); setMobileMenuOpen(false); }} className="w-full text-left px-4 py-2 rounded-xl text-sm font-bold text-[#45151B] bg-[#EA9DAE]/40">
              Materi Edukasi
            </button>
            <a href="video.html" className="block px-4 py-2 rounded-xl text-sm font-medium text-[#45151B] hover:bg-[#FFF9F6]">
              Video
            </a>
            <a href="quiz.html" className="block px-4 py-2 rounded-xl text-sm font-medium text-[#45151B] hover:bg-[#FFF9F6]">
              Quiz
            </a>
          </div></div></div>
      </header>

      {/* ================= VIEW A: DASHBOARD MATERI EDUKASI ================= */}
      {detailMateri === null && (
        <main className="flex-grow max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-7 w-full animate-fade-in animate-slide-up">
          
          {/* Header Title */}
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold bg-[#FBDE9C]/60 text-[#45151B] border border-amber-300/30">
              <span>Dashboard Pembelajaran</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#45151B] tracking-tight">
              Materi Edukasi Kesehatan Gigi
            </h1>
            <p className="text-xs sm:text-sm text-[#7D5256] max-w-2xl leading-relaxed">
              Ketuk setiap kartu untuk membuka ringkasan poin penting, atau masuk ke halaman detail untuk panduan langkah demi langkah.
            </p>
          </div>

          {/* LIST 3 KARTU */}
          <div className="space-y-6">
            
            {/* KARTU 1: TEKNIK BASS */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#F3E5DF] shadow-[0_4px_24px_rgb(69,21,27,0.03)] space-y-6">
              <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
                <div className="w-full lg:w-72 h-52 bg-[#FFF8F6] rounded-2xl border border-[#F3E5DF] flex items-center justify-center p-3 flex-shrink-0 overflow-hidden shadow-inner">
                  <img src="./images/card-bass.jpg" alt="Teknik Bass" className="w-full h-full object-contain rounded-xl hover:scale-105 transition duration-300" />
                </div>
                <div className="flex-1 space-y-4 w-full">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded text-[11px] font-bold bg-[#FCF7F4] text-[#C74E51]">Materi 1</span>
                    <span className="text-xs text-[#7D5256] font-medium">Durasi baca: 3 menit</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#45151B]">Cara Menyikat Gigi dengan Teknik Bass</h2>
                  <p className="text-xs sm:text-sm text-[#7D5256] leading-relaxed">
                    Teknik menyikat gigi dengan memposisikan bulu sikat 45 derajat terhadap garis gusi untuk membersihkan plak di sekitar gusi secara lembut.
                  </p>

                  <div className="border border-[#F3E5DF] rounded-2xl overflow-hidden bg-[#FFFDFC]">
                    <button onClick={() => toggleAccordion('c1-1')} className="w-full flex items-center justify-between p-4 text-xs sm:text-sm font-bold text-[#45151B] hover:bg-[#FFF9F6] transition text-left">
                      <span>Langkah Teknik Bass</span>
                      {openAccordions['c1-1'] ? <ChevronUp className="w-4 h-4 text-[#45151B]" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                    </button>
                    <div className={`grid transition-all duration-300 ease-out ${openAccordions['c1-1'] ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}><div className="overflow-hidden"><div className="p-4 pt-1 text-xs sm:text-sm text-[#6D4246] space-y-2 border-t border-[#F3E5DF] bg-white leading-relaxed">
                        <p>• Gunakan sikat gigi berbulu lembut.</p>
                        <p>• Posisikan sikat gigi 45 derajat terhadap garis gusi.</p>
                        <p>• Lakukan gerakan pendek, kecil, dan bergetar.</p>
                        <p>• Bersihkan setiap area secara bertahap dan sikat seluruh permukaan gigi.</p>
                        <p>• Lakukan selama 2 menit minimal 2 kali sehari.</p>
                      </div></div></div>
                  </div>

                  <div className="border border-[#F3E5DF] rounded-2xl overflow-hidden bg-[#FFFDFC]">
                    <button onClick={() => toggleAccordion('c1-2')} className="w-full flex items-center justify-between p-4 text-xs sm:text-sm font-bold text-[#45151B] hover:bg-[#FFF9F6] transition text-left">
                      <span>Hal yang diperhatikan</span>
                      {openAccordions['c1-2'] ? <ChevronUp className="w-4 h-4 text-[#45151B]" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                    </button>
                    <div className={`grid transition-all duration-300 ease-out ${openAccordions['c1-2'] ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}><div className="overflow-hidden"><div className="p-4 pt-1 text-xs sm:text-sm text-[#6D4246] space-y-1.5 border-t border-[#F3E5DF] bg-white leading-relaxed">
                        <p>• Hindari menyikat terlalu keras atau menggunakan bulu sikat yang kaku agar gusi tidak terluka dan lapisan gigi tetap terjaga.</p>
                      </div></div></div>
                  </div>

                  <div className="pt-2">
                    <button onClick={() => openDetail(1)} className="inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-[#EA9DAE] text-[#45151B] font-bold text-xs sm:text-sm hover:bg-[#e48da0] transition shadow-sm active:scale-95">
                      <span>Buka Detail Materi 1</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* KARTU 2: KESEHATAN GIGI & MULUT */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#F3E5DF] shadow-[0_4px_24px_rgb(69,21,27,0.03)] space-y-6">
              <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
                <div className="w-full lg:w-72 h-52 bg-[#FFF8F6] rounded-2xl border border-[#F3E5DF] flex items-center justify-center p-3 flex-shrink-0 overflow-hidden shadow-inner">
                  <img src="./images/card-habits.jpg" alt="Kesehatan Gigi" className="w-full h-full object-contain rounded-xl hover:scale-105 transition duration-300" />
                </div>
                <div className="flex-1 space-y-4 w-full">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded text-[11px] font-bold bg-[#FCF7F4] text-[#C74E51]">Materi 2</span>
                    <span className="text-xs text-[#7D5256] font-medium">Durasi baca: 3 menit</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#45151B]">Cara Menjaga Kesehatan Gigi dan Mulut</h2>
                  <p className="text-xs sm:text-sm text-[#7D5256] leading-relaxed">
                    Kebiasaan sehari-hari untuk menjaga gigi tetap bersih, bebas plak, dan sehat dalam jangka panjang.
                  </p>

                  <div className="border border-[#F3E5DF] rounded-2xl overflow-hidden bg-[#FFFDFC]">
                    <button onClick={() => toggleAccordion('c2-1')} className="w-full flex items-center justify-between p-4 text-xs sm:text-sm font-bold text-[#45151B] hover:bg-[#FFF9F6] transition text-left">
                      <span>6 Kebiasaan Utama</span>
                      {openAccordions['c2-1'] ? <ChevronUp className="w-4 h-4 text-[#45151B]" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                    </button>
                    <div className={`grid transition-all duration-300 ease-out ${openAccordions['c2-1'] ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}><div className="overflow-hidden"><div className="p-4 pt-1 text-xs sm:text-sm text-[#6D4246] space-y-2 border-t border-[#F3E5DF] bg-white leading-relaxed">
                        <p>• Menyikat gigi minimal 2 kali sehari menggunakan pasta fluoride.</p>
                        <p>• Membersihkan sela-sela gigi menggunakan dental floss.</p>
                        <p>• Mengurangi konsumsi makanan dan minuman manis.</p>
                        <p>• Memperbanyak konsumsi air putih, sayur, dan buah.</p>
                        <p>• Menggunakan teknik menyikat gigi yang benar.</p>
                        <p>• Melakukan pemeriksaan rutin ke dokter gigi minimal setiap 6 bulan atau sesuai anjuran dokter.</p>
                      </div></div></div>
                  </div>

                  <div className="pt-2">
                    <button onClick={() => openDetail(2)} className="inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-[#EA9DAE] text-[#45151B] font-bold text-xs sm:text-sm hover:bg-[#e48da0] transition shadow-sm active:scale-95">
                      <span>Buka Detail Materi 2</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* KARTU 3: POST-RESTORASI */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#F3E5DF] shadow-[0_4px_24px_rgb(69,21,27,0.03)] space-y-6">
              <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
                <div className="w-full lg:w-72 h-52 bg-[#FFF8F6] rounded-2xl border border-[#F3E5DF] flex items-center justify-center p-3 flex-shrink-0 overflow-hidden shadow-inner">
                  <img src="./images/card-restorasi.jpg" alt="Post Restorasi" className="w-full h-full object-contain rounded-xl hover:scale-105 transition duration-300" />
                </div>
                <div className="flex-1 space-y-4 w-full">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded text-[11px] font-bold bg-[#FCF7F4] text-[#C74E51]">Materi 3</span>
                    <span className="text-xs text-[#7D5256] font-medium">Durasi baca: 2 menit</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#45151B]">Alasan Gigi Post-Restorasi Harus Dijaga</h2>
                  <p className="text-xs sm:text-sm text-[#7D5256] leading-relaxed">
                    Gigi yang telah ditambal atau direstorasi tetap membutuhkan perawatan ekstra agar hasil restorasi bertahan optimal.
                  </p>

                  <div className="border border-[#F3E5DF] rounded-2xl overflow-hidden bg-[#FFFDFC]">
                    <button onClick={() => toggleAccordion('c3-1')} className="w-full flex items-center justify-between p-4 text-xs sm:text-sm font-bold text-[#45151B] hover:bg-[#FFF9F6] transition text-left">
                      <span>5 Manfaat Menjaga Gigi Post-Restorasi</span>
                      {openAccordions['c3-1'] ? <ChevronUp className="w-4 h-4 text-[#45151B]" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                    </button>
                    <div className={`grid transition-all duration-300 ease-out ${openAccordions['c3-1'] ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}><div className="overflow-hidden"><div className="p-4 pt-1 text-xs sm:text-sm text-[#6D4246] space-y-2 border-t border-[#F3E5DF] bg-white leading-relaxed">
                        <p>• Mencegah karies sekunder.</p>
                        <p>• Mencegah kerusakan restorasi.</p>
                        <p>• Mencegah kebocoran tepi restorasi.</p>
                        <p>• Mempertahankan fungsi pengunyahan.</p>
                        <p>• Memperpanjang usia restorasi.</p>
                      </div></div></div>
                  </div>

                  <div className="pt-2">
                    <button onClick={() => openDetail(3)} className="inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-[#EA9DAE] text-[#45151B] font-bold text-xs sm:text-sm hover:bg-[#e48da0] transition shadow-sm active:scale-95">
                      <span>Buka Detail Materi 3</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </main>
      )}

      {/* ================= VIEW B1: DALEMAN MATERI 1 (TEKNIK BASS) ================= */}
      {detailMateri === 1 && (
        <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8 w-full animate-fade-in animate-slide-up">
          
          {/* Top Pill & Progress Bar */}
          <div className="bg-white rounded-3xl p-4 sm:p-6 border border-[#F3E5DF] shadow-[0_2px_15px_rgb(69,21,27,0.02)] space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#FBDE9C]/70 text-[#45151B]">
                Materi 1 dari 3
              </span>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#7D5256]">
                <span className="px-3 py-1 rounded-full bg-[#EA9DAE] text-[#45151B]">1. Teknik Bass</span>
                <button onClick={() => openDetail(2)} className="hover:text-[#45151B]">2. Kebersihan Mulut</button>
                <button onClick={() => openDetail(3)} className="hover:text-[#45151B]">3. Post-Restorasi</button>
              </div>
            </div>
            {/* Progress bar (1/3) */}
            <div className="w-full bg-[#FFF0F2] h-2 rounded-full overflow-hidden">
              <div className="bg-[#F99256] h-2 rounded-full w-1/3"></div>
            </div>
          </div>

          {/* Hero Box Materi 1 */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#F3E5DF] shadow-[0_4px_24px_rgb(69,21,27,0.03)] flex flex-col md:flex-row items-center gap-6 sm:gap-10">
            <div className="flex-1 space-y-3 text-left">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#45151B] leading-tight">
                Cara Menyikat Gigi <br />dengan Teknik Bass
              </h1>
              <p className="text-xs sm:text-sm text-[#7D5256] leading-relaxed">
                Teknik Bass adalah metode menyikat gigi dengan memposisikan bulu sikat 45 derajat terhadap garis gusi untuk membersihkan plak secara lembut dan menyeluruh.
              </p>
            </div>
            <div className="w-full sm:w-72 h-48 bg-[#FFF8F6] rounded-2xl border border-[#F3E5DF] flex items-center justify-center p-3 flex-shrink-0">
              <img src="./images/card-bass.jpg" alt="Teknik Bass" className="w-full h-full object-contain rounded-xl" />
            </div>
          </div>

          {/* 4 Langkah-langkah Utama (Grid 2x2) */}
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-[#45151B]">Langkah-langkah Utama</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#F3E5DF] shadow-sm flex items-start gap-3.5">
                <span className="w-7 h-7 rounded-full bg-[#FBDE9C] text-[#45151B] text-xs font-bold flex items-center justify-center flex-shrink-0">
                  1
                </span>
                <div>
                  <h4 className="text-sm font-bold text-[#45151B]">Posisi 45 Derajat</h4>
                  <p className="text-xs text-[#7D5256] mt-1">Arahkan bulu sikat membentuk sudut 45 derajat tepat ke arah garis gusi.</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#F3E5DF] shadow-sm flex items-start gap-3.5">
                <span className="w-7 h-7 rounded-full bg-[#FBDE9C] text-[#45151B] text-xs font-bold flex items-center justify-center flex-shrink-0">
                  2
                </span>
                <div>
                  <h4 className="text-sm font-bold text-[#45151B]">Sikat Berbulu Lembut</h4>
                  <p className="text-xs text-[#7D5256] mt-1">Gunakan sikat gigi berbulu lembut agar nyaman di gusi dan efektif.</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#F3E5DF] shadow-sm flex items-start gap-3.5">
                <span className="w-7 h-7 rounded-full bg-[#FBDE9C] text-[#45151B] text-xs font-bold flex items-center justify-center flex-shrink-0">
                  3
                </span>
                <div>
                  <h4 className="text-sm font-bold text-[#45151B]">Gerakan Pendek</h4>
                  <p className="text-xs text-[#7D5256] mt-1">Lakukan gerakan pendek, kecil, dan bergetar lembut di setiap area.</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#F3E5DF] shadow-sm flex items-start gap-3.5">
                <span className="w-7 h-7 rounded-full bg-[#FBDE9C] text-[#45151B] text-xs font-bold flex items-center justify-center flex-shrink-0">
                  4
                </span>
                <div>
                  <h4 className="text-sm font-bold text-[#45151B]">2 Menit, Minimal 2x Sehari</h4>
                  <p className="text-xs text-[#7D5256] mt-1">Bersihkan seluruh permukaan gigi selama 2 menit minimal 2 kali sehari.</p>
                </div>
              </div>

            </div>
          </div>

          {/* Penjelasan Tambahan (Accordion) */}
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-[#45151B]">Penjelasan Tambahan</h3>
            <div className="space-y-3">
              
              <div className="bg-white border border-[#F3E5DF] rounded-2xl overflow-hidden shadow-sm">
                <button 
                  onClick={() => toggleDetailAccordion('m1-extra1')}
                  className="w-full flex items-center justify-between p-4 text-xs sm:text-sm font-bold text-[#45151B] hover:bg-[#FFF9F6] transition text-left"
                >
                  <span>Apa itu Teknik Bass?</span>
                  {detailAccordions['m1-extra1'] ? <ChevronUp className="w-4 h-4 text-[#45151B]" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                </button>
                <div className={`grid transition-all duration-300 ease-out ${detailAccordions['m1-extra1'] ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}><div className="overflow-hidden"><div className="p-4 pt-1 text-xs sm:text-sm text-[#7D5256] border-t border-[#F3E5DF] leading-relaxed">
                    Teknik Bass memfokuskan bulu sikat pada pertemuan antara gigi dan gusi dengan sudut 45 derajat agar plak di area tersebut dapat terangkat tanpa merusak gusi.
                  </div></div></div>
              </div>

              <div className="bg-white border border-[#F3E5DF] rounded-2xl overflow-hidden shadow-sm">
                <button 
                  onClick={() => toggleDetailAccordion('m1-extra2')}
                  className="w-full flex items-center justify-between p-4 text-xs sm:text-sm font-bold text-[#45151B] hover:bg-[#FFF9F6] transition text-left"
                >
                  <span>Hal yang perlu diperhatikan</span>
                  {detailAccordions['m1-extra2'] ? <ChevronUp className="w-4 h-4 text-[#45151B]" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                </button>
                <div className={`grid transition-all duration-300 ease-out ${detailAccordions['m1-extra2'] ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}><div className="overflow-hidden"><div className="p-4 pt-1 text-xs sm:text-sm text-[#7D5256] border-t border-[#F3E5DF] leading-relaxed">
                    Jangan menekan terlalu kuat agar tidak menyebabkan resesi gusi atau abrasi enamel gigi. Lakukan sapuan perlahan dan menyeluruh.
                  </div></div></div>
              </div>

            </div>
          </div>

          {/* Bottom Nav Buttons */}
          <div className="flex items-center justify-between pt-4">
            <button 
              onClick={closeDetail}
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-2xl bg-white border border-[#E5D5D0] text-xs sm:text-sm font-bold text-[#45151B] hover:bg-[#FFF8F6] shadow-sm transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Materi Sebelumnya</span>
            </button>
            <button 
              onClick={() => openDetail(2)}
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-2xl bg-[#EA9DAE] text-[#45151B] text-xs sm:text-sm font-bold hover:bg-[#e48da0] shadow-sm transition active:scale-95"
            >
              <span>Materi Berikutnya</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </main>
      )}

      {/* ================= VIEW B2: DALEMAN MATERI 2 (KEBERSIHAN MULUT) ================= */}
      {detailMateri === 2 && (
        <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8 w-full animate-fade-in animate-slide-up">
          
          {/* Top Pill & Progress Bar */}
          <div className="bg-white rounded-3xl p-4 sm:p-6 border border-[#F3E5DF] shadow-[0_2px_15px_rgb(69,21,27,0.02)] space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#FBDE9C]/70 text-[#45151B]">
                Materi 2 dari 3
              </span>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#7D5256]">
                <button onClick={() => openDetail(1)} className="hover:text-[#45151B]">1. Teknik Bass</button>
                <span className="px-3 py-1 rounded-full bg-[#EA9DAE] text-[#45151B]">2. Kebersihan Mulut</span>
                <button onClick={() => openDetail(3)} className="hover:text-[#45151B]">3. Post-Restorasi</button>
              </div>
            </div>
            {/* Progress bar (2/3) */}
            <div className="w-full bg-[#FFF0F2] h-2 rounded-full overflow-hidden">
              <div className="bg-[#F99256] h-2 rounded-full w-2/3"></div>
            </div>
          </div>

          {/* Hero Box Materi 2 */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#F3E5DF] shadow-[0_4px_24px_rgb(69,21,27,0.03)] flex flex-col md:flex-row items-center gap-6 sm:gap-10">
            <div className="flex-1 space-y-3 text-left">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#45151B] leading-tight">
                Cara Menjaga Kesehatan <br />Gigi dan Mulut
              </h1>
              <p className="text-xs sm:text-sm text-[#7D5256] leading-relaxed">
                Menjaga kesehatan gigi dan mulut dilakukan melalui kebiasaan harian yang konsisten, mulai dari pasta gigi berfluoride hingga pemeriksaan rutin.
              </p>
            </div>
            <div className="w-full sm:w-72 h-48 bg-[#FFF8F6] rounded-2xl border border-[#F3E5DF] flex items-center justify-center p-3 flex-shrink-0">
              <img src="./images/card-habits.jpg" alt="Kesehatan Gigi" className="w-full h-full object-contain rounded-xl" />
            </div>
          </div>

          {/* 4 Kebiasaan Harian Utama (Grid 2x2) */}
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-[#45151B]">Kebiasaan Harian Utama</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#F3E5DF] shadow-sm flex items-start gap-3.5">
                <span className="w-7 h-7 rounded-full bg-[#FBDE9C] text-[#45151B] text-xs font-bold flex items-center justify-center flex-shrink-0">
                  1
                </span>
                <div>
                  <h4 className="text-sm font-bold text-[#45151B]">Pasta Gigi Fluoride</h4>
                  <p className="text-xs text-[#7D5256] mt-1">Menyikat gigi minimal 2 kali sehari menggunakan pasta fluoride dengan teknik yang benar.</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#F3E5DF] shadow-sm flex items-start gap-3.5">
                <span className="w-7 h-7 rounded-full bg-[#FBDE9C] text-[#45151B] text-xs font-bold flex items-center justify-center flex-shrink-0">
                  2
                </span>
                <div>
                  <h4 className="text-sm font-bold text-[#45151B]">Gunakan Dental Floss</h4>
                  <p className="text-xs text-[#7D5256] mt-1">Membersihkan sela-sela gigi menggunakan dental floss untuk mengangkat sisa makanan.</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#F3E5DF] shadow-sm flex items-start gap-3.5">
                <span className="w-7 h-7 rounded-full bg-[#FBDE9C] text-[#45151B] text-xs font-bold flex items-center justify-center flex-shrink-0">
                  3
                </span>
                <div>
                  <h4 className="text-sm font-bold text-[#45151B]">Kurangi Makanan Manis</h4>
                  <p className="text-xs text-[#7D5256] mt-1">Kurangi makanan manis dan perbanyak air putih, sayur, serta buah.</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#F3E5DF] shadow-sm flex items-start gap-3.5">
                <span className="w-7 h-7 rounded-full bg-[#FBDE9C] text-[#45151B] text-xs font-bold flex items-center justify-center flex-shrink-0">
                  4
                </span>
                <div>
                  <h4 className="text-sm font-bold text-[#45151B]">Kontrol Tiap 6 Bulan</h4>
                  <p className="text-xs text-[#7D5256] mt-1">Pemeriksaan rutin ke dokter gigi minimal setiap 6 bulan atau sesuai anjuran dokter.</p>
                </div>
              </div>

            </div>
          </div>

          {/* Penjelasan Tambahan (Accordion) */}
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-[#45151B]">Penjelasan Tambahan</h3>
            <div className="space-y-3">
              
              <div className="bg-white border border-[#F3E5DF] rounded-2xl overflow-hidden shadow-sm">
                <button 
                  onClick={() => toggleDetailAccordion('m2-extra1')}
                  className="w-full flex items-center justify-between p-4 text-xs sm:text-sm font-bold text-[#45151B] hover:bg-[#FFF9F6] transition text-left"
                >
                  <span>Mengapa sela gigi perlu dibersihkan?</span>
                  {detailAccordions['m2-extra1'] ? <ChevronUp className="w-4 h-4 text-[#45151B]" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                </button>
                <div className={`grid transition-all duration-300 ease-out ${detailAccordions['m2-extra1'] ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}><div className="overflow-hidden"><div className="p-4 pt-1 text-xs sm:text-sm text-[#7D5256] border-t border-[#F3E5DF] leading-relaxed">
                    Bulu sikat gigi sulit menjangkau celah sempit antar gigi, sehingga dental floss membantu membersihkan plak di sela-sela gigi.
                  </div></div></div>
              </div>

            </div>
          </div>

          {/* Bottom Nav Buttons */}
          <div className="flex items-center justify-between pt-4">
            <button 
              onClick={() => openDetail(1)}
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-2xl bg-white border border-[#E5D5D0] text-xs sm:text-sm font-bold text-[#45151B] hover:bg-[#FFF8F6] shadow-sm transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Materi Sebelumnya</span>
            </button>
            <button 
              onClick={() => openDetail(3)}
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-2xl bg-[#EA9DAE] text-[#45151B] text-xs sm:text-sm font-bold hover:bg-[#e48da0] shadow-sm transition active:scale-95"
            >
              <span>Materi Berikutnya</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </main>
      )}

      {/* ================= VIEW B3: DALEMAN MATERI 3 (POST-RESTORASI) ================= */}
      {detailMateri === 3 && (
        <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8 w-full animate-fade-in animate-slide-up">
          
          {/* Top Pill & Progress Bar */}
          <div className="bg-white rounded-3xl p-4 sm:p-6 border border-[#F3E5DF] shadow-[0_2px_15px_rgb(69,21,27,0.02)] space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#FBDE9C]/70 text-[#45151B]">
                Materi 3 dari 3
              </span>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#7D5256]">
                <button onClick={() => openDetail(1)} className="hover:text-[#45151B]">1. Teknik Bass</button>
                <button onClick={() => openDetail(2)} className="hover:text-[#45151B]">2. Kebersihan Mulut</button>
                <span className="px-3 py-1 rounded-full bg-[#EA9DAE] text-[#45151B]">3. Post-Restorasi</span>
              </div>
            </div>
            {/* Progress bar (3/3 Full) */}
            <div className="w-full bg-[#FFF0F2] h-2 rounded-full overflow-hidden">
              <div className="bg-[#F99256] h-2 rounded-full w-full"></div>
            </div>
          </div>

          {/* Hero Box Materi 3 */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#F3E5DF] shadow-[0_4px_24px_rgb(69,21,27,0.03)] flex flex-col md:flex-row items-center gap-6 sm:gap-10">
            <div className="flex-1 space-y-3 text-left">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#45151B] leading-tight">
                Alasan Gigi Post- <br />Restorasi Harus Dijaga
              </h1>
              <p className="text-xs sm:text-sm text-[#7D5256] leading-relaxed">
                Gigi yang telah menjalani restorasi tetap memerlukan perawatan yang cermat agar tambalan atau restorasi tetap kuat, rapat, dan tahan lama.
              </p>
            </div>
            <div className="w-full sm:w-72 h-48 bg-[#FFF8F6] rounded-2xl border border-[#F3E5DF] flex items-center justify-center p-3 flex-shrink-0">
              <img src="./images/card-restorasi.jpg" alt="Post Restorasi" className="w-full h-full object-contain rounded-xl" />
            </div>
          </div>

          {/* 4 Manfaat Perawatan (Grid 2x2) */}
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-[#45151B]">5 Manfaat Perawatan</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#F3E5DF] shadow-sm flex items-start gap-3.5">
                <span className="w-7 h-7 rounded-full bg-[#FBDE9C] text-[#45151B] text-xs font-bold flex items-center justify-center flex-shrink-0">
                  1
                </span>
                <div>
                  <h4 className="text-sm font-bold text-[#45151B]">Mencegah Karies Sekunder</h4>
                  <p className="text-xs text-[#7D5256] mt-1">Menjaga kebersihan di sekitar tambalan mencegah lubang baru di tepi restorasi.</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#F3E5DF] shadow-sm flex items-start gap-3.5">
                <span className="w-7 h-7 rounded-full bg-[#FBDE9C] text-[#45151B] text-xs font-bold flex items-center justify-center flex-shrink-0">
                  2
                </span>
                <div>
                  <h4 className="text-sm font-bold text-[#45151B]">Mencegah Kerusakan</h4>
                  <p className="text-xs text-[#7D5256] mt-1">Perawatan yang tepat menjaga bahan restorasi tetap utuh dan tidak mudah retak.</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#F3E5DF] shadow-sm flex items-start gap-3.5">
                <span className="w-7 h-7 rounded-full bg-[#FBDE9C] text-[#45151B] text-xs font-bold flex items-center justify-center flex-shrink-0">
                  3
                </span>
                <div>
                  <h4 className="text-sm font-bold text-[#45151B]">Cegah Kebocoran Tepi</h4>
                  <p className="text-xs text-[#7D5256] mt-1">Membersihkan plak rutin membantu mencegah kebocoran tepi restorasi.</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#F3E5DF] shadow-sm flex items-start gap-3.5">
                <span className="w-7 h-7 rounded-full bg-[#FBDE9C] text-[#45151B] text-xs font-bold flex items-center justify-center flex-shrink-0">
                  4
                </span>
                <div>
                  <h4 className="text-sm font-bold text-[#45151B]">Fungsi & Usia Restorasi</h4>
                  <p className="text-xs text-[#7D5256] mt-1">Mempertahankan fungsi pengunyahan serta memperpanjang usia restorasi.</p>
                </div>
              </div>

            </div>
          </div>

          {/* Penjelasan Tambahan (Accordion) */}
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-[#45151B]">Penjelasan Tambahan</h3>
            <div className="space-y-3">
              
              <div className="bg-white border border-[#F3E5DF] rounded-2xl overflow-hidden shadow-sm">
                <button 
                  onClick={() => toggleDetailAccordion('m3-extra1')}
                  className="w-full flex items-center justify-between p-4 text-xs sm:text-sm font-bold text-[#45151B] hover:bg-[#FFF9F6] transition text-left"
                >
                  <span>Risiko jika tidak dirawat</span>
                  {detailAccordions['m3-extra1'] ? <ChevronUp className="w-4 h-4 text-[#45151B]" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                </button>
                <div className={`grid transition-all duration-300 ease-out ${detailAccordions['m3-extra1'] ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}><div className="overflow-hidden"><div className="p-4 pt-1 text-xs sm:text-sm text-[#7D5256] border-t border-[#F3E5DF] leading-relaxed">
                    Plak yang menumpuk di tepi tambalan dapat memicu karies sekunder, kebocoran tepi restorasi, hingga kerusakan restorasi.
                  </div></div></div>
              </div>

            </div>
          </div>

          {/* Bottom Nav Buttons */}
          <div className="flex items-center justify-between pt-4">
            <button 
              onClick={() => openDetail(2)}
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-2xl bg-white border border-[#E5D5D0] text-xs sm:text-sm font-bold text-[#45151B] hover:bg-[#FFF8F6] shadow-sm transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Materi Sebelumnya</span>
            </button>
            <a 
              href="video.html"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-2xl bg-[#EA9DAE] text-[#45151B] text-xs sm:text-sm font-bold hover:bg-[#e48da0] shadow-sm transition active:scale-95"
            >
              <span>Lanjut ke Video</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </main>
      )}

      {/* ================= FOOTER ================= */}
      <footer className="bg-[#45151B] text-white mt-16 pt-12 pb-10 border-t border-[#360F14]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-2 font-extrabold text-xl">
                <div className="w-7 h-7 rounded-lg bg-[#EA9DAE] flex items-center justify-center text-[#45151B]">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M7 2c-2.8 0-5 2.2-5 5 0 2.2 1.3 4.1 3.2 4.8.4 2.8 1.8 7.2 3.8 10.2.6.9 1.9 1.1 2.8.5.3-.2.6-.5.7-.9 1-2.9 2-7.2 2-7.6 0 .4 1 4.7 2 7.6.3.8 1.1 1.3 2 1.1.5-.1 1-.4 1.3-.9 2-3 3.4-7.4 3.8-10.2 1.9-.7 3.2-2.6 3.2-4.8 0-2.8-2.2-5-5-5-2.2 0-3.6 1.4-4.8 2.6C12.8 3.5 11.5 2 7 2z"/>
                  </svg>
                </div>
                <span>SenyumSehat</span>
              </div>
              <p className="text-xs sm:text-sm text-pink-100/70 max-w-sm leading-relaxed">
                Edukasi kesehatan gigi dan mulut yang menyenangkan untuk senyum sehat setiap hari.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h4 className="text-xs uppercase tracking-wider font-bold text-[#FBDE9C]">Menu Belajar</h4>
              <ul className="flex flex-wrap md:flex-col gap-3 text-xs sm:text-sm text-pink-100/80">
                <li><a href="index.html" className="hover:text-[#FBDE9C] transition">Beranda</a></li>
                <li><button onClick={closeDetail} className="hover:text-[#FBDE9C] transition text-left">Materi Edukasi</button></li>
                <li><a href="video.html" className="hover:text-[#FBDE9C] transition">Video</a></li>
                <li><a href="quiz.html" className="hover:text-[#FBDE9C] transition">Quiz</a></li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h4 className="text-xs uppercase tracking-wider font-bold text-[#FBDE9C]">Proyek Edukasi Kesehatan</h4>
              <p className="text-xs sm:text-sm text-pink-100/80 leading-relaxed">
                Tetap periksakan gigi ke dokter gigi minimal setiap 6 bulan sekali untuk senyum sehat yang bertahan lama!
              </p>
              <div className="pt-2 flex items-center gap-2 text-xs text-[#EA9DAE]">
                <Heart className="w-4 h-4 fill-current" />
                <span>Dibuat untuk masyarakat hidup sehat</span>
              </div>
            </div>

          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-pink-100/50 gap-2">
            <p>© 2026 SenyumSehat. Halaman Materi Edukasi.</p>
            
          </div>
        </div>
      </footer>

    </div>
  );
}









