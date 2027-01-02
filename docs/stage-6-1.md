<div dir="rtl">

# المرحلة 6، القسم الأول: القوائم والملفات

القائمة صارت صفحات، وفيها بحث وفلاتر وترتيب، وكلهم محفوظين بالرابط. وصار فيك ترفع ملفات على المهمة وصورة لحسابك.

## شغّل المشروعين

**نافذة 1، مجلد مشروع Node.js:**

</div>

```bash
docker compose up -d
npm run dev
```

<div dir="rtl">

**نافذة 2، مجلد مشروع React:**

</div>

```bash
git pull
npm install
npm run dev
```

<div dir="rtl">

## ترتيب القراءة

1. `src/features/tasks/taskFilters.ts`: أهم ملف بهالقسم.
2. `src/features/tasks/pages/TasksPage.tsx`: كيف بينستعمل.
3. `src/features/tasks/components/SearchBox.tsx`: البحث مع انتظار.
4. `src/components/Pagination.tsx`.
5. `src/lib/http.ts` (جزء `FormData`) ثم `src/lib/files.ts`.
6. `src/components/FileInput.tsx` ثم `src/features/tasks/components/Attachments.tsx`.

## الفلتر مكانه بالرابط

قبل كان الفلتر بـ `useState`. يعني Reload بيرجّعه لـ All، وزر Back بيطلّعك من الصفحة، وما فيك تبعت الرابط لزميلك.

هلأ الرابط نفسه هو الحالة:

</div>

```
/tasks?q=report&priority=high&page=2
```

<div dir="rtl">

بـ Laravel هاد الطبيعي: `$request->query('status')` و `paginate()->withQueryString()`. بـ React لازم تختاره إنت، عن طريق `useSearchParams()`.

ما في نسختين من الفلتر. ما عملنا `useState` ونسخنا الرابط عليه، منقرا من الرابط مباشرة.

**الرابط بيجي من المستخدم**، فممكن يكون فيه أي شي. Zod بيفحصه، و `.catch()` بيرجّع القيمة الافتراضية بدل ما يرمي خطأ. جرّب `/tasks?status=banana&page=-4`.

## تقسيم الصفحات

الفلاتر ورقم الصفحة كلهم جوّا الـ `queryKey`، فكل صفحة إلها مكانها بالـ cache. إذا رجعت لصفحة شفتها، بتطلع فوراً.

`placeholderData: keepPreviousData` بيخلّي الصفحة القديمة ظاهرة (باهتة شوي) لحد ما توصل الجديدة، بدل ما تفضى الشاشة بكل كبسة.

وكل ما تغيّر فلتر، منرجع للصفحة 1. لولاها ممكن تضل على الصفحة 3 بنتيجة فيها صفحة وحدة.

## البحث: طلب واحد مش ستة

إذا كتبت `report` وكل حرف بعت طلب، هدول ستة. `SearchBox` بيستنى 300 ميلي ثانية بعد آخر حرف:

1. كل حرف بيغيّر `text` فوراً، فالكتابة ما بتعلّق.
2. الـ `useEffect` بيشغّل `setTimeout`.
3. إذا كتبت حرف قبل ما يخلص، الـ cleanup (`clearTimeout`) بيلغيه.

`useEffectEvent` بيخلّي المؤقت ينادي آخر نسخة من `onSearch`. بدونه، إذا كتبت وغيّرت فلتر قبل ما تخلص الـ 300، المؤقت بيرجّع الفلتر القديم.

## رفع الملفات

</div>

```ts
const body = new FormData()
body.set('file', file)
```

<div dir="rtl">

**أشهر غلطة:** تكتب `Content-Type: multipart/form-data` بإيدك. لا تكتبه. المتصفح لازم يحطه لحاله لأنه بيضيف معه الـ `boundary`، وبدونه الـ API ما بيعرف يقرا الملف.

الواجهة بتفحص النوع والحجم قبل الرفع، مشان ما تستنى رفع ملف مرفوض أصلاً. بس المتصفح بيعرف النوع من الامتداد. الـ API بيقرا محتوى الملف نفسه، فإذا سمّيت ملف نصي `photo.png` بيرفضه بـ 415.

## التحميل

المرفقات خاصة، و `<a href>` عادي ما بيقدر يبعت التوكن. فمنجيب الملف بـ `fetch`، ومنعمل منه رابط مؤقت بالذاكرة (`URL.createObjectURL`)، وبعدها منحرّر الذاكرة.

## جرّب

1. فلتر وابحث، وبعدها Reload، وبعدها Back.
2. افتح تبويب Network واكتب كلمة بسرعة: طلب واحد بس.
3. ارفع ملف `.txt`، بعدها غيّر امتداده لـ `.png` وارفعه: أول مرة الواجهة بترفض، وثاني مرة الـ API.

## تمرين

زر "Back to tasks" بصفحة المهمة بيرجّعك لـ `/tasks` بدون الفلاتر. خلّيه يرجّعك لنفس القائمة اللي جيت منها. تلميح: `<Link state={...}>` و `useLocation()`، متل `from` بالمرحلة 5.

</div>
