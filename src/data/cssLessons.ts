import { LessonCard } from '../types';

export const cssLessons: LessonCard[] = [
  {
    id: 'css-syntax-selectors',
    pillar: 'css',
    badge: 'CSS 01',
    title: 'قواعد كتابة CSS والمحددات (Syntax & Selectors)',
    subtitle: 'CSS Rule Structure, Selectors & Grouping',
    summary:
      'لو HTML هي الهيكل، فـ CSS هي **الألوان والخطوط والتنسيق**. كل قاعدة CSS بتتكون من جزئين: مين العنصر اللي عايز تنسقه (Selector)، وإيه التعديلات اللي هتعملها عليه بين قوسين `{ property: value; }`.',
    keyPoints: [
      'الشكل الأساسي: `selector { property: value; }` — كل سطر بينتهي بفاصلة منقوطة `;`، والتعليقات بتتكتب بين `/* ... */`.',
      'محدد العنصر (Element Selector): بيطبق التنسيق على كل الوسوم من نفس النوع زي `p { color: navy; }`.',
      'محدد الكلاس (`.className`): بيبدأ بنقطة وبيمسك كل العناصر اللي واخدة نفس الكلاس، وممكن تخصصه لوسم معين زي `p.error`.',
      'محدد المعرّف (`#idName`): بيبدأ بشباك `#` وبيمسك عنصر واحد فريد بس في الصفحة.',
      'تجميع المحددات (Grouping): بدل ما تكرر نفس الكود، اكتب العناصر بينها فاصلة زي `h1, h2 { ... }`، والنجمة `*` بتمسك كل عناصر الصفحة.'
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
  background-color: #f8fafc;
  border: 1.5px solid #cbd5e1;
  padding: 12px;
}

/* محدد معرّف فريد */
#main-title {
  text-align: center;
  color: #0284c7;
}

/* تجميع محددات */
h1, h2 {
  font-family: Arial, Helvetica, sans-serif;
}`
    },
    liveDemo: {
      height: 145,
      html: `<h1 id="main-title" style="margin:0 0 8px;font-size:18px;">#main-title (Centered)</h1><div class="card"><h2 style="margin:0 0 4px;font-size:14px;">.card component</h2><p style="margin:0;font-size:13px;">Paragraph styled by element selector (navy text).</p></div>`,
      css: `p{color:navy;line-height:1.6;}.card{background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:8px;padding:10px 12px;}#main-title{text-align:center;color:#0284c7;}h1,h2{font-family:Arial,Helvetica,sans-serif;}`
    }
  },
  {
    id: 'css-colors-rgba',
    pillar: 'css',
    badge: 'CSS 02',
    title: 'الألوان والشفافية (Colors & RGBA)',
    subtitle: 'Named Colors, HEX, RGB & Alpha Transparency',
    summary:
      'CSS بتسمحلك تختار الألوان بالاسم المباشر أو بكود `HEX` أو `RGB`، ولو عايز خلفية شفافة شوية عشان اللي وراها يبان بتستخدم `RGBA` وتضبط رقم الشفافية (Alpha).',
    keyPoints: [
      'الخاصية `color` بتغير **لون الكلام نفسه**، أما `background-color` فبتغير **لون الخلفية** ورا الكلام.',
      'في صيغة `rgba(r, g, b, alpha)`، آخر رقم بيتراوح من `0.0` (شفاف تماماً) لحد `1.0` (لون صلب بدون شفافية).',
      'أكواد `HEX` بتتكتب `#RRGGBB` زي `#ffffff` للأبيض و`#000000` للأسود و`#0284c7` للأزرق السماوي.',
      'الألوان الأساسية الـ 17 بالاسم زي `red`, `blue`, `green`, `navy`, `teal`, `purple`, `gray`, `yellow`.'
    ],
    codeExample: {
      lang: 'css',
      title: 'استخدام الألوان والشفافية RGBA',
      code: `h1 {
  color: #0f172a;
  background-color: rgba(12, 120, 55, 0.3);
  padding: 12px;
}`
    },
    liveDemo: {
      height: 112,
      html: `<h1 style="margin:0 0 8px;font-size:16px;border-radius:6px;">rgba(12, 120, 55, 0.3) — Soft Transparent Green</h1><div style="display:flex;gap:8px;font-size:12px;font-weight:700;"><span style="background:rgba(12,120,55,1);color:#fff;padding:4px 10px;border-radius:5px;">alpha: 1.0</span><span style="background:rgba(12,120,55,0.5);color:#0f172a;padding:4px 10px;border-radius:5px;">alpha: 0.5</span><span style="background:rgba(12,120,55,0.2);color:#0f172a;padding:4px 10px;border-radius:5px;">alpha: 0.2</span></div>`,
      css: `h1{color:#0f172a;background-color:rgba(12,120,55,0.3);padding:10px 12px;}`
    }
  },
  {
    id: 'css-typography',
    pillar: 'css',
    badge: 'CSS 03',
    title: 'خصائص الخطوط والنصوص (Typography & Text)',
    subtitle: 'Font Family, Size, Weight, Style, Alignment & Shadow',
    summary:
      'من هنا بتتحكم في كل تفاصيل الكلام في صفحتك: نوع الخط وحجمه، هل هو عريض ولا مائل، محاذاته في النص ولا على الشمال، وحتى إضافة ظل خفيف ورا العنوان.',
    keyPoints: [
      '`font-family`: بنكتب أكتر من خط ورا بعض كبدائل لو الخط الأول مش موجود على جهاز المستخدم، والخط اللي اسمه فيه مسافة بيتحط بين علامتي تنصيص زي `"Times New Roman"`.',
      '`font-size` بيحدد حجم الخط (مثل `36px`)، و`font-weight` بيحدد السماكة (`bold` أو `700`)، و`font-style: italic` بيخلي الخط مائل.',
      '`text-align` بيضبط المحاذاة (`left`, `center`, `right`, `justify`)، و`text-indent` بيسيب مسافة في بداية أول سطر في الفقرة.',
      '`text-decoration: none` بنستخدمها كتير عشان نشيل الخط اللي تحت الروابط، و`text-shadow` بتعمل ظل للنص زي `2px 2px 4px gray`.'
    ],
    codeExample: {
      lang: 'css',
      title: 'تنسيق العنوان والفقرة بخصائص النصوص',
      code: `h1 {
  font-family: "Times New Roman", Georgia, serif;
  font-size: 28px;
  font-weight: bold;
  font-style: italic;
  text-align: center;
  text-shadow: 2px 2px 5px rgba(0, 0, 0, 0.25);
}

p {
  font-family: Arial, Helvetica, sans-serif;
  line-height: 1.7;
  text-indent: 25px;
}`
    },
    liveDemo: {
      height: 125,
      html: `<h1 style="margin:0 0 8px;">Styled Serif Heading</h1><p style="margin:0;font-size:13px;">Notice the 25px first-line indentation (text-indent) and comfortable line-height on this paragraph.</p>`,
      css: `h1{font-family:"Times New Roman",Georgia,serif;font-size:24px;font-weight:bold;font-style:italic;text-align:center;text-shadow:2px 2px 5px rgba(0,0,0,0.25);}p{font-family:Arial,Helvetica,sans-serif;line-height:1.7;text-indent:25px;}`
    }
  },
  {
    id: 'css-borders-radius',
    pillar: 'css',
    badge: 'CSS 04',
    title: 'الحدود والزوايا الدائرية (Borders & Border Radius)',
    subtitle: 'Border Style, Width, Color, Shorthand & Rounded Corners',
    summary:
      'تقدر ترسم برواز حوالين أي عنصر وتتحكم في شكله (متصل، منقط، متقطع) وسماكته ولونه، وتنعّم زواياه بـ `border-radius`.',
    keyPoints: [
      'أهم معلومة: لو كتبت `border-width` و`border-color` من غير `border-style` **الإطار مش هيظهر أصلاً**!',
      'أشهر الأنماط: `solid` (متصل)، `dashed` (شرط)، `dotted` (نقط)، `double` (مزدوج).',
      'الطريقة المختصرة الأسهل (Shorthand): `border: 2px solid purple;` بتجمع السماكة والنمط واللون في سطر واحد.',
      '`border-radius: 16px;` بتدوّر الأربع زوايا، ولو كتبت `border-radius: 50%;` على مربع بيتحول لدائرة كاملة.'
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
      height: 118,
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
      'المتصفح بيشوف أي عنصر في الصفحة كصندوق من 4 طبقات من جوه لبره: المحتوى (`Content`) ← المسافة الداخلية (`Padding`) ← الإطار (`Border`) ← المسافة الخارجية (`Margin`).',
    keyPoints: [
      '`padding` هي المسافة **جوه** الإطار بين الكلام والحد (وبتاخد نفس لون الخلفية)، أما `margin` فهي المسافة **بره** الإطار بين الصندوق والعناصر التانية.',
      'لو كتبت 4 قيم (`margin: top right bottom left`) بتمشي مع عقارب الساعة، ولو كتبت قيمتين (`padding: 10px 20px`) فالأولى فوق وتحت والتانية يمين وشمال.',
      '**عشان توسّط أي صندوق في نص الصفحة**: ادّيله عرض `width` واكتب `margin: 0 auto;`، والمتصفح هيوزّع المسافة يمين وشمال بالتساوي.',
      'إضافة `box-sizing: border-box;` بتخلي الـ `width` يشمل الـ `padding` والـ `border` عشان الصندوق ما يكبرش غصب عنك.'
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
      height: 126,
      html: `<div class="m-outer"><div style="font-size:11px;font-weight:700;color:#b45309;margin-bottom:4px;">Margin (Outside Border)</div><div class="b-box"><div style="font-size:11px;font-weight:700;color:#0369a1;margin-bottom:4px;">Padding (Inside Border)</div><div class="p-box">Content Area</div></div></div>`,
      css: `.m-outer{background:#fef3c7;padding:10px 12px;border:1.5px dashed #d97706;border-radius:8px;text-align:center;}.b-box{width:76%;margin:0 auto;border:3px solid #0284c7;background:#e0f2fe;padding:10px 12px;border-radius:6px;}.p-box{background:#ffffff;padding:7px;font-size:13px;font-weight:700;color:#0f172a;border:1px dashed #0284c7;}`
    },
    examTip:
      'سؤال مضمون في الامتحان: الفرق بين `padding` (مسافة داخلية) و`margin` (مسافة خارجية)، وإزاي توسّط `div` (بتحديد `width` مع `margin: auto;`).'
  },
  {
    id: 'css-backgrounds-body',
    pillar: 'css',
    badge: 'CSS 06',
    title: 'الخلفيات وتنسيق الصفحة الافتراضي (Backgrounds & Body)',
    subtitle: 'Background Images, Repeat, Position & Page Defaults',
    summary:
      'تقدر تحط صورة أو لون كخلفية لأي قسم وتتحكم هل تتكرر ولا لأ ومكانها فين، وكمان لما تنسّق وسم `body` بتضبط شكل افتراضي موحّد للصفحة كلها مرة واحدة.',
    keyPoints: [
      '`background-image: url("bg.png");` بتحط صورة كخلفية، و`background-repeat: no-repeat;` بتمنع تكرارها.',
      '`background-position` بيحدد مكان الصورة (زي `right top` أو `center`)، و`background-size: cover;` بيخليها تملى الصندوق كله بدون مطّ أو تشويه.',
      'لما تكتب خط ولون خلفية على `body` بيتطبق على الصفحة كلها، وأي عنصر جواها يقدر يغيّر التنسيق ده لنفسه (Override).'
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
    },
    liveDemo: {
      height: 112,
      html: `<div class="hero-banner"><strong style="font-size:15px;">.hero-banner</strong><div style="font-size:12px;opacity:0.9;margin-top:4px;">background-size: cover; background-repeat: no-repeat;</div></div>`,
      css: `.hero-banner{padding:18px 16px;border-radius:10px;color:#fff;background:linear-gradient(135deg,#0f172a 0%,#0284c7 100%);background-repeat:no-repeat;background-size:cover;}`
    }
  }
];
