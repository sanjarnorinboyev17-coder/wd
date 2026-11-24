# DevOps Test Platformasi 🚀

HTML, CSS va Vanilla JavaScript asosida yaratilgan zamonaviy, to'liq funksional **DevOps Test Platformasi**. Ushbu platforma orqali DevOps muhandislari 12 ta asosiy yo'nalish bo'yicha o'z bilimlarini chuqur sinovdan o'tkazishlari mumkin.

---

## 📌 Asosiy Xususiyatlar va Imkoniyatlar

1. **12 ta Professional Bo'lim (1,680 ta Noyob Savol)**:
   - Har bir bo'limda **aynan 140 ta** professional, chuqurlashtirilgan savol (jami: $12 \times 140 = 1,680$ ta).
   - Barcha savollar alohida modullarda (`data/*.js`) saqlangan.
   - Har bir savolda 4 ta variant (A, B, C, D) mavjud bo'lib, to'g'ri javoblar teng taqsimlangan (har bir bo'limda aynan 35 tadan A, B, C, D).
   - **Variantlar balansi**: To'g'ri javob doim eng uzun bo'lib qolish muammosi bartaraf etilgan; chalg'ituvchi variantlar professional texnik izohlar bilan muvozanatlashtirilgan.

2. **20 talik Yangi Savollar Aylanmasi (Cycle System)**:
   - Bo'lim tanlanganda, faqat shu bo'limdan **20 ta yangi tasodifiy savol** chiqariladi.
   - Test yakunlangach, qayta topshirilsa avval yechilgan savollar qaytmaydi — foydalanuvchiga **mutlaqo yangi 20 ta savol** beriladi.
   - 140 ta savol to'liq yechib bo'lingach, sikl yangilanadi va keyingi bosqich boshlanadi.
   - Bir test davomida savollar takrorlanmaydi.

3. **Chala Qolgan Testni Davom Ettirish (Resume Feature)**:
   - Agar foydalanuvchi test davomida sahifani yangilasa (refresh), brauzerni yopib yuborsa yoki tasodifan chiqib ketsa, qayta kirganda test aynan to'xtagan joyidan tiklanadi.
   - Tanlangan 20 ta savol, ularning tartibi, aralashtirilgan variantlar, belgilangan javoblar, joriy savol indeksi va **qolgan vaqt (taymer)** to'liq saqlanadi.

4. **Yagona Google Bilan Kirish (Firebase Auth & Firestore)**:
   - Faqat bitta "Google bilan kirish" tugmasi. Tizimga kirmagan foydalanuvchi test yecholmaydi.
   - Test natijalari, tarixi va 140 ta savol aylanmasidagi progress Google akkauntiga bog'lab **Cloud Firestore** ga saqlanadi.
   - **Offline / Demo Rejim**: Agar Firebase kalitlari kiritilmagan bo'lsa ham platforma bir marta bosishda to'liq demo rejimda (barcha imkoniyatlar saqlangan holda) ishlaydi.

5. **Qat'iy Anti-Cheat (Oynadan Chiqish Nazorati - 2-Strike Qoidasi)**:
   - Test boshlanishidan oldin barcha qoidalar modali ko'rsatiladi.
   - Test paytida foydalanuvchi boshqa oyna yoki tabga o'tsa (`visibilitychange`, `blur`), tizim buni darhol fosh etadi:
     - **1-marta**: Qizil ogohlantirish modali chiqadi.
     - **2-marta**: Test avtomatik to'xtatilib, **"Qoidabuzarlik tufayli bekor qilindi (YIQILDI)"** deb baholanadi.

6. **Testlar Tarixi va Tahlil (Review Mistakes)**:
   - Har bir topshirilgan test sana, vaqt, sarflangan daqiqa, to'g'ri/noto'g'ri soni, foiz va holat (O'tdi / Yiqildi) bilan saqlanadi.
   - **Batafsil tahlil**: Foydalanuvchi qaysi savolga qanday javob berganini, to'g'ri javob nima ekanligini savolma-savol ko'rib chiqishi mumkin.

7. **Zamonaviy Premium Dizayn (Dark / Light Theme)**:
   - Glassmorphism, neon nur effektlari va silliq CSS animatsiyalar.
   - Har bir bo'lim uchun xos brend ranglari va piktogrammalari.
   - O'tish bali (70%) to'planganda bayramona **konfetti (canvas-confetti)** animatsiyasi.
   - Mobil, planshet va kompyuterlar uchun 100% moslashuvchan (responsive).

---

## 📂 Loyiha Tuzilishi

```text
css/
├── index.html                 # Asosiy HTML interfeys va modallar
├── style.css                  # Zamonaviy Glassmorphism va Dark/Light uslublar
├── script.js                  # Dastur mantig'i, test aylanmasi, Anti-Cheat, Resume
├── firebase-config.js         # Firebase Auth, Firestore va Demo rejim integratsiyasi
├── validator.py               # 12 ta bo'limdagi barcha 1680 ta savolni tekshiruvchi test
├── builder_util.py            # Variantlar balanslagichi va JS generator utilitasi
├── README.md                  # Loyiha hujjatlari va yo'riqnoma
└── data/                      # 12 ta yo'nalish savollar bazasi (har birida 140 tadan)
    ├── linux.js               # Linux (140 ta savol)
    ├── tarmoq.js              # Tarmoq / Networking (140 ta savol)
    ├── bash.js                # Bash scripting (140 ta savol)
    ├── git.js                 # Git / GitHub / GitLab (140 ta savol)
    ├── python.js              # Python for DevOps (140 ta savol)
    ├── docker.js              # Docker va Konteynerlar (140 ta savol)
    ├── cicd.js                # CI/CD Pipelines (140 ta savol)
    ├── terraform.js           # Terraform IaC (140 ta savol)
    ├── ansible.js             # Ansible Configuration Management (140 ta savol)
    ├── monitoring.js          # Monitoring & Observability (140 ta savol)
    ├── cloud.js               # Cloud Computing (AWS/GCP/Azure) (140 ta savol)
    └── kubernetes.js          # Kubernetes K8s (140 ta savol)
```

---

## ⚡ Ishga Tushirish Yo'riqnomasi

Loyihani istalgan brauzerda bir zumda ishga tushirishingiz mumkin.

### 1-usul: Python orqali lokal serverda ishga tushirish (Tavsiya etiladi)
Terminal yoki buyruqlar satrida loyiha papkasiga kiring va quyidagilarni bajaring:

```bash
# Python o'rnatilgan bo'lsa (8000-portda ishga tushirish):
python -m http.server 8000
```
Brauzerda quyidagi manzilni oching:
👉 `http://localhost:8000`

### 2-usul: VS Code Live Server orqali
1. VS Code da ushbu papkani oching.
2. `index.html` fayli ustida sichqonchaning o'ng tugmasini bosing va **"Open with Live Server"** ni tanlang.

### 3-usul: To'g'ridan-to'g'ri brauzerda ochish
- `index.html` faylini ikki marta bosib istalgan brauzerda (Chrome, Edge, Firefox) ochishingiz mumkin.

---

## 🔑 Firebase Sozlash (Ixtiyoriy)

Platforma qutidan chiqariboq to'liq ishlaydigan **Demo Google Login** va **Lokal Xotira (LocalStorage)** bilan jihozlangan. Agar haqiqiy Google hisoblari va Cloud Firestore omboriga ulamoqchi bo'lsangiz:

1. [Firebase Console](https://console.firebase.google.com/) ga kiring va yangi loyiha yarating.
2. **Authentication** bo'limiga o'tib, **Google Sign-in provider** ni yoqing.
3. **Cloud Firestore** ma'lumotlar bazasini yarating (Test mode yoki tegishli xavfsizlik qoidalari bilan).
4. `firebase-config.js` faylini ochib, o'z loyihangiz ma'lumotlarini kiriting:

```javascript
window.FIREBASE_CONFIG = {
    apiKey: "SIZNING_API_KEY",
    authDomain: "SIZNING_LOYIHA.firebaseapp.com",
    projectId: "SIZNING_PROJECT_ID",
    storageBucket: "SIZNING_LOYIHA.appspot.com",
    messagingSenderId: "SIZNING_MESSAGING_SENDER_ID",
    appId: "SIZNING_APP_ID"
};
```

---

## 🧪 Savollar Bazasi Validatsiyasi

Loyihadagi 12 ta bo'lim va 1680 ta savolning qat'iy talablarga (savollar soni, variantlar balansi, to'g'ri javob taqsimoti, takrorlanmaslik) to'liq mos kelishini tekshirish uchun:

```bash
python validator.py
```

Barcha 12 ta bo'lim yashil belgi bilan muvaffaqiyatli tekshiriladi:
```text
[LINUX] OK! 140 questions. Answer distribution: {0: 35, 1: 35, 2: 35, 3: 35}.
[TARMOQ] OK! 140 questions. Answer distribution: {0: 35, 1: 35, 2: 35, 3: 35}.
...
[KUBERNETES] OK! 140 questions. Answer distribution: {0: 35, 1: 35, 2: 35, 3: 35}.

ALL 12 CATEGORIES VALIDATED SUCCESSFULLY (1680 questions total)!
```
