import { LessonCard } from '../types';

export const htmlLessons: LessonCard[] = [
  {
    id: 'html-intro-structure',
    pillar: 'html',
    badge: 'HTML 01',
    title: 'بنية مستند HTML والعناصر الأساسية',
    subtitle: 'HTML Document Structure & Core Elements',
    summary:
      'لغة `HTML` (`Hyper Text Markup Language`) هي اللغة القياسية لوصف **هيكل ومحتوى** صفحات الويب. المتصفح لا يعرض الوسوم (`Tags`) نفسها، بل يقرأها ليفهم كيف يعرض العناوين والفقرات والروابط والصور.',
    keyPoints: [
      'إعلان `<!DOCTYPE html>` يُكتب في أول سطر ليخبر المتصفح أن الصفحة مكتوبة بمعيار `HTML5` (وهو غير حساس لحالة الأحرف `Case-insensitive`).',
      'العنصر `<html>` هو الجذر (`Root Element`)، وبداخله قسمان رئيسيان: `<head>` (للبيانات الوصفية والعنوان والروابط) و`<body>` (للمحتوى الظاهر للمستخدم).',
      'العناصر الفارغة (`Empty Elements`) مثل `<br>` و`<hr>` و`<img>` و`<input>` ليس لها وسم إغلاق ولا محتوى داخلي.',
      'وسوم `HTML` غير حساسة لحالة الأحرف (`<P>` يساوي `<p>`)، لكن القاعدة القياسية والموصى بها هي كتابتها بأحرف صغيرة (`lowercase`).',
      'الخصائص (`Attributes`) تُكتب دائماً داخل وسم البداية (`Start Tag`) بصيغة `name="value"` لإضافة معلومات إضافية للعنصر.'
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
    examTip:
      'سؤال متكرر في الامتحان: الفرق بين `<!DOCTYPE html>` و`<html>` — الأول إعلان لنوع المستند وليس وسماً، بينما `<html>` هو العنصر الجذري.'
  },
  {
    id: 'html-headings-formatting',
    pillar: 'html',
    badge: 'HTML 02',
    title: 'العناوين والفقرات وتنسيق النصوص والاقتباسات',
    subtitle: 'Headings, Paragraphs, Text Formatting & Quotations',
    summary:
      'توفّر `HTML` ستة مستويات للعناوين من `<h1>` (الأكبر والأهم) إلى `<h6>` (الأصغر)، بالإضافة لوسوم تنسيق نصي ذات معنى دلالي ووسوم اقتباس وتعليقات.',
    keyPoints: [
      'المتصفح يتجاهل المسافات والأسطر الزائدة داخل `<p>`؛ للحفاظ على المسافات والأسطر كما هي نستخدم `<pre>`.',
      'وسوم التنسيق الأساسية: `<b>` و`<strong>` (خط عريض مع أهمية دلالية في `strong`)، `<i>` و`<em>` (مائل مع توكيد في `em`)، `<mark>` (تمييز)، `<small>`، `<del>` (مشطوب)، `<ins>` (تحته خط)، `<sub>` (سفلي مثل `H2O`) و`<sup>` (علوي مثل `X2`).',
      'وسوم الاقتباس (`Quotations`): `<q>` للاقتباس القصير، `<blockquote>` للاقتباس الطويل، `<abbr title="...">` للاختصارات، `<address>` لمعلومات التواصل، `<bdo dir="rtl">` لعكس اتجاه النص.',
      'التعليقات في `HTML` تُكتب بصيغة `<!-- Comment here -->` ولا تظهر في المتصفح لكنها تفيد في توثيق الكود.'
    ],
    table: {
      headers: ['الوسم', 'الوظيفة الدلالية', 'مثال استخدام'],
      rows: [
        ['`<h1>` .. `<h6>`', 'عناوين الصفحة بتدرج الأهمية', '`<h1>Main Title</h1>`'],
        ['`<strong>` / `<em>`', 'نص مهم (عريض) / نص مؤكد (مائل)', '`<strong>Warning!</strong>`'],
        ['`<sub>` / `<sup>`', 'نص سفلي / نص علوي', '`H<sub>2</sub>O` ، `10<sup>2</sup>`'],
        ['`<mark>` / `<del>`', 'تمييز بلون / نص محذوف مشطوب', '`<del>200</del> <ins>150</ins>`'],
        ['`<abbr>` / `<blockquote>`', 'اختصار مع تلميح / اقتباس فقرة', '`<abbr title="World Wide Web">WWW</abbr>`']
      ]
    }
  },
  {
    id: 'html-colors-links-paths',
    pillar: 'html',
    badge: 'HTML 03',
    title: 'الألوان والروابط ومسارات الملفات',
    subtitle: 'HTML Colors, Hyperlinks, Bookmarks & File Paths',
    summary:
      'يمكن تمثيل الألوان في الويب بأسماء قياسية أو بصيغ رقمية دقيقة (`RGB`, `HEX`, `HSL`, `RGBA`, `HSLA`)، كما تربط الروابط `<a>` بين الصفحات والمواقع والأقسام الداخلية.',
    keyPoints: [
      'صيغ الألوان: أسماء مثل `Tomato`، أو `rgb(255, 99, 71)`، أو `rgba(255, 99, 71, 0.5)` مع شفافية `alpha` من `0.0` إلى `1.0`، أو `HEX` مثل `#ff6347`، أو `hsl(9, 100%, 64%)`.',
      'الوسم `<a href="URL">` ينشئ رابطاً، وخاصية `target` تحدد مكان الفتح: `_self` (نفس التبويب — الافتراضي)، `_blank` (تبويب جديد)، `_parent`، `_top`.',
      'الروابط المرجعية (`Bookmarks`) داخل نفس الصفحة: نضع `id="C4"` على العنصر المستهدف، ثم نربطه عبر `<a href="#C4">Jump to Chapter 4</a>`.',
      'المسارات المطلقة (`Absolute URL`) تبدأ بـ `https://...`، أما المسارات النسبية (`Relative Paths`) فتشير لملف داخل نفس المشروع مثل `images/pic.jpg` أو `../style.css` (للرجوع مجلد للخلف).'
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
    }
  },
  {
    id: 'html-images-iframes',
    pillar: 'html',
    badge: 'HTML 04',
    title: 'الصور والإطارات المضمّنة (Images & Iframes)',
    subtitle: 'HTML Images, Attributes & Inline Frames',
    summary:
      'الوسم `<img>` عنصر فارغ يعرض الصور داخل الصفحة، بينما يتيح الوسم `<iframe>` عرض صفحة ويب كاملة داخل إطار مضمّن في الصفحة الحالية.',
    keyPoints: [
      'أهم خصائص `<img>`: خاصية `src` لمسار الصورة، وخاصية `alt` للنص البديل (تظهر إذا فشل تحميل الصورة ومهمة لإمكانية الوصول ومحركات البحث)، و`width` و`height`.',
      'يمكن تحديد أبعاد الصورة عبر خصائص `width`/`height` أو عبر `style="width:200px; height:150px;"` (الأخير يمنع قواعد `CSS` العامة من تشويه الأبعاد).',
      'الإطار المضمّن `<iframe src="page.html" width="400" height="250" title="..."></iframe>` يعرض صفحة داخل صفحة، ويمكن إزالة حدوده بـ `style="border:none;"`.',
      'يمكن جعل رابط `<a>` يفتح داخل `iframe` محدد بإعطاء الإطار `name="iframe_a"` ووضع `target="iframe_a"` على الرابط.'
    ],
    codeExample: {
      lang: 'html',
      title: 'استهداف Iframe باستخدام رابط',
      code: `<iframe src="demo.html" name="iframe_a" width="400" height="200"
        style="border:2px solid #0f172a;" title="Preview Frame"></iframe>

<p>
  <a href="https://example.com" target="iframe_a">Open inside Iframe</a>
</p>`
    }
  },
  {
    id: 'html-tables',
    pillar: 'html',
    badge: 'HTML 05',
    title: 'الجداول ودمج الخلايا (HTML Tables)',
    subtitle: 'Tables, Headers, Captions, Colspan & Rowspan',
    summary:
      'تُستخدم الجداول لتنظيم البيانات في صفوف وأعمدة باستخدام `<table>` و`<tr>` (صف) و`<th>` (خلية عنوان عريضة ومتوسطة) و`<td>` (خلية بيانات).',
    keyPoints: [
      'الوسم `<caption>` يضيف عنواناً للجدول ويجب وضعه **مباشرةً** بعد وسم `<table>` الافتتاحي.',
      'لدمج عدة أعمدة في خلية واحدة نستخدم الخاصية `colspan="2"`، ولدمج عدة صفوف في خلية واحدة نستخدم `rowspan="2"`.',
      'لتوحيد حدود الجدول بدون خطوط مزدوجة نستخدم في `CSS` الخاصية `border-collapse: collapse;`.',
      'لإضافة مسافة داخل الخلايا نستخدم `padding`، ولمحاذاة عناوين `<th>` لليسار نستخدم `text-align: left;`.'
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
      height: 118,
      html: `<table><caption>Student Grades</caption><tr><th>Name</th><th colspan="2">Courses</th></tr><tr><td>Ahmed</td><td>HTML</td><td>CSS</td></tr></table>`,
      css: `table{width:100%;border-collapse:collapse;font-size:13px;}caption{font-weight:700;margin-bottom:6px;color:#0f172a;}th,td{border:1px solid #94a3b8;padding:6px 10px;text-align:left;}th{background:#f1f5f9;}`
    },
    examTip:
      'تذكّر دائماً: `colspan` يدمج أفقياً عبر الأعمدة، بينما `rowspan` يدمج عمودياً عبر الصفوف، و`<caption>` يُكتب مباشرة بعد `<table>`.'
  },
  {
    id: 'html-lists-block-inline',
    pillar: 'html',
    badge: 'HTML 06',
    title: 'القوائم والعناصر الكتلية والسطرية (Lists, Block & Inline)',
    subtitle: 'Unordered, Ordered, Description Lists & Layout Display',
    summary:
      'تنقسم القوائم في `HTML` إلى 3 أنواع رئيسية، كما تنقسم عناصر الصفحة بطبيعتها إلى عناصر كتلية (`Block-level`) وعناصر سطرية (`Inline`).',
    keyPoints: [
      'القائمة غير المرتبة `<ul>` (نقطية) وتُغيّر شكل النقاط بـ `list-style-type` (`disc`, `circle`, `square`, `none`)، والقائمة المرتبة `<ol>` وتقبل خاصية `type` (`1`, `A`, `a`, `I`, `i`) و`start`.',
      'قائمة الوصف `<dl>` تتكون من المصطلح `<dt>` ووصفه `<dd>`. ويمكن تداخل القوائم (`Nested Lists`) بوضع `<ul>` داخل `<li>`.',
      'العنصر الكتلي (`Block`) يبدأ دائماً على سطر جديد ويمتد بعرض الصفحة بالكامل مثل: `<div>`, `<p>`, `<h1>`–`<h6>`, `<table>`, `<ul>`, `<form>`.',
      'العنصر السطري (`Inline`) لا يبدأ سطراً جديداً ويأخذ فقط عرض محتواه مثل: `<span>`, `<a>`, `<img>`, `<b>`, `<input>`, `<label>`.',
      'العنصر `<div>` هو الحاوية الكتلية الأشهر لتجميع أقسام الصفحة، بينما `<span>` هو الحاوية السطرية لتنسيق جزء محدد داخل النص.'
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
    }
  },
  {
    id: 'html-class-id-dom',
    pillar: 'html',
    badge: 'HTML 07',
    title: 'خصائص class و id والربط مع DOM (getElementById)',
    subtitle: 'Class Attribute, Unique ID & Inline DOM/JavaScript Bridge',
    summary:
      'تُستخدم `class` و`id` لتسمية عناصر `HTML` حتى تتمكن `CSS` من تنسيقها و`JavaScript` من الوصول إليها وتعديل محتواها أو الاستجابة لأحداثها.',
    keyPoints: [
      'خاصية `class` يمكن تكرارها على عدة عناصر مختلفة (`<h2 class="city">` و`<p class="city">`)، كما يمكن للعنصر الواحد أن يحمل أكثر من كلاس مفصولة بمسافة مثل `class="city main"`.',
      'خاصية `id` يجب أن تكون **فريدة** داخل الصفحة بالكامل (`Unique`)، ولا تحتوي على مسافات، وهي حساسة لحالة الأحرف (`Case-sensitive`).',
      'في `CSS` نختار الكلاس بالنقطة (`.city`) ونختار المعرّف بعلامة الشباك (`#myHeader`).',
      'في `JavaScript` المدمجة داخل صفحات `HTML`، نصل لأي عنصر يملك `id` عبر الدالة `document.getElementById("myHeader")` ثم نغيّر نصه بـ `.innerHTML` أو تنسيقه بـ `.style`.',
      'الأحداث السطرية (`Inline Event Attributes`) مثل `onclick="displayResult()"` تربط زر `HTML` مباشرة بدالة داخل وسم `<script>`.'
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
      height: 98,
      html: `<h3 id="myHeader" style="margin:0 0 8px;color:#0f172a;">Hello World!</h3><button type="button" onclick="document.getElementById('myHeader').innerHTML='Have a nice day!'" style="padding:6px 12px;background:#ea580c;color:#fff;border:none;border-radius:6px;font-weight:700;cursor:pointer;">Change text</button>`
    },
    examTip:
      'نقطة امتحانية مضمونة: `id` فريد لعنصر واحد فقط ويُستخدم في `#id` و`Bookmarks` و`document.getElementById()`، بينما `class` قابل للتكرار على عدة عناصر.'
  },
  {
    id: 'html-head-symbols',
    pillar: 'html',
    badge: 'HTML 08',
    title: 'عناصر الرأس (<head>) والرموز والكيانات (Entities)',
    subtitle: 'HTML Head, Meta Viewport & Character Entities',
    summary:
      'قسم `<head>` هو الحاوية الخاصة بالبيانات الوصفية (`Metadata`) التي لا تظهر في جسم الصفحة لكنها تتحكم في الترميز والعنوان والاستجابة للموبايل وملفات التنسيق.',
    keyPoints: [
      'أهم عناصر `<head>`: `<title>` (إجباري ويظهر في تبويب المتصفح)، `<meta>`، `<link>` (لربط ملف `CSS` خارجي)، `<style>` (للتنسيق الداخلي)، `<script>`، و`<base>`.',
      'الوسم `<meta charset="UTF-8">` يضمن دعم اللغة العربية وجميع الرموز، و`<meta name="viewport" content="width=device-width, initial-scale=1.0">` يجعل الصفحة متجاوبة على الهواتف.',
      'الرموز المحجوزة في `HTML` تُكتب ككيانات (`Entities`) حتى لا يفسرها المتصفح كوسوم: `&lt;` (`<`)، `&gt;` (`>`)، `&amp;` (`&`)، `&nbsp;` (مسافة غير منكسرة)، `&copy;` (`©`).'
    ],
    table: {
      headers: ['الرمز', 'الكيان بالاسم (Entity Name)', 'الرقم العشري'],
      rows: [
        ['`<` (أصغر من)', '`&lt;`', '`&#60;`'],
        ['`>` (أكبر من)', '`&gt;`', '`&#62;`'],
        ['`&` (علامة و)', '`&amp;`', '`&#38;`'],
        ['`©` (حقوق النشر)', '`&copy;`', '`&#169;`'],
        ['مسافة ثابتة', '`&nbsp;`', '`&#160;`']
      ]
    }
  },
  {
    id: 'html-forms-inputs',
    pillar: 'html',
    badge: 'HTML 09',
    title: 'النماذج (Forms) وعناصر الإدخال وخصائصها',
    subtitle: 'HTML Forms, GET vs POST, Input Types & Validation Attributes',
    summary:
      'تُستخدم النماذج `<form>` لجمع مدخلات المستخدم وإرسالها إلى الخادم (`Server`). يجب أن يحتوي كل حقل على خاصية `name` وإلا فلن تُرسل قيمته عند الإرسال.',
    keyPoints: [
      'خاصية `action` تحدد صفحة الخادم المستقبِلة للبيانات، وخاصية `method` تحدد طريقة الإرسال: `GET` (تُظهر البيانات في رابط الـ `URL` ومحدودة بـ ~3000 حرف ولا تُستخدم للبيانات الحساسة) مقابل `POST` (تُرسل البيانات داخل جسم الطلب بشكل آمن بدون حد حجم).',
      'عناصر النموذج الأساسية: `<input>`، `<label for="...">`، `<select>` مع `<option>`، `<textarea>`، `<button type="submit|button|reset">`، `<fieldset>` مع `<legend>`، و`<datalist>`.',
      'أهم أنواع `<input>`: `text` (الافتراضي)، `password`، `radio` (اختيار واحد فقط بنفس الـ `name`)، `checkbox` (اختيارات متعددة)، `email`، `number`، `date`، `color`، `range`، `file`، `submit`، `reset`.',
      'أهم خصائص الإدخال: `value` (القيمة المبدئية)، `placeholder` (نص تلميحي)، `required` (حقل إجباري)، `readonly` (للقراءة فقط وتُرسل قيمته)، `disabled` (معطّل ولا تُرسل قيمته)، `maxlength`، `min` و`max` و`step`، `pattern`، `autofocus`، `multiple`.'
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
    examTip:
      'فرق امتحاني شهير: الحقل ذو الخاصية `readonly` تُرسل قيمته مع النموذج، أما الحقل ذو الخاصية `disabled` فلا تُرسل قيمته أبداً. كما أن حذف خاصية `name` يمنع إرسال قيمة الحقل!'
  }
];
