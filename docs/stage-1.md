<div dir="rtl">

# المرحلة 1: كيف تقرأ الكود

بهالمرحلة بنينا قائمة مهام بالذاكرة: إضافة، وتغيير حالة، وفلترة، وحذف. ما في API لسا، فإذا عملت refresh بترجع المهام الأصلية.

> المسارات هون هي مسارات الكود وقت المرحلة 1 (الـ commit رقم `72e0d82`). بالمرحلة 2 انتقلت ملفات المهام لـ `src/features/tasks`، وانقسم `App.tsx` لـ `TasksLayout.tsx` و `TasksPage.tsx`.

## ترتيب القراءة

1. `src/types.ts`: شكل المهمة. القيم نفس اللي بالـ API (`todo` و `in_progress` و `done`).
2. `src/main.tsx`: نقطة البداية، بتحط `App` جوّا `<div id="root">`.
3. `src/App.tsx`: كل الـ state موجودة هون، ومعها الدوال اللي بتعدّلها.
4. `src/components/TaskList.tsx` ثم `TaskItem.tsx`: عرض القائمة.
5. `src/components/TaskForm.tsx`: الفورم.
6. `src/playground/VariableVsState.tsx`: تجربة المتغير والـ state.

## البيانات بتنزل، والأحداث بتطلع

`App` بيملك المهام، وبيعطيها لـ `TaskList` بالـ props. لما تضغط Delete، `TaskItem` ما بيحذف شي بإيده. بيستدعي `onDelete(task.id)`، و `App` هو اللي بيعدّل الـ state.

لما تضغط Delete بيصير هيك:

1. `TaskItem` بيستدعي `onDelete(id)`.
2. `deleteTask` بـ `App` بتستدعي `setTasks` بقائمة جديدة.
3. React بيستدعي `App` من جديد، وبيستدعي معه الـ components اللي جوّاه.
4. React بيقارن النتيجة بالقديمة، وبيشيل السطر المحذوف بس من الصفحة.

## أربع قواعد

**1. لا تعدّل الـ state مباشرة.** `tasks.push(...)` بتعدّل نفس الـ array، فـ React بيشوف نفس المرجع وما بيحدّث الشاشة. منعمل array جديدة:

</div>

```ts
setTasks((current) => [...current, newTask])                        // add
setTasks((current) => current.map((t) => (t.id === id ? { ...t, status } : t))) // update
setTasks((current) => current.filter((t) => t.id !== id))           // delete
```

<div dir="rtl">

**2. اللي فيك تحسبه لا تحطه بالـ state.** `visibleTasks` و `doneCount` بينحسبوا من `tasks` مع كل render، فما بيصير يختلفوا عنها.

**3. كل عنصر بقائمة بدو `key` ثابت.** منستعمل `task.id` مش رقم الترتيب، لأنه الترتيب بيتغيّر مع الحذف والفلترة.

**4. الـ input بياخد قيمته من الـ state.** `value={title}` مع `onChange`. لهيك فينا نفضّي الحقل بـ `setTitle('')`، ونسكّر الزر إذا العنوان فاضي.

## التجربة: متغير أو state

افتح `http://localhost:5173/playground/state` ومعها الـ console، واضغط كل زر مرتين.

| الزر | الشاشة بعد ضغطتين | ليش |
| --- | --- | --- |
| Variable | 0 | المتغير زاد، بس ما حدا خبّر React |
| State | 2 | `setCount` حفظت القيمة وطلبت render جديد |

بعدين اضغط Render the parent again: الـ console بيطبع `WithVariable called, count = 0`، يعني المتغير رجع من الصفر، والـ state ضلّت 2.

كل سطر `called` بينطبع مرتين بالتطوير، لأنه `StrictMode` بيستدعي الـ component مرتين ليكشف الأخطاء. بالـ production بينطبع مرة وحدة.

## تمرين

ضيف زر "Clear done" بيحذف كل المهام المنتهية، وخليه يختفي إذا ما في ولا وحدة منتهية. بتحتاج دالة وحدة بـ `App.tsx` وبدون أي state جديدة.

</div>
