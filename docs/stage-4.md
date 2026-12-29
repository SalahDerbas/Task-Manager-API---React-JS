<div dir="rtl">

# المرحلة 4: الفورمات والأخطاء

صار عنا فورم كامل لإضافة المهمة وتعديلها، وفحص قبل الإرسال، وحماية من انهيار الصفحة إذا component واحد فيه خطأ.

## شغّل المشروعين

كل مجموعة أوامر بمجلدها. أوامر `docker` و `db:` موجودة بمشروع Node.js بس.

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

1. `src/features/tasks/taskSchema.ts`: قواعد الفحص، وتحويل القيم بين الفورم والـ API.
2. `src/features/tasks/components/TaskForm.tsx`: الفورم المشترك.
3. `src/features/tasks/pages/NewTaskPage.tsx` ثم `EditTaskPage.tsx`.
4. `src/lib/formErrors.ts`: أخطاء الـ API تحت الحقول.
5. `src/components/ErrorBoundary.tsx` و `src/playground/BrokenCard.tsx`.

## Zod: الـ Form Request تبع الواجهة

</div>

```ts
title: z.string().trim().min(3, 'Write at least 3 characters').max(200, ...)
```

<div dir="rtl">

هاي متل `'title' => 'required|string|min:3|max:200'`. ومنها طلّعنا الـ type كمان بـ `z.infer`، فما منكتب الشكل مرتين.

نفس القواعد موجودة بالـ API. هدول مش تكرار بلا فايدة:

- **فحص الواجهة** لراحة المستخدم: الرسالة بتطلع فوراً وبدون request.
- **فحص الـ API** للحماية: أي حدا بيقدر يبعت طلب من Postman بدون ما يمر على الفورم.

إذا بدك تشيل واحد، شيل تبع الواجهة. تبع الـ API لا.

## React Hook Form

بالمرحلة 3 كان لكل حقل `useState` و `onChange`. مع أربع حقول الكود بيطول، فـ `useForm` بيديرهم كلهم:

- **`register('title')`** بيربط الـ input بالفورم.
- **`handleSubmit(save)`** بيفحص بـ Zod أول، وما بيستدعي `save` إلا إذا القيم صح. إذا لأ، بيحط المؤشر بأول حقل غلط.
- **`defaultValues`** متل `old('title', $task->title)`.
- **`isSubmitting`** بيسكّر الزر لحد ما يخلص الحفظ.

## رحلة الحفظ

1. بتضغط Create task، و Zod بيفحص القيم.
2. `toNewTask()` بتحوّل القيم لشكل الـ API. الـ input بيعطي `"2027-01-17"`، والـ API بدو تاريخ ISO كامل.
3. `mutateAsync` بيبعت `POST /api/tasks`.
4. نجح؟ بتنتقل لصفحة المهمة.
5. رجع 422؟ `showServerErrors` بتقرا `details` وبتحط كل رسالة تحت حقلها.
6. خطأ تاني (الشبكة أو 500)؟ بتطلع رسالة وحدة فوق الزر، والمكتوب بيضل مكانه.

## التعديل: منبعت اللي تغيّر بس

`dirtyFields` بيقول أي حقول غيّرها المستخدم، متل `$task->getDirty()`. إذا غيّرت الوصف بس، بيروح هيك:

</div>

```
PATCH /api/tasks/25   {"description":"..."}
```

<div dir="rtl">

لهيك إذا حدا تاني غيّر العنوان بنفس الوقت، ما بتكتب فوق تعديله. وإذا ما غيّرت شي، ما بينبعت request أصلاً. والحقل اللي بتفضّيه بينبعت `null`، يعني "امسحه".

## Error Boundary

إذا component رمى خطأ وهو عم يرسم حاله، React بيشيل كل الشاشة اللي حواليه، مش هو بس. الـ `ErrorBoundary` بيحدد وين بيوقف الضرر.

عنا مستويين:

- **الصفحة:** `errorElement` بـ `router.tsx`. الصفحة بتتبدّل بـ `ErrorPage`، والشريط العلوي بيضل شغال.
- **السطر:** `TaskList` بيلف كل مهمة بـ `ErrorBoundary`. مهمة خربانة بتبيّن رسالة بسطرها، والباقي شغال.

مكتوب كـ class لأنه React ما عنده hook لهالشغلة. وهو الـ component الوحيد بالمشروع اللي مكتوب هيك.

**شو ما بيلقط؟** الأخطاء جوّا `onClick` وجوّا الـ requests. هدول منعالجهم بـ `error` تبع `useQuery` و `useMutation`.

## التجربة

افتح `http://localhost:5173/playground/errors`. في ثلاث بطاقات، والثانية تاريخها `null`.

| الزر | النتيجة |
| --- | --- |
| Show with ErrorBoundary | الأولى والثالثة شغالين، ومكان الثانية رسالة |
| Show without it | الصفحة كلها راحت |

ليش TypeScript ما لقطها؟ لأنه الـ type بيقول `dueDate: string`، والبيانات اللي وصلت فيها `null`. TypeScript بيفحص كودنا، مش البيانات اللي بتيجي وقت التشغيل.

بالتطوير بتشوف الخطأ بالـ console حتى لو انلقط. هاد طبيعي.

## جرّب

1. اكتب عنوان `ab` واضغط Create: الرسالة بتطلع بدون request (شوف تبويب Network).
2. امسح `.min(3, ...)` من `taskSchema.ts` وأعد التجربة: هالمرة الـ API بيرفض، ورسالته بتطلع بنفس المكان. رجّع السطر بعدها.
3. وقّف الـ API واضغط Save: المكتوب بيضل، وبتقدر تعيد المحاولة.

## تمرين

ضيف حقل Status للفورم، ليشتغل بالإضافة والتعديل. بتحتاج تعدّل `taskSchema.ts` (الـ schema والقيم الافتراضية ودوال التحويل) و `NewTask` بـ `types.ts` و `TaskForm.tsx`. TypeScript رح يدلك على الأماكن الناقصة.

</div>
