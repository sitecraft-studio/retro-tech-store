/* ============================================================
   FIREBASE CONFIG — ВСТАВЬТЕ СЮДА КЛЮЧИ ВАШЕГО ПРОЕКТА
   ============================================================

   Этот файл подключён и к витрине (index.html), и к админке
   (admin.html). Менять ключи нужно только здесь.

   КАК СОЗДАТЬ ПРОЕКТ И ВКЛЮЧИТЬ СЕРВИСЫ
   -------------------------------------
   1. Откройте https://console.firebase.google.com/ и войдите
      в аккаунт Google.
   2. Нажмите «Создать проект» (Add project). Название любое,
      например retro-store. Google Analytics можно отключить.
   3. В меню «Build» откройте «Firestore Database» →
      «Create database» → Production mode → выберите регион
      (например, europe-west3). Firebase Storage не нужен:
      фотографии сохраняются в Firestore в виде Base64.
   4. В меню «Build» откройте «Authentication» → «Get started» →
      вкладка «Sign-in method» → включите Email/Password.
   5. На вкладке «Users» нажмите «Add user» и создайте
      администратора:
         Email: admin@retro.ru
         Пароль: придумайте надёжный пароль (не admin123)
      Если нужен другой email — измените его в правилах
      Firestore ниже.
   6. Откройте «Project settings» (шестерёнка) → «General» →
      «Your apps» → Web </> → зарегистрируйте приложение.
      Firebase покажет объект firebaseConfig.
   7. Замените значения ниже на свои из firebaseConfig.
      apiKey не является секретом — доступ защищают правила
      Firestore и Firebase Authentication.
   8. Опубликуйте правила Firestore (Firestore Database → Rules):

         rules_version = '2';
         service cloud.firestore {
           match /databases/{database}/documents {
             match /products/{productId} {
               allow read: if true;
               allow write: if request.auth != null
                            && request.auth.token.email == 'admin@retro.ru';
             }
             match /settings/{settingId} {
               allow read: if true;
               allow write: if request.auth != null
                            && request.auth.token.email == 'admin@retro.ru';
             }
           }
         }

      Фото хранятся в тех же документах products (поля image и
      imageUrls), поэтому отдельных правил Storage не требуется.

   9. Для работы на GitHub Pages добавьте домен
      sitecraft-studio.github.io в Firebase Authentication →
      Settings → Authorized domains. Если у сайта будет свой
      домен, добавьте и его (например, retro-store.ru).

   Пока значения ниже остаются заглушками, сайт работает
   в демо-режиме: товары и фото хранятся в localStorage браузера.
   После замены ключей админка автоматически переключится
   на Firestore.

   Фото сжимаются автоматически: обложка и дополнительные
   изображения вместе занимают до ~900 КБ, чтобы документ
   Firestore не превысил лимит 1 МБ.
   ============================================================ */

window.RETRO_FIREBASE_CONFIG = {
    // Вставьте значения из Firebase Console → Project settings → Your apps → Web.
    // apiKey — ключ веб-приложения (не секрет, доступ защищают правила).
    apiKey: "ВСТАВЬТЕ_API_KEY",
    // authDomain — домен проекта, обычно ВАШ_ПРОЕКТ.firebaseapp.com.
    authDomain: "ВАШ_ПРОЕКТ.firebaseapp.com",
    // projectId — идентификатор проекта Firebase.
    projectId: "ВАШ_ПРОЕКТ",
    // messagingSenderId — идентификатор отправителя из firebaseConfig.
    messagingSenderId: "ВСТАВЬТЕ_SENDER_ID",
    // appId — идентификатор веб-приложения.
    appId: "ВСТАВЬТЕ_APP_ID"
    // storageBucket не нужен: Firebase Storage не используется,
    // фотографии хранятся в Firestore в поле image (Base64).
};
