import { LessonCard } from '../types';

export const ASPNET_PLAYLIST_URL =
  'https://www.youtube.com/playlist?list=PL4bHiuqpTqHj-xFAj76ZEdaKSdhxIvjzb';

export const aspnetLessons: LessonCard[] = [
  {
    id: 'asp-intro-foundations',
    pillar: 'aspnet',
    badge: 'مدخل نظري • Lecture 0',
    title: 'مقدمة تطبيقات الويب و ASP.NET (RIA, IIS & CLR)',
    subtitle: 'Web Applications vs Desktop, Static vs Dynamic, HTTP, IIS & ISAPI Filter',
    summary:
      'لماذا تحولت المؤسسات من تطبيقات سطح المكتب (`Desktop Applications`) إلى تطبيقات الويب (`Web Applications`)؟ لأن تطبيقات سطح المكتب تتطلب تثبيتاً وصيانة على كل جهاز وفي كل فرع، بينما تطبيق الويب يكون مركزياً على خادم (`Server`) واحد.',
    keyPoints: [
      'مفهوم `RIA` (`Rich Internet Applications`) والسحابة (`Cloud Computing`): تشغيل البرامج والموارد على السيرفر بدون تثبيت محلي على جهاز المستخدم (مثل `Office Apps` و`SharePoint` و`Chrome OS`).',
      'أشهر مزوّدي تقنيات الويب: `Microsoft` (`ASP.NET` — مغلق المصدر وبترخيص لكن بدعم قوي وتطوير سريع)، `Zend` (`PHP` — مفتوح المصدر ومجاني)، `Oracle/Java` (`JSP`, `JSF`, `Servlets`). الأمان يعتمد أولاً على **خبرة المبرمج** وليس التقنية وحدها.',
      'تطور `ASP` (`Active Server Page`): الجيل القديم `ASP Classic` بامتداد `.asp` ← الجيل الحديث `ASP.NET` بامتداد `.aspx` فوق `.NET Framework`.',
      'المواقع الثابتة (`Static Websites` بامتداد `.html`/`.htm`) للعرض فقط دون تفاعل، أما المواقع الديناميكية (`Dynamic Websites`) فتتيح تفاعل المستخدم وتعديل البيانات.',
      'آلية تنفيذ صفحة `.aspx`: المتصفح لا يفهم إلا `HTML`/`CSS`/`JavaScript`. عند طلب صفحة `.aspx` عبر بروتوكول `HTTP`، يستقبلها منسّق الطلبات `IIS` (`Internet Information Services`)، ويقوم مكون `ISAPI Filter` بالتواصل مع `CLR` (`Common Language Runtime`) لتنفيذ كود السيرفر وتحويله إلى **`HTML` نقي** يُرسل للمتصفح.'
    ],
    table: {
      headers: ['المكون / المصطلح', 'الوظيفة داخل دورة حياة ASP.NET'],
      rows: [
        ['`HTTP`', 'بروتوكول نقل الطلبات (`Request`) والردود (`Response`) بين المتصفح والسيرفر'],
        ['`IIS`', 'خادم الويب المنسّق الذي يستقبل الطلبات ويحدد التطبيق المسؤول ويرسل الرد'],
        ['`ISAPI Filter`', 'مكون داخل `IIS` يمرر صفحات `.aspx` إلى بيئة `.NET` للتنفيذ'],
        ['`CLR`', 'المحرك الذي ينفذ كود `C#` / `ASP.NET` على السيرفر ويولّد مخرجات `HTML` فقط']
      ]
    },
    hasLocalSummary: true,
    materialFile: {
      name: 'lec0-intro-aspnet.pdf',
      label: 'ملف المحاضرة التمهيدية — Introduction to ASP.NET (PDF)',
      url: './asp-files/lec0-intro-aspnet.pdf'
    },
    examTip:
      'سؤال كلاسيكي في الامتحان: كيف يعرض المتصفح صفحة `.aspx` رغم أنه لا يفهم `C#`؟ الإجابة: يقوم `IIS` عبر `ISAPI Filter` و`CLR` بتنفيذها على السيرفر وتحويلها إلى `HTML` خالص قبل إرسالها للمتصفح.'
  },
  {
    id: 'asp-vid-01',
    pillar: 'aspnet',
    badge: 'Video 01',
    videoNumber: 1,
    videoId: 'oRlPpWhqdXI',
    videoTitle: 'Create first project as a Web Forms ASP.NET Framework',
    videoUrl: 'https://www.youtube.com/watch?v=oRlPpWhqdXI&list=PL4bHiuqpTqHj-xFAj76ZEdaKSdhxIvjzb&index=1',
    hasLocalSummary: true,
    materialFile: {
      name: 'vid1-first-project.pdf',
      label: 'ملف الفيديو 01 — Creating First Web Forms Project (PDF)',
      url: './asp-files/vid1-first-project.pdf'
    },
    title: 'إنشاء أول مشروع Web Forms ومفاهيم Web Location و Code-Behind',
    subtitle: 'File System vs HTTP vs FTP, IP/Port/DNS, Spaghetti Code vs Code-Behind',
    summary:
      'يشرح الفيديو خطوات إنشاء أول مشروع `ASP.NET Empty Website` في `Visual Studio`، والفرق بين مواقع الاستضافة الثلاثة (`File System`, `HTTP`, `FTP`)، وبنية ملفات الـ `Web Form`.',
    keyPoints: [
      'يمكن كتابة صفحات داخل نفس الموقع بلغات مختلفة (`C#` في صفحة و`VB.NET` في صفحة أخرى) لأن الناتج النهائي كله يتحول إلى `HTML`.',
      'خيارات `Web Location` الثلاثة: `HTTP` (يتطلب تثبيت وتهيئة `IIS` ومنفذه الافتراضي `Port 80`)، `File System` (ينشئ سيرفر محلي للتجربة على عنوان `127.0.0.1` ومنفذ عشوائي ثابت لكل مشروع بدون الحاجة لـ `IIS`)، و`FTP` (`File Transfer Protocol` لنقل الملفات فقط بدون تشغيلها).',
      'السيرفرات تتعامل بالأرقام (`IP Address`) وليس الأسماء؛ ويقوم `DNS` بترجمة اسم الموقع إلى `IP Address`. العنوان المحلي الافتراضي للجهاز هو `127.0.0.1`.',
      'مقارنة `Spaghetti Code` (خلط `C#` مع `HTML` في ملف واحد وصعوبة صيانته) مقابل **`Code-Behind`**: فصل التصميم في `Default.aspx` (يحتوي `HTML`, `CSS`, `JS`, ووسوم `ASP`) وفصل المنطق البرمجي في `Default.aspx.cs` (كود `C#`).',
      'كل صفحة `Web Form` يجب أن تحتوي على `<form id="form1" runat="server">...</form>` كحاوية لعمل عناصر `ASP.NET` بشكل صحيح.'
    ],
    codeExample: {
      lang: 'html',
      title: 'مثال وسم ASP.NET داخل Form يعمل على السيرفر',
      code: `<form id="form1" runat="server">
  <asp:Button ID="btnSubmit" runat="server" Text="Click Me" Width="150" Height="40" />
</form>`
    }
  },
  {
    id: 'asp-vid-02',
    pillar: 'aspnet',
    badge: 'Video 02',
    videoNumber: 2,
    videoId: 'wfvcwrEi6A8',
    videoTitle: 'ASP.NET WEB FORMS (Post Back)',
    videoUrl: 'https://www.youtube.com/watch?v=wfvcwrEi6A8&list=PL4bHiuqpTqHj-xFAj76ZEdaKSdhxIvjzb&index=2',
    hasLocalSummary: true,
    materialFile: {
      name: 'vid2-postback.pdf',
      label: 'ملف الفيديو 02 — PostBack Concept in Web Forms (PDF)',
      url: './asp-files/vid2-postback.pdf'
    },
    title: 'مفهوم PostBack وحدث Page_Load وخاصية IsPostBack',
    subtitle: 'Request + Response Cycle, Drag & Drop Toolbox & IsPostBack',
    summary:
      'مفهوم **`PostBack`** هو حجر الأساس في `ASP.NET Web Forms`: يعني إرسال طلب (`Request` = `Post`) من العميل للسيرفر وعودة رد (`Response` = `Back`)، أي `PostBack = Request + Response`.',
    keyPoints: [
      'على غرار `Windows Forms`، يمكن سحب العناصر (`Drag & Drop`) من `Toolbox` مثل `Button`, `Label`, `TextBox` وتعديل خصائصها (`ID`, `Text`) من نافذة `Properties`.',
      'حدث `Page_Load` داخل ملف `.aspx.cs` يعمل **في كل مرة** يتم فيها تحميل أو إعادة تحميل الصفحة (يشبه `Form_Load` في `WinForms`).',
      'عند فتح الصفحة لأول مرة لا يوجد `PostBack`؛ لكن عند ضغط المستخدم على زر (`Button`) أو تفاعل يرسل الصفحة للسيرفر يحدث `PostBack` تلقائياً.',
      'خاصية **`IsPostBack`** تعيد `false` عند أول تحميل للصفحة، وتعيد `true` إذا تم تحميل الصفحة نتيجة `PostBack` (مفيدة لمنع إعادة تهيئة البيانات في كل ضغطة زر).'
    ],
    codeExample: {
      lang: 'csharp',
      title: 'اختبار IsPostBack داخل Page_Load في ملف .aspx.cs',
      code: `protected void Page_Load(object sender, EventArgs e)
{
    if (!IsPostBack)
    {
        // يُنفذ مرة واحدة فقط عند أول فتح للصفحة
        lblStatus.Text = "First Time Page Load";
    }
    else
    {
        // يُنفذ عند كل PostBack (مثل الضغط على زر)
        lblStatus.Text = "Welcome Back (PostBack Occurred)";
    }
}`
    },
    examTip:
      'تذكّر المعادلة الذهبية: `PostBack = Request (Post) + Response (Back)`، واستخدم `if (!IsPostBack)` للتهيئة التي يجب ألا تتكرر مع كل ضغطة زر.'
  },
  {
    id: 'asp-vid-03',
    pillar: 'aspnet',
    badge: 'Video 03',
    videoNumber: 3,
    videoId: 'ZIoOVXWNsPs',
    videoTitle: 'ASP.NET web forms Controls position',
    videoUrl: 'https://www.youtube.com/watch?v=ZIoOVXWNsPs&list=PL4bHiuqpTqHj-xFAj76ZEdaKSdhxIvjzb&index=3',
    title: 'التحكم في مواضع العناصر وترتيبها (Controls Positioning)',
    subtitle: 'Flow Layout vs Positioning & Organizing Controls with Tables/CSS',
    summary:
      'على عكس `Windows Forms` حيث تضع العنصر في أي إحداثيات `(X, Y)` بحرية، تعتمد صفحات الويب في `ASP.NET Web Forms` على تدفق مستند `HTML` (`Flow Layout`) مما يتطلب تنظيم العناصر باستخدام جداول `HTML` أو حاويات `<div>` و`CSS`.',
    keyPoints: [
      'بشكل افتراضي، تتراص أدوات `ASP.NET` في الصفحة بترتيب التدفق الطبيعي (`Flow Layout`) من الأعلى للأسفل ومن اليسار لليمين.',
      'تفعيل السحب الحر (`Absolute Positioning` عبر `position: absolute`) في `Visual Studio` قد يسبب تداخل العناصر وتشوه التصميم عند تغيير حجم الشاشة أو المتصفح.',
      'الطريقة العملية والأكثر استقراراً لتنظيم النماذج في `Web Forms` هي وضع `Label` و`TextBox` وأدوات التحقق داخل خلايا جدول `<table>` أو حاويات `<div>` منسقة بـ `CSS`.',
      'يمكن تبديل وضع التصميم بين `Design` و`Split` و`Source` في `Visual Studio` لضبط موضع كل أداة بدقة.'
    ],
    note: 'هذا الفيديو عملي بالكامل داخل `Visual Studio` ولا يوجد له ملف `PDF` منفصل؛ يُنصح بمشاهدته مباشرة عبر زر اليوتيوب أدناه.'
  },
  {
    id: 'asp-vid-04',
    pillar: 'aspnet',
    badge: 'Video 04',
    videoNumber: 4,
    videoId: 'IctPtcnpjyE',
    videoTitle: 'ContentPlaceHolder',
    videoUrl: 'https://www.youtube.com/watch?v=IctPtcnpjyE&list=PL4bHiuqpTqHj-xFAj76ZEdaKSdhxIvjzb&index=4',
    hasLocalSummary: true,
    materialFile: {
      name: 'vid4-master-page.pdf',
      label: 'ملف الفيديو 04 — Site Branding & Master Page (PDF)',
      url: './asp-files/vid4-master-page.pdf'
    },
    title: 'توحيد تصميم الموقع: Master Page و ContentPlaceHolder',
    subtitle: 'Site Branding, SRS & Draft, .master Directive & ContentPlaceHolder',
    summary:
      'يشرح الفرق بين دور المصمم (`Web Designer` يجهز `HTML/CSS/Images` بعد استلام ملف `SRS` واعتماد الـ `Draft`) ودور المبرمج (`Web Developer`)، وكيف تحل **`Master Page`** مشكلة تكرار الهيدر والفوتر والقائمة في كل صفحات الموقع.',
    keyPoints: [
      'ملف **`SRS`** (`Software Requirements Specification`) يوثق كل متطلبات الموقع للمصمم، ثم يقدم المصمم مسودة (`Draft`) لتأكيد الفهم قبل التصميم النهائي.',
      'صفحة **`Master Page`** امتدادها `.master` (ومعها `.master.cs`) وتعمل كقالب أب (`Parent Layout`) يضم الأجزاء الثابتة (`Header`, `Footer`, `Menu`) فترثها كل الصفحات؛ وأي تعديل فيها ينعكس فوراً على الموقع بالكامل.',
      'الأداة **`ContentPlaceHolder`** تحدد المنطقة المتغيرة داخل الـ `Master Page` التي يُسمح للصفحات الأبناء (`Web Forms`) بكتابة محتواها الخاص بداخلها فقط.',
      'توجيه الصفحة `@Master`: يتضمن `Language="C#"`، و`AutoEventWireup="true"` (ربط الأحداث تلقائياً مثل `Page_Load`)، و`CodeBehind`، و`Inherits` (ربط التصميم بكلاس `C#`).',
      'عند إنشاء `Web Form` جديدة مع تفعيل `Select Master Page`، لا تحتوي الصفحة على وسوم `<html>` أو `<form>` لأنها ترثها وتكتب فقط داخل `<asp:Content>`.'
    ],
    codeExample: {
      lang: 'html',
      title: 'توجيه Master Page ووضع ContentPlaceHolder',
      code: `<%@ Master Language="C#" AutoEventWireup="true"
    CodeBehind="Site1.master.cs" Inherits="MyApp.Site1" %>

<form id="form1" runat="server">
  <header>Shared Site Header &amp; Navigation</header>

  <main>
    <asp:ContentPlaceHolder ID="MainContent" runat="server" />
  </main>

  <footer>Shared Site Footer</footer>
</form>`
    }
  },
  {
    id: 'asp-vid-05',
    pillar: 'aspnet',
    badge: 'Video 05',
    videoNumber: 5,
    videoId: '98HQn0He1B8',
    videoTitle: 'Adding master page to Web form that not contain a Master page',
    videoUrl: 'https://www.youtube.com/watch?v=98HQn0He1B8&list=PL4bHiuqpTqHj-xFAj76ZEdaKSdhxIvjzb&index=5',
    title: 'ربط صفحة Web Form موجودة مسبقاً بـ Master Page',
    subtitle: 'Attaching a Master Page to an Existing Standalone Web Form',
    summary:
      'ماذا لو أنشأت صفحة `Web Form` عادية بدون `Master Page` ثم أردت لاحقاً جعلها ترث من `Master Page`؟ يشرح الفيديو الخطوات الدقيقة لتحويلها بدون أخطاء.',
    keyPoints: [
      'أولاً: نضيف الخاصية `MasterPageFile="~/Site1.Master"` داخل توجيه `@Page` في أعلى ملف `.aspx`.',
      'ثانياً: نحذف الهيكل الكامل المكرر (`<!DOCTYPE>`, `<html>`, `<head>`, `<body>`, `<form runat="server">`) لأن كل ذلك موجود بالفعل في الـ `Master Page`.',
      'ثالثاً: نضع محتوى الصفحة الفعلي داخل وسم `<asp:Content ID="Content1" ContentPlaceHolderID="MainContent" runat="server">...</asp:Content>` بحيث يطابق `ContentPlaceHolderID` اسم الـ `ContentPlaceHolder` في الـ `Master Page`.',
      'أي محتوى يُكتب خارج `<asp:Content>` في صفحة محتوى (`Content Page`) يسبب خطأ ترجمة فوري في `ASP.NET`.'
    ],
    codeExample: {
      lang: 'html',
      title: 'تحويل صفحة Web Form عادية لترث من Master Page',
      code: `<%@ Page Language="C#" MasterPageFile="~/Site1.Master"
    AutoEventWireup="true" CodeBehind="About.aspx.cs" Inherits="MyApp.About" %>

<asp:Content ID="Content1" ContentPlaceHolderID="MainContent" runat="server">
  <h2>About Us</h2>
  <p>This content is injected inside the Master Page!</p>
</asp:Content>`
    },
    note: 'هذا الفيديو تطبيقي بدون `PDF` منفصل؛ تأكد من مطابقة قيمة `ContentPlaceHolderID` بدقة مع المعرّف داخل `.master`.'
  },
  {
    id: 'asp-vid-06',
    pillar: 'aspnet',
    badge: 'Video 06',
    videoNumber: 6,
    videoId: 'RnSZLv8m2L4',
    videoTitle: 'Nested Master page',
    videoUrl: 'https://www.youtube.com/watch?v=RnSZLv8m2L4&list=PL4bHiuqpTqHj-xFAj76ZEdaKSdhxIvjzb&index=6',
    hasLocalSummary: true,
    materialFile: {
      name: 'vid6-nested-master-page.pdf',
      label: 'ملف الفيديو 06 — Nested Master Page (PDF)',
      url: './asp-files/vid6-nested-master-page.pdf'
    },
    title: 'صفحات الماستر المتداخلة (Nested Master Pages)',
    subtitle: 'Multi-Level Layout Inheritance Hierarchy',
    summary:
      'مفهوم **`Nested Master Page`** يعني أن ترث `Master Page` فرعية من `Master Page` رئيسية، ثم ترث صفحات `Web Forms` من الماستر الفرعية — لإدارة التصميم على مستويين (عام للموقع وخاص بكل قسم).',
    keyPoints: [
      'المثال الشهير من الشرح: موقع أخبار كرة قدم يضم 5 دوريات (إنجليزي، ألماني، إسباني، إيطالي، برتغالي). كل الموقع يشترك في هيدر وفوتر وقائمة رئيسية (`Main Master Page`).',
      'داخل كل دوري توجد عناصر ثابتة تخص ذلك الدوري فقط (مثل جدول الترتيب أو الفريق المتصدر)، فننشئ `Child Master Page` لكل دوري ترث من `Main Master Page`.',
      'كل `Child Master Page` تملأ `ContentPlaceHolder` الخاص بالماستر الرئيسي وتُعرّف `ContentPlaceHolder` جديداً لصفحات الدوري التابعة لها.',
      'سلسلة الوراثة: **`Main Master Page` (التصميم العام)** ← **`Nested Master Page` (تصميم القسم)** ← **`Web Form` (محتوى الصفحة)**.'
    ],
    examTip:
      'في الامتحان قد يُطلب رسم أو شرح سلسلة الوراثة في `Nested Master Page`: تذكّر دائماً المستويات الثلاثة وكيف يمرر كل مستوى منطقة التعديل عبر `ContentPlaceHolder`.'
  },
  {
    id: 'asp-vid-07',
    pillar: 'aspnet',
    badge: 'Video 07',
    videoNumber: 7,
    videoId: 'qYkSfvtNZPE',
    videoTitle: 'Convert Design into ASP.NET Webforms',
    videoUrl: 'https://www.youtube.com/watch?v=qYkSfvtNZPE&list=PL4bHiuqpTqHj-xFAj76ZEdaKSdhxIvjzb&index=7',
    title: 'تحويل تصميم HTML/CSS جاهز إلى ASP.NET Master Page',
    subtitle: 'Integrating External HTML Templates & Assets into Web Forms',
    summary:
      'يشرح الخطوات العملية لتحويل قالب `HTML`/`CSS`/صور جاهز مستلم من مصمم إلى `Master Page` فعّالة داخل مشروع `ASP.NET Web Forms`.',
    keyPoints: [
      'نسخ مجلدات التصميم (`css`, `images`, `js`, `fonts`) إلى داخل مشروع `ASP.NET` في `Visual Studio`.',
      'نسخ كود صفحة التصميم `index.html` إلى ملف `Site.master` مع الإبقاء على توجيه `@Master` في السطر الأول ووجود `<form id="form1" runat="server">`.',
      'استبدال الجزء المتغير (محتوى وسط الصفحة) بأداة `<asp:ContentPlaceHolder ID="MainContent" runat="server" />` مع إبقاء الهيدر والقائمة والفوتر ثابتين.',
      'ضبط روابط ملفات `CSS` والصور باستخدام المسار النسبي للجذر (`~/css/style.css` أو `ResolveUrl`) لضمان عملها من أي مجلد فرعي في المشروع.'
    ],
    note: 'فيديو تطبيقي مهم جداً للمشروع العملي (لا يوجد له `PDF` منفصل)؛ شاهده لترى دمج القالب خطوة بخطوة.'
  },
  {
    id: 'asp-vid-08',
    pillar: 'aspnet',
    badge: 'Video 08',
    videoNumber: 8,
    videoId: 'R0gNAIndOpg',
    videoTitle: 'ASP.NET Web froms Controlers | build html table with c# code',
    videoUrl: 'https://www.youtube.com/watch?v=R0gNAIndOpg&list=PL4bHiuqpTqHj-xFAj76ZEdaKSdhxIvjzb&index=8',
    hasLocalSummary: true,
    materialFile: {
      name: 'vid8-html-controls-table.pdf',
      label: 'ملف الفيديو 08 — ASP.NET HtmlControls & HtmlTable (PDF)',
      url: './asp-files/vid8-html-controls-table.pdf'
    },
    title: 'أدوات ASP.NET وبناء جدول HTML ديناميكياً بكود C#',
    subtitle: 'Client vs Server Controls & System.Web.UI.HtmlControls (HtmlTable)',
    summary:
      'تنقسم الأدوات في `ASP.NET` إلى أدوات عميل (`Client-Side HTML Controls`) وأدوات خادم (`Server-Side Controls`: وتشمل `Web Controls` و`HTML Server Controls`). نتعلم هنا بناء جدول `HTML` كامل من الصفر باستخدام كود `C#` في `Page_Load`.',
    keyPoints: [
      'مكتبة أدوات `HTML` على الخادم هي **`using System.Web.UI.HtmlControls;`** وتضم كلاسات تقابل كل وسم `HTML`: مثل `HtmlTable` (`<table>`)، `HtmlTableRow` (`<tr>`)، `HtmlTableCell` (`<td>`/`<th>`)، `HtmlAnchor` (`<a>`)، `HtmlImage` (`<img>`)، `HtmlGenericControl` (`<div>`, `<span>`, `<body>`).',
      'خصائص `HtmlTable` المهمة: `CellPadding` (المسافة داخل الخلية)، `CellSpacing` (المسافة بين الخلايا)، `Border` (سماكة الإطار)، `BorderColor` (لون الإطار)، `BgColor` (لون الخلفية).',
      'بناء الجدول يتم بحلقتين متداخلتين (`Nested Loops`): حلقة للصفوف (`HtmlTableRow`) وبداخلها حلقة للأعمدة (`HtmlTableCell`) مع تعيين محتوى الخلية بـ `InnerHtml`.',
      '**أهم سطرين في الامتحان**: `hrow.Controls.Add(hCell);` ← `htable.Controls.Add(hrow);` ← وأخيراً **`this.Controls.Add(htable);`** لإضافة الجدول للصفحة كي يُعرض في المتصفح.'
    ],
    codeExample: {
      lang: 'csharp',
      title: 'كود C# كامل لبناء جدول 5×4 في Page_Load (متوقع في الامتحان)',
      code: `using System.Web.UI.HtmlControls;

protected void Page_Load(object sender, EventArgs e)
{
    HtmlTable htable = new HtmlTable();
    htable.Border = 2;
    htable.BorderColor = "Red";
    htable.CellPadding = 8;
    htable.CellSpacing = 4;

    for (int row = 0; row < 5; row++)
    {
        HtmlTableRow hrow = new HtmlTableRow();
        if (row % 2 == 0)
            hrow.BgColor = "Green";

        for (int col = 0; col < 4; col++)
        {
            HtmlTableCell hCell = new HtmlTableCell();
            hCell.InnerHtml = "<b>Cell " + row + "," + col + "</b>";
            hrow.Controls.Add(hCell);
        }
        htable.Controls.Add(hrow);
    }
    this.Controls.Add(htable);
}`
    },
    examTip:
      'سؤال امتحاني متوقع بقوة: "اكتب كود `C#` لإنشاء جدول `HTML` باستخدام `System.Web.UI.HtmlControls`". لا تنسَ أبداً `using System.Web.UI.HtmlControls;` والسطر الأخير `this.Controls.Add(htable);`!'
  },
  {
    id: 'asp-vid-09',
    pillar: 'aspnet',
    badge: 'Video 09',
    videoNumber: 9,
    videoId: 'DLBdZUNu0B0',
    videoTitle: 'Validation Controls in ASP .NET Web forms',
    videoUrl: 'https://www.youtube.com/watch?v=DLBdZUNu0B0&list=PL4bHiuqpTqHj-xFAj76ZEdaKSdhxIvjzb&index=9',
    hasLocalSummary: true,
    materialFile: {
      name: 'vid9-validation-controls.pdf',
      label: 'ملف الفيديو 09 — ASP.NET Validation Controls (PDF)',
      url: './asp-files/vid9-validation-controls.pdf'
    },
    title: 'أدوات التحقق من البيانات الستة (Validation Controls & ValidationGroup)',
    subtitle: 'The 6 Built-in Validators, Core Properties & Validation Groups',
    summary:
      'لحماية قاعدة البيانات من الإدخالات الخاطئة، توفر `ASP.NET` **6 أدوات تحقق مدمجة** تعمل على مرحلتين: التأكد من وجود بيانات مطلوبة، ثم التأكد من صحة صيغتها ونطاقها.',
    keyPoints: [
      'الخصائص المشتركة لكل أدوات التحقق: `ControlToValidate` (معرّف الحقل المراد فحصه)، `Text` (النص الظاهر بجانب الحقل)، `ErrorMessage` (رسالة الخطأ الكاملة التي تظهر في `ValidationSummary`).',
      'لماذا لا يُرسل النموذج للسيرفر عند وجود خطأ؟ لأن أدوات التحقق تولّد كود `JavaScript` يعمل على جهاز العميل (`Client-Side`) أولاً فيمنع الإرسال ويوفر ضغط السيرفر.',
      'خصائص إضافية مهمة: `CompareValidator` يحتاج `ControlToCompare`؛ `RangeValidator` يحتاج `MinimumValue` و`MaximumValue` و`Type` (`Integer`, `Double`, `Date`, `String`)؛ `RegularExpressionValidator` يحتاج `ValidationExpression`.',
      '**مشكلة تعدد الأزرار وحلها بـ `ValidationGroup`**: افتراضياً أي زر في الصفحة يُفعّل كل أدوات التحقق في الصفحة. الحل هو إعطاء كل مجموعة (الحقول + أدوات التحقق + الزر الخاص بها) نفس قيمة خاصية `ValidationGroup`.'
    ],
    table: {
      headers: ['أداة التحقق (Validator)', 'الوظيفة والاستخدام'],
      rows: [
        ['`RequiredFieldValidator`', 'يجعل الحقل إجبارياً ولا يسمح بتركه فارغاً'],
        ['`RangeValidator`', 'يتحقق أن القيمة تقع بين حد أدنى وحد أقصى (أرقام، تواريخ، نصوص)'],
        ['`CompareValidator`', 'يقارن بين حقلين مثل `Password` و`Confirm Password`'],
        ['`RegularExpressionValidator`', 'يتحقق من مطابقة نمط محدد مثل البريد الإلكتروني أو رقم الهاتف'],
        ['`CustomValidator`', 'يتيح كتابة شرط تحقق مخصص غير متوفر في الأدوات الخمس السابقة'],
        ['`ValidationSummary`', 'يعرض ملخصاً مجمعاً لكل أخطاء النموذج في مكان واحد']
      ]
    },
    examTip:
      'سؤال متكرر: لديك زران في نفس الصفحة (`btnName` و`btnGrade`) وعند الضغط على الأول يظهر خطأ حقل الثاني — ما السبب والحل؟ الحل: استخدام خاصية `ValidationGroup` لعزل كل مجموعة.'
  },
  {
    id: 'asp-vid-10',
    pillar: 'aspnet',
    badge: 'Video 10',
    videoNumber: 10,
    videoId: 'z3m0-xLHEjE',
    videoTitle: 'ASP.NET Web forms Custom Validation with server Side and client Side',
    videoUrl: 'https://www.youtube.com/watch?v=z3m0-xLHEjE&list=PL4bHiuqpTqHj-xFAj76ZEdaKSdhxIvjzb&index=10',
    hasLocalSummary: true,
    materialFile: {
      name: 'vid10-custom-validator.pdf',
      label: 'ملف الفيديو 10 — CustomValidator Client & Server Side (PDF)',
      url: './asp-files/vid10-custom-validator.pdf'
    },
    title: 'التحقق المخصص (CustomValidator): الجمع بين Client-Side و Server-Side',
    subtitle: 'ClientValidationFunction (JS) + ServerValidate Event (C#)',
    summary:
      'عندما تحتاج شرط تحقق خاص مثل "هل الرقم يقبل القسمة على 5؟" لا تكفي الأدوات الجاهزة، فنستخدم **`CustomValidator`**. والأفضل دائماً الجمع بين التحقق على العميل (للسرعة) وعلى الخادم (للأمان).',
    keyPoints: [
      '**مشكلة الاعتماد على `JavaScript` فقط**: إذا قام المستخدم بتعطيل `JavaScript` في المتصفح، يتوقف التحقق على العميل تماماً وقد تصل بيانات خاطئة لقاعدة البيانات.',
      '**مشكلة الاعتماد على السيرفر فقط**: يتطلب `PostBack` في كل محاولة مما يبطئ الاستجابة ويزيد الضغط على الخادم.',
      '**الحل المثالي (Best Practice)**: تطبيق الاثنين معاً — `ClientValidationFunction` (دالة `JavaScript` داخل `<script>` في `.aspx`) للتحقق الفوري بدون `PostBack`، وحدث `ServerValidate` (دالة `C#` في `.aspx.cs`) كحماية مضمونة إذا تم تعطيل `JavaScript`.',
      'في كلتا الدالتين نقرأ قيمة الإدخال عبر `args.Value` ونحدد نتيجة التحقق عبر `args.IsValid = true;` أو `false;`.'
    ],
    codeExample: {
      lang: 'csharp',
      title: 'التحقق على الخادم (ServerValidate في .aspx.cs)',
      code: `protected void CustomValidator1_ServerValidate(object source, ServerValidateEventArgs args)
{
    int num;
    if (int.TryParse(args.Value, out num) && num % 5 == 0)
        args.IsValid = true;
    else
        args.IsValid = false;
}`
    },
    extraCode: {
      lang: 'html',
      title: 'التحقق على العميل (ClientValidationFunction في .aspx)',
      code: `<script>
function checkDivBy5(source, args) {
  var val = parseInt(args.Value, 10);
  args.IsValid = (!isNaN(val) && val % 5 === 0);
}
</script>

<asp:CustomValidator ID="CustomValidator1" runat="server"
  ControlToValidate="txtNumber"
  ErrorMessage="Number must be divisible by 5"
  ClientValidationFunction="checkDivBy5"
  OnServerValidate="CustomValidator1_ServerValidate" />`
    }
  }
];
