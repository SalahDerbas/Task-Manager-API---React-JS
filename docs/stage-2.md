<div dir="rtl">

# المرحلة 2: الصفحات والهيكلة

بالمرحلة 1 كان عنا شاشة وحدة. هلق صار عنا صفحات بعناوين: قائمة المهام، وصفحة لكل مهمة، وصفحة دخول، وصفحة 404. وتقسّمت المجلدات حسب الميزة، متل ما عملنا بـ `modules/` بمشروع Node.js.

> الشرح هون عن الكود وقت المرحلة 2 (الـ commit رقم `a7eed3d`). بالمرحلة 3 انحذف `TasksLayout.tsx`، لأنه المهام صارت تجي من الـ API.

## حدّث نسختك

بدك Node.js 22.22 أو أحدث، لأنه React Router 8 بيطلبها. افحصها بـ `node -v`.

</div>

```bash
git pull
npm install   # react-router is new
npm run dev
```

<div dir="rtl">

إذا عدّلت بـ `App.tsx` (مثلاً عملت تمرين المرحلة 1)، اعمل commit لشغلك قبل `git pull`. الملف انحذف وانقسم، ففي احتمال يطلعلك conflict.

## وين راح كل ملف

| قبل | هلق |
| --- | --- |
| `src/App.tsx` (الـ state والدوال) | `src/features/tasks/TasksLayout.tsx` |
| `src/App.tsx` (الشاشة) | `src/features/tasks/pages/TasksPage.tsx` |
| `src/components/*` | `src/features/tasks/components/*` |
| `src/types.ts` | `src/features/tasks/types.ts` |
| جديد | `src/router.tsx` و `src/layouts/` و `src/features/auth/` و `src/pages/` |

القاعدة: كل شي بيخص المهام بمجلد واحد. إذا بدك تعدّل بالمهام، ما بتطلع من `features/tasks`.

## ترتيب القراءة

1. `src/router.tsx`: كل الصفحات بمكان واحد، متل `routes/web.php`.
2. `src/layouts/AppLayout.tsx`: الشريط العلوي و `<Outlet />`.
3. `src/features/tasks/TasksLayout.tsx`: المهام ودوال تعديلها.
4. `src/features/tasks/pages/TasksPage.tsx` ثم `TaskPage.tsx`.
5. `src/playground/LinkVsAnchor.tsx`: التجربة.

## الـ routes متداخلة

لما تفتح `/tasks/2`، الـ router بيركّب ثلاث طبقات جوّا بعض:

</div>

```
AppLayout          the top bar
└─ TasksLayout     owns the tasks
   └─ TaskPage     task number 2
```

<div dir="rtl">

كل طبقة بتحط `<Outlet />` مكان ما بدها الطبقة اللي جوّاها تطلع. هي نفس فكرة `@yield('content')` بـ Blade.

الفرق عن Blade: لما تنتقل من `/tasks` لـ `/tasks/2`، بتتبدّل الطبقة الأخيرة بس. `AppLayout` و `TasksLayout` بيضلوا شغالين مكانهم.

## ليش الـ state صارت بـ TasksLayout؟

القائمة وصفحة المهمة بدهم نفس المهام. لو كانت الـ state بـ `TasksPage`، كانت بتنمسح أول ما تفتح مهمة، لأنه React بيشيل `TasksPage` من الشاشة ومعها الـ state تبعها.

لهيك رفعناها للطبقة اللي بتضل: `TasksLayout`. وهي بتمررها للصفحات عن طريق `<Outlet context={...}>`، والصفحات بتاخدها بـ `useTasks()`.

شوف الفرق بعينك: الفلتر لسا بـ `TasksPage`. اختار Done، افتح مهمة، وارجع. الفلتر بيرجع All، والمهام بتضل. بالمرحلة 6 منحط الفلتر بالـ URL.

## رحلة ضغطة على مهمة

1. `<Link to="/tasks/2">` بيوقّف سلوك المتصفح العادي، فما بينبعت request.
2. الـ router بيغيّر العنوان، وبيدوّر على route بيطابقه.
3. بيلاقي `:taskId`، وبيبدّل `TasksPage` بـ `TaskPage`.
4. `useParams()` بترجّع `{ taskId: "2" }`. القيمة دايماً نص، فمنحوّلها بـ `Number()`.
5. مندوّر عليها بالمهام. إذا مش موجودة منعرض "Task not found".

بـ Laravel الخطوتين 4 و 5 بيعملهم route model binding. هون منعملهم بإيدنا.

## التجربة: Link أو a

افتح `http://localhost:5173/playground/links` وارفع العدّاد لـ 3.

| الرابط | العدّاد بعد الضغط | شو صار |
| --- | --- | --- |
| `<Link>` | 3 | تغيّر العنوان بس، بدون أي request للصفحة |
| `<a>` | 0 | المتصفح حمّل الصفحة من أول، وكل الـ state راحت |

ووقت "Page loaded at" بيتغيّر مع `<a>` بس. استعمل `<Link>` لصفحات مشروعك، و `<a>` للمواقع التانية.

## تفاصيل صغيرة بالكود

- **`NavLink`** متل `Link`، بس بيضيف class اسمها `active` لما تكون بالصفحة.
- **`<Navigate replace />`** على `/` بيحوّلك لـ `/tasks`، و `replace` بتخلي زر الرجوع ما يرجّعك لصفحة التحويل.
- **`navigate('/tasks', { replace: true })`** بعد الحذف، مشان زر الرجوع ما يرجّعك لمهمة محذوفة.
- **`<title>`** منكتبه جوّا الصفحة، و React 19 بيحطه بالـ `<head>` لحاله.
- **`StatusSelect`** طلّعناه لملف لحاله لأنه صار مستعمل بمكانين.
- **صفحة الدخول** شكل بس لهلق. التحقق الحقيقي بالمرحلة 5.

## وقت النشر

`/tasks/2` عنوان موجود بالمتصفح بس، وما في ملف بهالاسم عالسيرفر. سيرفر التطوير بيرجّع `index.html` لكل العناوين لحاله. بالـ production لازم نقول لـ Nginx يعمل نفس الشي، وإلا الـ refresh بيعطي 404. هاد بالمرحلة 8.

## تمرين

ضيف صفحة `/tasks/stats` بتعرض كم مهمة بكل حالة. بتحتاج route جديد تحت `tasks`، وصفحة بتستعمل `useTasks()`. ما بتحتاج state جديدة. وفكّر: ليش `/tasks/stats` ما بتفتح `TaskPage` مع إنه `:taskId` بيطابقها كمان؟

الجواب: React Router بيختار الـ route الأدق، مش الأول بالترتيب متل Laravel.

</div>
