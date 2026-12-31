import { LessonCard } from '../types';

export const htmlLessons: LessonCard[] = [
  {
    id: 'html-intro-structure',
    pillar: 'html',
    badge: 'HTML 01',
    title: 'بنية مستند HTML والعناصر الأساسية',
    subtitle: 'HTML Document Structure & Core Elements',
    summary:
      'لغة HTML هي الأساس اللي بنبني بيه **هيكل ومحتوى** أي صفحة ويب. المتصفح ما بيعرضش الوسوم (Tags) نفسها قدام المستخدم، لكنه بيقرأها عشان يفهم فين العنوان وفين الفقرة وفين الصورة.',
    keyPoints: [
      'أول سطر في أي صفحة هو `<!DOCTYPE html>`، ووظيفته يعرّف المتصفح إن الصفحة مكتوبة بـ HTML5 (ولو كتبته بأحرف كبيرة أو صغيرة بيشتغل عادي).',
      'وسم `<html>` هو الإطار الكبير اللي بيحتوي الصفحة كلها، وبيتقسم لجزئين: `<head>` (للمعلومات الخلفية زي عنوان التبويب وملفات CSS) و`<body>` (كل حاجة بتظهر قدام عين المستخدم).',
      'في عناصر فاضية (Empty Elements) مش بتحتاج وسم إغلاق لأن مفيش جواها نص، زي `<br>` (سطر جديد)، `<hr>` (خط فاصل)، `<img>` (صورة)، و`<input>` (حقل إدخال).',
      'وسوم HTML مش حساسة لحالة الحروف (`<P>` زي `<p>`)، بس القاعدة الصح دايماً إننا نكتبها بأحرف صغيرة (lowercase).',
      'الخصائص (Attributes) بتتكتب دايماً جوه وسم البداية بشكل `name="value"` عشان تدّي للعنصر تفاصيل إضافية زي مسار الصورة أو رابط الزر.'
    ],
    codeExample: {
      lang: 'html',
      title: 'الهيكل القياسي لأي صفحة HTML5',
      code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>IT 201 — Web Development</title>
</head>
<body>
  <h1>Welcome to HTML5</h1>
  <p>This is a paragraph with a line break.<br>Second line here.</p>
  <hr>
</body>
</html>`
    },
    liveDemo: {
      height: 122,
      html: `<h1 style="margin:0 0 8px;font-size:22px;">Welcome to HTML5</h1><p style="margin:0 0 10px;font-size:14px;">This is a paragraph with a line break.<br>Second line here.</p><hr style="border:none;border-top:2px solid #cbd5e1;margin:0;">`
    },
    examTip:
      'سؤال متكرر في الامتحان: الفرق بين `<!DOCTYPE html>` و`<html>` — الأول مجرد إعلان لنوع المستند ومش وسم، أما `<html>` فهو العنصر الجذري للصفحة.'
  },
  {
    id: 'html-headings-formatting',
    pillar: 'html',
    badge: 'HTML 02',
    title: 'العناوين والفقرات وتنسيق النصوص والاقتباسات',
    subtitle: 'Headings, Paragraphs, Text Formatting & Quotations',
    summary:
      'HTML بتدينا 6 مستويات للعناوين من `<h1>` (الأكبر والأهم) لحد `<h6>` (الأصغر)، ومعاها وسوم بسيطة لتنسيق الكلمات المهمة أو المشطوبة أو المظللة بوضوح.',
    keyPoints: [
      'المتصفح بيتجاهل أي مسافات أو أسطر فاضية زيادة جوه `<p>`؛ لو عايز الكلام يظهر بنفس المسافات والأسطر بالضبط استخدم `<pre>`.',
      'أشهر وسوم التنسيق: `<strong>` و`<b>` للخط العريض، `<em>` و`<i>` للمائل، `<mark>` للتظليل الأصفر، `<del>` للكلام المشطوب، `<ins>` للي تحته خط، `<sub>` سفلي زي `H2O` و`<sup>` علوي زي `10²`.',
      'وسوم الاقتباس: `<q>` للاقتباس القصير بين علامتي تنصيص، `<blockquote>` لاقتباس فقرة كاملة، `<abbr title="...">` لعمل تلميح على الاختصارات، و`<bdo dir="rtl">` لعكس اتجاه النص.',
      'التعليقات بتتكتب بين `<!-- ... -->` عشان تسيب ملاحظة لنفسك في الكود وما بتظهرش خالص في الصفحة.'
    ],
    table: {
      headers: ['الوسم', 'بيعمل إيه؟', 'مثال سريع'],
      rows: [
        ['`<h1>` .. `<h6>`', 'عناوين الصفحة من الأكبر للأصغر', '`<h1>Main Title</h1>`'],
        ['`<strong>` / `<em>`', 'نص مهم (عريض) / نص مؤكد (مائل)', '`<strong>Warning!</strong>`'],
        ['`<sub>` / `<sup>`', 'حرف سفلي / حرف علوي', '`H<sub>2</sub>O` ، `10<sup>2</sup>`'],
        ['`<mark>` / `<del>`', 'تظليل بلون / نص مشطوب', '`<del>200</del> <ins>150</ins>`'],
        ['`<abbr>` / `<blockquote>`', 'اختصار بتلميح / اقتباس فقرة', '`<abbr title="World Wide Web">WWW</abbr>`']
      ]
    },
    liveDemo: {
      height: 128,
      html: `<h2 style="margin:0 0 6px;font-size:18px;">Heading H2</h2><p style="margin:0 0 6px;font-size:14px;"><strong>Strong</strong>, <em>Italic</em>, <mark style="background:#fef08a;padding:1px 4px;">Marked</mark>, <del>200 EGP</del> <ins>150 EGP</ins></p><p style="margin:0;font-size:14px;">Formula: H<sub>2</sub>O &nbsp;|&nbsp; Power: 10<sup>2</sup> &nbsp;|&nbsp; Hover: <abbr title="World Wide Web">WWW</abbr></p>`
    }
  },
  {
    id: 'html-colors-links-paths',
    pillar: 'html',
    badge: 'HTML 03',
    title: 'الألوان والروابط ومسارات الملفات',
    subtitle: 'HTML Colors, Hyperlinks, Bookmarks & File Paths',
    summary:
      'نقدر نكتب الألوان في الويب بالاسم أو بالأرقام (`RGB`, `HEX`, `RGBA`)، وبنستخدم وسم `<a>` عشان نربط بين الصفحات أو نعمل زرار ينقلك لجزء معين في نفس الصفحة.',
    keyPoints: [
      'طرق كتابة الألوان: أسماء جاهزة زي `Tomato`، أو `rgb(255, 99, 71)`، أو `rgba(..., 0.5)` لو عايز شفافية، أو `HEX` زي `#ff6347`.',
      'وسم `<a href="URL">` بيعمل رابط، وخاصية `target` بتحدد يتفتح فين: `_self` في نفس التبويب (الافتراضي)، و`_blank` في تبويب جديد.',
      'لو عايز رابط ينقلك لفقرة تحت في نفس الصفحة (Bookmark): بتدي للفقرة `id="chapter4"` وتكتب الرابط `<a href="#chapter4">`.',
      'المسار المطلق (Absolute URL) بيبدأ بـ `https://...` لموقع خارجي، أما المسار النسبي (Relative Path) فبيشاور على ملف جوه مشروعك زي `images/pic.jpg` أو `../style.css` (للرجوع مجلد لورا).'
    ],
    codeExample: {
      lang: 'html',
      title: 'روابط خارجية ومرجعية (Bookmarks) وصورة كرابط',
      code: `<!-- فتح رابط في تبويب جديد -->
<a href="https://www.w3schools.com" target="_blank">Visit W3Schools</a>

<!-- رابط مرجعي للانتقال لقسم داخل نفس الصفحة -->
<a href="#chapter4">Jump to Chapter 4</a>
<h2 id="chapter4">Chapter 4</h2>

<!-- استخدام صورة كرابط -->
<a href="about.html">
  <img src="images/logo.png" alt="Site Logo" width="120">
</a>`
    },
    liveDemo: {
      height: 118,
      html: `<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:10px;"><a href="#chapter4" style="color:#0284c7;font-weight:700;">Jump to Chapter 4 ↓</a><span style="color:#94a3b8;">|</span><a href="https://www.w3schools.com" target="_blank" style="color:#ea580c;font-weight:700;">Visit W3Schools ↗</a></div><div style="display:flex;gap:8px;flex-wrap:wrap;"><span style="background:tomato;color:#fff;padding:4px 10px;border-radius:6px;font-size:12px;font-weight:700;">Tomato</span><span style="background:#0284c7;color:#fff;padding:4px 10px;border-radius:6px;font-size:12px;font-weight:700;">#0284c7</span><span style="background:rgba(255,99,71,0.45);color:#0f172a;padding:4px 10px;border-radius:6px;font-size:12px;font-weight:700;">rgba(..., 0.45)</span></div>`
    }
  },
  {
    id: 'html-images-iframes',
    pillar: 'html',
    badge: 'HTML 04',
    title: 'الصور والإطارات المضمّنة (Images & Iframes)',
    subtitle: 'HTML Images, Attributes & Inline Frames',
    summary:
      'وسم `<img>` بيعرض الصور في الصفحة (وهو عنصر فاضي بدون وسم إغلاق)، ووسم `<iframe>` بيفتحلك صفحة ويب كاملة جوه مربع صغير داخل صفحتك.',
    keyPoints: [
      'أهم خصائص `<img>`: خاصية `src` لمكان الصورة، و`alt` للنص البديل اللي بيظهر لو الصورة ما اتحملتش (ومهم جداً لمحركات البحث)، و`width` و`height`.',
      'الأفضل تحديد أبعاد الصورة بـ `style="width:200px; height:150px;"` عشان قواعد CSS التانية ما تغيرش مقاسها بالغلط.',
      'وسم `<iframe src="page.html" width="400" height="250">` بيعرض صفحة جوه صفحة، وتقدر تشيل الإطار بتاعه بـ `style="border:none;"`.',
      'تقدر تخلي رابط `<a>` يفتح جوه `iframe` معين لو إدّيت للإطار `name="iframe_a"` وكتبت على الرابط `target="iframe_a"`.'
    ],
    codeExample: {
      lang: 'html',
      title: 'استهداف Iframe باستخدام رابط',
      code: `<iframe src="demo.html" name="iframe_a" width="400" height="200"
        style="border:2px solid #0f172a;" title="Preview Frame"></iframe>

<p>
  <a href="https://example.com" target="iframe_a">Open inside Iframe</a>
</p>`
    },
    liveDemo: {
      height: 136,
      html: `<div style="border:2px solid #0f172a;border-radius:6px;padding:10px 12px;background:#f8fafc;margin-bottom:8px;"><div style="font-size:11px;font-weight:700;color:#64748b;margin-bottom:4px;">iframe name="iframe_a"</div><div id="box" style="font-size:13px;font-weight:600;color:#0f172a;">Page loaded inside the embedded frame (demo.html)</div></div><a href="#" onclick="document.getElementById('box').textContent='Target page opened inside iframe_a!';return false;" style="color:#0284c7;font-size:13px;font-weight:700;">Open inside Iframe (target="iframe_a")</a>`
    }
  },
  {
    id: 'html-tables',
    pillar: 'html',
    badge: 'HTML 05',
    title: 'الجداول ودمج الخلايا (HTML Tables)',
    subtitle: 'Tables, Headers, Captions, Colspan & Rowspan',
    summary:
      'الجداول بنستخدمها لما نحتاج نرتب بيانات في صفوف وأعمدة: `<table>` للجدول كله، `<tr>` لكل صف، `<th>` لعناوين الأعمدة (بتظهر عريضة وفي النص)، و`<td>` للبيانات العادية.',
    keyPoints: [
      'لو عايز تكتب عنوان للجدول استخدم `<caption>` وحطه **مباشرة** بعد وسم `<table>`.',
      'لو عايز تدمج عمودين في خلية واحدة استخدم `colspan="2"`، ولو عايز تدمج صفين فوق بعض استخدم `rowspan="2"`.',
      'عشان حدود الجدول ما تبقاش خطين مزدوجين وشكلها وحش، بنكتب في CSS: `border-collapse: collapse;`.',
      'تقدر تدي مسافة مريحة جوه الخلايا بـ `padding` وتخلي عناوين `<th>` على الشمال بـ `text-align: left;`.'
    ],
    codeExample: {
      lang: 'html',
      title: 'جدول منظم مع عنوان ودمج أعمدة (colspan)',
      code: `<table>
  <caption>Student Grades</caption>
  <tr>
    <th>Name</th>
    <th colspan="2">Courses</th>
  </tr>
  <tr>
    <td>Ahmed</td>
    <td>HTML</td>
    <td>CSS</td>
  </tr>
</table>`
    },
    liveDemo: {
      height: 122,
      html: `<table><caption>Student Grades</caption><tr><th>Name</th><th colspan="2">Courses</th></tr><tr><td>Ahmed</td><td>HTML</td><td>CSS</td></tr></table>`,
      css: `table{width:100%;border-collapse:collapse;font-size:13px;}caption{font-weight:700;margin-bottom:6px;color:#0f172a;}th,td{border:1px solid #94a3b8;padding:6px 10px;text-align:left;}th{background:#f1f5f9;}`
    },
    examTip:
      'تذكّر دائماً: `colspan` بيدمج أعمدة بالعرض، و`rowspan` بيدمج صفوف بالطول، و`<caption>` بيتكتب مباشرة بعد `<table>`.'
  },
  {
    id: 'html-lists-block-inline',
    pillar: 'html',
    badge: 'HTML 06',
    title: 'القوائم والعناصر الكتلية والسطرية (Lists, Block & Inline)',
    subtitle: 'Unordered, Ordered, Description Lists & Layout Display',
    summary:
      'القوائم في HTML ليها 3 أنواع، وكمان كل عنصر في الصفحة بيكون بطبعه إما **كتلي (Block)** بياخد السطر كله، أو **سطري (Inline)** بياخد على قد كلامه بس.',
    keyPoints: [
      'القائمة النقطية `<ul>` بتتحكم في شكل النقطة بـ `list-style-type` (`disc`, `circle`, `square`, `none`)، والقائمة المرقمة `<ol>` بتختار نوع الترقيم بـ `type` (`1`, `A`, `a`, `I`).',
      'قائمة الوصف `<dl>` بتتكون من المصطلح `<dt>` وتحته شرحه `<dd>`، وتقدر تحط قائمة جوه قائمة تانية (Nested Lists).',
      'العنصر الكتلي (Block) بيبدأ دايماً في سطر جديد ويمتد بعرض الصفحة كله زي: `<div>`, `<p>`, `<h1>`–`<h6>`, `<table>`, `<ul>`.',
      'العنصر السطري (Inline) بيقعد جنب أخواته في نفس السطر وياخد عرض محتواه بس زي: `<span>`, `<a>`, `<img>`, `<b>`, `<input>`.',
      'بنستخدم `<div>` عشان نجمع قسم كامل مع بعضه، وبنستخدم `<span>` عشان نلوّن أو ننسق كلمة واحدة جوه جملة.'
    ],
    codeExample: {
      lang: 'html',
      title: 'القوائم الثلاث مع حاويات div و span',
      code: `<div class="box">
  <p>Web tracks include <span class="highlight">Frontend</span> &amp; Backend:</p>
  <ol type="A">
    <li>HTML5</li>
    <li>CSS3</li>
  </ol>
  <dl>
    <dt>HTML</dt>
    <dd>Defines the structure of web pages.</dd>
  </dl>
</div>`
    },
    liveDemo: {
      height: 168,
      html: `<div style="border:2px solid #cbd5e1;border-radius:8px;padding:10px 12px;background:#f8fafc;font-size:13px;"><p style="margin:0 0 6px;">Web tracks include <span style="background:#fef08a;padding:1px 5px;border-radius:4px;font-weight:700;">Frontend</span> &amp; Backend:</p><ol type="A" style="margin:0 0 8px;padding-left:22px;"><li>HTML5</li><li>CSS3</li></ol><dl style="margin:0;"><dt style="font-weight:700;color:#0284c7;">HTML</dt><dd style="margin:2px 0 0 16px;color:#334155;">Defines the structure of web pages.</dd></dl></div>`
    }
  },
  {
    id: 'html-class-id-dom',
    pillar: 'html',
    badge: 'HTML 07',
    title: 'خصائص class و id والربط مع DOM (getElementById)',
    subtitle: 'Class Attribute, Unique ID & Inline DOM/JavaScript Bridge',
    summary:
      'بنستخدم `class` و`id` عشان نسمّي العناصر في الصفحة؛ بحيث CSS تعرف تنسّقها، وJavaScript تعرف تمسك العنصر وتغيّر نصه أو لونه وقت ما المستخدم يضغط على زرار.',
    keyPoints: [
      'الـ `class` تقدر تكرره على أي عدد من العناصر (`<h2 class="city">` و`<p class="city">`)، وممكن العنصر الواحد ياخد أكتر من class بينهم مسافة زي `class="city main"`.',
      'الـ `id` لازم يكون **فريد** (لعنصر واحد بس في الصفحة كلها)، بدون مسافات، وحساس لحالة الحروف.',
      'في CSS بنستهدف الـ class بنقطة (`.city`) وبنستهدف الـ id بشباك (`#myHeader`).',
      'في JavaScript بنمسك العنصر اللي ليه `id` بـ `document.getElementById("myHeader")` ونغير كلامه بـ `.innerHTML` أو شكله بـ `.style`.',
      'خاصية `onclick="displayResult()"` بتربط الزرار بدالة JavaScript تتنفذ فور الضغط عليه.'
    ],
    codeExample: {
      lang: 'html',
      title: 'تعديل عنصر باستخدام id و document.getElementById و onclick',
      code: `<h1 id="myHeader">Hello World!</h1>
<button type="button" onclick="displayResult()">Change text</button>

<script>
function displayResult() {
  document.getElementById("myHeader").innerHTML = "Have a nice day!";
}
</script>`
    },
    liveDemo: {
      height: 102,
      html: `<h3 id="myHeader" style="margin:0 0 8px;color:#0f172a;">Hello World!</h3><button type="button" onclick="document.getElementById('myHeader').innerHTML='Have a nice day!'" style="padding:6px 12px;background:#ea580c;color:#fff;border:none;border-radius:6px;font-weight:700;cursor:pointer;">Change text</button>`
    },
    examTip:
      'نقطة امتحانية مضمونة: `id` لعنصر واحد فقط (`#id` و`getElementById`)، أما `class` فيتكرر على عدة عناصر (`.class`).'
  },
  {
    id: 'html-head-symbols',
    pillar: 'html',
    badge: 'HTML 08',
    title: 'عناصر الرأس (<head>) والرموز والكيانات (Entities)',
    subtitle: 'HTML Head, Meta Viewport & Character Entities',
    summary:
      'قسم `<head>` هو مكان الإعدادات الخلفية للصفحة (ما بيظهرش جوه جسم الصفحة)، لكنه بيضبط عنوان التبويب ودعم العربي والتجاوب مع الموبايل وربط ملفات CSS.',
    keyPoints: [
      'أهم الوسوم جوه `<head>`: `<title>` (عنوان التبويب)، `<meta>`، `<link>` (لربط ملف CSS خارجي)، `<style>`، و`<script>`.',
      'وسم `<meta charset="UTF-8">` بيخلي المتصفح يعرض العربي صح بدون حروف غريبة، و`<meta name="viewport" ...>` بيخلي الصفحة متظبطة على الموبايل.',
      'لو عايز تعرض رموز محجوزة زي `<` أو `>` ككلام عادي ومش كوسم، بنكتبها ككيانات (Entities): `&lt;` و`&gt;` و`&amp;` و`&copy;` و`&nbsp;`.'
    ],
    table: {
      headers: ['الرمز', 'الكيان بالاسم (Entity)', 'الرقم العشري'],
      rows: [
        ['`<` (أصغر من)', '`&lt;`', '`&#60;`'],
        ['`>` (أكبر من)', '`&gt;`', '`&#62;`'],
        ['`&` (علامة و)', '`&amp;`', '`&#38;`'],
        ['`©` (حقوق النشر)', '`&copy;`', '`&#169;`'],
        ['مسافة ثابتة', '`&nbsp;`', '`&#160;`']
      ]
    },
    liveDemo: {
      height: 82,
      html: `<div style="font-size:14px;display:flex;flex-direction:column;gap:6px;"><div>Writing tags as text: <code>&lt;p&gt;Hello &amp; Welcome&lt;/p&gt;</code></div><div>Copyright entity: <strong>&copy; 2026 IT 201</strong></div></div>`
    }
  },
  {
    id: 'html-forms-inputs',
    pillar: 'html',
    badge: 'HTML 09',
    title: 'النماذج (Forms) وعناصر الإدخال وخصائصها',
    subtitle: 'HTML Forms, GET vs POST, Input Types & Validation Attributes',
    summary:
      'النماذج `<form>` هي الطريقة اللي بنجمع بيها بيانات المستخدم (زي تسجيل الدخول أو التسجيل) ونبعتها للسيرفر. وأهم قاعدة: أي حقل بدون خاصية `name` قيمته مش بتتبعت!',
    keyPoints: [
      'خاصية `action` بتحدد الصفحة اللي هتستقبل البيانات، و`method` بتحدد طريقة الإرسال: `GET` بتظهر البيانات في الرابط ومحدودة الحجم، أما `POST` فبتبعت البيانات مخفية جوه الطلب ودي الآمنة لكلمات المرور.',
      'أهم عناصر النموذج: `<input>`، `<label for="...">`، `<select>` و`<option>` للقائمة المنسدلة، `<textarea>` للنصوص الطويلة، `<button>`، و`<fieldset>` مع `<legend>`.',
      'أهم أنواع `<input>`: `text`، `password`، `radio` (اختيار واحد بس لما ياخدوا نفس الـ `name`)، `checkbox` (اختيارات متعددة)، `email`، `number`، `date`، و`submit`.',
      'أهم خصائص التحكم: `placeholder` (نص تلميحي)، `required` (إجباري)، `readonly` (للقراءة فقط بس قيمته بتتبعت)، و`disabled` (معطّل وقيمته مش بتتبعت خالص).'
    ],
    codeExample: {
      lang: 'html',
      title: 'نموذج تسجيل متكامل بأهم العناصر والخصائص',
      code: `<form action="/register" method="post">
  <fieldset>
    <legend>Student Registration</legend>
    <label for="uname">Username:</label>
    <input type="text" id="uname" name="username" placeholder="Enter name" required>

    <label for="email">Email:</label>
    <input type="email" id="email" name="email" required>

    <label>Track:</label>
    <input type="radio" name="track" value="web" checked> Web
    <input type="radio" name="track" value="db"> Database

    <select name="level">
      <option value="2">Level 2</option>
      <option value="3">Level 3</option>
    </select>

    <button type="submit">Register</button>
  </fieldset>
</form>`
    },
    liveDemo: {
      height: 185,
      html: `<form onsubmit="event.preventDefault();document.getElementById('fmsg').textContent='Form submitted cleanly!';"><fieldset style="border:1.5px solid #94a3b8;border-radius:8px;padding:10px 12px;font-size:13px;"><legend style="font-weight:700;padding:0 6px;">Student Registration</legend><div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;"><input type="text" placeholder="Enter name" style="padding:5px 8px;border:1px solid #94a3b8;border-radius:5px;" /><input type="email" placeholder="student@uni.edu" style="padding:5px 8px;border:1px solid #94a3b8;border-radius:5px;" /></div><div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;"><label><input type="radio" name="tr" checked /> Web</label><label><input type="radio" name="tr" /> Database</label><select style="padding:4px 8px;border:1px solid #94a3b8;border-radius:5px;"><option>Level 2</option><option>Level 3</option></select><button type="submit" style="padding:5px 12px;background:#0284c7;color:#fff;border:none;border-radius:5px;font-weight:700;cursor:pointer;">Register</button></div><div id="fmsg" style="margin-top:6px;color:#059669;font-weight:700;font-size:12px;"></div></fieldset></form>`
    },
    examTip:
      'فرق امتحاني شهير: الحقل الـ `readonly` بتتبعت قيمته مع النموذج، أما الـ `disabled` فلا بتتبعت قيمته أبداً. وحذف خاصية `name` بيمنع إرسال الحقل!'
  }
];
