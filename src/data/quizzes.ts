import { ExamDefinition, QuizQuestion } from '../types';

export const quizQuestions: QuizQuestion[] = [
  // HTML (10 questions)
  {
    id: 'q-html-01',
    category: 'html',
    question: 'ما هي الوظيفة الصحيحة للسطر `<!DOCTYPE html>` في أول ملف `HTML`؟',
    options: [
      'إنشاء عنصر عنوان رئيسي للصفحة',
      'إخبار المتصفح بأن المستند مكتوب بمعيار `HTML5`',
      'ربط ملف `CSS` خارجي بالمستند',
      'إضافة تعليق لا يظهر للمستخدم'
    ],
    answerIndex: 1,
    explanation: '`<!DOCTYPE html>` ليس وسماً بل إعلان لنوع المستند يخبر المتصفح بتفسير الصفحة وفق معيار `HTML5`.'
  },
  {
    id: 'q-html-02',
    category: 'html',
    question: 'أي من الوسوم التالية يُعد عنصراً فارغاً (`Empty Element`) ليس له وسم إغلاق؟',
    options: ['`<p>`', '`<div>`', '`<br>`', '`<table>`'],
    answerIndex: 2,
    explanation: 'الوسم `<br>` عنصر فارغ ينشئ سطراً جديداً ولا يحتوي على محتوى أو وسم إغلاق، وكذلك `<hr>` و`<img>` و`<input>`.'
  },
  {
    id: 'q-html-03',
    category: 'html',
    question: 'أي قيمة للخاصية `target` في الوسم `<a>` تفتح الرابط في تبويب أو نافذة جديدة؟',
    options: ['`_self`', '`_blank`', '`_parent`', '`_top`'],
    answerIndex: 1,
    explanation: 'القيمة `_blank` تفتح الرابط في تبويب جديد، بينما `_self` هي القيمة الافتراضية وتفتح الرابط في نفس التبويب.'
  },
  {
    id: 'q-html-04',
    category: 'html',
    question: 'أين يجب وضع وسم `<caption>` داخل جدول `HTML`؟',
    options: [
      'في نهاية الجدول قبل `</table>` مباشرة',
      'مباشرة بعد وسم `<table>` الافتتاحي',
      'داخل وسم `<tr>` الأول',
      'داخل قسم `<head>`'
    ],
    answerIndex: 1,
    explanation: 'وفق معيار `HTML` والكتاب المرجعي، يجب إدراج `<caption>` مباشرةً بعد وسم `<table>` الافتتاحي.'
  },
  {
    id: 'q-html-05',
    category: 'html',
    question: 'لجعل خلية جدول تمتد عبر **عمودين** أفقياً، نستخدم الخاصية:',
    options: ['`rowspan="2"`', '`colspan="2"`', '`span="2"`', '`merge="2"`'],
    answerIndex: 1,
    explanation: '`colspan` تدمج الأعمدة أفقياً (`Columns`)، بينما `rowspan` تدمج الصفوف عمودياً (`Rows`).'
  },
  {
    id: 'q-html-06',
    category: 'html',
    question: 'أي مجموعة مما يلي تتكون بالكامل من عناصر سطرية (`Inline Elements`)؟',
    options: [
      '`<div>`, `<p>`, `<h1>`',
      '`<span>`, `<a>`, `<img>`',
      '`<ul>`, `<table>`, `<form>`',
      '`<div>`, `<span>`, `<table>`'
    ],
    answerIndex: 1,
    explanation: 'العناصر `<span>` و`<a>` و`<img>` عناصر سطرية لا تبدأ سطراً جديداً وتأخذ عرض محتواها فقط.'
  },
  {
    id: 'q-html-07',
    category: 'html',
    question: 'ما هي القيمة الافتراضية لخاصية `type` في الوسم `<input>` إذا تم حذفها؟',
    options: ['`password`', '`submit`', '`text`', '`button`'],
    answerIndex: 2,
    explanation: 'إذا لم تُحدد خاصية `type` في `<input>`، يعتمد المتصفح القيمة الافتراضية `text`.'
  },
  {
    id: 'q-html-08',
    category: 'html',
    question: 'لماذا لا يجب استخدام `method="GET"` عند إرسال كلمات المرور أو البيانات الحساسة في `<form>`؟',
    options: [
      'لأن `GET` لا تعمل مع المتصفحات الحديثة',
      'لأن `GET` تُظهر البيانات في رابط الـ `URL` بشكل مكشوف ومحدودة الطول',
      'لأن `GET` تحذف خاصية `name` من الحقول',
      'لأن `GET` تعمل فقط مع الصور'
    ],
    answerIndex: 1,
    explanation: 'طريقة `GET` تلحق البيانات كأزواج `name=value` في شريط العنوان `URL` فتكون مرئية للجميع ومحدودة بنحو 3000 حرف.'
  },
  {
    id: 'q-html-09',
    category: 'html',
    question: 'ما الفرق بين `readonly` و `disabled` في حقول الإدخال عند إرسال النموذج (`Submit`)؟',
    options: [
      'لا يوجد فرق بينهما',
      '`disabled` تُرسل قيمته بينما `readonly` لا تُرسل',
      '`readonly` تُرسل قيمته مع النموذج بينما `disabled` لا تُرسل قيمته أبداً',
      'كلاهما يسمح للمستخدم بكتابة نص جديد'
    ],
    answerIndex: 2,
    explanation: 'الحقل المعطّل `disabled` يُستثنى تماماً من البيانات المرسلة عند `Submit`، أما `readonly` فتُرسل قيمته بشكل طبيعي.'
  },
  {
    id: 'q-html-10',
    category: 'html',
    question: 'أي سطر `JavaScript` صحيح لتغيير نص العنصر `<h1 id="myHeader">Old</h1>`؟',
    code: '<h1 id="myHeader">Old</h1>',
    options: [
      '`document.getElementByClass("myHeader").innerHTML = "New";`',
      '`document.getElementById("myHeader").innerHTML = "New";`',
      '`window.getId("#myHeader").text = "New";`',
      '`document.getElement("myHeader").value = "New";`'
    ],
    answerIndex: 1,
    explanation: 'نصل للعنصر بمعرّفه الفريد عبر `document.getElementById("myHeader")` (بدون `#`) ونعدّل محتواه عبر `.innerHTML`.'
  },

  // CSS (10 questions)
  {
    id: 'q-css-01',
    category: 'css',
    question: 'أي خاصية `CSS` تتحكم في المسافة **الداخلية** بين نص العنصر وإطاره (`Border`)؟',
    options: ['`margin`', '`padding`', '`spacing`', '`border-width`'],
    answerIndex: 1,
    explanation: '`padding` هي الحشوة الداخلية بين المحتوى والحد، أما `margin` فهي الهامش الخارجي خارج الحد.'
  },
  {
    id: 'q-css-02',
    category: 'css',
    question: 'ما الشرط الأساسي لتوسيط عنصر كتلي (`div`) أفقياً باستخدام `margin: auto;`؟',
    options: [
      'إضافة `text-align: center;` فقط',
      'تحديد عرض للعنصر (`width`) أقل من عرض الحاوية',
      'تحويل العنصر إلى `display: inline;`',
      'استخدام `border-radius: 50%;`'
    ],
    answerIndex: 1,
    explanation: 'لكي يوزّع المتصفح الهامش الأيمن والأيسر بالتساوي عند `margin: auto;`، يجب أن يكون للعنصر `width` محدد.'
  },
  {
    id: 'q-css-03',
    category: 'css',
    question: 'في القيمة `rgba(12, 120, 55, 0.0)`، كيف سيظهر لون الخلفية؟',
    options: [
      'أخضر داكن معتم تماماً',
      'أسود تماماً',
      'شفاف تماماً (غير مرئي)',
      'أبيض ناصع'
    ],
    answerIndex: 2,
    explanation: 'قيمة `alpha = 0.0` تعني شفافية كاملة (`fully transparent`)، بينما `1.0` تعني إعتاماً كاملاً.'
  },
  {
    id: 'q-css-04',
    category: 'css',
    question: 'أي من خصائص الحدود التالية **إجبارية** لكي يظهر الحد حول العنصر؟',
    options: ['`border-radius`', '`border-color`', '`border-style`', '`border-width`'],
    answerIndex: 2,
    explanation: 'بدون تحديد `border-style` (مثل `solid` أو `dashed`) تظل قيمتها الافتراضية `none` ولا يُرسم أي حد.'
  },
  {
    id: 'q-css-05',
    category: 'css',
    question: 'ما وظيفة الخاصية `text-indent: 25px;` على الفقرة `<p>`؟',
    options: [
      'زيادة المسافة بين جميع الحروف',
      'إزاحة بداية **السطر الأول** فقط من الفقرة بمقدار `25px`',
      'إضافة هامش سفلي للفقرة',
      'توسيط الفقرة في الصفحة'
    ],
    answerIndex: 1,
    explanation: 'تُستخدم `text-indent` لعمل مسافة بادئة لأول سطر فقط في الفقرة.'
  },
  {
    id: 'q-css-06',
    category: 'css',
    question: 'ما الرقم المكافئ لقيمة `font-weight: bold;` في `CSS`؟',
    options: ['`300`', '`400`', '`700`', '`900`'],
    answerIndex: 2,
    explanation: 'في `CSS`، القيمة `400` تكافئ `normal` والقيمة `700` تكافئ `bold`.'
  },
  {
    id: 'q-css-07',
    category: 'css',
    question: 'لمنع تكرار صورة الخلفية وجعلها تظهر مرة واحدة فقط، نكتب:',
    options: [
      '`background-tile: none;`',
      '`background-repeat: no-repeat;`',
      '`background-position: once;`',
      '`background-image: single;`'
    ],
    answerIndex: 1,
    explanation: 'الخاصية `background-repeat: no-repeat;` توقف تكرار صورة الخلفية أفقياً وعمودياً.'
  },
  {
    id: 'q-css-08',
    category: 'css',
    question: 'أي كتابة للتعليق (`Comment`) هي الصحيحة داخل ملف `.css`؟',
    options: [
      '`<!-- CSS comment -->`',
      '`// CSS comment`',
      '`/* CSS comment */`',
      '`# CSS comment`'
    ],
    answerIndex: 2,
    explanation: 'تعليقات `CSS` تُكتب دائماً بين `/*` و `*/`.'
  },
  {
    id: 'q-css-09',
    category: 'css',
    question: 'لإزالة الخط السفلي الافتراضي تحت الروابط `<a>` نستخدم:',
    options: [
      '`text-style: none;`',
      '`text-decoration: none;`',
      '`font-underline: off;`',
      '`border-bottom: none;`'
    ],
    answerIndex: 1,
    explanation: 'الخاصية `text-decoration: none;` تزيل الخط السفلي من الروابط.'
  },
  {
    id: 'q-css-10',
    category: 'css',
    question: 'لتدوير الزاوية العلوية اليسرى فقط لعنصر بمقدار `30px` نستخدم:',
    options: [
      '`border-radius: 30px;`',
      '`border-top-left-radius: 30px;`',
      '`corner-top-left: 30px;`',
      '`radius-left-top: 30px;`'
    ],
    answerIndex: 1,
    explanation: 'الخاصية `border-top-left-radius` تدوّر الزاوية العلوية اليسرى فقط، بينما `border-radius` تدوّر الزوايا الأربع.'
  },

  // HTML + CSS Integration (8 questions)
  {
    id: 'q-int-01',
    category: 'integration',
    question: 'أي طريقة لربط `CSS` هي الأفضل لتوحيد تصميم موقع يضم 20 صفحة `HTML`؟',
    options: [
      '`Inline CSS` داخل كل وسم',
      '`Internal CSS` داخل `<style>` في كل صفحة',
      '`External CSS` بملف `.css` واحد مربوط بـ `<link>`',
      'كتابة التنسيقات داخل `<title>`'
    ],
    answerIndex: 2,
    explanation: 'ملف `External CSS` واحد يتيح تعديل تصميم الموقع كله من مكان واحد ويحافظ على نظافة ملفات `HTML`.'
  },
  {
    id: 'q-int-02',
    category: 'integration',
    question: 'إذا كان للوسم `<p style="color: red;">` قاعدة داخلية `p { color: blue; }` وقاعدة خارجية `p { color: green; }`، فما اللون النهائي للنص؟',
    options: ['`green`', '`blue`', '`red`', 'اللون الأسود الافتراضي'],
    answerIndex: 2,
    explanation: '`Inline CSS` يملك أعلى أولوية (`Highest Specificity`) فيتغلب على الـ `Internal` والـ `External`.'
  },
  {
    id: 'q-int-03',
    category: 'integration',
    question: 'كيف نكتب وسم ربط ملف `styles.css` الخارجي داخل قسم `<head>`؟',
    options: [
      '`<style src="styles.css">`',
      '`<link rel="stylesheet" href="styles.css">`',
      '`<stylesheet>styles.css</stylesheet>`',
      '`<css href="styles.css">`'
    ],
    answerIndex: 1,
    explanation: 'الوسم القياسي لربط ملف تنسيق خارجي هو `<link rel="stylesheet" href="styles.css">` داخل `<head>`.'
  },
  {
    id: 'q-int-04',
    category: 'integration',
    question: 'ماذا يعني المحدد `span.note` في `CSS`؟',
    options: [
      'جميع العناصر التي تحمل الكلاس `note`',
      'عنصر `<span>` واحد يحمل `id="note"`',
      'عناصر `<span>` فقط التي تحمل الكلاس `note`',
      'جميع العناصر الموجودة داخل `<span>`'
    ],
    answerIndex: 2,
    explanation: '`span.note` يقيّد الكلاس `.note` ليُطبّق فقط على وسوم `<span>`.'
  },
  {
    id: 'q-int-05',
    category: 'integration',
    question: 'هل يمكن لعنصر `HTML` واحد أن يحمل أكثر من `class` في نفس الوقت؟',
    options: [
      'لا، مسموح بكلاس واحد فقط',
      'نعم، بفصل أسماء الكلاسات بمسافة مثل `class="city main"`',
      'نعم، بفصلها بفاصلة مثل `class="city, main"`',
      'فقط على وسوم `<div>`'
    ],
    answerIndex: 1,
    explanation: 'يمكن إعطاء أي عنصر عدة كلاسات بفصلها بمسافة (`class="city main"`) فيأخذ تنسيقات الكلاسين معاً.'
  },
  {
    id: 'q-int-06',
    category: 'integration',
    question: 'ما القاعدة الصحيحة لاستهداف عنصر يحمل `id="myHeader"` في `CSS`؟',
    options: ['`.myHeader { ... }`', '`#myHeader { ... }`', '`id.myHeader { ... }`', '`@myHeader { ... }`'],
    answerIndex: 1,
    explanation: 'نستخدم `#` لاستهداف `id` والنقطة `.` لاستهداف `class`.'
  },
  {
    id: 'q-int-07',
    category: 'integration',
    question: 'كيف ننشئ رابطاً يقفز مباشرة إلى `<h2 id="C4">Chapter 4</h2>` داخل نفس الصفحة؟',
    options: [
      '`<a href="C4">Jump</a>`',
      '`<a href=".C4">Jump</a>`',
      '`<a href="#C4">Jump</a>`',
      '`<a id="C4">Jump</a>`'
    ],
    answerIndex: 2,
    explanation: 'الروابط المرجعية (`Bookmarks`) تستخدم `#` متبوعاً بقيمة الـ `id` داخل `href`.'
  },
  {
    id: 'q-int-08',
    category: 'integration',
    question: 'هل يجوز كتابة وسوم `HTML` مثل `<style>` أو `<body>` داخل ملف `styles.css` الخارجي؟',
    options: [
      'نعم، يجب وضع `<style>` في أوله',
      'لا، ملف `.css` يجب ألا يحتوي على أي وسوم `HTML` مطلقاً',
      'فقط وسم `<head>` مسموح',
      'نعم في `HTML5` فقط'
    ],
    answerIndex: 1,
    explanation: 'ملف الـ `External CSS` يحتوي فقط على قواعد `CSS` خالصة ولا يحتوي على أي كود `HTML`.'
  },

  // ASP.NET (12 questions)
  {
    id: 'q-asp-01',
    category: 'aspnet',
    question: 'ما المكونان اللذان يعملان مع `IIS` لتحويل صفحة `.aspx` إلى `HTML` خالص قبل إرسالها للمتصفح؟',
    options: [
      '`DNS` و `FTP`',
      '`ISAPI Filter` و `CLR`',
      '`CSS` و `jQuery`',
      '`HTML` و `SQL`'
    ],
    answerIndex: 1,
    explanation: 'داخل `IIS`، يقوم `ISAPI Filter` بالتواصل مع `CLR` (في `.NET Framework`) لتنفيذ كود السيرفر وإرجاع `HTML` فقط للمتصفح.'
  },
  {
    id: 'q-asp-02',
    category: 'aspnet',
    question: 'ما هو رقم المنفذ (`Default Port Number`) الافتراضي لبروتوكول `HTTP`؟',
    options: ['`21`', '`80`', '`90`', '`443`'],
    answerIndex: 1,
    explanation: 'المنفذ الافتراضي لـ `HTTP` هو `80` (ولهذا يُكتب اختيارياً في الرابط)، أما لو تغيّر إلى `90` فيجب كتابته صراحةً.'
  },
  {
    id: 'q-asp-03',
    category: 'aspnet',
    question: 'ما العنوان المحلي الافتراضي للجهاز (`Localhost IP Address`) الذي يستخدمه خيار `File System`؟',
    options: ['`192.168.1.1`', '`127.0.0.1`', '`0.0.0.0`', '`255.255.255.0`'],
    answerIndex: 1,
    explanation: 'خيار `File System` يشغّل سيرفراً محلياً للتجربة بدون `IIS` على العنوان `127.0.0.1` ومنفذ عشوائي ثابت لكل موقع.'
  },
  {
    id: 'q-asp-04',
    category: 'aspnet',
    question: 'في نمط `Code-Behind` لصفحة `Default.aspx`، أين يُكتب كود `C#` الخاص بالمنطق البرمجي؟',
    options: [
      'داخل ملف `Default.css`',
      'داخل ملف `Default.aspx.cs`',
      'داخل ملف `Default.html`',
      'داخل مجلد `IIS`'
    ],
    answerIndex: 1,
    explanation: '`Code-Behind` يفصل التصميم (`Default.aspx`) عن منطق `C#` (`Default.aspx.cs`) لتجنب `Spaghetti Code`.'
  },
  {
    id: 'q-asp-05',
    category: 'aspnet',
    question: 'ماذا تعيد الخاصية `IsPostBack` عند فتح صفحة `Web Form` **لأول مرة**؟',
    options: ['`true`', '`false`', '`null`', '`1`'],
    answerIndex: 1,
    explanation: 'في أول فتح للصفحة لا يوجد `PostBack` فتكون `IsPostBack == false`، وعند الضغط على زر وإعادة إرسال الصفحة تصبح `true`.'
  },
  {
    id: 'q-asp-06',
    category: 'aspnet',
    question: 'ما المعادلة التي تلخص مفهوم `PostBack` في `ASP.NET Web Forms`؟',
    options: [
      '`PostBack = HTML + CSS`',
      '`PostBack = Request (Post) + Response (Back)`',
      '`PostBack = FTP + DNS`',
      '`PostBack = Client + Database`'
    ],
    answerIndex: 1,
    explanation: '`Post` يمثل إرسال الطلب (`Request`) للسيرفر، و`Back` يمثل عودة الرد (`Response`) للمتصفح.'
  },
  {
    id: 'q-asp-07',
    category: 'aspnet',
    question: 'ما الأداة التي نضعها داخل `Master Page` لتحديد المنطقة المتغيرة المسموح للصفحات الأبناء بتعديلها؟',
    options: [
      '`ValidationSummary`',
      '`ContentPlaceHolder`',
      '`HtmlGenericControl`',
      '`RequiredFieldValidator`'
    ],
    answerIndex: 1,
    explanation: '`ContentPlaceHolder` يحدد مكان المحتوى الخاص بكل صفحة ترث من الـ `Master Page` بينما تبقى الهيدر والفوتر ثابتة.'
  },
  {
    id: 'q-asp-08',
    category: 'aspnet',
    question: 'في توجيه `@Master`، ما وظيفة الخاصية `AutoEventWireup="true"`؟',
    options: [
      'تحويل الصفحة إلى `FTP`',
      'ربط أحداث الصفحة مثل `Page_Load` تلقائياً بدون كتابة كود ربط يدوي',
      'إنشاء قاعدة بيانات تلقائياً',
      'تعطيل `JavaScript` في المتصفح'
    ],
    answerIndex: 1,
    explanation: '`AutoEventWireup="true"` يربط أحداث دورة حياة الصفحة (مثل `Page_Load`) تلقائياً بالـ `Code-Behind`.'
  },
  {
    id: 'q-asp-09',
    category: 'aspnet',
    question: 'ما المكتبة (`Namespace`) اللازمة لبناء جدول `HTML` باستخدام كود `C#` (`HtmlTable`, `HtmlTableRow`, `HtmlTableCell`)؟',
    options: [
      '`System.Data.SqlClient`',
      '`System.Web.UI.HtmlControls`',
      '`System.Windows.Forms`',
      '`System.Net.Mail`'
    ],
    answerIndex: 1,
    explanation: 'جميع أدوات `HTML Server-Side Controls` موجودة داخل مكتبة `System.Web.UI.HtmlControls`.'
  },
  {
    id: 'q-asp-10',
    category: 'aspnet',
    question: 'أي سطر ضروري في نهاية `Page_Load` لكي يظهر الجدول `htable` المنشأ بـ `C#` في صفحة المتصفح؟',
    options: [
      '`htable.Show();`',
      '`this.Controls.Add(htable);`',
      '`Response.Table(htable);`',
      '`Page.Print(htable);`'
    ],
    answerIndex: 1,
    explanation: 'بعد إضافة الخلايا للصفوف والصفوف للجدول، يجب إضافة الجدول نفسه إلى عناصر الصفحة عبر `this.Controls.Add(htable);`.'
  },
  {
    id: 'q-asp-11',
    category: 'aspnet',
    question: 'أي أداة تحقق نستخدمها للتأكد من تطابق حقل `Password` مع حقل `Confirm Password`؟',
    options: [
      '`RangeValidator`',
      '`CompareValidator`',
      '`RequiredFieldValidator`',
      '`RegularExpressionValidator`'
    ],
    answerIndex: 1,
    explanation: '`CompareValidator` يقارن قيمة حقلين عبر خاصيتي `ControlToValidate` و`ControlToCompare`.'
  },
  {
    id: 'q-asp-12',
    category: 'aspnet',
    question: 'في `CustomValidator`، ما الخاصية المستخدمة لربط دالة التحقق على العميل (`JavaScript`)، وما الحدث المستخدم للتحقق على الخادم (`C#`)؟',
    options: [
      '`ValidationExpression` و `Page_Load`',
      '`ClientValidationFunction` و `ServerValidate`',
      '`ControlToCompare` و `Button_Click`',
      '`ValidationGroup` و `IsPostBack`'
    ],
    answerIndex: 1,
    explanation: 'نربط دالة `JS` عبر خاصية `ClientValidationFunction` ونكتب منطق `C#` داخل حدث `ServerValidate` لضمان التحقق حتى لو تم تعطيل `JavaScript`.'
  }
];

export const examDefinitions: ExamDefinition[] = [
  {
    id: 'exam-all',
    title: 'الامتحان الشامل التجريبي — IT 201',
    description: '25 سؤالاً متنوعاً يغطي المنهج كاملاً (HTML + CSS + Integration + ASP.NET) بتوقيت قياسي.',
    category: 'all',
    questionCount: 25,
    defaultMinutes: 25,
    accent: 'rose'
  },
  {
    id: 'exam-html',
    title: 'اختبار HTML5 والـ DOM',
    description: '10 أسئلة مركزة على الوسوم، الجداول، النماذج، `id`/`class`، و`getElementById`.',
    category: 'html',
    questionCount: 10,
    defaultMinutes: 10,
    accent: 'html'
  },
  {
    id: 'exam-css',
    title: 'اختبار CSS3 و Box Model',
    description: '10 أسئلة على المحددات، الألوان و`RGBA`، الخطوط، الحدود، `padding`/`margin` والخلفيات.',
    category: 'css',
    questionCount: 10,
    defaultMinutes: 10,
    accent: 'css'
  },
  {
    id: 'exam-integration',
    title: 'اختبار دمج HTML + CSS',
    description: '8 أسئلة على طرق الربط الثلاث، أولوية التطبيق، الكلاسات المتعددة، وتنسيق المكونات.',
    category: 'integration',
    questionCount: 8,
    defaultMinutes: 8,
    accent: 'integration'
  },
  {
    id: 'exam-aspnet',
    title: 'اختبار ASP.NET Web Forms',
    description: '12 سؤالاً شاملاً على `IIS/CLR`، `PostBack`، `Master Pages`، `HtmlTable`، و`Validation Controls`.',
    category: 'aspnet',
    questionCount: 12,
    defaultMinutes: 15,
    accent: 'aspnet'
  }
];
