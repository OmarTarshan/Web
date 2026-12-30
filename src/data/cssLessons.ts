import { LessonCard } from '../types';

export const cssLessons: LessonCard[] = [
  {
    id: 'css-syntax-selectors',
    pillar: 'css',
    badge: 'CSS 01',
    title: 'قواعد كتابة CSS والمحددات (Syntax & Selectors)',
    subtitle: 'CSS Rule Structure, Selectors & Grouping',
    summary:
      'لغة `CSS` (`Cascading Style Sheets`) تتحكم في **الشكل والمظهر والتخطيط** لعناصر `HTML`. تتكون كل قاعدة من محدد (`Selector`) وكتلة إعلانات (`Declaration Block`) تحتوي على أزواج `property: value;`.',
    keyPoints: [
      'بنية القاعدة: `selector { property: value; }` — كل إعلان ينتهي بفاصلة منقوطة `;`، والتعليقات تُكتب بين `/* ... */`.',
      'محدد العنصر (`Element Selector`): يستهدف كل الوسوم من نفس النوع مثل `p { color: blue; }`.',
      'محدد الكلاس (`.className`): يبدأ بنقطة ويستهدف كل العناصر التي تحمل نفس الـ `class`، ويمكن تخصيصه لعنصر معين مثل `p.error`.',
      'محدد المعرّف (`#idName`): يبدأ بـ `#` ويستهدف عنصراً واحداً فريداً.',
      'تجميع المحددات (`Grouping`): يمكن تطبيق نفس التنسيق على عدة عناصر بفاصلة مثل `h1, h2, p { font-family: Arial, sans-serif; }`، والمحدد الشامل `*` يحدد جميع العناصر.'
    ],
    codeExample: {
      lang: 'css',
      title: 'أشهر أنواع محددات CSS',
      code: `/* محدد عنصر */
p {
  color: navy;
  line-height: 1.6;
}

/* محدد كلاس */
.card {
  background-color: white;
  padding: 16px;
}

/* محدد معرّف فريد */
#main-title {
  text-align: center;
}

/* تجميع محددات */
h1, h2 {
  font-family: Arial, Helvetica, sans-serif;
}`
    }
  },
  {
    id: 'css-colors-rgba',
    pillar: 'css',
    badge: 'CSS 02',
    title: 'الألوان والشفافية (Colors & RGBA)',
    subtitle: 'Named Colors, HEX, RGB & Alpha Transparency',
    summary:
      'توفّر `CSS` 17 لوناً أساسياً وأكثر من 140 اسماً قياسياً، بالإضافة إلى `RGB` و`HEX` للحصول على ملايين الألوان، و`RGBA` للتحكم في الشفافية (`Alpha Channel`).',
    keyPoints: [
      'الألوان الأساسية الـ 17 تشمل: `aqua`, `black`, `blue`, `fuchsia`, `gray`, `green`, `lime`, `maroon`, `navy`, `olive`, `purple`, `red`, `silver`, `teal`, `white`, `yellow`.',
      'الخاصية `color` تغيّر لون النص، بينما `background-color` تغيّر لون خلفية العنصر.',
      'في صيغة `rgba(r, g, b, alpha)`، قيمة `alpha` تتراوح بين `0.0` (شفاف تماماً) و`1.0` (معتم تماماً) — مثال: `rgba(12, 120, 55, 0.3)`.',
      'القيم الست عشرية (`HEX`) تُكتب بـ `#RRGGBB` مثل `#ffffff` (أبيض) و`#000000` (أسود) و`#0284c7` (أزرق سماوي).'
    ],
    codeExample: {
      lang: 'css',
      title: 'استخدام الألوان والشفافية RGBA',
      code: `h1 {
  color: #0f172a;
  background-color: rgba(12, 120, 55, 0.3);
  padding: 12px;
}`
    }
  },
  {
    id: 'css-typography',
    pillar: 'css',
    badge: 'CSS 03',
    title: 'خصائص الخطوط والنصوص (Typography & Text)',
    subtitle: 'Font Family, Size, Weight, Style, Alignment & Shadow',
    summary:
      'تتحكم خصائص الخط والنص في نوع الخط وحجمه وسماكته ومحاذاته وإزاحة السطر الأول وتزيين النص والظلال.',
    keyPoints: [
      '`font-family`: يُفضل كتابة قائمة خطوط بديلة (`Fallback Stack`) تنتهي بعائلة عامة مثل `Arial, Helvetica, sans-serif`؛ والأسماء ذات المسافات توضع بين علامتي تنصيص مثل `"Times New Roman"`.',
      '`font-size`: يُحدد بوحدات مثل `px` أو `%` أو `em`/`rem` أو كلمات قياسية (`small`, `medium`, `large`, `x-large`).',
      '`font-weight`: يتحكم في السماكة (`normal` = `400`، `bold` = `700`، أو أرقام من `100` إلى `900`)، و`font-style`: `normal` أو `italic`.',
      '`text-align`: محاذاة النص (`left`, `right`, `center`, `justify`)، و`text-indent`: إزاحة أول سطر في الفقرة (مثل `25px`).',
      '`text-decoration`: مثل `none` لإزالة الخط تحت الروابط أو `underline`، و`text-shadow`: `horizontal vertical blur color` مثل `2px 2px 4px gray`.'
    ],
    codeExample: {
      lang: 'css',
      title: 'تنسيق العنوان والفقرة بخصائص النصوص',
      code: `h1 {
  font-family: "Times New Roman", Georgia, serif;
  font-size: 36px;
  font-weight: bold;
  font-style: italic;
  text-align: center;
  text-shadow: 2px 2px 5px rgba(0, 0, 0, 0.25);
}

p {
  font-family: Arial, Helvetica, sans-serif;
  line-height: 1.8;
  text-indent: 25px;
}`
    }
  },
  {
    id: 'css-borders-radius',
    pillar: 'css',
    badge: 'CSS 04',
    title: 'الحدود والزوايا الدائرية (Borders & Border Radius)',
    subtitle: 'Border Style, Width, Color, Shorthand & Rounded Corners',
    summary:
      'تسمح خصائص الحدود برسم إطار حول أي عنصر مع التحكم في نمط الخط وسماكته ولونه وتدوير زواياه.',
    keyPoints: [
      'أنماط الحدود (`border-style`): `solid`, `dotted`, `dashed`, `double`, `groove`, `ridge`, `inset`, `outset`, `none`. (بدون `border-style` لن يظهر الحد!).',
      'سماكة الحد (`border-width`): بالبكسل مثل `4px` (بدون مسافة بين الرقم و`px`) أو كلمات `thin`, `medium`, `thick`.',
      'الصيغة المختصرة (`Shorthand`): `border: 2px solid purple;` تجمع السماكة والنمط واللون في سطر واحد.',
      'تدوير الزوايا: `border-radius: 20px;` لجميع الزوايا، أو تدوير زاوية واحدة مثل `border-top-left-radius: 30px;`، أو `50%` لصنع دائرة كاملة.'
    ],
    codeExample: {
      lang: 'css',
      title: 'الصيغة المفصلة والمختصرة للحدود وتدوير الزوايا',
      code: `h1 {
  border-style: solid;
  border-width: 4px;
  border-color: green;
}

.rounded-box {
  border: 2px solid purple;
  border-radius: 16px;
}`
    },
    liveDemo: {
      height: 112,
      html: `<div class="demo-b1">border: 4px solid green</div><div class="demo-b2">border: 2px solid purple; border-radius: 16px</div>`,
      css: `.demo-b1{border:4px solid #15803d;padding:8px 12px;margin-bottom:8px;font-weight:700;font-size:13px;}.demo-b2{border:2px solid #7e22ce;border-radius:16px;padding:8px 12px;font-weight:700;font-size:13px;background:#faf5ff;}`
    }
  },
  {
    id: 'css-box-model',
    pillar: 'css',
    badge: 'CSS 05',
    title: 'نموذج الصندوق والتوسيط (Box Model & Margin Auto)',
    subtitle: 'Content, Padding, Border, Margin & Centering Elements',
    summary:
      'كل عنصر في `HTML` يعامله المتصفح كصندوق مستطيل يتكون من 4 طبقات من الداخل للخارج: المحتوى (`Content`) ← الحشوة الداخلية (`Padding`) ← الحد (`Border`) ← الهامش الخارجي (`Margin`).',
    keyPoints: [
      '`padding`: المسافة **الداخلية** بين النص/المحتوى وبين الحد (`Border`)، وتأخذ نفس لون خلفية العنصر.',
      '`margin`: المسافة **الخارجية** بين الحد والعناصر المجاورة، وهي دائماً شفافة.',
      'ترتيب القيم الأربع المختصرة باتجاه عقارب الساعة: `margin: top right bottom left;` — وقيمتان تعنيان `vertical horizontal` (مثلاً `padding: 10px 20px;`).',
      '**توسيط عنصر كتلي أفقياً**: نحدد له عرضاً `width` (مثل `600px`) ثم نكتب `margin: 0 auto;` فيوزّع المتصفح الهامش بالتساوي يميناً ويساراً.',
      'خاصية `box-sizing: border-box;` تجعل الـ `width` يشمل `padding` و`border` فلا يتضخم حجم الصندوق بشكل غير متوقع.'
    ],
    codeExample: {
      lang: 'css',
      title: 'توسيط حاوية وتطبيق Box Model بدقة',
      code: `.container-box {
  width: 600px;
  padding: 20px;
  border: 3px solid #0284c7;
  margin: 24px auto; /* توسيط أفقي تلقائي */
  box-sizing: border-box;
}`
    },
    liveDemo: {
      height: 118,
      html: `<div class="m-outer"><div class="b-box"><div class="p-box">Content (padding inside border, margin outside)</div></div></div>`,
      css: `.m-outer{background:#fef3c7;padding:12px;border:1px dashed #d97706;border-radius:8px;text-align:center;}.b-box{width:76%;margin:0 auto;border:3px solid #0284c7;background:#e0f2fe;padding:12px;border-radius:6px;}.p-box{background:#ffffff;padding:8px;font-size:13px;font-weight:700;color:#0f172a;border:1px dashed #0284c7;}`
    },
    examTip:
      'سؤال متكرر جداً: ما الفرق بين `padding` و`margin`؟ الأول مسافة داخلية بين المحتوى والحد، والثاني مسافة خارجية خارج الحد. وكيف نوسّط `div`؟ بتحديد `width` مع `margin: auto;`.'
  },
  {
    id: 'css-backgrounds-body',
    pillar: 'css',
    badge: 'CSS 06',
    title: 'الخلفيات وتنسيق الصفحة الافتراضي (Backgrounds & Body)',
    subtitle: 'Background Images, Repeat, Position & Page Defaults',
    summary:
      'تتحكم خصائص الخلفية في إضافة صور خلف العناصر ومنع تكرارها وتحديد موضعها، كما يتيح تنسيق وسم `body` فرض شكل افتراضي موحّد للصفحة كلها.',
    keyPoints: [
      '`background-image: url("bg.png");` يضع صورة كخلفية للعنصر.',
      '`background-repeat`: يتحكم في التكرار (`repeat` الافتراضي، `no-repeat` لمنع التكرار، `repeat-x` أفقياً فقط، `repeat-y` عمودياً فقط).',
      '`background-position`: يحدد موضع الصورة مثل `left top` أو `center center` أو `right bottom`.',
      '`background-size: cover;` يجعل الصورة تغطي المساحة بالكامل دون تشويه نسبها.',
      'تنسيق وسم `body` يطبّق خطاً وخلفية افتراضية على الصفحة كلها، ويمكن تجاوزها (`Override`) لأي عنصر فرعي بقواعد مخصصة.'
    ],
    codeExample: {
      lang: 'css',
      title: 'تنسيق افتراضي للصفحة وخلفية بصورة غير متكررة',
      code: `body {
  background-color: #f8fafc;
  font-family: Arial, Helvetica, sans-serif;
  font-size: 16px;
  color: #0f172a;
}

.hero-banner {
  background-image: url("pattern.png");
  background-repeat: no-repeat;
  background-position: right top;
  background-size: cover;
}`
    }
  }
];
