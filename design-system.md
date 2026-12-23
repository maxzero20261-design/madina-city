# مدينة العلم — نظام التصميم

## ١. الأساسيات

اللعبة كلها على لوحة ألوان واحدة (متغيرات CSS في `assets/app.css` تحت `:root`). أي شاشة جديدة تقرا من نفس المتغيرات، ماتكتبش لون صريح من برّاها.

| المجموعة | المتغيرات | الاستخدام |
|---|---|---|
| الذهبي | `--gold #c9a227` · `--gold-soft #f6dfa4` · `--gold-deep #8a6a24` · `--gold-bright #d8b055` | الأزرار الأساسية، الحدود الفعّالة، العناوين |
| الحبر (الخلفيات) | `--ink-0 #0b0805` … `--ink-14` · `--grad-panel` · `--grad-dark` | خلفية الشاشة، البانلات، الشريط السفلي |
| الرمل | `--sand #d9c49a` · `--sand-bright #f3d98b` · `--sand-soft #b9a684` | النصوص الثانوية والبطاقات |
| الأخضر | `--green #8ef08e` · `--green-mid #7bc043` · `--green-deep #4f7a2c` | النمو، النجاح، شريط التقدم |
| التحذير | `--red #c0392b` · `--orange #e07a3a` · `--orange-deep #8a5a22` | العطش، الخطر، خسارة الصحة |

المقاسات: خطوط `--fs-*` (٦.٤ → ١٧px)، استدارة `--rad-*` (٣ → ٢٠px)، مسافات `--sp-*` (١ → ١٠px). الشاشات `position:fixed` مع `padding-top` للشريط العلوي و`padding-bottom` للشريط السفلي، والمحتوى جوّه `.scroll`.

## ٢. الشريط السفلي (٦ تابات)

- شبكة ٦ أعمدة متساوية بدون فراغات: على عرض ٣٦٠px كل تاب ٦٠px بالظبط، والزرار نفسه ٥٦px (٢px هامش).
- كل تاب: أيقونة ٣٠×٣٠ + اسم بخط ٨px. الأسماء كلها سطر واحد (`white-space:nowrap`) ومفيش قص: أطول اسم «الحقيبة» ≈ ٣٠px في ٥٦px.
- تاب «تحدي» هو الزر الدائري (fab) اللي بيطلع فوق الشريط، والباقي مستطيلات.
- أي تاب جديد: `<button class="nav" data-screen="...">` + أيقونة `img.nico` ٣٢×٣٢ + ربط `onclick` في `app1.js`.

## ٣. الأصول البكسلية (Sunnyside World)

كل الصور مدمجة base64 جوّه `assets/app1.js` (كائن `FARM_SPR`) ومفيش ملفات صور خارجية — زي باقي اللعبة.

- **شبكة ١٦×١٦** لكل خلية، والرسم متراص تحت الخلية (bottom-aligned) ومركّز أفقيًا.
- **مضاعفات صحيحة بس** (٢× أو ٣×). أي مقاس غير صحيح بيطلّع بكسلات غير متساوية.
- **`image-rendering: pixelated`** على كل `<img class="pix">` وعلى `.spr` وعلى `canvas.pix`.
- `.spr` بترسم إطار واحد من أطلس عبر `background-position` + `background-size`، والمصدر بيتظبط من متغيرات CSS: `--spr-crops` · `--spr-extra` · `--spr-soil` · `--spr-fence` · `--spr-path` · `--spr-well` · `--spr-crate` · `--spr-barrel`.

### المحاصيل — من أين كل محصول

| المحصول | المصدر | ملاحظة |
|---|---|---|
| قمح | `crops` صف ١٠ | أطلس Sunnyside كما هو |
| برسيم | `crops` صف ٤ (kale) | ورقي كثيف، أقرب شكل للبرسيم |
| طماطم | `crops` صف ٨ (radish) | ثمرة حمراء تحت ورق أخضر |
| بطاطس | `crops` صف ٦ | كما هو |
| بنجر سكر | `crops` صف ٠ (beetroot) | كما هو |
| كرنب | `crops` صف ١ | كما هو |
| قرنبيط | `crops` صف ٣ | كما هو |
| يقطين | `crops` صف ٧ | كما هو |
| ذرة | `extra` صف ٠ | مرسومة للمشروع بنفس بالِت الباك |
| قطن | `extra` صف ١ | مرسومة للمشروع (لوز أبيض على شجيرة) |
| بامية | `extra` صف ٢ | صف الجزر بعد تحويل البرتقالي لأخضر |

صفوف الأطلس غير المستخدمة في المحاصيل (parsnip، sunflower) سايبة متاحة في `FARM_SPR` لأي محصول جديد.

**المراحل:** ٠ = بذرة، ١–٤ = نمو، ٥ = الحصاد (اللي بيتسلّم). البذرة بتتعرض على أرض مسقية، وإطار ٥ بيظهر في شارة «جاهز» وفي شيت الزرع.

### التربة

`soil` أطلس ٤٨×٣٢: أعمدة **طينية / رملية / طميية**، صف ٠ جاف وصف ١ مسقي. الحوض بيعرض نوعه وحالته من غير أي تغيير في منطق اللعبة.

## ٤. الترخيص — Sunnyside World (Daniel Diggle)

المصدر: https://danieldiggle.itch.io/sunnyside — الملف المستخدم `Sunnyside_World_ASSET_PACK_V2.1.zip` (١٠ أبريل ٢٠٢٣).
sha256: `1e282df4390f9c80858e33272fcf4ed6d05a79e7b60f7404c06702f971469669`.

نص الترخيص كما هو منشور على صفحة الأصل (مفيش ملف ترخيص جوّه الزيب):

> This asset pack can be used in free and commercial projects. You can modify the assets as you need.
> Credit is not necessary, but always appreciated.
> You can redistribute the assets as part of tutorials or educational courses as long as a link to the
> Sunnyside World itch.io page is included: https://danieldiggle.itch.io/sunnyside
> You may not repackage and resell the assets, no matter how much they are modified - this includes as NFT's.
> You may not use these assets to train AI.

يعني: **مجاني وتجاري ✓ · تعديل ✓ · كريدت مش مطلوب · إعادة بيع الأصول (حتى المعدّلة) أو تحويلها NFT ✗ · تدريب AI ✗**. الاستخدام التعليمي مسموح مع لينك الصفحة.

أصول مش من الباك ومحدش بيملكها غير المشروع: `prop_barn` (مرسوم للمشروع)، وصفوف `extra` في أطلس المحاصيل (ذرة/قطن/بامية).
