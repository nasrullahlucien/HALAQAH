import React, { useState, useMemo, useRef } from 'react';
import { 
  BookOpen, 
  Search, 
  ExternalLink, 
  Volume2, 
  Square, 
  RotateCw, 
  Maximize2, 
  Minimize2, 
  BookMarked,
  Lightbulb,
  Sparkles,
  Info,
  X
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { SURAHS, SurahItem } from '../data/surahs';

interface TafseerBook {
  id: string;
  title: string;
  author: string;
  description: string;
  url: string;
  badge: string;
}

const TAFSEER_BOOKS: TafseerBook[] = [
  {
    id: 'tadabbur',
    title: 'บทเรียนและข้อคิด (ตะดับบุร)',
    author: 'รวบรวมข้อคิดและการสะท้อนคุณค่า',
    description: 'เน้นข้อคิดการนำอัลกุรอานมาใช้ในชีวิตประจำวัน เหมาะอย่างยิ่งสำหรับวงสนทนาหะละเกาะฮฺ',
    url: 'https://www.quranth.com/tafseer/tadabbur',
    badge: 'แนะนำสำหรับหะละเกาะฮฺ'
  },
  {
    id: 'assaadi',
    title: 'ตัฟสีร อัสสะอฺดีย์ (ฉบับเข้าใจง่าย)',
    author: 'ชัยคฺอับดุรเราะหฺมาน บิน นาศิร อัสสะอฺดีย์',
    description: 'อรรถาธิบายที่กระชับ ชัดเจน เข้าใจง่ายที่สุดเล่มหนึ่ง ยึดหลักอะฮฺลุสซุนนะฮฺ',
    url: 'https://www.quranth.com/tafseer/tafseer-assaadi',
    badge: 'ยอดนิยม'
  },
  {
    id: 'children',
    title: 'ตัฟสีรอัลกุรอานสำหรับเด็กและเยาวชน',
    author: 'ทีมงานวิชาการ',
    description: 'ใช้ภาษาเรียบง่าย ยกตัวอย่างใกล้ตัว เหมาะสำหรับการสอนและเริ่มต้นเรียนรู้',
    url: 'https://www.quranth.com/tafseer/quran-childen',
    badge: 'สำหรับเยาวชน'
  },
  {
    id: 'all',
    title: 'คลังหนังสือตัฟซีรทั้งหมด',
    author: 'QuranTH',
    description: 'รวมตำราตัฟซีรฉบับภาษาไทย เช่น อิบนุกะษีร, อัฏเฏาะรีฟีย์, ใต้ร่มเงากุรอาน ฯลฯ',
    url: 'https://www.quranth.com/tafseer',
    badge: 'คลังตำรา'
  }
];

export const QuranView: React.FC = () => {
  const { t } = useLanguage();
  
  // โหมดหลัก: 'tafseer' (ศึกษาตัฟซีร) vs 'mushaf' (อ่านมุศหัฟ & ฟังเสียง)
  const [subMode, setSubMode] = useState<'tafseer' | 'mushaf'>('tafseer');

  // Tafseer state
  const [selectedBook, setSelectedBook] = useState<TafseerBook>(TAFSEER_BOOKS[0]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);

  // Mushaf & Search state
  const [search, setSearch] = useState('');
  const [quickFilter, setQuickFilter] = useState<'all' | 'popular' | 'juz30'>('all');

  // Audio player state
  const [playingSurah, setPlayingSurah] = useState<SurahItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // กรองซูเราะฮฺตามคำค้นหาและชิป
  const filteredSurahs = useMemo(() => {
    return SURAHS.filter((surah) => {
      // ตัวกรองลัด
      if (quickFilter === 'popular') {
        const popularList = [1, 18, 36, 49, 55, 56, 67, 112, 113, 114];
        if (!popularList.includes(surah.number)) return false;
      } else if (quickFilter === 'juz30') {
        if (surah.number < 78) return false;
      }

      // ค้นหาข้อความ
      if (!search.trim()) return true;
      const q = search.toLowerCase().trim();
      const numMatch = surah.number.toString() === q;
      const thaiMatch = surah.thaiName.toLowerCase().includes(q);
      const enMatch = surah.englishName.toLowerCase().includes(q) || surah.englishTranslation.toLowerCase().includes(q);
      const arMatch = surah.name.includes(q);

      return numMatch || thaiMatch || enMatch || arMatch;
    });
  }, [search, quickFilter]);

  // เล่น/หยุดเสียงอ่าน
  const handleTogglePlayAudio = (surah: SurahItem) => {
    if (playingSurah?.number === surah.number) {
      if (isPlaying) {
        audioRef.current?.pause();
        setIsPlaying(false);
      } else {
        audioRef.current?.play();
        setIsPlaying(true);
      }
    } else {
      setPlayingSurah(surah);
      setIsPlaying(true);
      const audioUrl = `https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/${surah.number}.mp3`;
      if (audioRef.current) {
        audioRef.current.src = audioUrl;
        audioRef.current.play().catch(() => {
          setIsPlaying(false);
        });
      }
    }
  };

  const handleStopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setPlayingSurah(null);
    setIsPlaying(false);
  };

  return (
    <div className="space-y-4 pb-20">
      {/* ซ่อน Audio element ไว้ควบคุม */}
      <audio 
        ref={audioRef} 
        onEnded={() => setIsPlaying(false)}
        onError={() => setIsPlaying(false)}
      />

      {/* 1. Header Card */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <span className="p-2 rounded-xl bg-emerald-50 text-emerald-700">
                <BookOpen size={20} />
              </span>
              <span>{t('quranTitle')}</span>
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              {t('quranSubtitle')}
            </p>
          </div>

          {/* แถบสลับโหมด: ตัฟซีร vs อ่าน & ฟังเสียง */}
          <div className="bg-slate-100 p-1 rounded-xl flex items-center text-xs font-semibold self-start sm:self-auto">
            <button
              onClick={() => setSubMode('tafseer')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                subMode === 'tafseer'
                  ? 'bg-white text-emerald-800 shadow-2xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Lightbulb size={14} />
              <span>{t('quranTafseerMode')}</span>
            </button>

            <button
              onClick={() => setSubMode('mushaf')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                subMode === 'mushaf'
                  ? 'bg-white text-emerald-800 shadow-2xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookMarked size={14} />
              <span>{t('quranReadMode')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* โหมด 1: ตัฟซีร (คำอธิบายและข้อคิด) */}
      {/* ========================================================= */}
      {subMode === 'tafseer' && (
        <div className="space-y-3">
          {/* แถบเลือกตำราตัฟซีร */}
          <div className="bg-white rounded-2xl p-3 border border-slate-200 shadow-xs">
            <div className="text-[11px] font-bold text-slate-500 mb-2 px-1 flex items-center gap-1.5">
              <Sparkles size={13} className="text-amber-500" />
              <span>เลือกตำราตัฟซีรที่ต้องการศึกษา</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {TAFSEER_BOOKS.map((book) => {
                const isSelected = selectedBook.id === book.id;
                return (
                  <button
                    key={book.id}
                    onClick={() => {
                      setSelectedBook(book);
                      setIframeKey((prev) => prev + 1);
                    }}
                    className={`flex flex-col text-left p-2.5 rounded-xl border transition-all ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-50/70 shadow-2xs text-emerald-950 font-bold'
                        : 'border-slate-200 bg-slate-50/50 hover:bg-slate-100/70 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="text-[10px] px-1.5 py-0.5 rounded-md font-medium bg-white/80 border border-slate-200 text-slate-600">
                        {book.badge}
                      </span>
                    </div>
                    <span className="text-xs font-bold line-clamp-1">{book.title}</span>
                    <span className="text-[10px] text-slate-500 line-clamp-1 mt-0.5">{book.author}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* แถบควบคุม iframe และข้อมูลเล่มที่เลือก */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-800">{selectedBook.title}</span>
              <span className="text-slate-400 hidden sm:inline">•</span>
              <span className="text-slate-500 text-[11px] hidden sm:inline">{selectedBook.description}</span>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
              {/* ปุ่มขยายเต็มจอ (สีเด่นชัด มีสัญลักษณ์และข้อความชัดเจน) */}
              <button
                onClick={() => setIsFullscreen(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-all active:scale-95"
                title={t('quranFullscreen')}
              >
                <Maximize2 size={14} className="text-emerald-100" />
                <span>{t('quranFullscreen')}</span>
              </button>

              {/* ปุ่มเปิดเว็บตรงในแท็บใหม่ */}
              <a
                href={selectedBook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors border border-slate-200"
                title={t('quranOpenInNewTab')}
              >
                <ExternalLink size={13} className="text-slate-500" />
                <span>{t('quranOpenInNewTab')}</span>
              </a>

              {/* ปุ่มรีโหลด iframe */}
              <button
                onClick={() => setIframeKey((prev) => prev + 1)}
                className="p-1.5 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors border border-slate-200"
                title={t('quranReload')}
              >
                <RotateCw size={14} />
              </button>
            </div>
          </div>

          {/* กล่องแสดงผล iframe */}
          <div 
            className={`transition-all duration-200 overflow-hidden bg-white border border-slate-200 rounded-2xl shadow-sm ${
              isFullscreen 
                ? 'fixed inset-0 z-50 rounded-none border-none bg-slate-950 flex flex-col' 
                : 'relative h-[720px]'
            }`}
          >
            {/* แถบส่วนหัวเมื่อเปิดโหมดเต็มจอ */}
            {isFullscreen && (
              <header className="bg-slate-900 border-b border-slate-800 px-3 sm:px-5 py-2.5 flex items-center justify-between text-white shrink-0 z-10 shadow-lg">
                <div className="flex items-center gap-2 overflow-hidden">
                  <span className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400">
                    <BookOpen size={16} />
                  </span>
                  <div className="truncate">
                    <span className="text-xs sm:text-sm font-bold block truncate">{selectedBook.title}</span>
                    <span className="text-[10px] text-slate-400 hidden sm:inline">{selectedBook.author}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={selectedBook.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors"
                  >
                    <ExternalLink size={13} />
                    <span>{t('quranOpenInNewTab')}</span>
                  </a>

                  {/* ปุ่มปิดโหมดเต็มจอ: สีแดงสะดุดตา สัญลักษณ์ชัดเจน */}
                  <button
                    onClick={() => setIsFullscreen(false)}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold shadow-md shadow-rose-900/40 transition-all active:scale-95"
                    title="ปิดโหมดเต็มจอ"
                  >
                    <Minimize2 size={15} />
                    <span>ปิดโหมดเต็มจอ</span>
                    <X size={15} className="opacity-90" />
                  </button>
                </div>
              </header>
            )}

            <div className="relative flex-1 w-full h-full bg-white">
              {/* ปุ่มปิดลอยฉุกเฉินมุมบนขวาสำหรับหน้าจอมือถือในโหมดเต็มจอ */}
              {isFullscreen && (
                <button
                  onClick={() => setIsFullscreen(false)}
                  className="sm:hidden absolute top-3 right-3 z-30 flex items-center gap-1 px-3 py-1.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-xl shadow-rose-950/50 border border-white/40"
                  title="ปิดโหมดเต็มจอ"
                >
                  <X size={14} />
                  <span>ปิดเต็มจอ</span>
                </button>
              )}

              <iframe
                key={iframeKey}
                src={selectedBook.url}
                title={selectedBook.title}
                className="w-full h-full border-none bg-white"
                sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
                loading="lazy"
              />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 text-xs flex items-start gap-2">
            <Info size={16} className="text-slate-400 shrink-0 mt-0.5" />
            <p>
              เนื้อหาตัฟซีรทั้งหมดดึงจากฐานข้อมูลวิชาการของ <strong>QuranTH</strong> หากเบราว์เซอร์หรืออุปกรณ์ของคุณไม่สามารถโหลดกรอบเว็บได้ สามารถกดปุ่ม <strong>"{t('quranOpenInNewTab')}"</strong> ด้านบนเพื่อเปิดอ่านได้ทันที
            </p>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* โหมด 2: อ่านมุศหัฟ & ฟังเสียงกอรี (114 ซูเราะฮฺ) */}
      {/* ========================================================= */}
      {subMode === 'mushaf' && (
        <div className="space-y-3">
          {/* แถบค้นหา & ตัวกรองลัด */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-3">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="ค้นหาซูเราะฮฺ (เช่น 18, กะฮ์ฟิ, ยาสีน, Kahf, الكهف)..."
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
              />
            </div>

            {/* ชิปกรองลัดยอดนิยม */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="text-slate-400 text-[11px] font-medium mr-1">หมวดหมู่:</span>
              <button
                onClick={() => setQuickFilter('all')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  quickFilter === 'all'
                    ? 'bg-emerald-600 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                ทั้งหมด (114)
              </button>

              <button
                onClick={() => setQuickFilter('popular')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  quickFilter === 'popular'
                    ? 'bg-emerald-600 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                ⭐ ยอดนิยมในหะละเกาะฮฺ
              </button>

              <button
                onClick={() => setQuickFilter('juz30')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  quickFilter === 'juz30'
                    ? 'bg-emerald-600 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                ญุซอัมมะฮฺ (78-114)
              </button>
            </div>
          </div>

          {/* รายการ 114 ซูเราะฮฺ */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {filteredSurahs.map((surah) => {
              const isCurrentPlaying = playingSurah?.number === surah.number && isPlaying;

              return (
                <div
                  key={surah.number}
                  className={`bg-white rounded-2xl p-3.5 border transition-all ${
                    isCurrentPlaying
                      ? 'border-emerald-500 bg-emerald-50/40 shadow-xs ring-1 ring-emerald-500'
                      : 'border-slate-200 hover:border-slate-300 shadow-2xs'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    {/* ซ้าย: หมายเลข & ชื่อไทย/อังกฤษ */}
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-emerald-100/80 text-emerald-900 font-bold text-xs flex items-center justify-center shrink-0">
                        {surah.number}
                      </div>
                      <div>
                        <h3 className="text-xs font-bold text-slate-900">
                          {surah.thaiName}
                        </h3>
                        <p className="text-[11px] text-slate-500">
                          {surah.englishName} ({surah.englishTranslation})
                        </p>
                        <div className="flex items-center gap-1.5 mt-1 text-[10px] text-slate-400">
                          <span>{surah.revelationType === 'Meccan' ? 'มักกียะฮฺ' : 'มะดะนียะฮฺ'}</span>
                          <span>•</span>
                          <span>{surah.numberOfAyahs} อายะฮฺ</span>
                        </div>
                      </div>
                    </div>

                    {/* ขวา: ชื่ออาหรับตัวโต */}
                    <div className="text-right shrink-0 font-serif text-base text-slate-800 rtl" dir="rtl">
                      {surah.name}
                    </div>
                  </div>

                  {/* ปุ่มดำเนินการ */}
                  <div className="flex items-center justify-between gap-2 mt-3 pt-2.5 border-t border-slate-100">
                    {/* ปุ่มฟังเสียง */}
                    <button
                      onClick={() => handleTogglePlayAudio(surah)}
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                        isCurrentPlaying
                          ? 'bg-rose-500 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {isCurrentPlaying ? (
                        <>
                          <Square size={13} fill="currentColor" />
                          <span>หยุดฟัง</span>
                        </>
                      ) : (
                        <>
                          <Volume2 size={14} className="text-emerald-600" />
                          <span>ฟังเสียงกอรี</span>
                        </>
                      )}
                    </button>

                    {/* ปุ่มเปิดอ่านบน quran-th.com */}
                    <a
                      href={`https://quran-th.com/${surah.number}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-semibold transition-colors"
                    >
                      <span>อ่านมุศหัฟ & แปลคำต่อคำ</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredSurahs.length === 0 && (
            <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 text-xs">
              ไม่พบซูเราะฮฺที่ค้นหา กรุณาลองใช้คำค้นอื่น
            </div>
          )}
        </div>
      )}

      {/* Floating Audio Bar เมื่อมีการเล่นเสียงอยู่ */}
      {playingSurah && (
        <div className="fixed bottom-20 left-4 right-4 max-w-md mx-auto bg-slate-900/95 backdrop-blur-md text-white px-4 py-3 rounded-2xl shadow-2xl z-40 flex items-center justify-between border border-slate-700">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <div className="truncate">
              <p className="text-xs font-bold truncate">
                กำลังฟัง: {playingSurah.thaiName}
              </p>
              <p className="text-[10px] text-slate-400 truncate">
                กอรี: Sheikh Mishary Rashid Alafasy
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => handleTogglePlayAudio(playingSurah)}
              className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white"
            >
              {isPlaying ? <Square size={14} fill="currentColor" /> : <Volume2 size={14} />}
            </button>
            <button
              onClick={handleStopAudio}
              className="px-2 py-1 rounded-lg bg-rose-500/80 hover:bg-rose-600 text-white text-[11px] font-bold"
            >
              ปิด
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
