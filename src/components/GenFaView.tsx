import React from 'react';
import { 
  Globe, 
  ExternalLink, 
  BookOpen, 
  FileText, 
  Map, 
  Heart, 
  Sparkles, 
  Compass,
  Download,
  Bookmark
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface GenFaCategory {
  title: string;
  desc: string;
  url: string;
  icon: React.ElementType;
  tag: string;
  badgeColor: string;
}

const GENFA_CATEGORIES: GenFaCategory[] = [
  {
    title: 'E-Book & หนังสือเผยแพร่',
    desc: 'รวมไฟล์ E-Book อ่านฟรี เช่น อัลกุรอานคำต่อคำ ญุซอ์ 28-29, บทเรียนมารยาท, เกร็ดความรู้',
    url: 'https://genfa.co/category/e-book/',
    icon: Download,
    tag: 'E-Book ฟรี',
    badgeColor: 'bg-emerald-100 text-emerald-800'
  },
  {
    title: 'แผนที่อัลกุรอาน & แผนภาพ',
    desc: 'Infographic สรุปโครงสร้างและหัวข้อสำคัญของซูเราะฮฺ เช่น อัลฟาติหะฮฺ, อันนูร, อัตตักวีร, นูหฺ',
    url: 'https://genfa.co/?s=%E0%B9%81%E0%B8%9C%E0%B8%99%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B8%AD%E0%B8%B1%E0%B8%A5%E0%B8%81%E0%B8%B8%E0%B8%A3%E0%B8%AD%E0%B8%B2%E0%B8%99',
    icon: Map,
    tag: 'Infographics',
    badgeColor: 'bg-blue-100 text-blue-800'
  },
  {
    title: 'ประวัติศาสตร์อิสลาม',
    desc: 'ซีรีส์ชีวประวัติบุคคลสำคัญ เช่น วันเวลาของคอลิด บิน วะลีด, มุศอับ บิน อุมัยรฺ, สงครามสำคัญ',
    url: 'https://genfa.co/category/%e0%b8%9a%e0%b8%97%e0%b8%84%e0%b8%a7%e0%b8%b2%e0%b8%a1/%e0%b8%9b%e0%b8%a3%e0%b8%b0%e0%b8%a7%e0%b8%b1%e0%b8%95%e0%b8%b4%e0%b8%a8%e0%b8%b2%e0%b8%aa%e0%b8%95%e0%b8%a3%e0%b9%8c/',
    icon: Compass,
    tag: 'ประวัติศาสตร์',
    badgeColor: 'bg-amber-100 text-amber-800'
  },
  {
    title: 'ดุอาอ์ & อัซการ',
    desc: 'บทเรียนการวิงวอนและรำลึกถึงอัลลอฮฺจากหนังสืออัดดาอ์ วัดดะวาอ์, เงื่อนไขดุอาอ์ที่ถูกตอบรับ',
    url: 'https://genfa.co/category/%e0%b8%9a%e0%b8%97%e0%b8%84%e0%b8%a7%e0%b8%b2%e0%b8%a1/%e0%b8%94%e0%b8%b8%e0%b8%ad%e0%b8%b2%e0%b8%ad%e0%b9%8c-%e0%b8%ad%e0%b8%b1%e0%b8%8b%e0%b8%81%e0%b8%b2%e0%b8%a3/',
    icon: Heart,
    tag: 'ดุอาอ์ & อัซการ',
    badgeColor: 'bg-rose-100 text-rose-800'
  },
  {
    title: 'นะศีหะฮฺ & ข้อคิดเตือนใจ',
    desc: 'บทความสะกิดใจ ยกระดับอีหม่าน และสร้างแรงบันดาลใจในการใช้ชีวิตตามแนวทางอิสลาม',
    url: 'https://genfa.co/category/%e0%b8%9a%e0%b8%97%e0%b8%84%e0%b8%a7%e0%b8%b2%e0%b8%a1/%e0%b8%99%e0%b8%b0%e0%b8%a8%e0%b8%b5%e0%b8%ab%e0%b8%b0%e0%b8%ae%e0%b8%ba-%e0%b8%95%e0%b8%b1%e0%b8%81%e0%b9%80%e0%b8%95%e0%b8%b7%e0%b8%ad%e0%b8%99/',
    icon: Sparkles,
    tag: 'ตักเตือน',
    badgeColor: 'bg-purple-100 text-purple-800'
  },
  {
    title: 'อัลกุรอานคำต่อคำ & หะดีษ',
    desc: 'การแกะความหมายคำต่อคำของซูเราะฮฺต่างๆ เช่น อัลญุมุอะฮฺ, อัลมุนาฟิกูน, อัศศ็อฟ, อัลมะอาริจญ์',
    url: 'https://genfa.co/?s=%E0%B8%84%E0%B8%B3%E0%B8%95%E0%B9%88%E0%B8%AD%E0%B8%84%E0%B8%B3',
    icon: BookOpen,
    tag: 'คำต่อคำ',
    badgeColor: 'bg-teal-100 text-teal-800'
  }
];

interface FeaturedItem {
  title: string;
  category: string;
  url: string;
}

const FEATURED_ITEMS: FeaturedItem[] = [
  {
    title: '4 ฟิตนะฮฺในสูเราะฮฺอัลกะฮฟฺ',
    category: 'ข้อคิดอัลกุรอาน',
    url: 'https://genfa.co/4-fitnah-in-alkahfi/'
  },
  {
    title: 'แผนที่อัลกุรอาน : สูเราะฮฺที่ 1 อัลฟาติหะฮฺ',
    category: 'Infographic',
    url: 'https://genfa.co/quran-map-fatihah/'
  },
  {
    title: 'E-BOOK อัลกุรอานคำต่อคำ ญุซอ์ 29 (Zunnur)',
    category: 'E-Book ฟรี',
    url: 'https://genfa.co/e-book-quran-word-by-word-juz29/'
  },
  {
    title: 'วันเวลาของคอลิด (ตอนที่ 30) : เมื่อดาบของอัลลอฮฺถูกเก็บเข้าฝัก',
    category: 'ประวัติศาสตร์',
    url: 'https://genfa.co/%e0%b8%a7%e0%b8%b1%e0%b8%99%e0%b9%80%e0%b8%a7%e0%b8%a5%e0%b8%b2%e0%b8%82%e0%b8%ad%e0%b8%87%e0%b8%84%e0%b8%ad%e0%b8%a5%e0%b8%b4%e0%b8%94-%e0%b8%95%e0%b8%ad%e0%b8%99%e0%b8%97%e0%b8%b5%e0%b9%88-30/'
  },
  {
    title: '[อัดดาอ์ วัดดะวาอ์] : เงื่อนไขสำคัญของดุอาอ์ที่ถูกตอบรับ',
    category: 'ดุอาอ์',
    url: 'https://genfa.co/conditions-doa-accepted/'
  },
  {
    title: 'มุศอับ บินอุมัยรฺ : ทูตของท่านศาสนทูต',
    category: 'ประวัติศาสตร์',
    url: 'https://genfa.co/musab-bin-umair/'
  }
];

export const GenFaView: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      {/* 1. แบนเนอร์หัวเรื่อง GenFa */}
      <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-slate-900 rounded-2xl p-4 sm:p-6 text-white shadow-sm relative overflow-hidden">
        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-emerald-200 text-xs font-semibold mb-2.5 backdrop-blur-xs">
            <Globe size={13} />
            <span>GenFa • คลังความรู้ & สื่อการสอนอิสลาม</span>
          </div>

          <h3 className="text-lg sm:text-xl font-bold leading-tight mb-2">
            GenFa (genfa.co)
          </h3>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-4">
            แหล่งรวบรวมบทความอิสลามร่วมสมัย แผนที่อัลกุรอาน (Infographics) E-Book ดาวน์โหลดฟรี และเกร็ดความรู้ประวัติศาสตร์ เหมาะอย่างยิ่งสำหรับสมาชิกหะละเกาะฮฺนำไปเตรียมเนื้อหาและแลกเปลี่ยนความรู้
          </p>

          <a
            href="https://genfa.co/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-bold shadow-md transition-all active:scale-95"
          >
            <span>{t('openGenFa')}</span>
            <ExternalLink size={15} />
          </a>
        </div>
      </div>

      {/* 2. หมวดหมู่เนื้อหายอดนิยมสำหรับหะละเกาะฮฺ */}
      <div>
        <div className="flex items-center justify-between mb-2.5 px-1">
          <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
            <Bookmark size={14} className="text-emerald-600" />
            <span>หมวดหมู่เนื้อหาแนะนำใน GenFa</span>
          </h4>
          <span className="text-[11px] text-slate-400">คลิกเพื่อเปิดเนื้อหา</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {GENFA_CATEGORIES.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <a
                key={idx}
                href={cat.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white rounded-2xl p-3.5 border border-slate-200 hover:border-emerald-500 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="p-2 rounded-xl bg-slate-50 text-slate-700 group-hover:bg-emerald-50 group-hover:text-emerald-700 transition-colors">
                      <Icon size={18} />
                    </span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${cat.badgeColor}`}>
                      {cat.tag}
                    </span>
                  </div>
                  <h5 className="text-xs font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                    {cat.title}
                  </h5>
                  <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                    {cat.desc}
                  </p>
                </div>

                <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600 mt-3 pt-2 border-t border-slate-100">
                  <span>เปิดดูหมวดหมู่นี้</span>
                  <ExternalLink size={12} className="group-hover:translate-x-0.5 transition-transform" />
                </div>
              </a>
            );
          })}
        </div>
      </div>

      {/* 3. บทความ & สื่อการสอนเด่น (Featured Articles) */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
        <h4 className="text-xs font-bold text-slate-900 mb-2.5 flex items-center gap-1.5">
          <FileText size={14} className="text-emerald-600" />
          <span>บทความและเอกสารน่าสนใจสำหรับวงหะละเกาะฮฺ</span>
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {FEATURED_ITEMS.map((item, idx) => (
            <a
              key={idx}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-2.5 rounded-xl border border-slate-100 hover:border-emerald-300 hover:bg-emerald-50/40 text-xs transition-colors group"
            >
              <div className="truncate mr-2">
                <span className="text-[10px] text-slate-400 block mb-0.5 font-medium">
                  {item.category}
                </span>
                <span className="font-semibold text-slate-800 group-hover:text-emerald-700 truncate block">
                  {item.title}
                </span>
              </div>
              <ExternalLink size={13} className="text-slate-400 group-hover:text-emerald-600 shrink-0" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
