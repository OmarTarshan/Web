import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Code2,
  FileCode2,
  GraduationCap,
  Layers,
  Menu,
  Moon,
  Palette,
  Search,
  Server,
  Sparkles,
  Star,
  Sun,
  Terminal,
  X
} from 'lucide-react';
import { BookmarksModal } from './components/BookmarksModal';
import { ExamsView } from './components/ExamsView';
import { FlashcardsView } from './components/FlashcardsView';
import { LessonCardView } from './components/LessonCardView';
import { LiveCompiler } from './components/LiveCompiler';
import { UnitPdfBar } from './components/UnitPdfBar';
import { aspnetLessons } from './data/aspnetLessons';
import { cssLessons } from './data/cssLessons';
import { htmlLessons } from './data/htmlLessons';
import { integrationLessons } from './data/integrationLessons';
import { BookmarkEntry, LessonCard, TabId } from './types';

const THEME_KEY = 'it201_web_theme_v1';
const BOOKMARKS_KEY = 'it201_web_bookmarks_v1';

interface SectionMeta {
  id: TabId;
  label: string;
  enTag: string;
  description: string;
  themeClass: string;
  group: 'pillar' | 'tool';
  icon: typeof FileCode2;
}

const SECTIONS: SectionMeta[] = [
  {
    id: 'html',
    label: 'HTML',
    enTag: 'HTML5 & DOM Bridge',
    description: 'الوسوم، البنية الأساسية، الروابط، الصور، الجداول، القوائم، النماذج، class و id و getElementById.',
    themeClass: 'theme-html',
    group: 'pillar',
    icon: FileCode2
  },
  {
    id: 'css',
    label: 'CSS',
    enTag: 'CSS3 & Box Model',
    description: 'المحددات، الألوان و RGBA، الخطوط والنصوص، الحدود والزوايا، نموذج الصندوق، التوسيط والخلفيات.',
    themeClass: 'theme-css',
    group: 'pillar',
    icon: Palette
  },
  {
    id: 'integration',
    label: 'HTML + CSS',
    enTag: 'Integration & Components',
    description: 'طرق الربط الثلاث (Inline/Internal/External)، أولوية التطبيق، وتصميم مكونات حقيقية متكاملة.',
    themeClass: 'theme-integration',
    group: 'pillar',
    icon: Layers
  },
  {
    id: 'aspnet',
    label: 'ASP.NET',
    enTag: 'Web Forms • 10 Videos',
    description: 'ملخصات واضحة لكل فيديوهات القائمة العشرة (IIS/CLR، PostBack، Master Pages، HtmlTable، Validation) مع روابط اليوتيوب.',
    themeClass: 'theme-aspnet',
    group: 'pillar',
    icon: Server
  },
  {
    id: 'compiler',
    label: 'المحرر المباشر',
    enTag: 'Live HTML/CSS Compiler',
    description: 'محرر كود فوري مع معاينة حية وتحديات عملية لتطبيق ما درسته مباشرة.',
    themeClass: 'theme-compiler',
    group: 'tool',
    icon: Terminal
  },
  {
    id: 'flashcards',
    label: 'البطاقات',
    enTag: 'Flashcards',
    description: 'راجع أهم القواعد والمصطلحات بسرعة وعلّم على اللي أتقنته.',
    themeClass: 'theme-flashcards',
    group: 'tool',
    icon: Sparkles
  },
  {
    id: 'exams',
    label: 'الامتحانات',
    enTag: 'Quizzes & Timed Exam',
    description: 'اختبارات متخصصة لكل محور وامتحان شامل بتايمر اختياري وتصحيح فوري مع شرح كل إجابة.',
    themeClass: 'theme-exams',
    group: 'tool',
    icon: GraduationCap
  }
];

const NAV_TABS: { id: TabId; label: string; isLtr?: boolean }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'html', label: 'HTML', isLtr: true },
  { id: 'css', label: 'CSS', isLtr: true },
  { id: 'integration', label: 'HTML + CSS', isLtr: true },
  { id: 'aspnet', label: 'ASP.NET', isLtr: true },
  { id: 'compiler', label: 'المحرر المباشر' },
  { id: 'flashcards', label: 'البطاقات' },
  { id: 'exams', label: 'الامتحانات' }
];

const ALL_LESSONS: LessonCard[] = [
  ...htmlLessons,
  ...cssLessons,
  ...integrationLessons,
  ...aspnetLessons
];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('all');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [bookmarksOpen, setBookmarksOpen] = useState(false);
  const [bookmarks, setBookmarks] = useState<BookmarkEntry[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {
      // ignore
    }
  }, [bookmarks]);

  const bookmarkedIds = useMemo(() => bookmarks.map((b) => b.id), [bookmarks]);

  const toggleBookmark = (entry: BookmarkEntry) => {
    setBookmarks((prev) =>
      prev.some((b) => b.id === entry.id)
        ? prev.filter((b) => b.id !== entry.id)
        : [entry, ...prev]
    );
  };

  const handleSelectTab = (tab: TabId) => {
    setActiveTab(tab);
    setDrawerOpen(false);
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateBookmark = (tab: TabId, itemId: string) => {
    setActiveTab(tab);
    setSearchQuery('');
    setTimeout(() => {
      const el = document.getElementById(itemId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ALL_LESSONS.filter((lesson) => {
      const blob = [
        lesson.title,
        lesson.subtitle,
        lesson.summary,
        lesson.videoTitle || '',
        ...lesson.keyPoints
      ]
        .join(' ')
        .toLowerCase();
      return blob.includes(q);
    });
  }, [searchQuery]);

  const currentTabMeta = SECTIONS.find((s) => s.id === activeTab);
  const activeTabLabel =
    NAV_TABS.find((t) => t.id === activeTab)?.label || 'الكل';

  const renderLessonList = (lessons: LessonCard[]) => (
    <div className="cards-stack">
      {lessons.map((lesson) => (
        <LessonCardView
          key={lesson.id}
          lesson={lesson}
          isBookmarked={bookmarkedIds.includes(lesson.id)}
          onToggleBookmark={() =>
            toggleBookmark({
              id: lesson.id,
              type: 'lesson',
              title: lesson.title.replace(/`/g, ''),
              subtitle: lesson.badge,
              tab: lesson.pillar
            })
          }
        />
      ))}
    </div>
  );

  return (
    <div className={`app-root ${currentTabMeta ? currentTabMeta.themeClass : 'theme-all'}`}>
      {/* Top Sticky Neo-Brutalist Header */}
      <header className="top-header">
        <div className="container header-bar">
          <button
            type="button"
            className="brand-group"
            onClick={() => handleSelectTab('all')}
          >
            <span className="brand-pill" dir="ltr">
              IT 201
            </span>
            <span className="brand-title" dir="ltr">
              Web Revision
            </span>
          </button>

          <nav className="desktop-nav" role="tablist" aria-label="أقسام المنهج">
            {NAV_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={activeTab === t.id}
                className={`nav-tab tab-${t.id} ${activeTab === t.id ? 'active' : ''}`}
                onClick={() => handleSelectTab(t.id)}
              >
                {t.isLtr ? <bdi dir="ltr">{t.label}</bdi> : t.label}
              </button>
            ))}
          </nav>

          <div className="header-controls">
            <button
              type="button"
              className="saved-header-btn"
              onClick={() => setBookmarksOpen(true)}
              title="المحفوظات"
            >
              <Star size={16} fill="currentColor" className="header-star" />
              <span className="saved-btn-label">المحفوظات</span>
              {bookmarks.length > 0 && (
                <span className="saved-count-badge">{bookmarks.length}</span>
              )}
            </button>

            <button
              type="button"
              className="icon-action-btn"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              aria-label="تبديل الوضع الليلي والنهاري"
              title={theme === 'light' ? 'الوضع الليلي' : 'الوضع النهاري'}
            >
              {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
            </button>

            <button
              type="button"
              className={`icon-action-btn ${searchOpen ? 'active' : ''}`}
              onClick={() => setSearchOpen((o) => !o)}
              aria-label="بحث في المنهج"
              aria-expanded={searchOpen}
            >
              <Search size={17} />
            </button>

            <button
              type="button"
              className="menu-toggle-btn"
              onClick={() => setDrawerOpen((o) => !o)}
              aria-expanded={drawerOpen}
              aria-label="قائمة الأقسام"
            >
              <span>{activeTabLabel}</span>
              {drawerOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>

        {/* Collapsible Search Panel */}
        {searchOpen && (
          <div className="search-panel">
            <div className="container search-panel-inner">
              <div className="search-box">
                <Search size={17} className="search-input-icon" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث عن وسم HTML، خاصية CSS، أو مفهوم ASP.NET (مثل: PostBack, colspan, padding, Master Page)..."
                  autoFocus
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="clear-search-btn"
                    onClick={() => setSearchQuery('')}
                    aria-label="مسح البحث"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Mobile Drawer */}
        {drawerOpen && (
          <div className="mobile-drawer">
            <div className="container drawer-inner">
              <div className="drawer-title">اختر القسم</div>
              <div className="drawer-grid">
                {NAV_TABS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={`drawer-item tab-${t.id} ${activeTab === t.id ? 'active' : ''}`}
                    onClick={() => handleSelectTab(t.id)}
                  >
                    {t.isLtr ? <bdi dir="ltr">{t.label}</bdi> : t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="container main-content">
        {/* Hero Card (shown on "الكل") */}
        {activeTab === 'all' && !searchQuery && (
          <section className="hero-card">
            <div className="hero-pillar-bar" aria-hidden="true">
              <span className="bar-html" />
              <span className="bar-css" />
              <span className="bar-integration" />
              <span className="bar-aspnet" />
            </div>
            <div className="hero-body">
              <div className="hero-tag" dir="ltr">
                IT 201 &bull; HTML5 &bull; CSS3 &bull; ASP.NET WEB FORMS
              </div>
              <h1>
                مراجعة الويب — <bdi dir="ltr">HTML</bdi> و<bdi dir="ltr">CSS</bdi> و<bdi dir="ltr">ASP.NET</bdi>
              </h1>
              <p>
                مراجعة شاملة لمنهج الويب <bdi dir="ltr">IT 201</bdi>: ملخصات واضحة لكل محاور الكتاب وفيديوهات <bdi dir="ltr">ASP.NET</bdi> العشرة، مع محرر كود <bdi dir="ltr">HTML + CSS</bdi> مباشر، بطاقات مراجعة، وامتحانات شاملة.
              </p>
            </div>
          </section>
        )}

        {/* Search Results View */}
        {searchQuery.trim() ? (
          <section className="search-results-section">
            <div className="section-banner banner-ink">
              <div>
                <h2>نتائج البحث ({searchResults.length})</h2>
                <p>البحث داخل جميع محاور المنهج: HTML و CSS والدمج و ASP.NET</p>
              </div>
              <button
                type="button"
                className="btn-light"
                onClick={() => setSearchQuery('')}
              >
                العودة للأقسام
              </button>
            </div>
            {searchResults.length === 0 ? (
              <div className="neo-card empty-state">
                <p>لم يتم العثور على نتائج مطابقة لـ "{searchQuery}". جرّب كلمة مفتاحية أخرى مثل `table` أو `padding` أو `PostBack`.</p>
              </div>
            ) : (
              renderLessonList(searchResults)
            )}
          </section>
        ) : (
          <>
            {/* ALL TAB — CLEAN SECTION CARDS */}
            {activeTab === 'all' && (
              <div className="all-sections-wrap">
                <UnitPdfBar
                  featured
                  badge="MASTER REVISION PDF • FULL COURSE"
                  title="ملخص المراجعة النهائية الشاملة لمنهج IT 201 كاملاً"
                  subtitle="كتيّب ليلة الامتحان الموحّد: HTML5 + CSS3 + دمج HTML/CSS + ASP.NET Web Forms مع الرسومات التوضيحية وأسئلة الامتحان الإنجليزية."
                  pageCount={6}
                  url="./pdfs/IT201_Master_Full_Course_Revision_AR.pdf"
                  fileName="IT201_Master_Full_Course_Revision_AR.pdf"
                />

                <div className="group-heading">
                  <h2>المحاور الأساسية للمنهج</h2>
                  <p>اختر أي محور للدخول مباشرة إلى ملخصاته وأمثلته</p>
                </div>
                <div className="section-cards-grid pillars-grid">
                  {SECTIONS.filter((s) => s.group === 'pillar').map((sec) => {
                    const Icon = sec.icon;
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        className={`section-overview-card ${sec.themeClass}`}
                        onClick={() => handleSelectTab(sec.id)}
                      >
                        <div className="sec-card-top">
                          <span className="sec-icon-box">
                            <Icon size={22} />
                          </span>
                          <span className="sec-en-tag" dir="ltr">
                            {sec.enTag}
                          </span>
                        </div>
                        <h3 className="sec-card-title">
                          <bdi dir="ltr">{sec.label}</bdi>
                        </h3>
                        <p className="sec-card-desc">{sec.description}</p>
                        <span className="sec-card-cta">
                          <span>افتح القسم</span>
                          <ArrowLeft size={16} />
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="group-heading" style={{ marginTop: '28px' }}>
                  <h2>التطبيق العملي والمراجعة التفاعلية</h2>
                  <p>تدرّب على كتابة الكود الفعلي واختبر فهمك قبل الامتحان</p>
                </div>
                <div className="section-cards-grid tools-grid">
                  {SECTIONS.filter((s) => s.group === 'tool').map((sec) => {
                    const Icon = sec.icon;
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        className={`section-overview-card ${sec.themeClass}`}
                        onClick={() => handleSelectTab(sec.id)}
                      >
                        <div className="sec-card-top">
                          <span className="sec-icon-box">
                            <Icon size={22} />
                          </span>
                          <span className="sec-en-tag" dir="ltr">
                            {sec.enTag}
                          </span>
                        </div>
                        <h3 className="sec-card-title">{sec.label}</h3>
                        <p className="sec-card-desc">{sec.description}</p>
                        <span className="sec-card-cta">
                          <span>ابدأ الآن</span>
                          <ArrowLeft size={16} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* HTML TAB */}
            {activeTab === 'html' && (
              <section className="tab-panel theme-html">
                <div className="section-banner banner-html">
                  <div>
                    <h2>
                      المحور الأول — لغة <bdi dir="ltr">HTML5</bdi> والربط مع <bdi dir="ltr">DOM</bdi>
                    </h2>
                    <p>
                      بنية المستند، العناوين والتنسيق، الألوان والروابط، الصور و<bdi dir="ltr">Iframes</bdi>، الجداول والقوائم، <bdi dir="ltr">class</bdi>/<bdi dir="ltr">id</bdi> و<bdi dir="ltr">getElementById</bdi>، والنماذج.
                    </p>
                  </div>
                  <span className="banner-pill" dir="ltr">
                    HTML5
                  </span>
                </div>
                <UnitPdfBar
                  badge="UNIT 01 • HTML5 PDF BOOKLET"
                  title="ملخص الوحدة الأولى — لغة HTML5 والربط مع DOM"
                  subtitle="دليل منظم من الكتاب المرجعي: البنية الأساسية، شجرة DOM، الجداول والقوائم، النماذج وGET/POST، مصائد الامتحان، وأسئلة إنجليزية محلولة."
                  pageCount={4}
                  url="./pdfs/IT201_01_HTML_Summary_AR.pdf"
                  fileName="IT201_01_HTML_Summary_AR.pdf"
                />
                {renderLessonList(htmlLessons)}
              </section>
            )}

            {/* CSS TAB */}
            {activeTab === 'css' && (
              <section className="tab-panel theme-css">
                <div className="section-banner banner-css">
                  <div>
                    <h2>
                      المحور الثاني — لغة التنسيق <bdi dir="ltr">CSS3</bdi>
                    </h2>
                    <p>
                      المحددات، الألوان وشفافية <bdi dir="ltr">RGBA</bdi>، خصائص الخطوط والنصوص، الحدود والزوايا، نموذج الصندوق <bdi dir="ltr">Box Model</bdi>، والخلفيات.
                    </p>
                  </div>
                  <span className="banner-pill" dir="ltr">
                    CSS3
                  </span>
                </div>
                <UnitPdfBar
                  badge="UNIT 02 • CSS3 PDF BOOKLET"
                  title="ملخص الوحدة الثانية — لغة التنسيق CSS3 ونموذج الصندوق"
                  subtitle="المحددات، الألوان وRGBA مقابل Opacity، الخطوط والحدود، مخطط Box Model وFlexbox، الخلفيات، مصائد الامتحان، وأسئلة إنجليزية محلولة."
                  pageCount={4}
                  url="./pdfs/IT201_02_CSS_Summary_AR.pdf"
                  fileName="IT201_02_CSS_Summary_AR.pdf"
                />
                {renderLessonList(cssLessons)}
              </section>
            )}

            {/* HTML + CSS INTEGRATION TAB */}
            {activeTab === 'integration' && (
              <section className="tab-panel theme-integration">
                <div className="section-banner banner-integration">
                  <div>
                    <h2>
                      المحور الثالث — دمج <bdi dir="ltr">HTML + CSS</bdi> وبناء المكونات
                    </h2>
                    <p>
                      الطرق الثلاث لربط <bdi dir="ltr">CSS</bdi>، أولوية التطبيق، توظيف <bdi dir="ltr">class</bdi> و<bdi dir="ltr">id</bdi>، وتنسيق الجداول والقوائم والنماذج معاً.
                    </p>
                  </div>
                  <span className="banner-pill" dir="ltr">
                    INTEGRATION
                  </span>
                </div>
                <UnitPdfBar
                  badge="UNIT 03 • HTML + CSS PDF BOOKLET"
                  title="ملخص الوحدة الثالثة — دمج HTML + CSS وبناء المكونات"
                  subtitle="طرق الربط الثلاث وهرم الأولوية (Specificity)، بناء Navbar وبطاقات ونماذج متكاملة، قائمة فحص الأخطاء الشائعة، وأسئلة إنجليزية محلولة."
                  pageCount={3}
                  url="./pdfs/IT201_03_HTML_CSS_Integration_Summary_AR.pdf"
                  fileName="IT201_03_HTML_CSS_Integration_Summary_AR.pdf"
                />
                {renderLessonList(integrationLessons)}
              </section>
            )}

            {/* ASP.NET TAB */}
            {activeTab === 'aspnet' && (
              <section className="tab-panel theme-aspnet">
                <div className="section-banner banner-aspnet">
                  <div>
                    <h2>
                      المحور الرابع — <bdi dir="ltr">ASP.NET Web Forms</bdi>
                    </h2>
                    <p>
                      شاهد جميع الفيديوهات العشرة مباشرة داخل الصفحة مع معاينة وتحميل ملفات المحاضرات (<bdi dir="ltr">PDF</bdi>) بدون مغادرة المنصة.
                    </p>
                  </div>
                  <span className="banner-pill" dir="ltr">
                    ASP.NET • 10 VIDEOS + 8 PDFs
                  </span>
                </div>

                <div className="credit-card">
                  <div className="credit-accent-bar" aria-hidden="true" />
                  <div className="credit-content">
                    <div className="credit-header-row">
                      <span className="credit-badge" dir="ltr">ASP.NET SERIES CREDIT</span>
                      <span className="credit-en-name" dir="ltr">Eng. Mahmoud Al Ojaly</span>
                    </div>
                    <p className="credit-text">
                      شكر خاص للباشمهندس <strong>محمود الأوچلي</strong> على مجهوده في شرح سلسلة فيديوهات <bdi dir="ltr">ASP.NET Web Forms</bdi>.
                    </p>
                  </div>
                </div>

                <UnitPdfBar
                  badge="UNIT 04 • ASP.NET PDF BOOKLET"
                  title="ملخص الوحدة الرابعة — ASP.NET Web Forms الشامل"
                  subtitle="دورة حياة الطلب (IIS / ISAPI / CLR)، Code-Behind، PostBack وIsPostBack، صفحات Master وNested Master، جدول HtmlTable بـ C#، وأدوات التحقق الستة."
                  pageCount={4}
                  url="./pdfs/IT201_04_ASPNET_Summary_AR.pdf"
                  fileName="IT201_04_ASPNET_Summary_AR.pdf"
                />

                {renderLessonList(aspnetLessons)}
              </section>
            )}

            {/* LIVE COMPILER TAB */}
            {activeTab === 'compiler' && (
              <section className="tab-panel theme-compiler">
                <div className="section-banner banner-compiler">
                  <div>
                    <h2>
                      المحرر المباشر والتحديات العملية (<bdi dir="ltr">HTML + CSS</bdi>)
                    </h2>
                    <p>
                      اكتب الكود بنفسك وشاهد النتيجة فوراً أثناء الكتابة، وجرّب التحديات العملية للتحقق من حلك.
                    </p>
                  </div>
                  <span className="banner-pill" dir="ltr">
                    <Code2 size={14} style={{ display: 'inline', verticalAlign: 'middle' }} /> LIVE LAB
                  </span>
                </div>
                <LiveCompiler />
              </section>
            )}

            {/* FLASHCARDS TAB */}
            {activeTab === 'flashcards' && (
              <section className="tab-panel theme-flashcards">
                <div className="section-banner banner-flashcards">
                  <div>
                    <h2>
                      بطاقات المراجعة (<bdi dir="ltr">Flashcards</bdi>)
                    </h2>
                    <p>
                      راجع أهم القواعد وأسئلة الامتحان في المحاور الأربعة وعلّم على اللي أتقنته.
                    </p>
                  </div>
                  <span className="banner-pill" dir="ltr">
                    FLASHCARDS
                  </span>
                </div>
                <FlashcardsView
                  bookmarkedIds={bookmarkedIds}
                  onToggleBookmark={(id, title, subtitle) =>
                    toggleBookmark({
                      id,
                      type: 'flashcard',
                      title,
                      subtitle,
                      tab: 'flashcards'
                    })
                  }
                />
              </section>
            )}

            {/* EXAMS TAB */}
            {activeTab === 'exams' && (
              <section className="tab-panel theme-exams">
                <div className="section-banner banner-exams">
                  <div>
                    <h2>الاختبارات القصيرة والامتحان الشامل</h2>
                    <p>
                      أسئلة اختيار من متعدد مطابقة لمنهج <bdi dir="ltr">IT 201</bdi> مع مؤقت اختياري وشرح واضح لسبب كل إجابة.
                    </p>
                  </div>
                  <span className="banner-pill" dir="ltr">
                    EXAMS
                  </span>
                </div>
                <ExamsView
                  bookmarkedIds={bookmarkedIds}
                  onToggleBookmark={(id, title, subtitle) =>
                    toggleBookmark({
                      id,
                      type: 'question',
                      title,
                      subtitle,
                      tab: 'exams'
                    })
                  }
                />
              </section>
            )}
          </>
        )}
      </main>

      {/* Clean Minimal Footer */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <span className="footer-dua">دعواتكم 🤍</span>
          <span className="footer-sep" aria-hidden="true">•</span>
          <p dir="ltr">
            © 2026 • Developed by{' '}
            <a
              href="https://omartarshan.github.io/Portfolio/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Eng. Omar Tarshan
            </a>
          </p>
        </div>
      </footer>

      {/* Bookmarks Modal */}
      <BookmarksModal
        open={bookmarksOpen}
        bookmarks={bookmarks}
        onClose={() => setBookmarksOpen(false)}
        onRemove={(id) =>
          setBookmarks((prev) => prev.filter((b) => b.id !== id))
        }
        onNavigate={handleNavigateBookmark}
      />
    </div>
  );
}
