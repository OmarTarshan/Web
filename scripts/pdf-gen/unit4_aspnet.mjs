import { SVG_ASPNET_LIFECYCLE, SVG_ASPNET_POSTBACK_MASTER } from './svgs.mjs';
import { qaItem } from './template.mjs';

const H_TITLE = 'الوحدة الرابعة: ملخص شامل لـ <span class="ltr" dir="ltr">ASP.NET Web Forms</span>';
const H_SUB = 'IIS/ISAPI/CLR · Code-Behind · PostBack · Master Pages · HtmlTable · Validation';

export const UNIT4_ASPNET_PAGES = [
  // ==================== PAGE 1 ====================
  {
    pageNum: 1,
    unitHeaderTitle: H_TITLE,
    unitHeaderSub: H_SUB,
    lecTag: 'ASP.NET · 1',
    lecTitle: 'مقدمة تطبيقات الويب، دورة حياة الطلب (IIS / ISAPI / CLR) و Code-Behind',
    partLabel: 'المعمارية والأساسيات',
    bodyHtml: `
      <div class="svg-card span-full">
        ${SVG_ASPNET_LIFECYCLE}
        <div class="svg-cap">شكل (1): دورة حياة طلب صفحة <span class="ltr" dir="ltr">.aspx</span> من المتصفح عبر <span class="ltr" dir="ltr">HTTP → IIS → ISAPI Filter → CLR</span> والرد بـ <span class="ltr" dir="ltr">Pure HTML</span></div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head"><span class="sec-num">1</span><span class="sec-title">لماذا تطبيقات الويب (<span class="ltr" dir="ltr">RIA</span>)؟ ومقارنة التقنيات</span></div>
          <ul class="notes-list">
            <li><span class="k">مشكلة تطبيقات سطح المكتب (<span class="ltr" dir="ltr">Desktop</span>):</span> تحتاج تثبيتاً وتحديثاً على كل جهاز وفرع، بينما تطبيق الويب يُثبَّت مرة واحدة على الخادم ويعمل من المتصفح (<span class="r">RIA — Rich Internet Applications</span> و<span class="ltr" dir="ltr">Office Apps / SharePoint</span>).</li>
            <li><span class="k">مقارنة التقنيات:</span> <span class="ltr" dir="ltr">ASP.NET</span> (من Microsoft — مغلقة المصدر وتطوير سريع بأدوات قوية)، <span class="ltr" dir="ltr">PHP</span> (مفتوحة المصدر ومجانية)، <span class="ltr" dir="ltr">JSP/Servlets</span> (Java). <span class="hl-amber">الأمان يعتمد أساساً على مهارة المبرمج</span> وليس اللغة وحدها!</li>
            <li><span class="r">تطور ASP:</span> الجيل القديم <span class="eq" dir="ltr">ASP Classic (.asp)</span>، والجيل الحديث <span class="eq" dir="ltr">ASP.NET (.aspx)</span> فوق <span class="ltr" dir="ltr">.NET Framework</span>.</li>
            <li><span class="k">الموقع الثابت (<span class="ltr" dir="ltr">Static .html</span>):</span> للعرض فقط بلا تفاعل، أما <span class="r">الديناميكي (<span class="ltr" dir="ltr">Dynamic</span>):</span> فيتفاعل مع المستخدم وقواعد البيانات.</li>
          </ul>
        </div>

        <div>
          <div class="sec-head teal"><span class="sec-num">2</span><span class="sec-title">كيف يعرض المتصفح صفحة <span class="ltr" dir="ltr">.aspx</span>؟</span></div>
          <ul class="notes-list teal-bul">
            <li>المتصفح يفهم فقط <span class="eq" dir="ltr">HTML / CSS / JS</span> ولا يفهم <span class="eq" dir="ltr">C#</span>!</li>
            <li>عند طلب <span class="eq" dir="ltr">.aspx</span> عبر <span class="k">HTTP</span>: يستقبل <span class="k">IIS</span> الطلب ← يمرر <span class="r">ISAPI Filter</span> الملف إلى <span class="w">CLR</span> ← ينفذ <span class="ltr" dir="ltr">CLR</span> كود <span class="ltr" dir="ltr">C#</span> على السيرفر ويولّد <span class="hl-mint">HTML صافي</span> يُرسل للمتصفح.</li>
          </ul>
        </div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head amber"><span class="sec-num">3</span><span class="sec-title">أول مشروع <span class="ltr" dir="ltr">Web Forms</span>، أماكن الحفظ و <span class="ltr" dir="ltr">Code-Behind</span></span></div>
          <ul class="notes-list">
            <li>يمكن الجمع بين <span class="eq" dir="ltr">C#</span> و<span class="eq" dir="ltr">VB.NET</span> في نفس الموقع لأن الناتج النهائي للمتصفح <span class="ltr" dir="ltr">HTML</span>.</li>
            <li><span class="k">DNS و IP:</span> الإنترنت يعمل بعناوين <span class="ltr" dir="ltr">IP</span> (والجهاز المحلي <span class="eq" dir="ltr">127.0.0.1</span>)، والـ <span class="ltr" dir="ltr">DNS</span> يترجم اسم النطاق إلى <span class="ltr" dir="ltr">IP</span>.</li>
            <li><span class="r">Spaghetti Code مقابل Code-Behind:</span> قديماً كان الكود يختلط بالـ <span class="ltr" dir="ltr">HTML</span> في ملف واحد؛ أما <span class="hl-mint">Code-Behind</span> فيفصل التصميم في <span class="eq" dir="ltr">Default.aspx</span> عن منطق <span class="ltr" dir="ltr">C#</span> في <span class="eq" dir="ltr">Default.aspx.cs</span>.</li>
            <li>كل صفحة <span class="ltr" dir="ltr">Web Form</span> تتطلب <span class="eq" dir="ltr">&lt;form id="form1" runat="server"&gt;</span> لتعمل أدوات السيرفر.</li>
          </ul>
        </div>

        <table class="pastel-tbl navy">
          <thead><tr><th>Web Location</th><th>طريقة التشغيل</th><th>الملاحظة الأساسية</th></tr></thead>
          <tbody>
            <tr><td class="c-mint">File System</td><td>سيرفر محلي <span class="eq" dir="ltr">127.0.0.1:Port</span></td><td class="t-right">الأسهل للتطوير والاختبار السريع</td></tr>
            <tr><td class="c-sky">HTTP</td><td>يعمل عبر <span class="eq" dir="ltr">IIS</span> على <span class="eq" dir="ltr">Port 80</span></td><td class="t-right">يحاكي بيئة النشر الفعلية</td></tr>
            <tr><td class="c-amber">FTP</td><td>رفع وتحميل الملفات فقط</td><td class="t-right">لنقل الملفات إلى خادم بعيد</td></tr>
          </tbody>
        </table>
      </div>
    `
  },

  // ==================== PAGE 2 ====================
  {
    pageNum: 2,
    unitHeaderTitle: H_TITLE,
    unitHeaderSub: H_SUB,
    lecTag: 'ASP.NET · 2',
    lecTitle: 'مفهوم PostBack و IsPostBack، ترتيب الأدوات، و Master / Nested Master Pages',
    partLabel: 'PostBack والقوالب',
    bodyHtml: `
      <div class="svg-card span-full">
        ${SVG_ASPNET_POSTBACK_MASTER}
        <div class="svg-cap">شكل (2): قرار <span class="ltr" dir="ltr">IsPostBack</span> داخل <span class="ltr" dir="ltr">Page_Load</span> وسلسلة الوراثة في <span class="ltr" dir="ltr">Nested Master Pages</span></div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head"><span class="sec-num">4</span><span class="sec-title"><span class="ltr" dir="ltr">PostBack</span> وحدث <span class="ltr" dir="ltr">Page_Load</span> وخاصية <span class="ltr" dir="ltr">IsPostBack</span></span></div>
          <ul class="notes-list">
            <li><span class="k">المعادلة الذهبية:</span> <span class="eq" dir="ltr">PostBack = Request (Post) + Response (Back)</span> — يحدث عندما يضغط المستخدم على زر يرسل الصفحة للسيرفر فتعود محدَّثة.</li>
            <li>حدث <span class="eq" dir="ltr">Page_Load</span> يتنفذ <strong>في كل مرة</strong> تُفتح فيها الصفحة أو يحدث <span class="ltr" dir="ltr">PostBack</span>.</li>
            <li><span class="r">IsPostBack:</span> تكون <span class="eq" dir="ltr">false</span> في أول زيارة فقط، وتصبح <span class="eq" dir="ltr">true</span> عند كل <span class="ltr" dir="ltr">PostBack</span>؛ لذا نضع كود التهيئة الأولية داخل <span class="eq" dir="ltr">if (!IsPostBack)</span>.</li>
          </ul>
        </div>

        <div class="code-box">
          <div class="code-box-head"><span>Using IsPostBack inside Page_Load</span><span class="lang-tag">C#</span></div>
          <pre>protected void Page_Load(object sender, EventArgs e)
{
    if (!IsPostBack)
        lblStatus.Text = "First Time Load";
    else
        lblStatus.Text = "PostBack Occurred";
}</pre>
        </div>

        <div>
          <div class="sec-head teal"><span class="sec-num">5</span><span class="sec-title">مواضع الأدوات (<span class="ltr" dir="ltr">Controls Positioning</span>)</span></div>
          <ul class="notes-list teal-bul">
            <li>الويب يعمل بنظام <span class="k">Flow Layout</span> (الأدوات تتراص بالتتابع) بخلاف السحب الحر في <span class="ltr" dir="ltr">WinForms</span>؛ لأن <span class="eq" dir="ltr">position: absolute</span> يفسد التجاوب.</li>
            <li>الحل الآمن لترتيب النماذج: استخدام جدول <span class="eq" dir="ltr">&lt;table&gt;</span> أو <span class="eq" dir="ltr">&lt;div&gt;</span> مع <span class="ltr" dir="ltr">CSS</span> والتنقل بين <span class="eq" dir="ltr">Design / Split / Source</span>.</li>
          </ul>
        </div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head amber"><span class="sec-num">6</span><span class="sec-title"><span class="ltr" dir="ltr">Master Page</span> و <span class="ltr" dir="ltr">ContentPlaceHolder</span> و <span class="ltr" dir="ltr">Nested Master</span></span></div>
          <ul class="notes-list">
            <li>سير العمل الاحترافي: <span class="eq" dir="ltr">SRS</span> ← مسودة (<span class="ltr" dir="ltr">Draft</span>) ← مصمم (<span class="ltr" dir="ltr">HTML/CSS</span>) ← مبرمج (<span class="ltr" dir="ltr">ASP.NET</span>).</li>
            <li><span class="k">Master Page (.master):</span> قالب أب يضم الأجزاء المشتركة (الهيدر والقائمة والفوتر)؛ وأي تعديل فيه ينعكس فوراً على كل الصفحات.</li>
            <li><span class="r">ContentPlaceHolder:</span> المنطقة القابلة للتغيير داخل الـ <span class="ltr" dir="ltr">Master</span> حيث تكتب كل صفحة محتواها داخل <span class="eq" dir="ltr">&lt;asp:Content ContentPlaceHolderID="..."&gt;</span>.</li>
            <li><span class="k">توجيه @Master:</span> يضم <span class="eq" dir="ltr">Language="C#"</span>، <span class="eq" dir="ltr">AutoEventWireup="true"</span> (ربط الأحداث تلقائياً)، <span class="eq" dir="ltr">CodeBehind</span>، و<span class="eq" dir="ltr">Inherits</span>.</li>
            <li><span class="w">ربط Web Form موجودة بـ Master Page (3 خطوات):</span> (1) أضف <span class="eq" dir="ltr">MasterPageFile="~/Site1.Master"</span> في <span class="eq" dir="ltr">@Page</span>، (2) احذف <span class="eq" dir="ltr">&lt;html&gt;/&lt;head&gt;/&lt;body&gt;/&lt;form&gt;</span> المكررة، (3) ضع المحتوى داخل <span class="eq" dir="ltr">&lt;asp:Content&gt;</span> بمطابقة <span class="eq" dir="ltr">ContentPlaceHolderID</span>.</li>
            <li><span class="r">Nested Master Page:</span> ماستر فرعية ترث من الرئيسية وتفتح <span class="eq" dir="ltr">ContentPlaceHolder</span> جديداً لصفحات قسم محدد (مثل دوريات كرة القدم).</li>
            <li><span class="k">تحويل قالب HTML جاهز:</span> انقل مجلدات الأصول (<span class="eq" dir="ltr">css/images/js</span>)، عدّل الروابط لتبدأ بـ <span class="eq" dir="ltr">~/</span>، وضع <span class="eq" dir="ltr">ContentPlaceHolder</span> مكان الجزء المتغير داخل <span class="eq" dir="ltr">&lt;form runat="server"&gt;</span>.</li>
          </ul>
        </div>
      </div>
    `
  },

  // ==================== PAGE 3 ====================
  {
    pageNum: 3,
    unitHeaderTitle: H_TITLE,
    unitHeaderSub: H_SUB,
    lecTag: 'ASP.NET · 3',
    lecTitle: 'بناء HtmlTable ديناميكياً بـ C# وأدوات التحقق الستة (Validation Controls)',
    partLabel: 'HtmlTable والتحقق',
    bodyHtml: `
      <div class="col-box">
        <div>
          <div class="sec-head"><span class="sec-num">7</span><span class="sec-title">بناء جدول <span class="ltr" dir="ltr">HTML</span> بكود <span class="ltr" dir="ltr">C#</span> (<span class="ltr" dir="ltr">HtmlControls</span>)</span></div>
          <ul class="notes-list">
            <li>نستورد المكتبة الإلزامية: <span class="eq" dir="ltr">using System.Web.UI.HtmlControls;</span></li>
            <li>الكلاسات المقابلة: <span class="eq" dir="ltr">HtmlTable</span> (<span class="eq" dir="ltr">&lt;table&gt;</span>)، <span class="eq" dir="ltr">HtmlTableRow</span> (<span class="eq" dir="ltr">&lt;tr&gt;</span>)، <span class="eq" dir="ltr">HtmlTableCell</span> (<span class="eq" dir="ltr">&lt;td&gt;</span>).</li>
            <li>أهم الخصائص: <span class="eq" dir="ltr">Border</span>، <span class="eq" dir="ltr">BorderColor</span>، <span class="eq" dir="ltr">CellPadding</span> (داخل الخلية)، <span class="eq" dir="ltr">CellSpacing</span> (بين الخلايا)، <span class="eq" dir="ltr">BgColor</span>، و<span class="eq" dir="ltr">InnerHtml</span>.</li>
            <li><span class="w">تسلسل الربط الإلزامي (3 أسطر):</span> الخلية للصف ← الصف للجدول ← الجدول للصفحة <span class="eq" dir="ltr">this.Controls.Add(htable);</span>.</li>
          </ul>
        </div>

        <div class="code-box">
          <div class="code-box-head"><span>Dynamic 5×4 HtmlTable in C# (High-Yield Exam Code)</span><span class="lang-tag">C#</span></div>
          <pre>using System.Web.UI.HtmlControls;

protected void Page_Load(object sender, EventArgs e)
{
    HtmlTable htable = new HtmlTable();
    htable.Border = 2; htable.BorderColor = "Red";
    htable.CellPadding = 8; htable.CellSpacing = 4;
    for (int row = 0; row &lt; 5; row++) {
        HtmlTableRow hrow = new HtmlTableRow();
        if (row % 2 == 0) hrow.BgColor = "Green";
        for (int col = 0; col &lt; 4; col++) {
            HtmlTableCell hCell = new HtmlTableCell();
            hCell.InnerHtml = "&lt;b&gt;Cell " + row + "," + col + "&lt;/b&gt;";
            hrow.Controls.Add(hCell);
        }
        htable.Controls.Add(hrow);
    }
    this.Controls.Add(htable);
}</pre>
        </div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head teal"><span class="sec-num">8</span><span class="sec-title">أدوات التحقق الستة (<span class="ltr" dir="ltr">Validation Controls</span>)</span></div>
          <table class="pastel-tbl teal">
            <thead><tr><th>الأداة (<span class="ltr" dir="ltr">Validator</span>)</th><th>وظيفتها وخصائصها المميزة</th></tr></thead>
            <tbody>
              <tr><td class="c-sky"><span class="ltr" dir="ltr">RequiredFieldValidator</span></td><td class="t-right">تمنع ترك الحقل فارغاً (الأكثر تكراراً)</td></tr>
              <tr><td class="c-mint"><span class="ltr" dir="ltr">RangeValidator</span></td><td class="t-right">تفحص نطاقاً (<span class="eq" dir="ltr">MinimumValue, MaximumValue, Type</span>) — أرقام/نصوص/تواريخ</td></tr>
              <tr><td class="c-amber"><span class="ltr" dir="ltr">CompareValidator</span></td><td class="t-right">تقارن حقلين (<span class="eq" dir="ltr">ControlToCompare</span>) مثل كلمة المرور وتأكيدها</td></tr>
              <tr><td class="c-sky"><span class="ltr" dir="ltr">RegularExpressionValidator</span></td><td class="t-right">تفحص نمطاً عبر <span class="eq" dir="ltr">ValidationExpression</span> (مثل الإيميل)</td></tr>
              <tr><td class="c-rose"><span class="ltr" dir="ltr">CustomValidator</span></td><td class="t-right">شرط تحقق مخصص (Client JS + Server C#)</td></tr>
              <tr><td class="c-slate"><span class="ltr" dir="ltr">ValidationSummary</span></td><td class="t-right">تجمع كل رسائل <span class="eq" dir="ltr">ErrorMessage</span> في قائمة واحدة</td></tr>
            </tbody>
          </table>
          <ul class="notes-list" style="margin-top:2mm;">
            <li><span class="k">3 خصائص مشتركة:</span> <span class="eq" dir="ltr">ControlToValidate</span>، <span class="eq" dir="ltr">Text</span> (تظهر جنب الحقل)، و<span class="eq" dir="ltr">ErrorMessage</span> (تظهر في <span class="ltr" dir="ltr">ValidationSummary</span>).</li>
            <li><span class="w">ValidationGroup:</span> عند وجود أكثر من زر في نفس الصفحة، نعطي كل مجموعة (الحقول + أدوات التحقق + الزر) نفس اسم <span class="eq" dir="ltr">ValidationGroup</span> حتى لا تتعارض الأزرار!</li>
          </ul>
        </div>

        <div>
          <div class="sec-head rose"><span class="sec-num">9</span><span class="sec-title"><span class="ltr" dir="ltr">CustomValidator</span>: دمج <span class="ltr" dir="ltr">Client-Side</span> و <span class="ltr" dir="ltr">Server-Side</span></span></div>
          <div class="code-box">
            <div class="code-box-head"><span>ServerValidate (C#) + ClientValidationFunction (JS)</span><span class="lang-tag">C# / JS</span></div>
            <pre>// C# Server-Side (Security — cannot be bypassed)
protected void CV1_ServerValidate(object s, ServerValidateEventArgs args) {
    int n;
    args.IsValid = (int.TryParse(args.Value, out n) &amp;&amp; n % 5 == 0);
}
// JS Client-Side (Speed — prevents unnecessary PostBack)
function checkDiv5(s, args) {
    var v = parseInt(args.Value, 10);
    args.IsValid = (!isNaN(v) &amp;&amp; v % 5 === 0);
}</pre>
          </div>
        </div>
      </div>
    `
  },

  // ==================== PAGE 4 ====================
  {
    pageNum: 4,
    unitHeaderTitle: H_TITLE,
    unitHeaderSub: H_SUB,
    lecTag: 'ASP.NET · 4',
    lecTitle: 'مصائد الامتحان السريعة + أسئلة الامتحان (English Exam Q&A)',
    partLabel: 'المراجعة والأسئلة',
    bodyHtml: `
      <div class="span-full">
        <div class="qa-banner">High-Yield English Exam Questions &amp; Model Answers — Unit 4 (ASP.NET Web Forms)</div>
      </div>

      <div class="col-box">
        ${qaItem(1, 'How does a web browser display an .aspx page if browsers only understand HTML, CSS, and JavaScript?', 'عند وصول طلب <span class="ltr" dir="ltr">HTTP</span> إلى خادم <span class="eq" dir="ltr">IIS</span>، يمرّر <span class="eq" dir="ltr">ISAPI Filter</span> ملف <span class="eq" dir="ltr">.aspx</span> إلى محرك <span class="eq" dir="ltr">CLR</span> الذي ينفذ كود <span class="ltr" dir="ltr">C#</span> على السيرفر ويولّد <strong>HTML صافي</strong> يُرسل للمتصفح.')}
        ${qaItem(2, 'What is the difference between Spaghetti Code and the Code-Behind model in ASP.NET?', '<span class="w">Spaghetti Code</span> يخلط كود البرمجة مع <span class="ltr" dir="ltr">HTML</span> في ملف واحد؛ بينما <span class="r">Code-Behind</span> يفصل التصميم في <span class="eq" dir="ltr">.aspx</span> عن كود <span class="ltr" dir="ltr">C#</span> في <span class="eq" dir="ltr">.aspx.cs</span>.')}
        ${qaItem(3, 'Define PostBack and explain why developers check if (!IsPostBack) inside Page_Load.', '<span class="eq" dir="ltr">PostBack = Request (Post) + Response (Back)</span>. نستخدم <span class="eq" dir="ltr">if (!IsPostBack)</span> لأن <span class="eq" dir="ltr">Page_Load</span> يتنفذ في كل مرة، فنضمن تشغيل كود التهيئة الأولية مرة واحدة فقط عند أول فتح للصفحة.')}
        ${qaItem(4, 'What are the roles of Master Page (.master) and ContentPlaceHolder? State the Nested Master hierarchy.', 'الـ <span class="eq" dir="ltr">Master Page</span> توحّد التصميم الثابت (Header/Footer)، والـ <span class="eq" dir="ltr">ContentPlaceHolder</span> يحدد منطقة المحتوى المتغير. والسلسلة: <span class="eq" dir="ltr">Main Master → Nested Master → Web Form</span>.')}
      </div>

      <div class="col-box">
        ${qaItem(5, 'What three steps are required to attach a Master Page to an existing standalone Web Form?', '(1) إضافة <span class="eq" dir="ltr">MasterPageFile="~/Site1.Master"</span> في <span class="eq" dir="ltr">@Page</span>، (2) حذف وسوم <span class="eq" dir="ltr">&lt;html&gt;/&lt;head&gt;/&lt;body&gt;/&lt;form&gt;</span> المكررة، (3) وضع المحتوى داخل <span class="eq" dir="ltr">&lt;asp:Content ContentPlaceHolderID="..."&gt;</span>.')}
        ${qaItem(6, 'Which namespace is required to build an HtmlTable dynamically in C#, and what final line renders it?', 'نستورد <span class="eq" dir="ltr">using System.Web.UI.HtmlControls;</span> ونختم بالسطر الإلزامي <span class="eq" dir="ltr">this.Controls.Add(htable);</span> بعد إضافة الخلايا للصفوف والصفوف للجدول.')}
        ${qaItem(7, 'A page has two separate forms/buttons, and clicking Button 1 triggers Button 2 validators. How do you fix this?', 'باستخدام خاصية <span class="eq" dir="ltr">ValidationGroup</span> وإعطاء كل مجموعة (حقولها + أدوات تحققها + زرها) اسماً مستقلاً مثل <span class="eq" dir="ltr">ValidationGroup="Group1"</span>.')}
        ${qaItem(8, 'Why should CustomValidator implement both ClientValidationFunction (JS) and ServerValidate (C#)?', 'لأن التحقق على العميل (<span class="ltr" dir="ltr">JS</span>) سريع ويمنع <span class="ltr" dir="ltr">PostBack</span> غير الضروري، بينما التحقق على السيرفر (<span class="ltr" dir="ltr">C#</span>) ضروري للأمان في حال قام المستخدم بتعطيل <span class="ltr" dir="ltr">JavaScript</span>.')}
      </div>

      <div class="span-full trap-box">
        <div class="trap-title">⚠ خلاصة أهم 5 مصائد امتحانية في وحدة ASP.NET Web Forms:</div>
        (1) كتابة أي محتوى خارج <span class="eq" dir="ltr">&lt;asp:Content&gt;</span> في صفحة تابعة لـ <span class="ltr" dir="ltr">Master Page</span> يسبب خطأً فورياً. &nbsp;
        (2) نسيان <span class="eq" dir="ltr">runat="server"</span> على <span class="eq" dir="ltr">&lt;form&gt;</span> يعطّل أدوات السيرفر. &nbsp;
        (3) <span class="eq" dir="ltr">RangeValidator</span> يعمل مع الأرقام والنصوص والتواريخ وليس الأرقام فقط! &nbsp;
        (4) عنوان الجهاز المحلي دائماً <span class="eq" dir="ltr">127.0.0.1</span> ومنفذ <span class="ltr" dir="ltr">HTTP</span> الافتراضي <span class="eq" dir="ltr">80</span>. &nbsp;
        (5) في <span class="eq" dir="ltr">CustomValidator</span> نقرأ الإدخال من <span class="eq" dir="ltr">args.Value</span> ونضع النتيجة في <span class="eq" dir="ltr">args.IsValid</span>.
      </div>
    `
  }
];
