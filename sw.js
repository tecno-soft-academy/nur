/* عامل الخدمة القديم على /nur/: يلغي نفسه، والزائر بيحوّل للمسار الجديد من صفحة /nur/.
   لا يمسّ أي كاش: التطبيقان على نفس الأصل، و«هداية» بيخزّن تحميله للأوفلاين
   في bucket اسمه nur-offline — أي مسح هنا معناه ضياع تحميل المستخدم. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(
    self.registration.unregister().then(function () {
      return self.clients.claim();
    })
  );
});
self.addEventListener('fetch', function () {});
