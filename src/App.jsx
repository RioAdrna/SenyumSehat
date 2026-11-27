import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Play, 
  PlayCircle, 
  HelpCircle, 
  Award, 
  QrCode, 
  X, 
  Clock, 
  Heart, 
  ChevronRight,
  Menu
} from 'lucide-react';

export default function App() {
  const [activeModal, setActiveModal] = useState(null); // 'video' | 'qr' | 'quiz' | null
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // State Quiz
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  const questions = [
    {
      q: "Berapa derajat sudut kemiringan bulu sikat yang dianjurkan pada Teknik Bass?",
      options: ["15 Derajat", "45 Derajat", "90 Derajat", "180 Derajat"],
      answer: 1,
      explanation: "Posisi 45 derajat mengarah ke garis gusi agar bulu sikat membersihkan plak di perbatasan gigi dan sulkus gusi secara optimal."
    },
    {
      q: "Berapa lama waktu minimal yang ideal saat menyikat gigi?",
      options: ["30 Detik", "1 Menit", "2 Menit", "5 Menit"],
      answer: 2,
      explanation: "Menyikat gigi dianjurkan minimal 2 menit penuh, 2 kali sehari (pagi setelah sarapan dan malam sebelum tidur)."
    },
    {
      q: "Kandungan penting dalam pasta gigi untuk mencegah karies/gigi berlubang adalah?",
      options: ["Fluoride", "Kalsium saja", "Pemanis buatan", "Pewarna makanan"],
      answer: 0,
      explanation: "Fluoride memicu remineralisasi email gigi dan membuat lapisan terluar gigi lebih tahan terhadap serangan asam bakteri."
    },
    {
      q: "Kapan waktu paling krusial untuk menyikat gigi di malam hari?",
      options: ["Sebelum makan malam", "Sore hari pukul 17.00", "Tepat sebelum tidur malam", "Bebas kapan saja"],
      answer: 2,
      explanation: "Saat tidur, produksi saliva (air liur) menurun drastis sehingga bakteri berkembang biak dengan cepat jika gigi tidak disikat."
    },
    {
      q: "Berapa periode ideal untuk pemeriksaan rutin ke dokter gigi?",
      options: ["1 bulan sekali", "6 bulan sekali", "2 tahun sekali", "Hanya bila gigi sakit"],
      answer: 1,
      explanation: "Pemeriksaan berkala minimal 6 bulan sekali membantu mendeteksi karies awal dan membersihkan karang gigi tepat waktu."
    }
  ];

  const handleQuizAnswer = (optionIdx) => {
    setSelectedOption(optionIdx);
    if (optionIdx === questions[quizIndex].answer) {
      setQuizScore(prev => prev + 1);
    }
    setTimeout(() => {
      if (quizIndex + 1 < questions.length) {
        setQuizIndex(prev => prev + 1);
        setSelectedOption(null);
      } else {
        setQuizFinished(true);
      }
    }, 450);
  };

  const restartQuiz = () => {
    setQuizIndex(0);
    setQuizScore(0);
    setQuizFinished(false);
    setSelectedOption(null);
  };

  return (
    <div className="min-h-screen bg-[#FFF9F6] text-[#45151B] flex flex-col selection:bg-[#EA9DAE] selection:text-[#45151B]">
      
      {/* HEADER / NAVBAR (DESKTOP & MOBILE RESPONSIVE) */}
      <header className="sticky top-0 z-40 bg-[#FFF9F6]/95 backdrop-blur-md border-b border-[#F5E6E1]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          
          {/* Logo Brand */}
          <a href="index.html" className="flex items-center gap-2.5 font-extrabold text-xl sm:text-2xl tracking-tight text-[#45151B] hover:opacity-90 transition">
            <div className="w-9 h-9 rounded-2xl bg-[#EA9DAE] flex items-center justify-center text-[#45151B] shadow-sm flex-shrink-0"><svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M7 2c-2.8 0-5 2.2-5 5 0 2.2 1.3 4.1 3.2 4.8.4 2.8 1.8 7.2 3.8 10.2.6.9 1.9 1.1 2.8.5.3-.2.6-.5.7-.9 1-2.9 2-7.2 2-7.6 0 .4 1 4.7 2 7.6.3.8 1.1 1.3 2 1.1.5-.1 1-.4 1.3-.9 2-3 3.4-7.4 3.8-10.2 1.9-.7 3.2-2.6 3.2-4.8 0-2.8-2.2-5-5-5-2.2 0-3.6 1.4-4.8 2.6C12.8 3.5 11.5 2 7 2z" /></svg></div>
            <span>Senyum<span className="text-[#C74E51]">Sehat</span></span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 sm:gap-2">
            <a 
              href="index.html" 
              className="px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold text-[#45151B] bg-[#EA9DAE] shadow-sm transition"
            >
              Beranda
            </a>
            <a 
              href="materi.html" 
              className="px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium text-[#45151B]/80 hover:text-[#45151B] hover:bg-white/60 transition"
            >
              Materi Edukasi
            </a>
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

          {/* Edukasi Gigi Pill */}
          <div className="hidden sm:block">
            <a 
              href="materi.html"
              className="flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-bold bg-[#FBDE9C]/80 text-[#45151B] hover:bg-[#FBDE9C] border border-amber-300/40 shadow-sm transition active:scale-95"
            >
              <Heart className="w-4 h-4 fill-current text-[#C74E51]" />
              <span>Edukasi Gigi</span>
            </a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-white border border-[#F0DFD8] text-[#45151B] transition-all duration-300 active:scale-90"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        <div className={`md:hidden grid transition-all duration-300 ease-out ${mobileMenuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none'}`}><div className="overflow-hidden"><div className="bg-white/95 border-b border-[#F5E6E1] px-4 py-3 space-y-2 shadow-lg">
            <a href="index.html" className="block px-4 py-2 rounded-xl text-sm font-bold text-[#45151B] bg-[#EA9DAE]/40">
              Beranda
            </a>
            <a href="materi.html" className="block px-4 py-2 rounded-xl text-sm font-medium text-[#45151B] hover:bg-[#FFF9F6]">
              Materi Edukasi
            </a>
            <a href="video.html" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-2 rounded-xl text-sm font-medium text-[#45151B] hover:bg-[#FFF9F6]">
              Video
            </a>
            <a 
              href="quiz.html"
              onClick={() => setMobileMenuOpen(false)} 
              className="block px-4 py-2 rounded-xl text-sm font-medium text-[#45151B] hover:bg-[#FFF9F6]"
            >
              Quiz
            </a>
          </div></div></div>
      </header>

      {/* BERANDA MAIN */}
      <main className="flex-grow max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-12 sm:space-y-16 animate-fade-in w-full animate-slide-up">
        
        {/* HERO SECTION */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-[#F3E5DF] shadow-[0_8px_30px_rgb(69,21,27,0.04)] flex flex-col-reverse lg:flex-row items-center justify-between gap-8 sm:gap-12">
          <div className="flex-1 text-center lg:text-left space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#FCF7F4] text-[#C74E51] border border-[#C74E51]/15">
              <Sparkles className="w-3.5 h-3.5 text-[#C74E51]" />
              <span>Panduan Kesehatan Gigi & Mulut</span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#45151B] leading-tight">
              Senyum Sehat, <br className="hidden sm:inline" />Gigi Kuat!
            </h1>
            
            <p className="text-[#6D4246] text-sm sm:text-base max-w-lg leading-relaxed mx-auto lg:mx-0">
              Yuk, pelajari cara menjaga kesehatan gigi dan mulut dengan mudah, menyenangkan, dan panduan klinis terpercaya.
            </p>
            
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <a 
                href="materi.html?detail=1" 
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold bg-[#EA9DAE] text-[#45151B] hover:bg-[#e48da0] shadow-sm hover:shadow transition transform active:scale-95"
              >
                <span>Mulai Belajar</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a 
                href="materi.html" 
                className="px-6 py-3 rounded-2xl text-sm font-bold bg-white text-[#45151B] border border-[#E5D5D0] hover:bg-[#FDF8F6] hover:border-[#EA9DAE] shadow-sm transition"
              >
                Lihat Materi
              </a>
            </div>
          </div>

          <div className="w-full lg:w-96 flex justify-center">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 bg-[#FFF3F5] rounded-3xl p-5 border-4 border-[#FDE5EA] flex items-center justify-center shadow-inner group">
              <div className="w-full h-full rounded-2xl overflow-hidden flex items-center justify-center bg-white shadow-sm p-2 transition group-hover:scale-105 duration-300">
                <img src="./images/hero-dashboard.png" alt="Maskot Senyum Sehat" className="w-full h-full object-contain" />
              </div>
            </div>
          </div>
        </section>

        {/* 3 KARTU MENUJU LANGSUNG KE MASING-MASING DETAIL MATERI */}
        <section className="space-y-6">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#45151B]">Tiga Materi Utama</h2>
            <p className="text-[#6D4246] text-sm sm:text-base">
              Pilih topik di bawah ini untuk memahami teknik menyikat gigi, kebiasaan harian, dan perawatan setelah tambal gigi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Card 1 -> Buka Langsung Detail Materi 1 (Teknik Bass) */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#F3E5DF] shadow-[0_4px_20px_rgb(69,21,27,0.03)] hover:shadow-md transition flex flex-col justify-between">
              <div>
                <div className="w-full h-44 rounded-2xl bg-[#FFF8F6] border border-[#F3E5DF] flex items-center justify-center p-2 mb-5 overflow-hidden">
                  <img src="./images/card-bass.jpg" alt="Teknik Bass" className="w-full h-full object-contain rounded-xl hover:scale-105 transition duration-300" />
                </div>
                <div className="space-y-2">
                  <span className="inline-block px-2.5 py-0.5 rounded text-[11px] font-bold bg-[#FCF7F4] text-[#C74E51]">Materi 1</span>
                  <h3 className="text-lg font-bold text-[#45151B] leading-snug">Cara Menyikat Gigi dengan Teknik Bass</h3>
                  <p className="text-xs sm:text-sm text-[#7D5256] leading-relaxed">
                    Posisi sikat 45 derajat terhadap garis gusi dengan gerakan pendek dan bergetar.
                  </p>
                </div>
              </div>
              <a 
                href="materi.html?detail=1" 
                className="mt-5 w-full flex items-center justify-between pt-3 border-t border-[#F5E8E4] text-xs font-bold text-[#45151B] hover:text-[#C74E51] group transition"
              >
                <span>Pelajari langkahnya</span>
                <span className="w-6 h-6 rounded-full bg-[#FFF0F2] group-hover:bg-[#EA9DAE]/40 flex items-center justify-center transition">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            </div>

            {/* Card 2 -> Buka Langsung Detail Materi 2 (Kesehatan Gigi & Mulut) */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#F3E5DF] shadow-[0_4px_20px_rgb(69,21,27,0.03)] hover:shadow-md transition flex flex-col justify-between">
              <div>
                <div className="w-full h-44 rounded-2xl bg-[#FFF8F6] border border-[#F3E5DF] flex items-center justify-center p-2 mb-5 overflow-hidden">
                  <img src="./images/card-habits.jpg" alt="Kesehatan Gigi" className="w-full h-full object-contain rounded-xl hover:scale-105 transition duration-300" />
                </div>
                <div className="space-y-2">
                  <span className="inline-block px-2.5 py-0.5 rounded text-[11px] font-bold bg-[#FCF7F4] text-[#C74E51]">Materi 2</span>
                  <h3 className="text-lg font-bold text-[#45151B] leading-snug">Cara Menjaga Kesehatan Gigi dan Mulut</h3>
                  <p className="text-xs sm:text-sm text-[#7D5256] leading-relaxed">
                    Pasta fluoride, dental floss, pola makan sehat, dan kontrol rutin tiap 6 bulan.
                  </p>
                </div>
              </div>
              <a 
                href="materi.html?detail=2" 
                className="mt-5 w-full flex items-center justify-between pt-3 border-t border-[#F5E8E4] text-xs font-bold text-[#45151B] hover:text-[#C74E51] group transition"
              >
                <span>Pelajari kebiasaannya</span>
                <span className="w-6 h-6 rounded-full bg-[#FFF0F2] group-hover:bg-[#EA9DAE]/40 flex items-center justify-center transition">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            </div>

            {/* Card 3 -> Buka Langsung Detail Materi 3 (Post-Restorasi) */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#F3E5DF] shadow-[0_4px_20px_rgb(69,21,27,0.03)] hover:shadow-md transition flex flex-col justify-between">
              <div>
                <div className="w-full h-44 rounded-2xl bg-[#FFF8F6] border border-[#F3E5DF] flex items-center justify-center p-2 mb-5 overflow-hidden">
                  <img src="./images/card-restorasi.jpg" alt="Post Restorasi" className="w-full h-full object-contain rounded-xl hover:scale-105 transition duration-300" />
                </div>
                <div className="space-y-2">
                  <span className="inline-block px-2.5 py-0.5 rounded text-[11px] font-bold bg-[#FCF7F4] text-[#C74E51]">Materi 3</span>
                  <h3 className="text-lg font-bold text-[#45151B] leading-snug">Alasan Gigi Post-Restorasi Harus Dijaga</h3>
                  <p className="text-xs sm:text-sm text-[#7D5256] leading-relaxed">
                    Cegah karies sekunder, kebocoran tepi restorasi, dan jaga usia tambalan gigi.
                  </p>
                </div>
              </div>
              <a 
                href="materi.html?detail=3" 
                className="mt-5 w-full flex items-center justify-between pt-3 border-t border-[#F5E8E4] text-xs font-bold text-[#45151B] hover:text-[#C74E51] group transition"
              >
                <span>Pahami alasannya</span>
                <span className="w-6 h-6 rounded-full bg-[#FFF0F2] group-hover:bg-[#EA9DAE]/40 flex items-center justify-center transition">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            </div>

          </div>
        </section>

        {/* SECTION VIDEO & QUIZ */}
        <section id="video" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#F3E5DF] shadow-[0_4px_20px_rgb(69,21,27,0.03)] flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-700">
                <Play className="w-6 h-6 fill-current" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-bold text-[#45151B]">Tonton Video Animasi Edukatif</h3>
                <p className="text-xs sm:text-sm text-[#7D5256] leading-relaxed">
                  Lihat demonstrasi visual Teknik Bass dan cara merawat gigi setelah restorasi dalam animasi singkat yang mudah dipahami.
                </p>
              </div>
            </div>
            <a 
              href="video.html"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-xs sm:text-sm font-bold bg-[#F99256] text-white hover:bg-[#E87E3F] shadow-sm transition active:scale-95"
            >
              <PlayCircle className="w-4 h-4" />
              <span>Buka Video Edukasi</span>
            </a>
          </div>

          <div id="quiz" className="bg-white rounded-3xl p-6 sm:p-8 border border-[#F3E5DF] shadow-[0_4px_20px_rgb(69,21,27,0.03)] flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-pink-100 flex items-center justify-center text-[#C74E51]">
                <HelpCircle className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-bold text-[#45151B]">Uji Pemahaman lewat Quiz Seru</h3>
                <p className="text-xs sm:text-sm text-[#7D5256] leading-relaxed">
                  Sudah membaca semua materi? Jawab 5 pertanyaan singkat seputar kesehatan gigi dan dapatkan evaluasi skormu!
                </p>
              </div>
            </div>
            <a 
              href="quiz.html"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-xs sm:text-sm font-bold bg-[#EA9DAE] text-[#45151B] hover:bg-[#e48da0] shadow-sm transition active:scale-95"
            >
              <Award className="w-4 h-4 text-[#45151B]" />
              <span>Mulai Quiz Sekarang</span>
            </a>
          </div>
        </section>

      </main>

      {/* FOOTER */}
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
                <li><a href="materi.html" className="hover:text-[#FBDE9C] transition">Materi Edukasi</a></li>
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
            <p>© 2026 SenyumSehat.</p>
            
          </div>
        </div>
      </footer>

      {/* MODALS VIDEO / QR / QUIZ */}
      {activeModal === 'video' && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-5 border border-[#E8D4CD] shadow-2xl relative">
            <button onClick={() => setActiveModal(null)} className="absolute top-5 right-5 text-gray-400 hover:text-chocolate p-1.5 rounded-full hover:bg-gray-100 transition">
              <X className="w-5 h-5" />
            </button>
            <div className="space-y-1">
              <span className="px-2.5 py-0.5 rounded text-[11px] font-bold bg-[#FCF7F4] text-[#C74E51]">Video Pembelajaran</span>
              <h3 className="text-xl font-bold text-[#45151B]">Demonstrasi Sikat Gigi & Perawatan Gigi</h3>
            </div>
            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-inner">
              <iframe className="w-full h-full" src="https://www.youtube.com/embed/xm9c5HAUBpY?rel=0" title="Edukasi Kesehatan Gigi" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
            </div>
          </div>
        </div>
      )}

      {activeModal === 'qr' && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 sm:p-8 text-center space-y-4 border border-[#E8D4CD] shadow-2xl relative">
            <button onClick={() => setActiveModal(null)} className="absolute top-5 right-5 text-gray-400 hover:text-chocolate p-1.5 rounded-full hover:bg-gray-100 transition">
              <X className="w-5 h-5" />
            </button>
            <div className="w-12 h-12 mx-auto rounded-2xl bg-[#FBDE9C]/50 flex items-center justify-center text-[#45151B]">
              <QrCode className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#45151B]">Edukasi Berbasis QR</h3>
              <p className="text-xs text-[#7D5256] mt-1">Scan QR ini melalui smartphone untuk membuka website edukasi ini secara langsung di mana saja.</p>
            </div>
            <div className="p-4 bg-[#FFF9F6] border-2 border-dashed border-[#EA9DAE] rounded-2xl flex flex-col items-center justify-center">
              <img src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=https://senyumsehat.local" alt="QR Code SenyumSehat" className="w-40 h-40 rounded-lg shadow-sm" />
              <span className="text-[11px] font-bold text-[#45151B] mt-2">senyumsehat.local</span>
            </div>
            <button onClick={() => setActiveModal(null)} className="w-full py-2.5 rounded-xl bg-[#45151B] text-white text-xs font-bold hover:bg-black transition">
              Tutup
            </button>
          </div>
        </div>
      )}

      {activeModal === 'quiz' && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 border border-[#E8D4CD] shadow-2xl relative">
            <button onClick={() => setActiveModal(null)} className="absolute top-5 right-5 text-gray-400 hover:text-chocolate p-1.5 rounded-full hover:bg-gray-100 transition">
              <X className="w-5 h-5" />
            </button>

            {!quizFinished ? (
              <div className="space-y-4">
                <div>
                  <span className="px-2.5 py-0.5 rounded text-[11px] font-bold bg-[#FCF7F4] text-[#C74E51]">Quiz Edukasi</span>
                  <div className="flex justify-between items-center text-xs text-[#7D5256] font-bold mt-2">
                    <span>Pertanyaan {quizIndex + 1} dari {questions.length}</span>
                    <span className="text-[#C74E51]">Skor: {quizScore}</span>
                  </div>
                  <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden mt-1.5">
                    <div className="bg-[#F99256] h-2 transition-all duration-300" style={{ width: `${((quizIndex) / questions.length) * 100}%` }}></div>
                  </div>
                </div>

                <p className="font-bold text-[#45151B] text-base leading-snug">{questions[quizIndex].q}</p>

                <div className="space-y-2.5 pt-2">
                  {questions[quizIndex].options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleQuizAnswer(idx)}
                      disabled={selectedOption !== null}
                      className={`w-full text-left p-3.5 rounded-2xl border text-xs sm:text-sm font-semibold transition flex items-center justify-between ${
                        selectedOption === idx 
                          ? idx === questions[quizIndex].answer 
                            ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                            : 'bg-rose-50 border-rose-400 text-rose-800'
                          : 'border-[#EBDAD4] text-[#45151B] hover:bg-[#FCF7F4] hover:border-[#EA9DAE]'
                      }`}
                    >
                      <span>{option}</span>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-4 space-y-4">
                <div className="w-16 h-16 mx-auto rounded-3xl bg-[#FBDE9C]/50 flex items-center justify-center text-[#45151B] text-2xl font-black">🎉</div>
                <h4 className="text-2xl font-black text-[#45151B]">Hasil Quiz Kamu</h4>
                <div className="p-4 bg-[#FFF9F6] border border-[#F3E5DF] rounded-2xl max-w-xs mx-auto">
                  <p className="text-xs text-[#7D5256]">Nilai Akhir:</p>
                  <p className="text-4xl font-extrabold text-[#C74E51] my-1">
                    {quizScore * 20} <span className="text-sm text-gray-500 font-normal">/ 100</span>
                  </p>
                  <p className="text-[11px] text-[#7D5256] font-medium">({quizScore} dari {questions.length} terjawab dengan benar)</p>
                </div>
                <div className="pt-2 flex gap-3">
                  <button onClick={restartQuiz} className="flex-1 py-3 rounded-2xl bg-[#EA9DAE] text-[#45151B] font-bold text-xs hover:bg-[#e48da0] transition">
                    Ulangi Quiz
                  </button>
                  <button onClick={() => setActiveModal(null)} className="flex-1 py-3 rounded-2xl bg-[#45151B] text-white font-bold text-xs hover:bg-black transition">
                    Selesai
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}










