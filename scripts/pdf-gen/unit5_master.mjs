import {
  SVG_HTML_DOM_TREE,
  SVG_CSS_BOX_MODEL,
  SVG_CSS_FLEXBOX,
  SVG_INTEGRATION_LINKING,
  SVG_ASPNET_LIFECYCLE,
  SVG_ASPNET_POSTBACK_MASTER
} from './svgs.mjs';
import { qaItem } from './template.mjs';

const H_TITLE = 'المراجعة النهائية الشاملة لمنهج <span class="ltr" dir="ltr">IT 201</span>';
const H_SUB = 'HTML5 · CSS3 · HTML+CSS Integration · ASP.NET Web Forms (ليلة الامتحان)';

export const UNIT5_MASTER_PAGES = [
  // ==================== PAGE 1: HTML PART 1 ====================
  {
    pageNum: 1,
    unitHeaderTitle: H_TITLE,
    unitHeaderSub: H_SUB,
    lecTag: 'المحور 1 · HTML',
    lecTitle: 'أساسيات HTML5، البنية، النصوص، الروابط، الجداول والقوائم',
    partLabel: 'مراجعة ليلة الامتحان (1/6)',
    bodyHtml: `
      <div class="svg-card span-full">
        ${SVG_HTML_DOM_TREE}
        <div class="svg-cap">شكل (1): تشريح مستند <span class="ltr" dir="ltr">HTML5</span> وشجرة <span class="ltr" dir="ltr">DOM Tree</span></div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head"><span class="sec-num">1</span><span class="sec-title">الهيكل القياسي والعناصر الفارغة والنصوص</span></div>
          <ul class="notes-list">
            <li><span class="eq" dir="ltr">&lt;!DOCTYPE html&gt;</span> إعلان لـ <span class="ltr" dir="ltr">HTML5</span> (وليس وسماً)، و<span class="eq" dir="ltr">&lt;html&gt;</span> هو الجذر ويضم <span class="eq" dir="ltr">&lt;head&gt;</span> (بيانات وصفية) و<span class="eq" dir="ltr">&lt;body&gt;</span> (المحتوى المرئي).</li>
            <li><span class="w">العناصر الفارغة (بلا إغلاق):</span> <span class="eq" dir="ltr">&lt;br&gt;</span>، <span class="eq" dir="ltr">&lt;hr&gt;</span>، <span class="eq" dir="ltr">&lt;img&gt;</span>، <span class="eq" dir="ltr">&lt;input&gt;</span>، <span class="eq" dir="ltr">&lt;meta&gt;</span>، <span class="eq" dir="ltr">&lt;link&gt;</span>.</li>
            <li>العناوين <span class="eq" dir="ltr">&lt;h1&gt;–&lt;h6&gt;</span>، والوسم <span class="eq" dir="ltr">&lt;pre&gt;</span> يحفظ المسافات والأسطر بعكس <span class="eq" dir="ltr">&lt;p&gt;</span>.</li>
            <li>التنسيق والاقتباس: <span class="eq" dir="ltr">&lt;strong&gt;</span>, <span class="eq" dir="ltr">&lt;em&gt;</span>, <span class="eq" dir="ltr">&lt;mark&gt;</span>, <span class="eq" dir="ltr">&lt;del&gt;</span>, <span class="eq" dir="ltr">&lt;ins&gt;</span>, <span class="eq" dir="ltr">&lt;sub&gt;</span>, <span class="eq" dir="ltr">&lt;sup&gt;</span>, <span class="eq" dir="ltr">&lt;q&gt;</span>, <span class="eq" dir="ltr">&lt;blockquote&gt;</span>, <span class="eq" dir="ltr">&lt;abbr&gt;</span>, <span class="eq" dir="ltr">&lt;bdo dir="rtl"&gt;</span>.</li>
          </ul>
        </div>

        <div>
          <div class="sec-head teal"><span class="sec-num">2</span><span class="sec-title">الروابط، المسارات، الصور والإطارات (<span class="ltr" dir="ltr">Iframes</span>)</span></div>
          <ul class="notes-list teal-bul">
            <li><span class="eq" dir="ltr">&lt;a href="URL" target="_blank"&gt;</span> يفتح بتبويب جديد (<span class="eq" dir="ltr">_self</span> افتراضي)، والروابط المرجعية تستخدم <span class="eq" dir="ltr">href="#id"</span>.</li>
            <li>المسار النسبي: <span class="eq" dir="ltr">images/a.jpg</span> (مجلد فرعي)، <span class="eq" dir="ltr">../a.jpg</span> (مجلد أعلى)، <span class="eq" dir="ltr">/a.jpg</span> (الجذر).</li>
            <li><span class="eq" dir="ltr">&lt;img src="..." alt="..."&gt;</span> (نص بديل إلزامي)، و<span class="eq" dir="ltr">&lt;iframe name="f1"&gt;</span> يُستهدف برابط <span class="eq" dir="ltr">target="f1"</span>.</li>
          </ul>
        </div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head amber"><span class="sec-num">3</span><span class="sec-title">الجداول والقوائم والعناصر الكتلية والسطرية</span></div>
          <ul class="notes-list">
            <li>الجداول: <span class="eq" dir="ltr">&lt;table&gt;</span> ← <span class="eq" dir="ltr">&lt;caption&gt;</span> (مباشرة بعد <span class="eq" dir="ltr">&lt;table&gt;</span>) ← <span class="eq" dir="ltr">&lt;tr&gt;</span> ← <span class="eq" dir="ltr">&lt;th&gt;/&lt;td&gt;</span>.</li>
            <li>دمج الخلايا: <span class="eq" dir="ltr">colspan</span> (أعمدة أفقياً) و<span class="eq" dir="ltr">rowspan</span> (صفوف عمودياً) + <span class="eq" dir="ltr">border-collapse: collapse;</span>.</li>
            <li>القوائم: <span class="eq" dir="ltr">&lt;ul&gt;</span> (نقطية)، <span class="eq" dir="ltr">&lt;ol type="A"&gt;</span> (مرقمة)، <span class="eq" dir="ltr">&lt;dl&gt;/&lt;dt&gt;/&lt;dd&gt;</span> (وصفية).</li>
            <li><span class="k">Block:</span> سطر جديد وعرض كامل (<span class="eq" dir="ltr">div, p, h1, table, ul, form</span>). <span class="r">Inline:</span> نفس السطر وعرض المحتوى (<span class="eq" dir="ltr">span, a, img, b, input</span>).</li>
          </ul>
        </div>

        <table class="pastel-tbl navy">
          <thead><tr><th>المقارنة</th><th><span class="ltr" dir="ltr">Block-level</span></th><th><span class="ltr" dir="ltr">Inline</span></th></tr></thead>
          <tbody>
            <tr><td class="c-amber">العرض والسطر</td><td>سطر جديد + عرض 100%</td><td>نفس السطر + عرض المحتوى</td></tr>
            <tr><td class="c-amber">الحاوية الأشهر</td><td class="c-sky"><span class="eq" dir="ltr">&lt;div&gt;</span></td><td class="c-mint"><span class="eq" dir="ltr">&lt;span&gt;</span></td></tr>
          </tbody>
        </table>
      </div>
    `
  },

  // ==================== PAGE 2: HTML PART 2 + HTML Q&A ====================
  {
    pageNum: 2,
    unitHeaderTitle: H_TITLE,
    unitHeaderSub: H_SUB,
    lecTag: 'المحور 1 · HTML',
    lecTitle: 'النماذج (Forms)، class/id + DOM المضمّن، وأسئلة HTML الامتحانية',
    partLabel: 'مراجعة ليلة الامتحان (2/6)',
    bodyHtml: `
      <div class="col-box">
        <div>
          <div class="sec-head"><span class="sec-num">4</span><span class="sec-title"><span class="ltr" dir="ltr">class / id</span>، الكيانات، وجسر <span class="ltr" dir="ltr">DOM</span> المضمّن</span></div>
          <ul class="notes-list">
            <li><span class="k">class</span> يتكرر ويقبل أسماء متعددة بمسافة (<span class="eq" dir="ltr">.city</span>)؛ <span class="r">id</span> فريد لعنصر واحد (<span class="eq" dir="ltr">#myHeader</span>).</li>
            <li>جسر <span class="ltr" dir="ltr">DOM</span> بالكتاب: <span class="eq" dir="ltr">document.getElementById("myHeader").innerHTML = "New";</span> مع <span class="eq" dir="ltr">onclick</span>.</li>
            <li>الكيانات: <span class="eq" dir="ltr">&amp;lt;</span> (<span class="ltr" dir="ltr">&lt;</span>)، <span class="eq" dir="ltr">&amp;gt;</span> (<span class="ltr" dir="ltr">&gt;</span>)، <span class="eq" dir="ltr">&amp;amp;</span> (<span class="ltr" dir="ltr">&amp;</span>)، <span class="eq" dir="ltr">&amp;copy;</span> (<span class="ltr" dir="ltr">©</span>)، <span class="eq" dir="ltr">&amp;nbsp;</span>.</li>
          </ul>
        </div>

        <div>
          <div class="sec-head teal"><span class="sec-num">5</span><span class="sec-title">النماذج (<span class="ltr" dir="ltr">Forms</span>) وأهم خصائص الإدخال</span></div>
          <ul class="notes-list teal-bul">
            <li><span class="w">قاعدة حاسمة:</span> أي حقل بدون <span class="eq" dir="ltr">name</span> <strong>لن تُرسل قيمته</strong>. والنوع الافتراضي لـ <span class="eq" dir="ltr">&lt;input&gt;</span> هو <span class="eq" dir="ltr">text</span>.</li>
            <li><span class="k">GET vs POST:</span> <span class="eq" dir="ltr">GET</span> تُظهر البيانات في <span class="ltr" dir="ltr">URL</span> (~3000 حرف، غير آمنة)؛ <span class="eq" dir="ltr">POST</span> مخفية وبلا حد حجم وآمنة لكلمات المرور.</li>
            <li><span class="r">readonly vs disabled:</span> <span class="eq" dir="ltr">readonly</span> تُرسل قيمته عند <span class="ltr" dir="ltr">Submit</span>، أما <span class="eq" dir="ltr">disabled</span> فلا تُرسل أبداً!</li>
            <li>عناصر النماذج: <span class="eq" dir="ltr">&lt;fieldset&gt;/&lt;legend&gt;</span>، <span class="eq" dir="ltr">&lt;select&gt;/&lt;option&gt;</span>، <span class="eq" dir="ltr">&lt;textarea&gt;</span>، <span class="eq" dir="ltr">&lt;datalist&gt;</span>، وخصائص <span class="eq" dir="ltr">required, placeholder, pattern, min/max/step</span>.</li>
          </ul>
        </div>
      </div>

      <div class="col-box">
        <div class="qa-banner">Rapid English Exam Q&amp;A — Unit 1 (HTML5)</div>
        ${qaItem(1, 'What is the difference between &lt;!DOCTYPE html&gt; and &lt;html&gt;?', 'الأول إعلان لنوع المستند (<span class="ltr" dir="ltr">HTML5</span>) وليس وسماً، بينما <span class="eq" dir="ltr">&lt;html&gt;</span> هو العنصر الجذري للصفحة.')}
        ${qaItem(2, 'Why must every &lt;input&gt; inside a &lt;form&gt; have a name attribute, and how do readonly and disabled differ?', 'بدون <span class="eq" dir="ltr">name</span> لا تُرسل قيمة الحقل. الحقل <span class="eq" dir="ltr">readonly</span> تُرسل قيمته بينما <span class="eq" dir="ltr">disabled</span> لا تُرسل قيمته أبداً.')}
        ${qaItem(3, 'When should you use method="POST" instead of method="GET"?', 'عند إرسال كلمات المرور أو البيانات الحساسة أو الكبيرة؛ لأن <span class="eq" dir="ltr">POST</span> تخفيها داخل جسم الطلب ولا تعرضها في الـ <span class="ltr" dir="ltr">URL</span>.')}
        ${qaItem(4, 'Write the exact JavaScript statement to change the text of &lt;h1 id="title"&gt;Hi&lt;/h1&gt; to "IT 201".', '<span class="eq" dir="ltr">document.getElementById("title").innerHTML = "IT 201";</span>')}
      </div>
    `
  },

  // ==================== PAGE 3: CSS COMPLETE + BOX MODEL & FLEXBOX SVGs ====================
  {
    pageNum: 3,
    unitHeaderTitle: H_TITLE,
    unitHeaderSub: H_SUB,
    lecTag: 'المحور 2 · CSS',
    lecTitle: 'المحددات، الألوان، الخطوط، الحدود، Box Model، الخلفيات و Flexbox',
    partLabel: 'مراجعة ليلة الامتحان (3/6)',
    bodyHtml: `
      <div class="svg-card span-full">
        ${SVG_CSS_BOX_MODEL}
        <div class="svg-cap">شكل (2): نموذج الصندوق (<span class="ltr" dir="ltr">CSS Box Model</span>) وقاعدة <span class="ltr" dir="ltr">box-sizing: border-box</span> والتوسيط</div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head"><span class="sec-num">6</span><span class="sec-title">المحددات، الألوان، الخطوط والحدود</span></div>
          <ul class="notes-list">
            <li>الصيغة: <span class="eq" dir="ltr">selector { property: value; }</span> — المحددات: عنصر (<span class="eq" dir="ltr">p</span>)، كلاس (<span class="eq" dir="ltr">.card</span>)، معرّف (<span class="eq" dir="ltr">#id</span>)، تجميع (<span class="eq" dir="ltr">h1, h2</span>)، شامل (<span class="eq" dir="ltr">*</span>).</li>
            <li><span class="k">RGBA vs opacity:</span> <span class="eq" dir="ltr">rgba(..., 0.3)</span> يشفّ الخلفية فقط، أما <span class="eq" dir="ltr">opacity: 0.3</span> فيشفّ العنصر كاملاً مع النص!</li>
            <li>الخطوط: <span class="eq" dir="ltr">font-weight</span> (<span class="eq" dir="ltr">normal=400, bold=700</span>)، <span class="eq" dir="ltr">font-size</span> (الوحدات النسبية <span class="eq" dir="ltr">%, vw</span> أفضل للتجاوب)، <span class="eq" dir="ltr">text-decoration: none</span> للروابط، <span class="eq" dir="ltr">text-indent</span> لأول سطر، و<span class="eq" dir="ltr">text-shadow</span>.</li>
            <li><span class="w">الحدود:</span> لا يظهر الحد بدون <span class="eq" dir="ltr">border-style</span>! الاختصار: <span class="eq" dir="ltr">border: 2px solid purple;</span>، وتدوير الزوايا بـ <span class="eq" dir="ltr">border-radius</span>.</li>
            <li>الخلفيات: <span class="eq" dir="ltr">background-repeat: no-repeat</span>، <span class="eq" dir="ltr">background-position</span>، و<span class="eq" dir="ltr">background-size: cover | contain</span>.</li>
          </ul>
        </div>
      </div>

      <div class="col-box">
        <div class="qa-banner">Rapid English Exam Q&amp;A — Unit 2 (CSS3)</div>
        ${qaItem(1, 'Why does border-width: 4px; border-color: green; show no border?', 'لأن خاصية <span class="eq" dir="ltr">border-style</span> إجبارية (وقيمتها الافتراضية <span class="eq" dir="ltr">none</span>).')}
        ${qaItem(2, 'How do you center a fixed-width block element horizontally in CSS?', 'بتحديد <span class="eq" dir="ltr">width</span> ثم <span class="eq" dir="ltr">margin: 0 auto;</span>.')}
        ${qaItem(3, 'What is the difference between justify-content and align-items in Flexbox?', '<span class="eq" dir="ltr">justify-content</span> تحاذي على المحور الرئيسي (<span class="ltr" dir="ltr">Main Axis</span>)، و<span class="eq" dir="ltr">align-items</span> على المحور العمودي (<span class="ltr" dir="ltr">Cross Axis</span>).')}
      </div>

      <div class="svg-card span-full">
        ${SVG_CSS_FLEXBOX}
        <div class="svg-cap">شكل (3): محاور <span class="ltr" dir="ltr">Flexbox</span> وأشهر أوضاع التوزيع بـ <span class="ltr" dir="ltr">justify-content</span></div>
      </div>
    `
  },

  // ==================== PAGE 4: HTML + CSS INTEGRATION ====================
  {
    pageNum: 4,
    unitHeaderTitle: H_TITLE,
    unitHeaderSub: H_SUB,
    lecTag: 'المحور 3 · دمج',
    lecTitle: 'دمج HTML + CSS: طرق الربط، الأولوية، المكونات وأسئلة الامتحان',
    partLabel: 'مراجعة ليلة الامتحان (4/6)',
    bodyHtml: `
      <div class="svg-card span-full">
        ${SVG_INTEGRATION_LINKING}
        <div class="svg-cap">شكل (4): معمارية ربط <span class="ltr" dir="ltr">HTML + CSS</span> (الطرق الثلاث) وهرم أولوية <span class="ltr" dir="ltr">Specificity</span></div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head"><span class="sec-num">7</span><span class="sec-title">قواعد الدمج وبناء المكونات الجاهزة للامتحان</span></div>
          <ul class="notes-list">
            <li><span class="k">الطرق الثلاث:</span> <span class="eq" dir="ltr">Inline</span> (أعلى أولوية) ← <span class="eq" dir="ltr">Internal (&lt;style&gt;)</span> ← <span class="eq" dir="ltr">External (&lt;link rel="stylesheet" href="s.css"&gt;)</span> وهو الأفضل للمواقع متعددة الصفحات.</li>
            <li>عند تعدد ملفات <span class="ltr" dir="ltr">CSS</span> بنفس المحدد: <span class="hl-amber">الملف الأسفل (الأخير) يفوز</span>.</li>
            <li>ترتيب حالات الروابط (<span class="ltr" dir="ltr">LVHA</span>): <span class="eq" dir="ltr">a:link → a:visited → a:hover → a:active</span>.</li>
            <li>جدول أنيق: <span class="eq" dir="ltr">border-collapse: collapse; width: 100%;</span> + <span class="eq" dir="ltr">padding</span> للخلايا.</li>
            <li>شريط تنقل (<span class="ltr" dir="ltr">Navbar</span>): <span class="eq" dir="ltr">ul { list-style-type: none; display: flex; }</span> مع <span class="eq" dir="ltr">a { text-decoration: none; }</span>.</li>
            <li>بطاقة ونموذج: <span class="eq" dir="ltr">width: 340px; margin: 20px auto;</span> + <span class="eq" dir="ltr">input { width: 100%; box-sizing: border-box; }</span>.</li>
          </ul>
        </div>
      </div>

      <div class="col-box">
        <div class="qa-banner">Rapid English Exam Q&amp;A — Unit 3 (Integration)</div>
        ${qaItem(1, 'Which CSS method is recommended for multi-page websites, and how is it linked in &lt;head&gt;?', 'الطريقة الخارجية <span class="eq" dir="ltr">External CSS</span> عبر: <span class="eq" dir="ltr">&lt;link rel="stylesheet" href="styles.css"&gt;</span>.')}
        ${qaItem(2, 'Order by priority (highest first): #id, Inline CSS, Element selector, .class.', '<span class="eq" dir="ltr">Inline CSS &gt; #id &gt; .class &gt; Element selector</span>.')}
        ${qaItem(3, 'If &lt;p&gt; has color: blue in styles.css and style="color: red;" inline, which color appears?', '<strong>الأحمر (<span class="ltr" dir="ltr">red</span>)</strong> لأن <span class="eq" dir="ltr">Inline CSS</span> يملك أعلى أولوية.')}
        ${qaItem(4, 'Why did .Card fail to style &lt;div class="card"&gt;?', 'لأن أسماء <span class="eq" dir="ltr">class</span> و<span class="eq" dir="ltr">id</span> حساسة لحالة الحروف (<span class="ltr" dir="ltr">Case-Sensitive</span>).')}
      </div>
    `
  },

  // ==================== PAGE 5: ASP.NET PART 1 ====================
  {
    pageNum: 5,
    unitHeaderTitle: H_TITLE,
    unitHeaderSub: H_SUB,
    lecTag: 'المحور 4 · ASP.NET',
    lecTitle: 'دورة حياة ASP.NET، Code-Behind، PostBack و Master / Nested Master Pages',
    partLabel: 'مراجعة ليلة الامتحان (5/6)',
    bodyHtml: `
      <div class="svg-card span-full">
        ${SVG_ASPNET_LIFECYCLE}
        <div class="svg-cap">شكل (5): دورة حياة <span class="ltr" dir="ltr">ASP.NET</span> (<span class="ltr" dir="ltr">Browser → HTTP → IIS → ISAPI Filter → CLR → Pure HTML</span>)</div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head"><span class="sec-num">8</span><span class="sec-title">الأساسيات و <span class="ltr" dir="ltr">IIS/CLR</span> و <span class="ltr" dir="ltr">Code-Behind</span></span></div>
          <ul class="notes-list">
            <li><span class="k">RIA:</span> تحويل تطبيقات سطح المكتب للويب لتسهيل التحديث والصيانة. والأمان يعتمد على <strong>المبرمج</strong> وليس اللغة فقط.</li>
            <li>المتصفح لا يفهم <span class="ltr" dir="ltr">C#</span>: يقوم <span class="eq" dir="ltr">IIS + ISAPI Filter + CLR</span> بتنفيذ <span class="eq" dir="ltr">.aspx</span> على السيرفر وإرجاع <span class="hl-mint">HTML صافي</span>.</li>
            <li>أماكن المشروع: <span class="eq" dir="ltr">File System</span> (<span class="eq" dir="ltr">127.0.0.1:Port</span>)، <span class="eq" dir="ltr">HTTP</span> (<span class="eq" dir="ltr">IIS Port 80</span>)، و<span class="eq" dir="ltr">FTP</span> (نقل ملفات).</li>
            <li><span class="r">Code-Behind:</span> يفصل التصميم (<span class="eq" dir="ltr">.aspx</span>) عن الكود (<span class="eq" dir="ltr">.aspx.cs</span>) بخلاف <span class="w">Spaghetti Code</span>، ويجب وجود <span class="eq" dir="ltr">&lt;form runat="server"&gt;</span>.</li>
          </ul>
        </div>
      </div>

      <div class="col-box">
        <div>
          <div class="sec-head amber"><span class="sec-num">9</span><span class="sec-title"><span class="ltr" dir="ltr">PostBack</span> و <span class="ltr" dir="ltr">Master / Nested Master Pages</span></span></div>
          <ul class="notes-list">
            <li><span class="eq" dir="ltr">PostBack = Request (Post) + Response (Back)</span>؛ نستخدم <span class="eq" dir="ltr">if (!IsPostBack)</span> داخل <span class="eq" dir="ltr">Page_Load</span> للتهيئة مرة واحدة فقط.</li>
            <li><span class="k">Master Page (.master):</span> توحّد الهيدر والفوتر، وتضع <span class="eq" dir="ltr">ContentPlaceHolder</span> للجزء المتغير.</li>
            <li>ربط صفحة موجودة بـ <span class="ltr" dir="ltr">Master</span>: أضف <span class="eq" dir="ltr">MasterPageFile="~/Site.Master"</span>، احذف <span class="eq" dir="ltr">&lt;html&gt;/&lt;body&gt;/&lt;form&gt;</span>، وضع المحتوى داخل <span class="eq" dir="ltr">&lt;asp:Content&gt;</span>.</li>
            <li>تحويل قالب <span class="ltr" dir="ltr">HTML</span>: استخدم مسارات <span class="eq" dir="ltr">~/</span>، ورتّب الأدوات بجداول أو <span class="eq" dir="ltr">div</span> (<span class="ltr" dir="ltr">Flow Layout</span>).</li>
          </ul>
        </div>
      </div>

      <div class="svg-card span-full">
        ${SVG_ASPNET_POSTBACK_MASTER}
        <div class="svg-cap">شكل (6): قرار <span class="ltr" dir="ltr">IsPostBack</span> وسلسلة الوراثة في <span class="ltr" dir="ltr">Nested Master Pages</span></div>
      </div>
    `
  },

  // ==================== PAGE 6: ASP.NET PART 2 + FINAL Q&A ====================
  {
    pageNum: 6,
    unitHeaderTitle: H_TITLE,
    unitHeaderSub: H_SUB,
    lecTag: 'المحور 4 · ASP.NET',
    lecTitle: 'جدول HtmlTable بـ C#، أدوات التحقق الستة، وأسئلة ASP.NET النهائية',
    partLabel: 'مراجعة ليلة الامتحان (6/6)',
    bodyHtml: `
      <div class="col-box">
        <div>
          <div class="sec-head"><span class="sec-num">10</span><span class="sec-title">جدول <span class="ltr" dir="ltr">HtmlTable</span> الديناميكي + أدوات التحقق الستة</span></div>
          <div class="code-box" style="margin-bottom:2mm;">
            <div class="code-box-head"><span>Core HtmlTable C# Pattern (Exam Must-Know)</span><span class="lang-tag">C#</span></div>
            <pre>using System.Web.UI.HtmlControls;
HtmlTable t = new HtmlTable(); t.Border = 2;
for (int r = 0; r &lt; 5; r++) {
  HtmlTableRow tr = new HtmlTableRow();
  if (r % 2 == 0) tr.BgColor = "Green";
  for (int c = 0; c &lt; 4; c++) {
    HtmlTableCell td = new HtmlTableCell();
    td.InnerHtml = "&lt;b&gt;" + r + "," + c + "&lt;/b&gt;";
    tr.Controls.Add(td);
  }
  t.Controls.Add(tr);
}
this.Controls.Add(t);</pre>
          </div>
          <ul class="notes-list">
            <li><span class="k">الأدوات الستة:</span> <span class="eq" dir="ltr">RequiredField</span>، <span class="eq" dir="ltr">Range</span> (أرقام/نصوص/تواريخ)، <span class="eq" dir="ltr">Compare</span> (<span class="eq" dir="ltr">ControlToCompare</span>)، <span class="eq" dir="ltr">RegularExpression</span> (<span class="eq" dir="ltr">ValidationExpression</span>)، <span class="eq" dir="ltr">Custom</span>، و<span class="eq" dir="ltr">ValidationSummary</span>.</li>
            <li>الخصائص المشتركة: <span class="eq" dir="ltr">ControlToValidate</span>، <span class="eq" dir="ltr">Text</span>، <span class="eq" dir="ltr">ErrorMessage</span>؛ وللفصل بين أزرار نفس الصفحة نستخدم <span class="eq" dir="ltr">ValidationGroup</span>.</li>
            <li><span class="r">CustomValidator:</span> ندمج <span class="eq" dir="ltr">ClientValidationFunction</span> (JS للسرعة) مع <span class="eq" dir="ltr">OnServerValidate</span> (C# للأمان) عبر <span class="eq" dir="ltr">args.Value</span> و<span class="eq" dir="ltr">args.IsValid</span>.</li>
          </ul>
        </div>
      </div>

      <div class="col-box">
        <div class="qa-banner">Rapid English Exam Q&amp;A — Unit 4 (ASP.NET)</div>
        ${qaItem(1, 'Explain the exact role of IIS, ISAPI Filter, and CLR when requesting an .aspx page.', '<span class="eq" dir="ltr">IIS</span> يستقبل طلب <span class="ltr" dir="ltr">HTTP</span>، و<span class="eq" dir="ltr">ISAPI Filter</span> يوجه ملف <span class="eq" dir="ltr">.aspx</span> إلى <span class="eq" dir="ltr">CLR</span> الذي ينفذ كود <span class="ltr" dir="ltr">C#</span> ويعيد <span class="ltr" dir="ltr">HTML</span> صافي للمتصفح.')}
        ${qaItem(2, 'What is IsPostBack and why do we write if (!IsPostBack) in Page_Load?', 'تحدد هل الصفحة فُتحت لأول مرة (<span class="eq" dir="ltr">false</span>) أم راجعة من ضغطة زر (<span class="eq" dir="ltr">true</span>)؛ فنمنع إعادة تهيئة البيانات مع كل <span class="ltr" dir="ltr">PostBack</span>.')}
        ${qaItem(3, 'Which property prevents Button 1 from triggering validators that belong to Button 2 on the same page?', 'خاصية <span class="eq" dir="ltr">ValidationGroup</span> بتعيين اسم مستقل لكل مجموعة (الحقول + أدوات التحقق + الزر).')}
        ${qaItem(4, 'Why must CustomValidator run on both Client-Side and Server-Side?', 'العميل (<span class="ltr" dir="ltr">JS</span>) للسرعة ومنع <span class="ltr" dir="ltr">PostBack</span> غير الضروري، والخادم (<span class="ltr" dir="ltr">C#</span>) للأمان حتى لو عطّل المستخدم <span class="ltr" dir="ltr">JavaScript</span>.')}
      </div>

      <div class="span-full trap-box">
        <div class="trap-title">🎯 نصيحة ليلة الامتحان (IT 201 Full Course):</div>
        تأكد من مراجعة: (1) <span class="eq" dir="ltr">colspan/rowspan</span> و<span class="eq" dir="ltr">readonly/disabled</span> و<span class="eq" dir="ltr">GET/POST</span> في HTML، (2) <span class="eq" dir="ltr">Box Model</span> و<span class="eq" dir="ltr">RGBA vs opacity</span> و<span class="eq" dir="ltr">border-style</span> في CSS، (3) أولوية <span class="eq" dir="ltr">Inline &gt; #id &gt; .class &gt; element</span> في الدمج، (4) <span class="eq" dir="ltr">IIS/CLR</span> و<span class="eq" dir="ltr">IsPostBack</span> وكود <span class="eq" dir="ltr">HtmlTable</span> و<span class="eq" dir="ltr">ValidationGroup</span> في ASP.NET. بالتوفيق!
      </div>
    `
  }
];
