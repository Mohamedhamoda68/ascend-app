/* ASCEND — fills for lessons that had no YouTube video. Only lessons whose real
   content exists here; exam-only lessons («امتحان الوحدة») stay without a video
   on purpose. Loaded after yt_lesson_ar.js / yt_lesson_en.js. */
(function () {
  var F = {
    en: {
      'Review 1: مراجعة الوحدات 1-3 (نموذج الدرس مع حل مشتق)': [
        { title: 'مراجعة ربع المنهج انجليزي تالتة ثانوي مع د/ عمر | مراجعة شرح وحل Units 1,2,3 كاملين', type: 'video', id: 'QpL8AimJlt4', teacher: 'د. عمر أحمد عبد الفتاح' }
      ],
      'Review 2: مراجعة الوحدات 4-6 (نموذج الدرس مع حل مشتق)': [
        { title: 'مراجعة انجليزي تالتة ثانوي - نصف المنهج كاملاً في محاضرة واحدة (Units 1-6)', type: 'video', id: 'Li-AjGSWZn4', teacher: 'د. عمر أحمد عبد الفتاح' },
        { title: 'مراجعة Unit 5 , 6 تالتة ثانوي انجليزي بالتريكات في ٣٩ دقيقة', type: 'video', id: 'q1MEX3fnz5k', teacher: 'د. عمر أحمد عبد الفتاح' }
      ],
      'Review 3: مراجعة الوحدات 7-9 (نموذج الدرس مع حل مشتق)': [
        { title: 'ملخص جرامر (units 7,8,9) انجليزي تالتة ثانوي - مراجعة انجليزي تالتة ثانوي', type: 'video', id: '-2nflzWsQck', teacher: 'Fullmark In English - عبدالحميد حامد' },
        { title: 'مراجعة Unit 7-8-9 إنجليزي تالتة ثانوي | أهم جرامر وكلمات الامتحان', type: 'video', id: 'jTkasagtTkI', teacher: 'مستر عزت الشعراوي' }
      ],
      'Review 4: مراجعة الوحدات 10-12 (نموذج الدرس مع حل مشتق)': [
        { title: 'حل تدريبات كتاب الوزارة على الوحدات (10,11,12) | Review (4) On Units (10,11 & 12)', type: 'video', id: 'DPy61hkRq64', teacher: 'Mr. Youssry Ezzat' },
        { title: 'مراجعة ليالي الإمتحان | unit 10-11-12 | انجليزي تالتة ثانوي', type: 'video', id: 'NEIrSnFP88Q', teacher: 'Abdullah Elshafay عبدالله الشافعي' }
      ]
    },
    ar: {
      'الصبي في دروس الأزهر': [
        { title: 'الأيام لطه حسين | الجزء 6: الصبي في الأزهر', type: 'video', id: '11tlnWMZkCY', teacher: 'كان يا مكان' }
      ]
    }
  };
  window.YT_FILL = F;
})();
