/* ============================================================
   FIREBASE CONFIG — ПРОЕКТ RETRO-LENINSKIY
   ============================================================

   Файл подключён к витрине (index.html) и к админке (admin.html).
   Ключи проекта уже заполнены. apiKey не является секретом:
   доступ к данным защищают правила Firestore и Authentication.

   Firebase Storage не используется. Фотографии товаров хранятся
   в Firestore в полях image и imageUrls в виде Base64.

   ПРАВИЛА FIRESTORE
   -----------------
   Опубликуйте правила ниже в Firebase Console →
   Firestore Database → Rules → Publish. Без правила для
   коллекции requests форма на сайте не сможет сохранить заявку.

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
             match /requests/{requestId} {
               // Заявку может создать любой посетитель сайта,
               // но читать и удалять её может только администратор.
               allow create: if request.resource.data.keys().hasOnly([
                                 'name', 'phone', 'contactMethod', 'comment',
                                 'product', 'price', 'source', 'page', 'createdAt'
                               ])
                             && request.resource.data.name is string
                             && request.resource.data.name.size() >= 2
                             && request.resource.data.name.size() <= 120
                             && request.resource.data.phone is string
                             && request.resource.data.phone.size() >= 5
                             && request.resource.data.phone.size() <= 40
                             && request.resource.data.createdAt == request.time;
               allow read, delete: if request.auth != null
                                    && request.auth.token.email == 'admin@retro.ru';
               allow update: if false;
             }
           }
         }

   Если email администратора другой, замените admin@retro.ru
   во всех трёх правилах.

   ЧТО ХРАНИТСЯ
   ------------
   products        — товары и фото: чтение всем, запись админу.
   settings/store  — контакты магазина: чтение всем, запись админу.
   requests        — заявки с сайта: создание всем, чтение и удаление админу.

   Администратор входит по email и паролю Firebase Authentication.
   Для GitHub Pages и своего домена добавьте их в
   Authentication → Settings → Authorized domains.

   ДЕМО-РЕЖИМ
   ----------
   Если вернуть в ключи заглушки (ВСТАВЬТЕ_API_KEY, ВАШ_ПРОЕКТ),
   сайт автоматически перейдёт в демо-режим и будет хранить
   товары, настройки и заявки в localStorage браузера.
   ============================================================ */

window.RETRO_FIREBASE_CONFIG = {
    apiKey: "AIzaSyAYY94d6XprMM0DAOC2yC_o-AwJc8hEtQ4",
    authDomain: "retro-leninskiy.firebaseapp.com",
    projectId: "retro-leninskiy",
    messagingSenderId: "1033226464575",
    appId: "1:1033226464575:web:470b3d40ea253075e5b78a"
};
