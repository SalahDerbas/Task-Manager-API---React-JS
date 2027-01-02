<div dir="rtl">

# المرحلة 3: بيانات الـ API

المهام صارت تجي من مشروع Node.js، وبتنحفظ بـ PostgreSQL. إذا ضفت مهمة وعملت refresh، بتضل موجودة.

> الشرح هون عن الكود وقت المرحلة 3 (الـ commit رقم `86c86f1`). بالمرحلة 4 صار الفورم بصفحة لحاله، وصار فيه فحص قبل الإرسال. وبالمرحلة 6 صارت الفلاتر بالرابط. وبالمرحلة 5 انحذف `devSession.ts` وصار الدخول حقيقي.

## شغّل المشروعين سوا

بدك نافذتين terminal. الأولى لمشروع الـ API، وبدو Node.js 24.12 أو أحدث:

</div>

```bash
docker compose up -d
npm run db:seed    # only if you want the demo data: it deletes what is there
npm run dev        # http://localhost:3000
```

<div dir="rtl">

> انتبه: `db:seed` بيمسح كل المستخدمين والمهام قبل ما يحط البيانات التجريبية. إذا كنت مشغّله من قبل، ما في داعي تعيده.

والتانية لهالمشروع:

</div>

```bash
git pull
npm install
npm run dev        # http://localhost:5173
```

<div dir="rtl">

## وين راح TasksLayout؟

بالمرحلة 2 كان بيملك المهام. هلق صاحب المهام هو السيرفر، وعنا بالمتصفح نسخة منها بس. هالنسخة بيديرها TanStack Query، فأي صفحة بتطلب المهام منه مباشرة، وما عاد في داعي نمررها من layout.

الفرق مهم:

- **UI state:** أشياء بتخص الشاشة، متل الفلتر المختار ونص الحقل. مكانها `useState`.
- **Server state:** بيانات صاحبها السيرفر، وممكن تتغيّر بدون علمك. مكانها TanStack Query.

## ترتيب القراءة

1. `src/lib/api.ts`: المكان الوحيد اللي منه منحكي مع الـ API.
2. `src/features/tasks/api/taskApi.ts`: دالة لكل endpoint.
3. `src/features/tasks/api/taskQueries.ts`: أهم ملف. الـ cache والتعديلات.
4. `src/features/tasks/pages/TasksPage.tsx`: حالات loading و error والبيانات.
5. `src/features/tasks/components/TaskForm.tsx`: خطأ 422 بيبيّن تحت الحقل.
6. `src/lib/devSession.ts`: دخول مؤقت لحد المرحلة 5.

## الطبقات

</div>

```
TasksPage → useTasks() → taskApi.list() → api() → GET /api/tasks
 screen      cache        endpoint        fetch
```

<div dir="rtl">

نفس فكرة controller ثم service ثم repository: كل ملف إله شغلة وحدة. إذا تغيّر عنوان endpoint، بتعدّل `taskApi.ts` بس.

## القراءة: useQuery متل Cache::remember

</div>

```ts
useQuery({
  queryKey: ['tasks', 'list', filter],
  queryFn: ({ signal }) => taskApi.list(filter, signal),
})
```

<div dir="rtl">

- **`queryKey`** اسم البيانات بالـ cache. الفلتر جزء منه، فكل فلتر إله نسخة لحاله.
- **`queryFn`** كيف نجيب البيانات.
- النتيجة فيها `isPending` و `error` و `data`، والصفحة بتعرض حسبهم.

الفرق عن `Cache::remember`: إذا البيانات موجودة، بتنعرض فوراً، وبنفس الوقت بيروح request بالخلفية ليتأكد إنها لسا جديدة.

جرّبها: افتح تبويب Network، اضغط Done ثم ارجع لـ All. القائمة بتطلع فوراً، وبتشوف request عم يحدّثها بالخلفية.

## التعديل: useMutation و invalidate

لما تغيّر حالة مهمة بيصير هيك:

1. `updateTask.mutate({ status })` بيبعت `PATCH /api/tasks/24`.
2. الزر والقائمة المنسدلة بيتسكّروا لحد ما يخلص (`isPending`).
3. إذا نجح، `invalidateQueries` بتقول إنه قوائم المهام صارت قديمة، متل `Cache::forget`.
4. TanStack Query بيجيب القائمة المعروضة من جديد.

ما منعدّل القائمة بإيدنا. منقول "هي قديمة"، والسيرفر بيعطينا الصح.

## fetch ما بيعتبر 404 خطأ

`fetch` بيرمي خطأ بس إذا الشبكة فشلت. رد 404 أو 422 أو 500 عنده رد عادي، ولازم نفحص `response.ok` بإيدنا. لهيك `api.ts` بيحوّل أي رد فاشل لـ `ApiError` فيه `status` و `message` و `details`.

- **422:** اكتب مهمة اسمها `ab` واضغط Add. رسالة الـ API بتبيّن تحت الحقل، والنص بيضل مكانه.
- **404:** افتح `/tasks/99999`.
- **الـ API واقف:** وقّفه وافتح الصفحة. بعد محاولتين زيادة بتطلع رسالة وزر Try again.

أخطاء 4xx ما منعيد محاولتها، لأنه نفس الطلب رح يفشل كل مرة.

## الدخول المؤقت

كل مسارات المهام محمية بتوكن، والدخول الحقيقي بالمرحلة 5. لهلق `devSession.ts` بيعمل login لحاله بحساب `user@example.com` التجريبي.

بيانات الحساب بملف `.env.development`، و Vite بيقراه مع `npm run dev` بس. فحصنا نسخة الـ build وما فيها كلمة السر.

> أي متغير بيبلّش بـ `VITE_` بيوصل للمتصفح. لا تحط فيه سر حقيقي أبداً.

## التجربة: ليش مش useEffect؟

افتح `http://localhost:5173/playground/race`. اضغط To do، وفوراً بعدها Done، واستنى ثانيتين.

| | المختار | المعروض |
| --- | --- | --- |
| `useEffect` | done | todo tasks |
| `useQuery` | done | done tasks |

رد To do بطيء، فوصل بعد رد Done وكتب فوقه. اسمها race condition. `useQuery` ما بيوقع فيها، لأنه كل رد بينحفظ تحت الـ key تبعه.

فيك تصلّح نسخة `useEffect` بـ cleanup يتجاهل الرد القديم. بس بعدها لازم تكتب loading والأخطاء والـ cache وإعادة المحاولة بإيدك، بكل صفحة. `useEffect` إله استعمالات تانية، متل الاشتراك بـ WebSocket أو ربط مكتبة خرائط.

## أداة بتساعدك

بالزاوية تحت في زر TanStack Query Devtools. افتحه وشوف الـ cache: كل key، وإذا البيانات fresh أو stale. بيظهر بالتطوير بس.

## تمرين

خلي المستخدم يقدر يعدّل عنوان المهمة من صفحتها. `useUpdateTask` بيقبل `title` أصلاً، فبتحتاج حقل وزر حفظ بـ `TaskPage.tsx`، وعرض خطأ 422 إذا العنوان قصير.

</div>
