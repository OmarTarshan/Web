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
      'ليه الشركات سابت برامج سطح المكتب (Desktop) واتجهت لتطبيقات الويب؟ لأن برنامج الـ Desktop محتاج يتثبت ويتحدث على كل جهاز لوحده، أما تطبيق الويب فبيكون متثبت مرة واحدة على سيرفر والكل بيفتحه من المتصفح.',
    keyPoints: [
      'فكرة RIA وCloud Computing ببساطة إن البرامج والملفات شغالة على السيرفر وتفتحها بالإنترنت من غير ما تثبت حاجة على جهازك (زي Office Apps وSharePoint).',
      'أشهر تقنيات الويب: ASP.NET من Microsoft (تطوير سريع ودعم قوي)، وPHP من Zend (مفتوحة المصدر ومجانية)، وJSP/Servlets من Java. والأمان بيعتمد في الأساس على شطارة المبرمج مش اللغة لوحدها.',
      'تطور التقنية: الجيل القديم كان ASP Classic بامتداد `.asp`، والجيل الحديث هو ASP.NET بامتداد `.aspx` فوق .NET Framework.',
      'الموقع الثابت (Static Website بامتداد `.html`) للعرض بس ومفيش فيه تفاعل، أما الموقع الديناميكي (Dynamic Website) فبيتفاعل مع المستخدم ويسجل ويعدل بيانات.',
      'إزاي المتصفح بيعرض صفحة `.aspx` مع إنه ما بيفهمش C#؟ لما تطلب الصفحة بـ HTTP، خادم الويب IIS بيستقبل الطلب، وISAPI Filter بيسلّمها لـ CLR عشان ينفذ كود C# على السيرفر ويحوّل الناتج لـ **HTML صافي** يبعته للمتصفح.'
    ],
    table: {
      headers: ['المكوّن / المصطلح', 'دوره ببساطة في ASP.NET'],
      rows: [
        ['HTTP', 'اللغة اللي المتصفح والسيرفر بيتبادلوا بيها الطلب (Request) والرد (Response)'],
        ['IIS', 'خادم الويب اللي بيستقبل الطلبات من المستخدمين ويوجهها للتطبيق الصح'],
        ['ISAPI Filter', 'الوسيط جوه IIS اللي بياخد ملفات `.aspx` ويمررها لبيئة .NET'],
        ['CLR', 'المحرك اللي بيشغّل كود C# على السيرفر ويطلع للمتصفح HTML بس']
      ]
    },
    hasLocalSummary: true,
    materialFile: {
      name: 'lec0-intro-aspnet.pdf',
      label: 'ملف المحاضرة التمهيدية — Introduction to ASP.NET (PDF)',
      url: './asp-files/lec0-intro-aspnet.pdf'
    },
    examTip:
      'سؤال كلاسيكي في الامتحان: إزاي المتصفح بيعرض صفحة `.aspx` وهو مش بيفهم C#؟ الإجابة: IIS مع ISAPI Filter وCLR بينفذوها على السيرفر ويبعتوا للمتصفح HTML نقي.'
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
      'في الفيديو ده بنعمل أول مشروع ASP.NET Empty Website جوه Visual Studio، وبنفهم الفرق بين طرق حفظ المشروع (File System وHTTP وFTP)، وإزاي ASP.NET بتفصل التصميم عن كود C#.',
    keyPoints: [
      'ينفع في نفس الموقع تكتب صفحة بـ C# وصفحة تانية بـ VB.NET، لأن في الآخر كله بيتحول لـ HTML قدام المتصفح.',
      'أماكن حفظ المشروع (Web Location): `File System` بيعملك سيرفر محلي للتجربة على `127.0.0.1` بـ Port عشوائي من غير وجع دماغ، و`HTTP` بيحتاج IIS على `Port 80`، أما `FTP` فلنقل الملفات بس.',
      'الإنترنت بيتعامل بالأرقام (IP Address) مش بالأسماء، والـ DNS هو اللي بيترجم اسم الموقع لـ IP (وعنوان جهازك المحلي دايماً `127.0.0.1`).',
      'زمان كان في Spaghetti Code (كود C# ملخبط مع HTML في ملف واحد)، لكن ASP.NET بتشتغل بـ **Code-Behind**: التصميم في `Default.aspx` وكود C# منفصل ونضيف في `Default.aspx.cs`.',
      'أي صفحة Web Form لازم يكون فيها `<form id="form1" runat="server">` عشان أدوات ASP.NET تشتغل وتقدر تتكلم مع السيرفر.'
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
      'أهم فكرة في Web Forms هي **PostBack**: ببساطة لما المستخدم يضغط على زرار، الصفحة بتبعت طلب للسيرفر (Post) والسيرفر يرد عليها تاني (Back). يعني `PostBack = Request + Response`.',
    keyPoints: [
      'زي Windows Forms بالضبط، بتسحب الأدوات (Drag & Drop) من Toolbox زي Button وLabel وTextBox وتعدل خصائصها من نافذة Properties.',
      'حدث `Page_Load` في ملف `.aspx.cs` بيتنفذ **كل مرة** الصفحة تفتح أو تتحدث (زي `Form_Load` في WinForms).',
      'أول مرة تفتح فيها الصفحة مفيش PostBack، لكن أول ما تضغط على زرار يبعت الصفحة للسيرفر بيحصل PostBack.',
      'خاصية **`IsPostBack`** بتقولك هل الصفحة فتحت لأول مرة (`false`) ولا راجعة من ضغطة زرار (`true`) — عشان ما نعيدش تحميل البيانات الأولية كل مرة المستخدم يضغط فيها زرار.'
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
      'احفظ المعادلة دي: `PostBack = Request (Post) + Response (Back)`، وبنستخدم `if (!IsPostBack)` عشان كود التهيئة يشتغل مرة واحدة بس أول ما الصفحة تفتح.'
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
      'على عكس Windows Forms اللي بتحط فيها الزرار في أي حتة بالماوس، صفحات الويب بترص العناصر ورا بعض بالترتيب (Flow Layout)، عشان كده بنرتبها جوه جدول `<table>` أو `<div>` بـ CSS.',
    keyPoints: [
      'طبيعة الويب (Flow Layout) إن العناصر تترص ورا بعض من فوق لتحت ومن الشمال لليمين.',
      'لو شغّلت السحب الحر (`position: absolute`) العناصر ممكن تدخل في بعض وتبوظ لما حجم الشاشة يتغير.',
      'الحل العملي والآمن لترتيب النماذج (Label جنب TextBox) هو استخدام خلايا جدول `<table>` أو حاويات `<div>` منسقة بـ CSS.',
      'جوه Visual Studio تقدر تبدّل بين Design وSplit وSource عشان تشوف الكود والشكل مع بعض وتضبط أماكن الأدوات بسهولة.'
    ],
    note: 'الفيديو ده عملي بالكامل جوه Visual Studio ومفيش ليه ملف PDF منفصل؛ شغّله من زر عرض الفيديو فوق.'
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
      'بدل ما تكرر الهيدر والقائمة والفوتر في 50 صفحة وتتعب لو عايز تعدّل لينك واحد، بتعمل **Master Page** واحدة فيها الأجزاء الثابتة، وتحط جواها **ContentPlaceHolder** للمكان المتغير اللي كل صفحة بتكتب فيه محتواها.',
    keyPoints: [
      'قبل البرمجة: بنجهز ملف SRS فيه كل متطلبات الموقع، والمصمم (Web Designer) بيعمل مسودة (Draft) وبعد الموافقة بيسلّم ملفات HTML/CSS للمبرمج (Web Developer).',
      'ملف **Master Page** امتداده `.master` وبيشتغل كقالب أب (Parent Layout) فيه الحاجات الثابتة (Header وMenu وFooter)؛ أي تعديل فيه بيتطبق فوراً على كل الصفحات.',
      'أداة **ContentPlaceHolder** هي "الشباك الفاضي" جوه الـ Master Page اللي بنسمح لصفحات الموقع التانية تكتب محتواها المختلف جواه بس.',
      'في سطر `@Master` فوق: `Language="C#"` بيحدد اللغة، و`AutoEventWireup="true"` بيربط الأحداث زي `Page_Load` تلقائياً، و`CodeBehind`/`Inherits` بيربطوا الصفحة بملف الـ C#.',
      'لما تعمل Web Form جديدة وتختار Select Master Page، مش بيكون فيها `<html>` ولا `<form>` لأنها بتاخدهم جاهزين من الـ Master Page وبتكتب بس جوه `<asp:Content>`.'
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
      'لو عملت صفحة Web Form عادية لوحدها، وبعدين قررت تربطها بـ Master Page من غير ما تمسحها وتعملها من الأول — الموضوع 3 خطوات بس وبدون أي أخطاء.',
    keyPoints: [
      'الخطوة 1: في سطر `@Page` فوق، أضف `MasterPageFile="~/Site1.Master"`.',
      'الخطوة 2: امسح الوسوم المكررة (`<!DOCTYPE>`, `<html>`, `<head>`, `<body>`, `<form runat="server">`) لأن الـ Master Page فيها الكلام ده بالفعل.',
      'الخطوة 3: حط محتوى صفحتك جوه `<asp:Content ID="Content1" ContentPlaceHolderID="MainContent" runat="server">...</asp:Content>` واتأكد إن `ContentPlaceHolderID` مطابق بالضبط للاسم الموجود في الـ Master Page.',
      'خلي بالك: أي كلام تكتبه بره `<asp:Content>` في صفحة تابعة لـ Master Page هيطلعلك Error فوراً.'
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
    note: 'فيديو تطبيقي قصير بدون PDF منفصل؛ أهم حاجة تطابق اسم `ContentPlaceHolderID` بدقة.'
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
      'فكرة **Nested Master Page** ببساطة هي "ماستر جوه ماستر": بيكون عندك Master Page رئيسية لتصميم الموقع كله، وجواها Master Page فرعية لكل قسم ليه تصميمه الخاص، والصفحات العادية بتورّث من الماستر الفرعية.',
    keyPoints: [
      'المثال الأشهر: موقع أخبار كورة فيه 5 دوريات (إنجليزي، إسباني، إيطالي...). الموقع كله ليه نفس الهيدر والفوتر (`Main Master Page`).',
      'لكن جوه الدوري الإنجليزي مثلاً عايزين قائمة جانبية بترتيب الدوري الإنجليزي تثبت في كل صفحاته — فبنعمل `Child Master Page` للدوري الإنجليزي بتورّث من الرئيسية.',
      'الماستر الفرعية بتملى `ContentPlaceHolder` بتاع الرئيسية، وبتفتح جواها `ContentPlaceHolder` جديد لصفحات الأخبار والمباريات بتاعة الدوري ده.',
      'احفظ السلسلة بالترتيب: **Main Master Page (الموقع كله)** ← **Nested Master Page (القسم)** ← **Web Form (الصفحة)**.'
    ],
    examTip:
      'في الامتحان لو سألك عن سلسلة الوراثة في Nested Master Page: اذكر المستويات التلاتة بالترتيب ووضّح إن كل مستوى بيمرر مكان المحتوى بـ `ContentPlaceHolder`.'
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
      'لو استلمت قالب HTML/CSS جاهز من مصمم وعايز تشغّله جوه مشروع ASP.NET، بتحوله لـ Master Page في دقائق عشان تبني فوقه كل صفحاتك بنفس التصميم.',
    keyPoints: [
      'انسخ مجلدات التصميم (`css`, `images`, `js`, `fonts`) وحطها جوه مشروعك في Visual Studio.',
      'انسخ كود `index.html` في ملف `Site.master`، وسيب سطر `@Master` فوق وتأكد إن المحتوى جوه `<form id="form1" runat="server">`.',
      'امسح الجزء اللي في النص (المحتوى اللي هيتغير من صفحة للتانية) وحط مكانه `<asp:ContentPlaceHolder ID="MainContent" runat="server" />` وسيب الهيدر والفوتر زي ما هما.',
      'عدّل مسارات الـ CSS والصور عشان تبدأ بـ `~/` (زي `~/css/style.css`) عشان تشتغل صح من أي مجلد جوه المشروع.'
    ],
    note: 'فيديو عملي مهم جداً للمشروع (بدون PDF منفصل)؛ شغّله وشوف خطوات دمج القالب عملياً.'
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
      'بدل ما تكتب جدول HTML بإيدك، تقدر تبنيه بالكامل بكود C# وقت التشغيل (مثلاً عشان تعرض بيانات جاية من قاعدة بيانات) باستخدام مكتبة `HtmlControls` في `Page_Load`.',
    keyPoints: [
      'أول خطوة تكتب فوق: `using System.Web.UI.HtmlControls;` — والمكتبة دي فيها كلاس لكل وسم HTML: `HtmlTable` (`<table>`)، `HtmlTableRow` (`<tr>`)، `HtmlTableCell` (`<td>`)، `HtmlAnchor` (`<a>`)، و`HtmlImage` (`<img>`).',
      'أهم خصائص `HtmlTable`: `Border` (سماكة الحد)، `BorderColor` (لون الحد)، `CellPadding` (مسافة جوه الخلية)، `CellSpacing` (مسافة بين الخلايا)، و`BgColor` (لون الخلفية).',
      'بنبني الجدول بـ 2 `for` loop جوه بعض: اللوب الخارجي بيعمل صف (`HtmlTableRow`)، واللوب الداخلي بيعمل الخلايا (`HtmlTableCell`) ويحط فيها النص بـ `InnerHtml`.',
      '**أهم 3 سطور للربط في الامتحان**: نضيف الخلية للصف (`hrow.Controls.Add(hCell);`) ← نضيف الصف للجدول (`htable.Controls.Add(hrow);`) ← وأخيراً نضيف الجدول للصفحة (**`this.Controls.Add(htable);`**) عشان يظهر في المتصفح!'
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
      'سؤال متوقع جداً في الامتحان: "اكتب كود C# لإنشاء جدول HTML". أوعى تنسى `using System.Web.UI.HtmlControls;` والسطر الأخير `this.Controls.Add(htable);`!'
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
      'عشان تمنع المستخدم يدخل بيانات فاضية أو غلط قبل ما توصل لقاعدة البيانات، ASP.NET بتديك **6 أدوات تحقق جاهزة** تشتغل أوتوماتيك على جهاز المستخدم أولاً بدون ما ترهق السيرفر.',
    keyPoints: [
      'كل أدوات التحقق فيها 3 خصائص أساسية: `ControlToValidate` (اسم الحقل اللي بتفحصه)، `Text` (الرسالة القصيرة جنب الحقل)، و`ErrorMessage` (الرسالة الكاملة اللي بتظهر في `ValidationSummary`).',
      'لما يكون في خطأ الصفحة مش بتتبعت للسيرفر أصلاً، لأن الأداة بتولّد كود JavaScript يفحص البيانات فوراً على جهاز المستخدم (Client-Side) فيوفّر وقت وضغط على السيرفر.',
      'خصائص مميزة لكل أداة: `CompareValidator` بياخد `ControlToCompare`، و`RangeValidator` بياخد `MinimumValue` و`MaximumValue` و`Type`، و`RegularExpressionValidator` بياخد `ValidationExpression`.',
      '**حل مشكلة وجود أكتر من زرار في نفس الصفحة**: افتراضياً أي زرار بيضغط عليه المستخدم بيشغّل كل أدوات التحقق في الصفحة كلها! الحل إنك تدي كل مجموعة (الحقول + أدوات التحقق + الزرار بتاعها) نفس اسم الـ **`ValidationGroup`**.'
    ],
    table: {
      headers: ['أداة التحقق (Validator)', 'بتعمل إيه ببساطة؟'],
      rows: [
        ['RequiredFieldValidator', 'بتمنع إن المستخدم يسيب الحقل فاضي'],
        ['RangeValidator', 'بتتأكد إن القيمة بين حد أدنى وحد أقصى (زي السن من 18 لـ 60)'],
        ['CompareValidator', 'بتقارن حقلين ببعض (زي Password وConfirm Password)'],
        ['RegularExpressionValidator', 'بتفحص شكل النص (زي صيغة الإيميل أو رقم الموبايل)'],
        ['CustomValidator', 'بتخليك تكتب شرط تحقق خاص بيك مش موجود في الباقي'],
        ['ValidationSummary', 'بتجمع كل رسائل الخطأ وتعرضها في صندوق واحد مرتب']
      ]
    },
    examTip:
      'سؤال متكرر: عندك زرارين في نفس الصفحة ولما تضغط على الأول بيظهر خطأ حقل التاني — إيه الحل؟ استخدام خاصية `ValidationGroup` لفصل كل مجموعة لوحدها.'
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
      'لو عايز شرط خاص زي "الرقم لازم يقبل القسمة على 5"، الأدوات الـ 5 الجاهزة مش هتنفع — فبنستخدم **CustomValidator** ونكتب الشرط بنفسنا مرة بـ JavaScript (للسرعة) ومرة بـ C# (للأمان).',
    keyPoints: [
      '**ليه JavaScript لوحدها مش كفاية؟** لأن المستخدم يقدر يعطّل JavaScript في المتصفح ويبعت بيانات غلط تعدّي على طول للسيرفر.',
      '**وليه السيرفر لوحده مش مريح؟** لأنه هيعمل PostBack في كل محاولة غلط فيبطّئ الصفحة ويضغط على السيرفر.',
      '**الحل الصح (الاثنين معاً)**: بنكتب دالة JavaScript في `ClientValidationFunction` تفحص فوراً بدون PostBack، وبنكتب نفس الشرط في حدث `ServerValidate` بـ C# كخط دفاع مضمون على السيرفر.',
      'في الدالتين بنقرأ القيمة اللي كتبها المستخدم من `args.Value` ونرجّع النتيجة في `args.IsValid = true;` أو `false;`.'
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
