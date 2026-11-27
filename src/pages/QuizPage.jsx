import React, { useState, useEffect } from 'react';
import {
  Play,
  Trophy,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Heart,
  Menu,
  X,
  Clock,
} from 'lucide-react';

const QUESTION_TIME_LIMIT = 20;
const QUESTIONS_PER_QUIZ = 5;

const QUESTION_BANK = [
  {
    question: 'Berapa sudut kemiringan bulu sikat gigi yang tepat pada Teknik Bass?',
    options: ['15 derajat', '45 derajat', '90 derajat', '180 derajat'],
    correctIndex: 1,
    explanation:
      'Pada Teknik Bass, bulu sikat diarahkan 45 derajat ke garis gusi untuk membersihkan plak secara lembut dan efektif.',
  },
  {
    question: 'Berapa lama durasi minimal menyikat gigi yang dianjurkan setiap kali menyikat?',
    options: ['30 detik', '1 menit', '2 menit', '5 menit'],
    correctIndex: 2,
    explanation:
      'Menyikat gigi minimal 2 menit sebanyak 2 kali sehari membantu membersihkan seluruh permukaan gigi secara menyeluruh.',
  },
  {
    question: 'Alat apa yang digunakan untuk membersihkan sela-sela gigi yang sulit dijangkau sikat?',
    options: ['Tusuk gigi kayu', 'Dental floss (benang gigi)', 'Kapas', 'Sikat kaku'],
    correctIndex: 1,
    explanation:
      'Dental floss dirancang khusus untuk mengangkat plak dan sisa makanan di sela sempit antar gigi tanpa melukai gusi.',
  },
  {
    question: 'Berapa kali sebaiknya melakukan pemeriksaan rutin ke dokter gigi?',
    options: [
      'Minimal setiap 6 bulan sekali',
      'Setiap 2 tahun sekali',
      'Hanya saat sakit gigi',
      'Setiap 5 tahun sekali',
    ],
    correctIndex: 0,
    explanation:
      'Kontrol rutin setiap 6 bulan sekali membantu mendeteksi masalah gigi sejak dini sebelum menjadi parah.',
  },
  {
    question: 'Apa salah satu risiko jika gigi post-restorasi (tambalan) tidak dirawat dengan baik?',
    options: [
      'Gigi menjadi lebih putih',
      'Tambalan berubah menjadi emas',
      'Karies sekunder dan kebocoran tepi restorasi',
      'Gigi tumbuh kembali',
    ],
    correctIndex: 2,
    explanation:
      'Plak yang menumpuk di tepi tambalan dapat memicu karies sekunder, kebocoran tepi, hingga kerusakan restorasi.',
  },
  {
    question: 'Jenis bulu sikat gigi apa yang paling aman dan direkomendasikan untuk Teknik Bass?',
    options: ['Bulu sikat keras (hard)', 'Bulu sikat lembut (soft)', 'Bulu sikat kaku', 'Sikat kawat'],
    correctIndex: 1,
    explanation:
      'Bulu sikat yang lembut mampu membersihkan plak di garis gusi tanpa melukai gusi atau mengikis enamel gigi.',
  },
  {
    question: 'Bagaimana gerakan sikat yang benar saat menggunakan Teknik Bass?',
    options: [
      'Gerakan keras dan cepat maju-mundur',
      'Gerakan pendek, kecil, dan bergetar lembut',
      'Hanya menyikat bagian depan saja',
      'Menekan sikat sekuat tenaga ke gusi',
    ],
    correctIndex: 1,
    explanation:
      'Gerakan pendek, kecil, dan bergetar lembut di setiap area membantu mengangkat plak tanpa merusak jaringan gusi.',
  },
  {
    question: 'Kandungan pasta gigi apa yang penting untuk membantu mencegah gigi berlubang?',
    options: ['Gula', 'Fluoride', 'Pemutih pakaian', 'Garam kasar'],
    correctIndex: 1,
    explanation:
      'Fluoride membantu memperkuat enamel gigi dan mencegah pembentukan lubang gigi (karies).',
  },
  {
    question: 'Kapan waktu terbaik menyikat gigi dalam sehari?',
    options: [
      'Hanya pagi hari sebelum sarapan',
      'Pagi setelah sarapan dan malam sebelum tidur',
      'Hanya saat mau pergi keluar',
      'Seminggu dua kali',
    ],
    correctIndex: 1,
    explanation:
      'Menyikat gigi minimal 2 kali sehari, terutama pagi setelah sarapan dan malam sebelum tidur, menjaga gigi bebas plak.',
  },
  {
    question: 'Mengapa konsumsi makanan dan minuman manis perlu dikurangi?',
    options: [
      'Karena membuat gigi lebih cepat tumbuh',
      'Karena bakteri mengubah gula menjadi asam yang merusak enamel',
      'Karena membuat gusi berubah warna menjadi biru',
      'Karena tidak berpengaruh pada gigi',
    ],
    correctIndex: 1,
    explanation:
      'Bakteri di mulut memfermentasi gula menjadi asam yang dapat mengikis lapisan enamel dan memicu karies.',
  },
  {
    question: 'Apa tujuan utama menjaga kebersihan gigi yang sudah ditambal (post-restorasi)?',
    options: [
      'Agar tambalan cepat lepas',
      'Memperpanjang usia restorasi dan mencegah karies sekunder',
      'Agar warna tambalan berubah',
      'Supaya tidak perlu ke dokter gigi lagi selamanya',
    ],
    correctIndex: 1,
    explanation:
      'Perawatan yang baik menjaga tambalan tetap rapat, kuat, dan mencegah lubang baru di sekitar tepi restorasi.',
  },
  {
    question: 'Apa yang dimaksud dengan karies sekunder pada gigi post-restorasi?',
    options: [
      'Gigi susu yang baru tumbuh',
      'Lubang baru yang muncul di tepi atau di bawah tambalan lama',
      'Gigi yang menjadi lebih sensitif terhadap dingin saja',
      'Karang gigi di lidah',
    ],
    correctIndex: 1,
    explanation:
      'Karies sekunder terjadi ketika plak menumpuk di tepi restorasi sehingga memicu pembusukan baru di sekitar tambalan.',
  },
  {
    question: 'Kebiasaan mengunyah apa yang sebaiknya dihindari pada gigi yang baru direstorasi?',
    options: [
      'Mengunyah makanan lembut',
      'Menggigit benda keras seperti es batu atau membuka kemasan dengan gigi',
      'Minum air putih',
      'Makan buah dan sayur',
    ],
    correctIndex: 1,
    explanation:
      'Menggigit benda keras dapat menyebabkan tambalan retak, pecah, atau bocor pada tepinya.',
  },
  {
    question: 'Setiap berapa bulan sekali sikat gigi sebaiknya diganti?',
    options: ['Setiap 3-4 bulan atau saat bulu sikat sudah mekar', 'Setiap 2 tahun sekali', 'Setiap 5 tahun sekali', 'Tidak perlu diganti'],
    correctIndex: 0,
    explanation:
      'Bulu sikat yang sudah mekar tidak efektif membersihkan plak dan dapat melukai gusi.',
  },
  {
    question: 'Minuman apa yang paling baik diperbanyak untuk membantu menjaga kesehatan mulut?',
    options: ['Minuman bersoda', 'Air putih', 'Minuman energi', 'Sirup manis'],
    correctIndex: 1,
    explanation:
      'Air putih membantu membilas sisa makanan, menjaga kelembapan mulut, dan mendukung produksi air liur.',
  },
  {
    question: 'Selain gigi, bagian mulut mana yang juga perlu dibersihkan saat menyikat gigi?',
    options: ['Hanya gigi depan', 'Permukaan lidah', 'Bibir luar saja', 'Pipi bagian luar'],
    correctIndex: 1,
    explanation:
      'Membersihkan lidah secara lembut membantu mengurangi bakteri penyebab bau mulut.',
  },
  {
    question: 'Apa fungsi utama restorasi (penambalan) pada gigi yang berlubang?',
    options: [
      'Mengembalikan bentuk dan fungsi pengunyahan gigi',
      'Membuat gigi menjadi permanen tanpa perlu disikat',
      'Menghilangkan semua bakteri di seluruh tubuh',
      'Mengubah warna gusi',
    ],
    correctIndex: 0,
    explanation:
      'Restorasi mengembalikan struktur, kekuatan, dan fungsi pengunyahan gigi yang rusak akibat karies.',
  },
  {
    question: 'Jika gusi sering berdarah saat menyikat gigi, apa yang sebaiknya dilakukan?',
    options: [
      'Berhenti menyikat gigi sama sekali',
      'Menyikat lebih keras lagi',
      'Gunakan sikat berbulu lembut dengan Teknik Bass dan periksa ke dokter gigi',
      'Menggunakan tusuk gigi',
    ],
    correctIndex: 2,
    explanation:
      'Gusi berdarah bisa menjadi tanda peradangan gusi akibat plak; sikat lembut dengan teknik yang benar dan konsultasikan ke dokter gigi.',
  },
  {
    question: 'Mengapa sela-sela gigi perlu dibersihkan dengan dental floss?',
    options: [
      'Karena bulu sikat gigi sulit menjangkau celah sempit antar gigi',
      'Karena dental floss bisa menggantikan pasta gigi',
      'Agar gigi menjadi renggang',
      'Karena sikat gigi tidak boleh menyentuh gigi',
    ],
    correctIndex: 0,
    explanation:
      'Celah sempit antar gigi sering kali luput dari jangkauan bulu sikat sehingga membutuhkan dental floss.',
  },
  {
    question: 'Apa akibatnya jika menyikat gigi terlalu keras dengan bulu sikat yang kaku?',
    options: [
      'Gigi menjadi lebih kuat',
      'Gusi dapat terluka/turun dan lapisan enamel gigi terkikis',
      'Plak hilang dalam 5 detik',
      'Tambalan menjadi lebih tebal',
    ],
    correctIndex: 1,
    explanation:
      'Tekanan berlebih dan bulu sikat kaku dapat menyebabkan resesi gusi dan abrasi pada lapisan pelindung gigi.',
  },
];

function getRandomQuestions(count = QUESTIONS_PER_QUIZ) {
  const shuffled = [...QUESTION_BANK];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, count);
}

export default function QuizPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState(() => getRandomQuestions());
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME_LIMIT);

  const currentQuestion = quizQuestions[currentIndex];
  const progressPercent = ((currentIndex + (finished ? 1 : 0)) / quizQuestions.length) * 100;

  useEffect(() => {
    if (!started || finished || selectedOption !== null) return;

    if (timeLeft <= 0) {
      setSelectedOption(-1);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [started, finished, selectedOption, timeLeft]);

  const handleSelectOption = (idx) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < quizQuestions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setTimeLeft(QUESTION_TIME_LIMIT);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setQuizQuestions(getRandomQuestions());
    setStarted(false);
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
    setTimeLeft(QUESTION_TIME_LIMIT);
  };

  return (
    <div className="min-h-screen bg-[#FFF9F6] text-[#45151B] flex flex-col selection:bg-[#EA9DAE] selection:text-[#45151B]">
      {/* Header / Navbar */}
      <header className="sticky top-0 z-40 bg-[#FFF9F6]/95 backdrop-blur-md border-b border-[#F5E6E1]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-2">
          {/* Logo */}
          <a
            href="index.html"
            className="flex items-center gap-2 sm:gap-2.5 font-extrabold text-lg sm:text-2xl tracking-tight text-[#45151B] hover:opacity-90 transition-all duration-200"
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
              className="px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium text-[#45151B]/80 hover:text-[#45151B] hover:bg-white/60 transition-all duration-200"
            >
              Beranda
            </a>
            <a
              href="materi.html"
              className="px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium text-[#45151B]/80 hover:text-[#45151B] hover:bg-white/60 transition-all duration-200"
            >
              Materi Edukasi
            </a>
            <a
              href="video.html"
              className="px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium text-[#45151B]/80 hover:text-[#45151B] hover:bg-white/60 transition-all duration-200"
            >
              Video
            </a>
            <a
              href="quiz.html"
              className="px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold text-[#45151B] bg-[#EA9DAE] shadow-sm transition-all duration-200"
            >
              Quiz
            </a>
          </nav>

          {/* Right Pill */}
          <div className="hidden sm:flex items-center">
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#FBDE9C]/80 text-[#45151B] border border-amber-300/40 shadow-sm">
              <Trophy className="w-3.5 h-3.5 text-[#45151B]" />
              <span>5 Soal • 20 dtk</span>
            </div>
          </div>

          {/* Mobile Hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-white border border-[#F0DFD8] text-[#45151B] transition-all duration-300 active:scale-90 transition-transform duration-200 active:scale-95"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        <div className={`md:hidden grid transition-all duration-300 ease-out ${mobileMenuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none'}`}><div className="overflow-hidden"><div className="bg-white/95 border-b border-[#F5E6E1] px-4 py-3 space-y-1.5 shadow-lg">
            <a
              href="index.html"
              className="block px-4 py-2.5 rounded-xl text-sm font-medium text-[#45151B]/80 hover:bg-[#FFF9F6] transition-colors"
            >
              Beranda
            </a>
            <a
              href="materi.html"
              className="block px-4 py-2.5 rounded-xl text-sm font-medium text-[#45151B]/80 hover:bg-[#FFF9F6] transition-colors"
            >
              Materi Edukasi
            </a>
            <a
              href="video.html"
              className="block px-4 py-2.5 rounded-xl text-sm font-medium text-[#45151B]/80 hover:bg-[#FFF9F6] transition-colors"
            >
              Video
            </a>
            <a
              href="quiz.html"
              className="block px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#EA9DAE]/40 text-[#45151B]"
            >
              Quiz
            </a>
          </div></div></div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-14 flex items-center justify-center animate-slide-up">
        {!started ? (
          /* Start Screen */
          <div className="w-full bg-white rounded-3xl border border-[#F3E5DF] p-6 sm:p-12 shadow-sm text-center flex flex-col items-center space-y-5 animate-scale-in">
            <div className="w-32 h-32 sm:w-44 sm:h-44 rounded-3xl bg-[#FCF7F4] flex items-center justify-center p-4">
              <img
                src="./images/quiz-mascot.jpg" alt="Ilustrasi Quiz Gigi"
                className="w-full h-full object-contain rounded-2xl"
              />
            </div>

            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-[#EA9DAE]/30 text-[#45151B]">
              Quiz & Mini Game • 20 Detik/Soal
            </span>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#45151B] max-w-md leading-tight">
              Siap Menguji Pengetahuan Gigimu?
            </h1>

            <p className="text-xs sm:text-sm text-[#7D5256] max-w-md leading-relaxed">
              Jawab 5 pertanyaan singkat seputar Teknik Bass, kesehatan mulut harian, dan perawatan gigi post-restorasi dalam waktu 20 detik per soal.
            </p>

            <button
              onClick={() => {
                setStarted(true);
                setTimeLeft(QUESTION_TIME_LIMIT);
              }}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-2xl bg-[#EA9DAE] hover:bg-[#e48da0] text-[#45151B] text-sm font-bold shadow-sm transition-all duration-200 hover:scale-105 active:scale-95 mt-2"
            >
              <span>Mulai Quiz</span>
              <Play className="w-4 h-4" />
            </button>
          </div>
        ) : !finished ? (
          /* Active Question Screen */
          <div
            key={currentIndex}
            className="w-full bg-white rounded-3xl border border-[#F3E5DF] p-5 sm:p-8 shadow-sm space-y-5 sm:space-y-6 animate-slide-up"
          >
            {/* Progress & Timer */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                <span className="px-3 py-1 rounded-full bg-[#FBDE9C]/70 text-[#45151B]">
                  Soal {currentIndex + 1} dari {quizQuestions.length}
                </span>

                <div className="flex items-center gap-2.5">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full transition-colors duration-300 ${
                      timeLeft <= 5 && selectedOption === null
                        ? 'bg-rose-100 text-rose-700 animate-pulse'
                        : 'bg-[#FFF2EE] text-[#45151B]'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>{timeLeft} dtk</span>
                  </span>
                  <span className="text-[#7D5256]">Skor: {score}</span>
                </div>
              </div>
              <div className="w-full h-2.5 bg-[#FFF2EE] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#F99256] rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Question */}
            <h2 className="text-base sm:text-2xl font-extrabold text-[#45151B] leading-snug">
              {currentQuestion.question}
            </h2>

            {/* Options */}
            <div className="space-y-2.5 sm:space-y-3">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentQuestion.correctIndex;
                let btnStyle =
                  'bg-[#FFF9F6] border-[#F0DFD8] hover:border-[#EA9DAE] hover:bg-[#FFF2EE] text-[#45151B]';

                if (selectedOption !== null) {
                  if (isCorrect) {
                    btnStyle = 'bg-emerald-50 border-emerald-400 text-emerald-900';
                  } else if (isSelected) {
                    btnStyle = 'bg-rose-50 border-rose-400 text-rose-900';
                  } else {
                    btnStyle = 'bg-[#FFF9F6] border-[#F0DFD8] opacity-60 text-[#7D5256]';
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(idx)}
                    disabled={selectedOption !== null}
                    className={`w-full flex items-center justify-between gap-3 p-3.5 sm:p-4 rounded-2xl border text-left text-xs sm:text-sm font-semibold transition-all duration-200 active:scale-[0.99] ${btnStyle}`}
                  >
                    <span className="leading-snug">{option}</span>
                    {selectedOption !== null && isCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                    )}
                    {selectedOption !== null && isSelected && !isCorrect && (
                      <XCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Feedback & Next */}
            {selectedOption !== null && (
              <div className="space-y-4 pt-2 animate-fade-in">
                {selectedOption === -1 && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700">
                    Waktu habis! Berikut jawaban yang benar:
                  </div>
                )}
                <div className="p-4 rounded-2xl bg-[#FFF9F6] border border-[#F3E5DF] text-xs sm:text-sm text-[#7D5256] leading-relaxed">
                  <span className="font-bold text-[#45151B]">Penjelasan: </span>
                  {currentQuestion.explanation}
                </div>
                <div className="flex justify-end">
                  <button
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-[#EA9DAE] hover:bg-[#e48da0] text-[#45151B] text-xs sm:text-sm font-bold shadow-sm transition-all duration-200 hover:scale-105 active:scale-95"
                  >
                    <span>
                      {currentIndex + 1 < quizQuestions.length
                        ? 'Soal Berikutnya'
                        : 'Lihat Hasil'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Result Screen */
          <div className="w-full bg-white rounded-3xl border border-[#F3E5DF] p-6 sm:p-12 shadow-sm text-center flex flex-col items-center space-y-5 animate-scale-in">
            <div className="w-20 h-20 rounded-3xl bg-[#FBDE9C]/60 flex items-center justify-center text-[#45151B]">
              <Trophy className="w-10 h-10" />
            </div>
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-[#EA9DAE]/30 text-[#45151B]">
              Quiz Selesai!
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#45151B]">
              Skor Kamu: {score} / {quizQuestions.length}
            </h2>
            <p className="text-xs sm:text-sm text-[#7D5256] max-w-md leading-relaxed">
              {score >= 4
                ? 'Hebat! Pengetahuanmu tentang perawatan gigi dan Teknik Bass sudah sangat baik.'
                : 'Bagus! Yuk ulangi materi atau tonton videonya lagi agar makin paham cara merawat gigi.'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={handleRestart}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white border border-[#E5D5D0] text-xs sm:text-sm font-bold text-[#45151B] hover:bg-[#FFF8F6] transition-all duration-200 active:scale-95"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Ulangi Quiz</span>
              </button>
              <a
                href="index.html"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#EA9DAE] hover:bg-[#e48da0] text-xs sm:text-sm font-bold text-[#45151B] shadow-sm transition-all duration-200 active:scale-95"
              >
                <span>Kembali ke Beranda</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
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
            <p>© 2026 SenyumSehat. Halaman Quiz & Mini Game.</p>
            
          </div>
        </div>
      </footer>
    </div>
  );
}










