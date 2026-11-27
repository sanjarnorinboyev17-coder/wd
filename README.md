# DevOps Test Platformasi

Vanilla HTML/CSS/JavaScript interfeys, Express API va PostgreSQL bazasidan iborat DevOps bilim sinov platformasi. 12 yo‘nalish bo‘yicha 1 680 savol, test sikli, davom ettirish, anti-cheat, natijalar tarixi va Telegram orqali autentifikatsiya mavjud.

## Talablar

- Docker Engine va Docker Compose plugin
- HTTPS manzilli server (Telegram Login Widget va webhook uchun)
- Telegram’da bot (`@BotFather` orqali yaratiladi)

## Sozlash va ishga tushirish

1. `.env.example` faylidan `.env` nusxa yarating.
2. `@BotFather` orqali bot ochib token oling. Bot username’ni `TELEGRAM_BOT_USERNAME` ga `@` belgisiz yozing.
3. `POSTGRES_PASSWORD`, `JWT_SECRET` va `TELEGRAM_WEBHOOK_SECRET` uchun uzun tasodifiy qiymatlar kiriting. Bot tokeni faqat server `.env` faylida turadi.
4. Ishga tushiring:

   ```bash
   docker compose up -d --build
   ```

5. Telegram webhook’ni bir marta sozlang (sayt HTTPS domeni va `.env` dagi secret bilan):

   ```bash
   set -a && . ./.env && set +a
   curl -X POST "https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/setWebhook" \
     -d "url=https://SIZNING-DOMEN/api/telegram/webhook" \
     -d "secret_token=${TELEGRAM_WEBHOOK_SECRET}"
   ```

6. Sayt `http://localhost:8002` da ochiladi. `https://SIZNING-DOMEN/api/health` javobi `{"ok":true}` bo‘lishi kerak.

Saytda **Bot orqali tasdiqlash** tugmasini bosgach, foydalanuvchi botga yo‘naltiriladi. `/start` dan keyin bot ism, familiya, so‘ng maxsus **📱 Telefon raqamimni yuborish** tugmasini ko‘rsatadi (`request_contact: true`). Bot faqat `contact.user_id` Telegram jo‘natuvchisi bilan mos bo‘lgandagina kontaktni qabul qiladi. Server ma’lumotlarni PostgreSQL’da saqlaydi; browser nonce’ni poll qilib, qisqa muddatli JWT oladi. Mavjud foydalanuvchi qayta ro‘yxatdan o‘tmaydi, shu Telegram ID bilan hisobiga kiradi. Botning webhook’i ommaviy HTTPS manzilga yetib borishi shart.

Mavjud foydalanuvchilar Telegram ID orqali qayta kirishi mumkin. Domen HTTPS bo‘lishi kerak.

## Server/client chegarasi

Brauzer `firebase-config.js` orqali faqat `/api` endpointlariga murojaat qiladi. Bot tokeni, Telegram webhook secret, JWT imzolash, Telegram Login Widget hash tekshiruvi va DB yozuvlari Express serverda qoladi. Parol yoki Telegram bot tokeni `localStorage` ga yozilmaydi. Test savollari, mavzu va davom ettirilayotgan test holati esa shu ilovaning hozirgi ishlash tartibiga mos ravishda brauzerda qoladi. Natijalar lokal tarixga tezkor yoziladi va serverdagi attempts endpoint’iga ham yuboriladi.

## Ma’lumotlar bazasi

`backend/init.sql` jadvallarni `IF NOT EXISTS` va xavfsiz `ALTER TABLE` orqali tayyorlaydi; avvalgi foydalanuvchilar va natijalar `DROP TABLE` bilan o‘chirilmaydi. Docker init script faqat bo‘sh `db_data` volume’da avtomatik ishlaydi. Eski o‘rnatishda migration’ni bir marta qo‘lda bajaring:

```bash
docker compose exec -T db sh -c 'psql -U "$POSTGRES_USER" -d "$POSTGRES_DB"' < backend/init.sql
```

DB volume’ni o‘chirish yoki reset qilish kerak emas. Ma’lumotni o‘chiradigan amalni faqat backup’dan keyin bajaring.

## Deploy тэмдэглэл

GitHub Actions deploy `SSH_PRIVATE_KEY`, `SERVER_HOST`, `SERVER_USER` secrets’dan foydalanadi. Deploy serverida `.env` faylini alohida yarating, bot/DB/JWT secret’larini GitHub repoga commit qilmang. Caddy HTTPS reverse proxy `docker-compose.override.yml` da sozlangan; o‘z domeningizni `command` ichida belgilang. Boshqa domen ishlatilsa, `HEALTHCHECK_URL` secret’iga `https://sayt-domeni` qiymatini bering; aks holda workflow namunaviy domenni tekshiradi.

## Саволын валидатсия

```bash
python3 validator.py
```

Уг скрипт бүх 12 өгөгдлийн сангийн асуултын тоо, ID, сонголтын бүтэц, давхардал, зөв хариултын индексийн тархалтыг шалгана. Энэ нь техникийн агуулгын үнэн зөвийг мэргэжлийн хяналтаар батлахгүй.

## Хожим өөрчлөх цэгүүд

- Telegram auth, bot state болон rate limiting: `backend/server.js`
- PostgreSQL хүснэгт/migration: `backend/init.sql`
- Frontend session болон API холбоос: `firebase-config.js`
- Telegram auth цонх: `index.html`; үйл явдлын холбоос: `script.js`
- Docker орчны тохиргоо: `.env`, `docker-compose.yml`
- Асуултын агуулга: `data/*.js`

## Хамрах хүрээний хязгаар

Браузерын тестийн түүх ба явц одоогоор локал хадгалалттай хэвээр; backend attempts endpoint дээр үр дүн хадгалагдана. Backend дээр хадгалсан түүхийг олон төхөөрөмжид синхрончлох нь тусдаа өргөтгөл болно. Нууц мэдээлэл болон баталгаажуулалт server-side хийгддэг.
# wd
