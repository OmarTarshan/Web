import { FlashcardItem } from '../types';

export const flashcards: FlashcardItem[] = [
  // HTML (7 cards)
  {
    id: 'fc-html-01',
    category: 'html',
    front: 'ما وظيفة السطر `<!DOCTYPE html>` في بداية صفحة الويب؟',
    back: 'إعلان (Declaration) يُخبر المتصفح أن المستند مكتوب بمعيار `HTML5` ليعرضه بشكل صحيح. هو ليس وسماً (`Tag`) وغير حساس لحالة الأحرف.'
  },
  {
    id: 'fc-html-02',
    category: 'html',
    front: 'ما هي العناصر الفارغة (`Empty Elements`) في `HTML`؟ اذكر 3 أمثلة.',
    back: 'عناصر لا تحتوي على محتوى داخلي ولا تحتاج وسم إغلاق، مثل: `<br>` (سطر جديد)، `<hr>` (خط أفقي)، `<img>` (صورة)، و`<input>` (حقل إدخال).'
  },
  {
    id: 'fc-html-03',
    category: 'html',
    front: 'ما الفرق بين `Block-level Elements` و `Inline Elements`؟',
    back: 'العنصر الكتلي (`Block`) مثل `<div>` و`<p>` يبدأ على سطر جديد ويأخذ العرض الكامل، بينما العنصر السطري (`Inline`) مثل `<span>` و`<a>` لا يبدأ سطراً جديداً ويأخذ عرض محتواه فقط.'
  },
  {
    id: 'fc-html-04',
    category: 'html',
    front: 'ما الفرق بين `colspan` و `rowspan` في جداول `HTML`؟',
    back: '`colspan` يدمج عدة **أعمدة** أفقياً في خلية واحدة، بينما `rowspan` يدمج عدة **صفوف** عمودياً في خلية واحدة.'
  },
  {
    id: 'fc-html-05',
    category: 'html',
    front: 'ما الفرق بين `method="GET"` و `method="POST"` في `<form>`؟',
    back: '`GET` تُلحق البيانات في رابط الـ `URL` ومحدودة بـ ~3000 حرف ولا تصلح للبيانات الحساسة؛ أما `POST` فترسل البيانات داخل جسم الطلب بشكل آمن وبدون حد حجم.'
  },
  {
    id: 'fc-html-06',
    category: 'html',
    front: 'ما الفرق بين خاصية `readonly` وخاصية `disabled` في حقول `<input>`؟',
    back: 'كلاهما يمنع المستخدم من التعديل، لكن الحقل `readonly` **تُرسل قيمته** مع النموذج عند الإرسال، بينما الحقل `disabled` **لا تُرسل قيمته** أبداً.'
  },
  {
    id: 'fc-html-07',
    category: 'html',
    front: 'كيف نصل لعنصر `HTML` باستخدام `id` داخل `JavaScript` المدمجة؟',
    back: 'نستخدم الدالة `document.getElementById("myHeader")` ثم نعدّل محتواه عبر `.innerHTML` أو مظهره عبر `.style`.',
    code: 'document.getElementById("myHeader").innerHTML = "Updated!";'
  },

  // CSS (7 cards)
  {
    id: 'fc-css-01',
    category: 'css',
    front: 'ما هي الطبقات الأربع لنموذج الصندوق (`CSS Box Model`) من الداخل للخارج؟',
    back: '1. المحتوى (`Content`) ← 2. الحشوة الداخلية (`Padding`) ← 3. الحد (`Border`) ← 4. الهامش الخارجي (`Margin`).'
  },
  {
    id: 'fc-css-02',
    category: 'css',
    front: 'ما الفرق الدقيق بين `padding` و `margin`؟',
    back: '`padding` هي المسافة الداخلية بين المحتوى والحد (وتأخذ لون خلفية العنصر)، بينما `margin` هي المسافة الخارجية بين الحد والعناصر المجاورة (وتكون شفافة).'
  },
  {
    id: 'fc-css-03',
    category: 'css',
    front: 'كيف نوسّط عنصراً كتلياً (`div`) أفقياً في منتصف الصفحة بـ `CSS`؟',
    back: 'نحدد له عرضاً (`width`) ثم نعيّن الهامش الجانبي تلقائياً عبر `margin: 0 auto;` فيتساوى الهامش الأيمن والأيسر تلقائياً.',
    code: '.box { width: 500px; margin: 0 auto; }'
  },
  {
    id: 'fc-css-04',
    category: 'css',
    front: 'ماذا تمثل القيمة الرابعة في `rgba(12, 120, 55, 0.3)`؟',
    back: 'تمثل قناة الشفافية (`Alpha Channel`) وتتراوح بين `0.0` (شفاف تماماً) و`1.0` (معتم تماماً بدون شفافية).'
  },
  {
    id: 'fc-css-05',
    category: 'css',
    front: 'لماذا قد لا يظهر الحد (`Border`) حتى لو كتبت `border-width: 3px; border-color: red;`؟',
    back: 'لأن خاصية `border-style` (مثل `solid` أو `dashed`) إجبارية؛ وبدونها تبقى قيمتها الافتراضية `none` فلا يُرسم أي حد.'
  },
  {
    id: 'fc-css-06',
    category: 'css',
    front: 'ما وظيفة `background-repeat: no-repeat;`؟',
    back: 'تمنع المتصفح من تكرار صورة الخلفية أفقياً وعمودياً (`Tiling`) فتظهر الصورة مرة واحدة فقط.'
  },
  {
    id: 'fc-css-07',
    category: 'css',
    front: 'في خاصية `font-weight`، ما الرقم المكافئ لـ `normal` وما الرقم المكافئ لـ `bold`؟',
    back: '`normal` يكافئ `400`، و`bold` يكافئ `700` (والقيم الرقمية تتدرج من `100` إلى `900`).'
  },

  // HTML + CSS Integration (6 cards)
  {
    id: 'fc-int-01',
    category: 'integration',
    front: 'ما هي الطرق الثلاث لإضافة `CSS` إلى صفحة `HTML`؟ وأيها الأفضل لموقع متعدد الصفحات؟',
    back: '1. `Inline` (خاصية `style`)، 2. `Internal` (وسم `<style>` في `<head>`)، 3. `External` (ملف `.css` عبر `<link rel="stylesheet">`). الطريقة **الخارجية (`External`)** هي الأفضل للتحكم في الموقع كله من ملف واحد.'
  },
  {
    id: 'fc-int-02',
    category: 'integration',
    front: 'رتّب أولوية التطبيق (`Specificity / Cascade`) بين: `Inline CSS`، `#id`، `.class`، و`Element Selector`.',
    back: 'الأقوى هو `Inline CSS` ← ثم `#id` ← ثم `.class` ← ثم محدد العنصر (`p`, `h1`).'
  },
  {
    id: 'fc-int-03',
    category: 'integration',
    front: 'ما الفرق بين `class` و `id` عند دمج `HTML` مع `CSS`؟',
    back: '`id` فريد لعنصر واحد فقط ويُستهدف بـ `#id`، بينما `class` قابل للتكرار على عدة عناصر مختلفة ويُستهدف بـ `.class`، ويمكن للعنصر حمل أكثر من كلاس مفصولة بمسافة.'
  },
  {
    id: 'fc-int-04',
    category: 'integration',
    front: 'ما الوسم الصحيح لربط ملف `styles.css` خارجي داخل `<head>`؟',
    back: 'نستخدم الوسم الفارغ `<link>` مع `rel="stylesheet"` و`href="styles.css"`.',
    code: '<link rel="stylesheet" href="styles.css">'
  },
  {
    id: 'fc-int-05',
    category: 'integration',
    front: 'كيف نصنع رابطاً مرجعياً (`Bookmark`) يقفز إلى قسم داخل نفس الصفحة؟',
    back: 'نعطي القسم المستهدف معرّفاً مثل `<h2 id="C4">Chapter 4</h2>` ثم نربطه عبر `<a href="#C4">Jump to Chapter 4</a>`.'
  },
  {
    id: 'fc-int-06',
    category: 'integration',
    front: 'كيف نحول جدول `HTML` ذي حدود مزدوجة إلى حدود مفردة نظيفة؟',
    back: 'نضيف الخاصية `border-collapse: collapse;` على محدد `table` في `CSS`.'
  },

  // ASP.NET (8 cards)
  {
    id: 'fc-asp-01',
    category: 'aspnet',
    front: 'كيف يعرض المتصفح صفحة `.aspx` رغم أنه لا يفهم لغة `C#`؟',
    back: 'يستقبل خادم `IIS` الطلب، فيمرره مكون `ISAPI Filter` إلى محرك `CLR` في `.NET` لتنفيذ الكود على السيرفر وتوليد مخرجات **`HTML` خالصة** تُرسل للمتصفح.'
  },
  {
    id: 'fc-asp-02',
    category: 'aspnet',
    front: 'ما الفرق بين `File System` و `HTTP` و `FTP` في `Web Location`؟',
    back: '`File System`: سيرفر محلي مؤقت على `127.0.0.1` ومنفذ عشوائي للتجربة بدون `IIS`. `HTTP`: يتطلب `IIS` ومنفذه الافتراضي `80`. `FTP`: لنقل الملفات فقط بدون تشغيلها.'
  },
  {
    id: 'fc-asp-03',
    category: 'aspnet',
    front: 'ما الفرق بين `Spaghetti Code` ونمط `Code-Behind` في `ASP.NET`؟',
    back: '`Spaghetti Code` يخلط `HTML` و`C#` في ملف واحد مما يصعّب الصيانة، أما `Code-Behind` فيفصل التصميم في `.aspx` والمنطق البرمجي في `.aspx.cs`.'
  },
  {
    id: 'fc-asp-04',
    category: 'aspnet',
    front: 'ما هو مفهوم `PostBack` وما وظيفة خاصية `IsPostBack`؟',
    back: '`PostBack = Request (Post) + Response (Back)`. خاصية `IsPostBack` تعيد `false` عند أول تحميل للصفحة و`true` عند إعادة إرسالها بسبب حدث مثل ضغط زر.'
  },
  {
    id: 'fc-asp-05',
    category: 'aspnet',
    front: 'ما وظيفة `Master Page` وما وظيفة `ContentPlaceHolder`؟',
    back: '`Master Page` (`.master`) تجمع الأجزاء الثابتة للموقع (`Header`, `Footer`, `Menu`) لمنع التكرار، بينما `ContentPlaceHolder` يحدد المنطقة المتغيرة المسموح للصفحات الأبناء بتعديلها.'
  },
  {
    id: 'fc-asp-06',
    category: 'aspnet',
    front: 'ما هي سلسلة الوراثة في `Nested Master Pages`؟',
    back: '`Main Master Page` (ثوابت الموقع كله) ← `Secondary/Child Master Page` (ثوابت قسم معين مثل دوري كرة قدم) ← `Web Form` (محتوى الصفحة الخاص).'
  },
  {
    id: 'fc-asp-07',
    category: 'aspnet',
    front: 'ما المكتبة اللازمة لإنشاء جدول `HTML` ديناميكياً بكود `C#` وما أهم سطر لعرضه؟',
    back: 'المكتبة هي `using System.Web.UI.HtmlControls;` (تضم `HtmlTable`, `HtmlTableRow`, `HtmlTableCell`) وأهم سطر في النهاية هو `this.Controls.Add(htable);`.'
  },
  {
    id: 'fc-asp-08',
    category: 'aspnet',
    front: 'ما وظيفة `ValidationGroup`؟ ولماذا نجمع بين Client و Server في `CustomValidator`؟',
    back: '`ValidationGroup` تعزل أدوات التحقق لكل زر في الصفحة حتى لا يفعّل زر تحقق حقول زر آخر. وفي `CustomValidator` نستخدم `ClientValidationFunction` للسرعة بدون `PostBack` و`ServerValidate` للحماية إذا تم تعطيل `JavaScript`.'
  }
];
