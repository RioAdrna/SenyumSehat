import React, { useState } from 'react';
import {
  Play,
  Pause,
  ArrowRight,
  Film,
  Heart,
  Menu,
  X,
  RotateCcw,
} from 'lucide-react';

export default function VideoPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="min-h-screen bg-[#FFF9F6] text-[#45151B] flex flex-col selection:bg-[#EA9DAE] selection:text-[#45151B]">
      {/* Header / Navbar */}
      <header className="sticky top-0 z-40 bg-[#FFF9F6]/95 backdrop-blur-md border-b border-[#F5E6E1]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <a
            href="index.html"
            className="flex items-center gap-2.5 font-extrabold text-xl sm:text-2xl tracking-tight text-[#45151B] hover:opacity-90 transition"
          >
            <div className="w-9 h-9 rounded-2xl bg-[#EA9DAE] flex items-center justify-center text-[#45151B] shadow-sm flex-shrink-0"><svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M7 2c-2.8 0-5 2.2-5 5 0 2.2 1.3 4.1 3.2 4.8.4 2.8 1.8 7.2 3.8 10.2.6.9 1.9 1.1 2.8.5.3-.2.6-.5.7-.9 1-2.9 2-7.2 2-7.6 0 .4 1 4.7 2 7.6.3.8 1.1 1.3 2 1.1.5-.1 1-.4 1.3-.9 2-3 3.4-7.4 3.8-10.2 1.9-.7 3.2-2.6 3.2-4.8 0-2.8-2.2-5-5-5-2.2 0-3.6 1.4-4.8 2.6C12.8 3.5 11.5 2 7 2z" /></svg></div>
            <span>
              Senyum<span className="text-[#C74E51]">Sehat</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 sm:gap-2">
            <a
              href="index.html"
              className="px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium text-[#45151B]/80 hover:text-[#45151B] hover:bg-white/60 transition"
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
              className="px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold text-[#45151B] bg-[#EA9DAE] shadow-sm transition"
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

          {/* Right Pill */}
          <div className="hidden sm:flex items-center">
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#FBDE9C]/80 text-[#45151B] border border-amber-300/40 shadow-sm">
              <Film className="w-3.5 h-3.5 text-[#45151B]" />
              <span>Animasi</span>
            </div>
          </div>

          {/* Mobile Hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-white border border-[#F0DFD8] text-[#45151B] transition-all duration-300 active:scale-90"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        <div className={`md:hidden grid transition-all duration-300 ease-out ${mobileMenuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none'}`}><div className="overflow-hidden"><div className="bg-white/95 border-b border-[#F5E6E1] px-4 py-3 space-y-2 shadow-lg">
            <a
              href="index.html"
              className="block px-4 py-2.5 rounded-xl text-sm font-medium text-[#45151B]/80 hover:bg-[#FFF9F6]"
            >
              Beranda
            </a>
            <a
              href="materi.html"
              className="block px-4 py-2.5 rounded-xl text-sm font-medium text-[#45151B]/80 hover:bg-[#FFF9F6]"
            >
              Materi Edukasi
            </a>
            <a
              href="video.html"
              className="block px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#EA9DAE]/40 text-[#45151B]"
            >
              Video
            </a>
            <a
              href="quiz.html"
              className="block px-4 py-2.5 rounded-xl text-sm font-medium text-[#45151B]/80 hover:bg-[#FFF9F6]"
            >
              Quiz
            </a>
          </div></div></div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 animate-slide-up">
        {/* Top Heading */}
        <div className="space-y-3 mb-7 sm:mb-8">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-[#F99256]/25 text-[#45151B]">
            Video Pembelajaran
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#45151B]">
            Video Animasi Edukasi Gigi
          </h1>
          <p className="text-sm sm:text-base text-[#7D5256] max-w-xl leading-relaxed">
            Tonton video animasi singkat untuk melihat praktik menyikat gigi dan perawatan gigi sehari-hari.
          </p>
        </div>

        {/* Video Card */}
        <div className="bg-white rounded-3xl border border-[#F3E5DF] p-4 sm:p-6 shadow-sm space-y-5">
          {/* Video Player / Thumbnail Area */}
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#FCF7F4] flex items-center justify-center">
            {!isPlaying ? (
              <>
                <img
                  src="./images/hero-mascot.jpg"
                  alt="Video Animasi Cara Menyikat Gigi"
                  className="w-full h-full object-cover rounded-2xl"
                />
                <div className="absolute inset-0 bg-[#45151B]/10 flex items-center justify-center">
                  <button
                    onClick={() => setIsPlaying(true)}
                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#F99256] hover:bg-[#f2813f] text-[#45151B] font-bold text-sm sm:text-base shadow-lg transition transform hover:scale-105 active:scale-95"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#45151B] text-white flex items-center justify-center">
                      <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                    </span>
                    <span>Putar Video</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="w-full h-full bg-[#FCF7F4] relative">
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src="https://www.youtube.com/embed/hDZXSMU2lAk?autoplay=1&rel=0&cc_load_policy=1&cc_lang_pref=id&hl=id"
                  title="Video Animasi Cara Menyikat Gigi"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
                <button
                  onClick={() => setIsPlaying(false)}
                  className="absolute top-3 right-3 z-10 px-3 py-1.5 rounded-full bg-white/90 hover:bg-white text-[#45151B] text-xs font-bold flex items-center gap-1.5 shadow-md transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Tutup Player</span>
                </button>
              </div>
            )}
          </div>

          {/* Bottom Info & CTA */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
            <div className="space-y-1.5">
              <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold bg-[#EA9DAE]/30 text-[#45151B]">
                Video Utama • 03:29
              </span>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#45151B]">
                Cara Menyikat Gigi
              </h2>
              <p className="text-xs sm:text-sm text-[#7D5256]">
                Tonton Panduan Cara Menyikat Gigi.
              </p>
            </div>

            <a
              href="quiz.html"
              className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-2xl bg-[#EA9DAE] hover:bg-[#e48da0] text-[#45151B] text-xs sm:text-sm font-bold shadow-sm transition active:scale-95 self-start sm:self-center"
            >
              <span>Lanjut ke Quiz</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#45151B] text-white mt-12 pt-12 pb-10 border-t border-[#360F14]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-2 font-extrabold text-xl">
                <div className="w-7 h-7 rounded-lg bg-[#EA9DAE] flex items-center justify-center text-[#45151B]">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M7 2c-2.8 0-5 2.2-5 5 0 2.2 1.3 4.1 3.2 4.8.4 2.8 1.8 7.2 3.8 10.2.6.9 1.9 1.1 2.8.5.3-.2.6-.5.7-.9 1-2.9 2-7.2 2-7.6 0 .4 1 4.7 2 7.6.3.8 1.1 1.3 2 1.1.5-.1 1-.4 1.3-.9 2-3 3.4-7.4 3.8-10.2 1.9-.7 3.2-2.6 3.2-4.8 0-2.8-2.2-5-5-5-2.2 0-3.6 1.4-4.8 2.6C12.8 3.5 11.5 2 7 2z" />
                  </svg>
                </div>
                <span>SenyumSehat</span>
              </div>
              <p className="text-xs sm:text-sm text-pink-100/70 max-w-sm leading-relaxed">
                Edukasi kesehatan gigi dan mulut yang menyenangkan untuk senyum sehat setiap hari.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h4 className="text-xs uppercase tracking-wider font-bold text-[#FBDE9C]">
                Menu Belajar
              </h4>
              <ul className="flex flex-wrap md:flex-col gap-3 text-xs sm:text-sm text-pink-100/80">
                <li>
                  <a href="index.html" className="hover:text-[#FBDE9C] transition">
                    Beranda
                  </a>
                </li>
                <li>
                  <a href="materi.html" className="hover:text-[#FBDE9C] transition">
                    Materi Edukasi
                  </a>
                </li>
                <li>
                  <a href="video.html" className="hover:text-[#FBDE9C] transition">
                    Video
                  </a>
                </li>
                <li>
                  <a href="quiz.html" className="hover:text-[#FBDE9C] transition">
                    Quiz
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h4 className="text-xs uppercase tracking-wider font-bold text-[#FBDE9C]">
                Proyek Edukasi Kesehatan
              </h4>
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
            <p>© 2026 SenyumSehat. Halaman Video Edukasi.</p>
            
          </div>
        </div>
      </footer>
    </div>
  );
}








