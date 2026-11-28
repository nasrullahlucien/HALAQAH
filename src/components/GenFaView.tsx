import React, { useState, useEffect, useCallback } from 'react';
import { 
  Globe, 
  ExternalLink, 
  BookOpen, 
  Search, 
  RotateCw, 
  X, 
  Calendar, 
  Compass, 
  Heart, 
  Download, 
  Map,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export interface GenFaPost {
  id: number;
  date: string;
  link: string;
  title: {
    rendered: string;
  };
  excerpt: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
  _embedded?: {
    'wp:featuredmedia'?: Array<{
      source_url: string;
      alt_text?: string;
    }>;
  };
}

// ตัวช่วยถอดรหัส HTML Entities เช่น &#8211; &amp; &quot;
function decodeHtmlEntities(html: string): string {
  if (!html) return '';
  const txt = document.createElement('textarea');
  txt.innerHTML = html;
  return txt.value;
}

// จัดรูปแบบวันที่ไทย
function formatThaiPostDate(isoStr: string): string {
  if (!isoStr) return '';
  try {
    const d = new Date(isoStr);
    const day = d.getDate();
    const months = [
      'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.',
      'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'
    ];
    const month = months[d.getMonth()];
    const year = d.getFullYear() + 543;
    return `${day} ${month} ${year}`;
  } catch {
    return isoStr;
  }
}

export const GenFaView: React.FC = () => {
  const { t } = useLanguage();

  const [posts, setPosts] = useState<GenFaPost[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // การค้นหาและตัวกรอง
  const [search, setSearch] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<'latest' | 'history' | 'quran' | 'doa' | 'ebook'>('latest');

  // สำหรับหน้าต่างอ่านบทความในแอป (In-App Reader)
  const [selectedPost, setSelectedPost] = useState<GenFaPost | null>(null);
  const [fontSize, setFontSize] = useState<'sm' | 'base' | 'lg' | 'xl'>('base');
  const [isReaderFullscreen, setIsReaderFullscreen] = useState<boolean>(false);

  // ฟังก์ชันดึงบทความจาก WordPress REST API ของ GenFa
  const fetchPosts = useCallback(async (query: string = '', filter: string = 'latest') => {
    setIsLoading(true);
    setError(null);
    try {
      let endpoint = 'https://genfa.co/wp-json/wp/v2/posts?_embed&per_page=12';
      
      let searchQuery = query.trim();
      if (!searchQuery) {
        if (filter === 'history') searchQuery = 'คอลิด';
        else if (filter === 'quran') searchQuery = 'สูเราะฮฺ';
        else if (filter === 'doa') searchQuery = 'ดุอาอ์';
        else if (filter === 'ebook') searchQuery = 'E-BOOK';
      }

      if (searchQuery) {
        endpoint += `&search=${encodeURIComponent(searchQuery)}`;
      }

      const res = await fetch(endpoint);
      if (!res.ok) {
        throw new Error(`HTTP Error: ${res.status}`);
      }
      const data: GenFaPost[] = await res.json();
      setPosts(data);
    } catch (err: any) {
      console.error('Failed to fetch GenFa posts:', err);
      setError('ไม่สามารถเชื่อมต่อดึงบทความจาก GenFa ได้ชั่วคราว คุณยังคงสามารถกดเปิดดูบนเว็บไซต์ได้');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts(search, activeFilter);
  }, [fetchPosts, activeFilter]);

  // ป้องกันการ scroll ของหน้าหลังเมื่อเปิด Reader Modal
  useEffect(() => {
    if (selectedPost) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedPost]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchPosts(search, activeFilter);
  };

  const fontSizeClasses = {
    sm: 'text-xs sm:text-sm',
    base: 'text-sm sm:text-base',
    lg: 'text-base sm:text-lg',
    xl: 'text-lg sm:text-xl'
  };

  return (
    <div className="space-y-4">
      {/* 1. Header Banner */}
      <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-slate-900 rounded-2xl p-4 sm:p-6 text-white shadow-sm relative overflow-hidden">
        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-emerald-200 text-xs font-semibold mb-2.5 backdrop-blur-xs">
            <Globe size={13} />
            <span>GenFa • คลังความรู้ & สื่อการสอนอิสลาม</span>
          </div>

          <h3 className="text-lg sm:text-xl font-bold leading-tight mb-2">
            อ่านบทความ GenFa ในแอปโดยตรง
          </h3>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-4">
            เชื่อมต่อกับคลังบทความของ genfa.co สามารถคลิกอ่านเนื้อหาบทความ E-Book และข้อคิดได้ทันทีในแอป ไม่ต้องสลับหน้าจอ
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="https://genfa.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-semibold transition-colors"
            >
              <span>{t('openGenFa')}</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </div>
      </div>

      {/* 2. ค้นหา & ตัวกรองหมวดหมู่ */}
      <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-slate-200 shadow-xs space-y-3">
        {/* ช่องค้นหา */}
        <form onSubmit={handleSearchSubmit} className="relative">
          <Search size={16} className="absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ค้นหาบทความใน GenFa (เช่น คอลิด, กะฮ์ฟิ, ดุอาอ์, E-Book)..."
            className="w-full pl-9 pr-20 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
          />
          <button
            type="submit"
            className="absolute right-1.5 top-1 px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-colors shadow-2xs"
          >
            ค้นหา
          </button>
        </form>

        {/* ชิปกรองหมวดหมู่ */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          <button
            onClick={() => {
              setActiveFilter('latest');
              setSearch('');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              activeFilter === 'latest' && !search
                ? 'bg-emerald-600 text-white shadow-2xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            บทความล่าสุด
          </button>

          <button
            onClick={() => {
              setActiveFilter('history');
              setSearch('');
            }}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              activeFilter === 'history' && !search
                ? 'bg-emerald-600 text-white shadow-2xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Compass size={13} />
            <span>ประวัติศาสตร์</span>
          </button>

          <button
            onClick={() => {
              setActiveFilter('quran');
              setSearch('');
            }}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              activeFilter === 'quran' && !search
                ? 'bg-emerald-600 text-white shadow-2xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Map size={13} />
            <span>อัลกุรอาน & แผนที่</span>
          </button>

          <button
            onClick={() => {
              setActiveFilter('doa');
              setSearch('');
            }}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              activeFilter === 'doa' && !search
                ? 'bg-emerald-600 text-white shadow-2xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Heart size={13} />
            <span>ดุอาอ์ & อัซการ</span>
          </button>

          <button
            onClick={() => {
              setActiveFilter('ebook');
              setSearch('');
            }}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              activeFilter === 'ebook' && !search
                ? 'bg-emerald-600 text-white shadow-2xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Download size={13} />
            <span>E-Book</span>
          </button>

          <button
            onClick={() => fetchPosts(search, activeFilter)}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors ml-auto shrink-0"
            title="รีเฟรชบทความ"
          >
            <RotateCw size={14} className={isLoading ? 'animate-spin text-emerald-600' : ''} />
          </button>
        </div>
      </div>

      {/* 3. รายการบทความ (Article Grid) */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs animate-pulse space-y-3">
              <div className="w-full h-36 bg-slate-200 rounded-xl" />
              <div className="h-4 bg-slate-200 rounded-md w-3/4" />
              <div className="h-3 bg-slate-100 rounded-md w-full" />
              <div className="h-3 bg-slate-100 rounded-md w-2/3" />
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="p-6 text-center bg-white rounded-2xl border border-slate-200 text-slate-600 text-xs space-y-3">
          <p>{error}</p>
          <div className="flex items-center justify-center gap-2">
            <button
              onClick={() => fetchPosts(search, activeFilter)}
              className="px-3.5 py-1.5 bg-emerald-600 text-white rounded-xl font-bold"
            >
              ลองใหม่อีกครั้ง
            </button>
            <a
              href="https://genfa.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 bg-slate-100 text-slate-700 rounded-xl font-bold"
            >
              เปิดบนเว็บตรง GenFa.co
            </a>
          </div>
        </div>
      ) : posts.length === 0 ? (
        <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 text-xs">
          ไม่พบบทความที่ตรงกับคำค้นหา กรุณาลองใช้คำค้นใหม่อีกครั้ง
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {posts.map((post) => {
            const featuredImg = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
            const titleDecoded = decodeHtmlEntities(post.title.rendered);
            const excerptDecoded = decodeHtmlEntities(post.excerpt.rendered).replace(/<[^>]+>/g, '').trim();

            return (
              <div
                key={post.id}
                className="bg-white rounded-2xl border border-slate-200 hover:border-emerald-400 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  {/* รูปภาพหน้าปก (Featured Image) */}
                  {featuredImg ? (
                    <div 
                      onClick={() => setSelectedPost(post)}
                      className="w-full h-40 overflow-hidden bg-slate-100 cursor-pointer relative"
                    >
                      <img
                        src={featuredImg}
                        alt={titleDecoded}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                      <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-slate-900/70 text-white text-[10px] backdrop-blur-xs font-medium">
                        คลิกเพื่ออ่าน
                      </span>
                    </div>
                  ) : (
                    <div 
                      onClick={() => setSelectedPost(post)}
                      className="w-full h-24 bg-gradient-to-tr from-emerald-50 to-teal-50 flex items-center justify-center text-emerald-800 cursor-pointer"
                    >
                      <BookOpen size={28} className="opacity-40" />
                    </div>
                  )}

                  <div className="p-3.5 space-y-1.5">
                    {/* วันที่เผยแพร่ */}
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                      <Calendar size={12} />
                      <span>{formatThaiPostDate(post.date)}</span>
                    </div>

                    {/* ชื่อบทความ */}
                    <h4 
                      onClick={() => setSelectedPost(post)}
                      className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-2 cursor-pointer leading-snug"
                    >
                      {titleDecoded}
                    </h4>

                    {/* คำโปรยย่อ */}
                    {excerptDecoded && (
                      <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                        {excerptDecoded}
                      </p>
                    )}
                  </div>
                </div>

                {/* ปุ่มดำเนินการ */}
                <div className="px-3.5 pb-3.5 pt-2 border-t border-slate-100 flex items-center justify-between gap-2 mt-auto">
                  <button
                    onClick={() => setSelectedPost(post)}
                    className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-2xs active:scale-95"
                  >
                    <BookOpen size={13} />
                    <span>อ่านในแอปนี้</span>
                  </button>

                  <a
                    href={post.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-xl text-slate-400 hover:text-emerald-700 hover:bg-emerald-50 transition-colors"
                    title="เปิดบนเว็บไซต์ GenFa.co"
                  >
                    <ExternalLink size={15} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ========================================================= */}
      {/* 4. หน้าต่างอ่านบทความในแอป (In-App Article Reader Modal) */}
      {/* ========================================================= */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
          <div 
            className={`bg-white rounded-2xl shadow-2xl w-full flex flex-col overflow-hidden transition-all duration-200 ${
              isReaderFullscreen 
                ? 'fixed inset-0 rounded-none h-full max-w-none' 
                : 'max-w-2xl max-h-[92vh] my-auto'
            }`}
          >
            {/* แถบด้านบนของ Reader (Toolbar) */}
            <header className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between shrink-0 shadow-sm border-b border-slate-800">
              <div className="flex items-center gap-2 overflow-hidden mr-2">
                <span className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 shrink-0">
                  <BookOpen size={16} />
                </span>
                <span className="text-xs sm:text-sm font-bold truncate">
                  {decodeHtmlEntities(selectedPost.title.rendered)}
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {/* ปรับขนาดตัวหนังสือ ก- / ก+ */}
                <div className="bg-slate-800 rounded-lg p-0.5 flex items-center text-xs">
                  <button
                    onClick={() => {
                      if (fontSize === 'xl') setFontSize('lg');
                      else if (fontSize === 'lg') setFontSize('base');
                      else if (fontSize === 'base') setFontSize('sm');
                    }}
                    className="px-2 py-1 hover:bg-slate-700 rounded text-[11px] font-bold"
                    title="ลดขนาดตัวอักษร"
                  >
                    <ZoomOut size={13} />
                  </button>
                  <button
                    onClick={() => {
                      if (fontSize === 'sm') setFontSize('base');
                      else if (fontSize === 'base') setFontSize('lg');
                      else if (fontSize === 'lg') setFontSize('xl');
                    }}
                    className="px-2 py-1 hover:bg-slate-700 rounded text-[11px] font-bold"
                    title="เพิ่มขนาดตัวอักษร"
                  >
                    <ZoomIn size={13} />
                  </button>
                </div>

                {/* ปุ่มเปิดบนเว็บจริง */}
                <a
                  href={selectedPost.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
                  title="เปิดดูต้นฉบับบนเว็บ GenFa.co"
                >
                  <ExternalLink size={13} />
                  <span>เว็บตรง</span>
                </a>

                {/* สลับเต็มจอ */}
                <button
                  onClick={() => setIsReaderFullscreen(!isReaderFullscreen)}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                  title={isReaderFullscreen ? 'ย่อหน้าต่าง' : 'เต็มจอ'}
                >
                  {isReaderFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
                </button>

                {/* ปุ่มปิดหน้าต่างสีแดงสดใส */}
                <button
                  onClick={() => setSelectedPost(null)}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-all shadow-xs active:scale-95 ml-1"
                  title="ปิดหน้าต่างอ่าน"
                >
                  <X size={15} />
                  <span>ปิด</span>
                </button>
              </div>
            </header>

            {/* เนื้อหาบทความ (Scrollable Content) */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-7 custom-scrollbar bg-white">
              {/* รูปภาพหน้าปกด้านใน */}
              {selectedPost._embedded?.['wp:featuredmedia']?.[0]?.source_url && (
                <div className="mb-5 rounded-2xl overflow-hidden shadow-xs border border-slate-100 max-h-80 bg-slate-100">
                  <img
                    src={selectedPost._embedded['wp:featuredmedia'][0].source_url}
                    alt={decodeHtmlEntities(selectedPost.title.rendered)}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* หัวเรื่องและวันที่ */}
              <div className="mb-6 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-2">
                  <Calendar size={13} />
                  <span>เผยแพร่เมื่อ: {formatThaiPostDate(selectedPost.date)}</span>
                  <span>•</span>
                  <span>แหล่งที่มา: GenFa.co</span>
                </div>

                <h1 className="text-lg sm:text-2xl font-bold text-slate-900 leading-snug">
                  {decodeHtmlEntities(selectedPost.title.rendered)}
                </h1>
              </div>

              {/* ตัวเนื้อหาบทความ HTML พร้อม Typography ที่สวยงาม */}
              <div 
                className={`genfa-article-content ${fontSizeClasses[fontSize]}`}
                dangerouslySetInnerHTML={{ __html: selectedPost.content.rendered }}
              />

              {/* ท้ายบทความ */}
              <div className="mt-8 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
                <p>
                  บทความจาก <strong>GenFa (genfa.co)</strong> คลังความรู้อิสลามร่วมสมัย
                </p>

                <div className="flex items-center gap-2">
                  <a
                    href={selectedPost.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 hover:bg-emerald-100 font-bold transition-colors"
                  >
                    <span>อ่านบน GenFa.co ต้นฉบับ</span>
                    <ExternalLink size={13} />
                  </a>

                  <button
                    onClick={() => setSelectedPost(null)}
                    className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition-colors"
                  >
                    ปิดบทความ
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
