// DevOps Test Platformasi - CLOUD bo'limi (140 ta savol)
window.DEVOPS_QUESTIONS = window.DEVOPS_QUESTIONS || {};
window.DEVOPS_QUESTIONS['cloud'] = [
  {
    "id": 1,
    "question": "Bulutli hisoblashda (Cloud Computing) 'IaaS' (Infrastructure as a Service) nimani taqdim etadi?",
    "options": [
      "Faqat tayyor dasturiy ilovalarni hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (yadro parametrlarida alohida yoqilishi shart)",
      "Virtual mashinalar, saqlash disklari, tarmoq va operatsion tizimni o'rnatish uchun xom hisoblash resurslarini",
      "Faqat ma'lumotlar bazasi so'rovlarini boshqarishni (faqat maxsus dasturiy ta'minot talab etiladi) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Faqat veb-sayt shablonlarini (zamonaviy tizimlarda eskirgan hisoblanadi) (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 2,
    "question": "PaaS (Platform as a Service) xizmat modelining IaaS dan asosiy afzalligi nima?",
    "options": [
      "Server apparatini sotib olish imkoniyati beriladi (yadro parametrlarida alohida yoqilishi shart) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Barcha dasturlar faqat mahalliy tarmoqda ishlaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Dasturchi server va OS boshqaruvi bilan shug'ullanmasdan, faqat o'z kodi va ma'lumotlariga e'tibor qaratadi",
      "Foydalanuvchi jismoniy server apparatiga to'liq kirish huquqiga ega bo'ladi hamda yuqori yuklamalarda barqaror ishlamaydi"
    ],
    "answer": 2
  },
  {
    "id": 3,
    "question": "SaaS (Software as a Service) ga qaysi xizmat eng yorqin misol bo'la oladi?",
    "options": [
      "Docker Engine konfiguratsiyasi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Google Workspace (Gmail, Google Docs) yoki Microsoft 365",
      "AWS EC2 virtual mashinasi hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Terraform moduli (zamonaviy tizimlarda eskirgan hisoblanadi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 4,
    "question": "FaaS (Function as a Service / Serverless) hisoblash modelining asosiy xususiyati nima?",
    "options": [
      "Virtual server 24/7 rejimida to'xtovsiz ishlab turadi hamda xavfsizlik talablariga to'liq javob bermaydi hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Dastur har doim bitta jismoniy serverga bog'lanadi (faqat maxsus dasturiy ta'minot talab etiladi) (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Operatsion tizim yadrosini qo'lda sozlash shart va tizim resurslarini ortiqcha sarflashga olib keladi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Kod faqat hodisa (event) yuz berganda ishga tushadi va faqat ishlagan millisoniyalar uchun to'lov qilinadi"
    ],
    "answer": 3
  },
  {
    "id": 5,
    "question": "Bulutda 'Shared Responsibility Model' (Umumiy javobgarlik modeli) bo'yicha IaaS da mijoz nimaga javobgar?",
    "options": [
      "Elektr ta'minoti va sovutish tizimiga (zamonaviy tizimlarda eskirgan hisoblanadi) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Buzilgan qattiq disklarni jismoniy almashtirishga (ushbu rejimda avtomatik ravishda bekor qilinadi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Operatsion tizim, o'rnatilgan dasturlar, xavfsizlik yangilanishlari (patching) va mijoz ma'lumotlariga",
      "Data-markazning jismoniy xavfsizligiga (ushbu rejimda avtomatik ravishda bekor qilinadi) hamda yuqori yuklamalarda barqaror ishlamaydi"
    ],
    "answer": 2
  },
  {
    "id": 6,
    "question": "Umumiy javobgarlik modelida bulut provayderi (masalan AWS) har doim nimaga javobgar hisoblanadi?",
    "options": [
      "Mijozning veb-saytidagi XSS zaifliklariga (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Mijozning IAM foydalanuvchilari huquqlariga hamda xavfsizlik talablariga to'liq javob bermaydi hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Bulut infratuzilmasining o'zi xavfsizligiga (Security of the Cloud: data-markazlar, apparat, jismoniy tarmoq)",
      "Mijozning ma'lumotlar bazasidagi parollarga (faqat maxsus dasturiy ta'minot talab etiladi) hamda xavfsizlik talablariga to'liq javob bermaydi"
    ],
    "answer": 2
  },
  {
    "id": 7,
    "question": "Gibrid bulut (Hybrid Cloud) arxitekturasi nimani anglatadi?",
    "options": [
      "Barcha ma'lumotlarni faqat ofis kompyuterida saqlash (faqat maxsus dasturiy ta'minot talab etiladi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Tashkilotning xususiy lokal data-markazi (on-premises) bilan ommaviy bulut (public cloud) ning o'zaro integratsiyasi",
      "Bir vaqtning o'zida ikkita har xil operatsion tizimdan foydalanish (faqat maxsus dasturiy ta'minot talab etiladi) (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Faqat bitta xususiy server sotib olish hamda xavfsizlik talablariga to'liq javob bermaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 8,
    "question": "Multi-cloud strategiyasining tashkilotlar uchun eng asosiy foydasi nima?",
    "options": [
      "Bulut xarajatlarini har doim 90% ga kamaytirish va tizim resurslarini ortiqcha sarflashga olib keladi (yadro parametrlarida alohida yoqilishi shart)",
      "Tarmoq xavfsizligini tekshirishni bekor qilish (ushbu rejimda avtomatik ravishda bekor qilinadi) (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Bitta bulut provayderiga qaramlikdan (Vendor Lock-in) qochish va turli provayderlarning eng yaxshi xizmatlaridan foydalanish",
      "Barcha xodimlarni bitta akkauntga ulash va tizim resurslarini ortiqcha sarflashga olib keladi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 9,
    "question": "Bulutda 'Region' (Mintaqa) tushunchasi nimani bildiradi?",
    "options": [
      "Bitta shahar ichidagi bitta kompyuter xonasi hamda yuqori yuklamalarda barqaror ishlamaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Virtual serverning operatsion tizim tili (faqat mahalliy tarmoq segmentida amal qiladi) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Dunyoning ma'lum bir geografik hududida joylashgan, bir-biridan mustaqil bir nechta data-markazlar (AZ) majmuasi",
      "Konteyner ichidagi IP manzillar to'plami (yadro parametrlarida alohida yoqilishi shart) va tizim resurslarini ortiqcha sarflashga olib keladi"
    ],
    "answer": 2
  },
  {
    "id": 10,
    "question": "Availability Zone (AZ - Mavjudlik hududi) nima?",
    "options": [
      "Faqat zaxira nusxalar yoziladigan qattiq disk (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Foydalanuvchilar brauzeridagi kesh hududi (standart konfiguratsiyada qo'llab-quvvatlanmaydi) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Barcha qit'alarni birlashtiruvchi global optik kabel hamda xavfsizlik talablariga to'liq javob bermaydi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Mintaqa ichidagi mustaqil elektr ta'minoti, sovutish va tarmoqqa ega bitta yoki bir nechta izolyatsiyalangan data-markazlar"
    ],
    "answer": 3
  },
  {
    "id": 11,
    "question": "Bulutda 'Scalability' (Masshtablilik) va 'Elasticity' (Elastiklik) o'rtasidagi farq nima?",
    "options": [
      "Scalability yuklama oshganda o'sish qobiliyati, Elasticity esa talabga qarab resurslarni avtomatik oshirish va kamaytirish qobiliyatidir",
      "Ikkalasi aynan bitta tushuncha (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (zamonaviy tizimlarda eskirgan hisoblanadi) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Scalability faqat RAM ni oshiradi, Elasticity faqat CPU ni oshiradi hamda xavfsizlik talablariga to'liq javob bermaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Elasticity pullik, Scalability har doim bepul (faqat maxsus dasturiy ta'minot talab etiladi) (zamonaviy tizimlarda eskirgan hisoblanadi) (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 12,
    "question": "Vertikal masshtablash (Scale-up) va Gorizontal masshtablash (Scale-out) o'rtasidagi farq nima?",
    "options": [
      "Scale-out faqat Windows da ishlaydi (yadro parametrlarida alohida yoqilishi shart) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Scale-up serverlarni o'chirish, Scale-out yangi server sotib olish (zamonaviy tizimlarda eskirgan hisoblanadi) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Scale-up bitta serverning CPU/RAM resurslarini oshirish, Scale-out esa tizimga ko'proq parallel serverlar qo'shishdir",
      "Scale-up tarmoq tezligini cheklash (faqat maxsus dasturiy ta'minot talab etiladi) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi"
    ],
    "answer": 2
  },
  {
    "id": 13,
    "question": "Disaster Recovery (DR) da RPO (Recovery Point Objective) nimani anglatadi?",
    "options": [
      "Halokat ro'y berganda yo'qotilishi mumkin bo'lgan ma'lumotlarning maksimal vaqt chegarasi (masalan, so'nggi 15 daqiqalik ma'lumot)",
      "Serverni qayta yoqishga ketadigan umumiy vaqt (faqat maxsus dasturiy ta'minot talab etiladi) hamda yuqori yuklamalarda barqaror ishlamaydi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Xodimlarning ishga kelish vaqti (yadro parametrlarida alohida yoqilishi shart) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Tarmoq pingining maksimal qiymati (ushbu rejimda avtomatik ravishda bekor qilinadi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 14,
    "question": "Disaster Recovery da RTO (Recovery Time Objective) nimani ifodalaydi?",
    "options": [
      "Serverning umumiy narxi (yadro parametrlarida alohida yoqilishi shart) (zamonaviy tizimlarda eskirgan hisoblanadi) (protokol spetsifikatsiyasiga muvofiq emas)",
      "Dasturchi ish kuni uzunligi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Nosozlik yuz bergandan so'ng tizim to'liq ishga tushishi va tiklanishi uchun ruxsat etilgan maksimal vaqt",
      "Fayllarni arxivlash davomiyligi (yadro parametrlarida alohida yoqilishi shart) hamda xavfsizlik talablariga to'liq javob bermaydi"
    ],
    "answer": 2
  },
  {
    "id": 15,
    "question": "High Availability (HA - Yuqori mavjudlik) ta'minlash uchun arxitektura qanday quriladi?",
    "options": [
      "Faqat bitta umumiy IP manzildan foydalaniladi hamda xavfsizlik talablariga to'liq javob bermaydi va tizim resurslarini ortiqcha sarflashga olib keladi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Yagona nosozlik nuqtasi (SPOF) bo'lmasligi uchun komponentlar bir nechta Availability Zone bo'ylab ortiqchalik (redundancy) bilan taqsimlanadi",
      "Barcha xizmatlar bitta juda quvvatli serverga joylashtiriladi va tizim resurslarini ortiqcha sarflashga olib keladi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Zaxira nusxalar faqat shu serverning o'ziga saqlanadi (ushbu rejimda avtomatik ravishda bekor qilinadi) (faqat maxsus dasturiy ta'minot talab etiladi) hamda xavfsizlik talablariga to'liq javob bermaydi"
    ],
    "answer": 1
  },
  {
    "id": 16,
    "question": "AWS EC2 da 'On-Demand Instances' narxlash modeli qanday ishlaydi?",
    "options": [
      "Hech qanday uzoq muddatli majburiyatsiz, virtual mashina ishlagan har bir soniya yoki soat uchun standart narx to'lanadi",
      "1 yoki 3 yilga shartnoma tuzish majburiy hisoblanadi (yadro parametrlarida alohida yoqilishi shart) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Faqat kechasi ishlatish uchun mo'ljallangan hamda xavfsizlik talablariga to'liq javob bermaydi (yadro parametrlarida alohida yoqilishi shart)",
      "Server narxi kimoshdi savdosi asosida belgilanadi (ushbu rejimda avtomatik ravishda bekor qilinadi) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi"
    ],
    "answer": 0
  },
  {
    "id": 17,
    "question": "AWS EC2 da 'Spot Instances' qachon qo'llanilishi eng samarali?",
    "options": [
      "Kutilmaganda to'xtatilishiga chidamli (fault-tolerant), ommaviy hisoblash, rendering yoki CI/CD test vazifalarida (90% gacha arzon)",
      "Foydalanuvchilarning real vaqt veb-sessiyalarida (zamonaviy tizimlarda eskirgan hisoblanadi) (faqat maxsus dasturiy ta'minot talab etiladi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Kritik ishlab chiqarish ma'lumotlar bazalarida (zamonaviy tizimlarda eskirgan hisoblanadi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "24/7 uzluksiz ishlashi shart bo'lgan ERP tizimlarida (ushbu rejimda avtomatik ravishda bekor qilinadi) hamda yuqori yuklamalarda barqaror ishlamaydi"
    ],
    "answer": 0
  },
  {
    "id": 18,
    "question": "AWS EC2 da 'Reserved Instances' (RI) yoki Savings Plans qanday chegirma taqdim etadi?",
    "options": [
      "Faqat yangi ro'yxatdan o'tgan foydalanuvchilarga 1 haftalik chegirma beriladi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Faqat dam olish kunlari ishlaydigan serverlarga beriladi (zamonaviy tizimlarda eskirgan hisoblanadi) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Faqat bepul serverlardan foydalanish imkonini beradi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "1 yoki 3 yillik foydalanish majburiyatini olish evaziga 72% gacha sezilarli chegirma beriladi"
    ],
    "answer": 3
  },
  {
    "id": 19,
    "question": "AWS VPC (Virtual Private Cloud) nima?",
    "options": [
      "Elektron pochta jo'natuvchi server va tizim resurslarini ortiqcha sarflashga olib keladi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Faqat domenni xarid qilish xizmati (yadro parametrlarida alohida yoqilishi shart) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Faqat konteynerlarni saqlovchi ombor (ushbu rejimda avtomatik ravishda bekor qilinadi) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "AWS bulutida foydalanuvchiga tegishli bo'lgan mantiqiy ravishda to'liq izolyatsiyalangan xususiy virtual tarmoq"
    ],
    "answer": 3
  },
  {
    "id": 20,
    "question": "AWS VPC da Public Subnet va Private Subnet o'rtasidagi asosiy farq nima?",
    "options": [
      "Public Subnet parolsiz bo'ladi, Private Subnet parolli (zamonaviy tizimlarda eskirgan hisoblanadi) (yadro parametrlarida alohida yoqilishi shart) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Private Subnet faqat Windows serverlar uchun hamda xavfsizlik talablariga to'liq javob bermaydi (protokol spetsifikatsiyasiga muvofiq emas) (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Public Subnet da IP manzil bo'lmaydi (yadro parametrlarida alohida yoqilishi shart) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Public Subnet yo'naltirish jadvalida Internet Gateway (IGW) ga yo'naltirilgan marshrutga ega, Private Subnet esa to'g'ridan-to'g'ri internetdan ajratilgan"
    ],
    "answer": 3
  },
  {
    "id": 21,
    "question": "AWS da Private Subnet ichidagi serverlar tashqi internetga (masalan paketlarni yangilash uchun) xavfsiz chiqishi uchun qaysi komponent zarur?",
    "options": [
      "Public Subnet ichida joylashgan NAT Gateway (yoki NAT Instance)",
      "Internet Gateway ni to'g'ridan-to'g'ri Private Subnetga ulash hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Direct Connect kabeli (zamonaviy tizimlarda eskirgan hisoblanadi) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Elastic Load Balancer (protokol spetsifikatsiyasiga muvofiq emas) (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 22,
    "question": "AWS Internet Gateway (IGW) ning asosiy vazifasi nima?",
    "options": [
      "VPC resurslari bilan ommaviy internet o'rtasida ikki tomonlama IPv4 va IPv6 trafigini yo'naltirish va manzillarni tarjima qilish (1:1 NAT)",
      "Barcha so'rovlarni bloklash hamda xavfsizlik talablariga to'liq javob bermaydi (zamonaviy tizimlarda eskirgan hisoblanadi) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Faqat serverlar orasidagi parollarni shifrlash va tizim resurslarini ortiqcha sarflashga olib keladi (protokol spetsifikatsiyasiga muvofiq emas) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Faqat DNS domenlarni tekshirish (ushbu rejimda avtomatik ravishda bekor qilinadi) va tizim resurslarini ortiqcha sarflashga olib keladi (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 0
  },
  {
    "id": 23,
    "question": "AWS Route Table (Yo'naltirish jadvali) nima uchun xizmat qiladi?",
    "options": [
      "Server xotirasini optimallashtirish (standart konfiguratsiyada qo'llab-quvvatlanmaydi) hamda yuqori yuklamalarda barqaror ishlamaydi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Foydalanuvchi ma'lumotlarini SQL jadvalida saqlash (faqat mahalliy tarmoq segmentida amal qiladi) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Fayllarni siqish hamda yuqori yuklamalarda barqaror ishlamaydi (faqat mahalliy tarmoq segmentida amal qiladi) (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Subnet yoki tarmoq shlyuzidan chiquvchi tarmoq trafigi qayerga yo'naltirilishini belgilovchi qoidalar (marshrutlar) to'plami"
    ],
    "answer": 3
  },
  {
    "id": 24,
    "question": "AWS da Security Group va Network ACL (NACL) o'rtasidagi asosiy farqlardan biri nima?",
    "options": [
      "Security Group faqat Linux da, NACL faqat Windows da ishlaydi (ushbu rejimda avtomatik ravishda bekor qilinadi) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "NACL instans darajasida, Security Group esa subnet darajasida ishlaydi (yadro parametrlarida alohida yoqilishi shart) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Hech qanday farqi yo'q (ushbu rejimda avtomatik ravishda bekor qilinadi) (faqat maxsus dasturiy ta'minot talab etiladi) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Security Group 'stateful' (kiruvchi ruxsat berilsa chiquvchi javob avtomatik o'tadi), NACL esa 'stateless' hisoblanadi"
    ],
    "answer": 3
  },
  {
    "id": 25,
    "question": "AWS da Network ACL (NACL) qaysi darajada tarmoq trafigini filtrlaydi?",
    "options": [
      "Faqat operatsion tizim yadrosi ichida (faqat mahalliy tarmoq segmentida amal qiladi) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Faqat brauzer darajasida (standart konfiguratsiyada qo'llab-quvvatlanmaydi) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Subnet (quyi tarmoq) chegarasi darajasida barcha kiruvchi va chiquvchi trafikni",
      "Har bir alohida virtual mashina tarmoq interfeysi (ENI) ichida va tizim resurslarini ortiqcha sarflashga olib keladi"
    ],
    "answer": 2
  },
  {
    "id": 26,
    "question": "AWS VPC Peering ulanishining xususiyati nima?",
    "options": [
      "Tranzit orqali uchinchi VPC ga avtomatik ruxsat berish (transitive routing) (faqat mahalliy tarmoq segmentida amal qiladi) (protokol spetsifikatsiyasiga muvofiq emas)",
      "Internet orqali barcha portlarni ochiq qilib qo'yish hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Ikkita VPC o'rtasida xususiy IP manzillar orqali to'g'ridan-to'g'ri AWS ichki tarmog'i bo'ylab shifrlangan xavfsiz aloqa o'rnatish",
      "Faqat bitta region ichida ishlash bilan cheklangan bo'lish (ushbu rejimda avtomatik ravishda bekor qilinadi) va tizim resurslarini ortiqcha sarflashga olib keladi"
    ],
    "answer": 2
  },
  {
    "id": 27,
    "question": "AWS Transit Gateway nima uchun qo'llaniladi?",
    "options": [
      "Statik veb-saytlarni saqlash uchun va tizim resurslarini ortiqcha sarflashga olib keladi hamda xavfsizlik talablariga to'liq javob bermaydi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Yuzlab VPC lar, mahalliy tarmoqlar (on-premises) va VPN larni bitta markaziy tugun (hub-and-spoke) orqali boshqarish va birlashtirish uchun",
      "Ma'lumotlar bazasini tezlashtirish uchun va tizim resurslarini ortiqcha sarflashga olib keladi (protokol spetsifikatsiyasiga muvofiq emas) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Faqat bitta EC2 serveriga internet tarqatish uchun (ushbu rejimda avtomatik ravishda bekor qilinadi) (protokol spetsifikatsiyasiga muvofiq emas) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi"
    ],
    "answer": 1
  },
  {
    "id": 28,
    "question": "AWS da VPC Endpoint (masalan Gateway yoki Interface Endpoint) nima uchun kerak?",
    "options": [
      "Foydalanuvchilarga bepul IP manzil berish uchun hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Serverni xakerlardan himoyalovchi antivirus dasturi hamda xavfsizlik talablariga to'liq javob bermaydi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Internet tezligini 10 barobarga oshirish uchun va tizim resurslarini ortiqcha sarflashga olib keladi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "VPC ichidagi serverlar internetga chiqmasdan, xususiy tarmoq orqali AWS xizmatlariga (S3, DynamoDB) xavfsiz ulanishi uchun"
    ],
    "answer": 3
  },
  {
    "id": 29,
    "question": "AWS Application Load Balancer (ALB) OSI modelining qaysi pog'onasida ishlaydi?",
    "options": [
      "7-pog'ona (Application layer - HTTP, HTTPS, gRPC so'rovlarini tahlil qiladi va marshrutlaydi)",
      "4-pog'ona (Transport layer - faqat TCP/UDP) hamda yuqori yuklamalarda barqaror ishlamaydi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "2-pog'ona (Data Link layer) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi hamda yuqori yuklamalarda barqaror ishlamaydi",
      "3-pog'ona (Network layer - IP) (faqat mahalliy tarmoq segmentida amal qiladi) hamda yuqori yuklamalarda barqaror ishlamaydi"
    ],
    "answer": 0
  },
  {
    "id": 30,
    "question": "AWS Network Load Balancer (NLB) qaysi vaziyatda ALB ga nisbatan afzalroq?",
    "options": [
      "Faqat bitta server ishlaganda va tizim resurslarini ortiqcha sarflashga olib keladi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Ultra past kechikish (ultra-low latency), millionlab TCP/UDP ulanishlar va o'zgarmas statik IP manzil talab qilinganda",
      "SSL sertifikatini o'rnatish kerak bo'lmaganda (faqat mahalliy tarmoq segmentida amal qiladi) (yadro parametrlarida alohida yoqilishi shart)",
      "HTTP yo'li bo'yicha (path-based) murakkab marshrutlash kerak bo'lganda (yadro parametrlarida alohida yoqilishi shart) (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 31,
    "question": "AWS Auto Scaling Group (ASG) ning asosiy maqsadi nima?",
    "options": [
      "Yuklama ko'payganda EC2 serverlari sonini avtomatik oshirish va yuklama kamayganda ularni qisqartirib xarajatni tejash",
      "Foydalanuvchilarning brauzerlarini yangilash (faqat mahalliy tarmoq segmentida amal qiladi) (protokol spetsifikatsiyasiga muvofiq emas)",
      "Faqat haftada bir marta serverni qayta yoqish (ushbu rejimda avtomatik ravishda bekor qilinadi) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Server diski to'lganda uni avtomatik o'chirib tashlash hamda xavfsizlik talablariga to'liq javob bermaydi (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 0
  },
  {
    "id": 32,
    "question": "AWS Elastic IP (EIP) nima?",
    "options": [
      "Hisobingizga biriktirilgan, dinamik bulutli hisoblash uchun mo'ljallangan doimiy statik ommaviy IPv4 manzil",
      "DNS domen nomi (protokol spetsifikatsiyasiga muvofiq emas) va tizim resurslarini ortiqcha sarflashga olib keladi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Har 5 daqiqada o'zgarib turuvchi bepul IP manzil (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Faqat ichki tarmoqda ishlatiladigan IP (zamonaviy tizimlarda eskirgan hisoblanadi) hamda yuqori yuklamalarda barqaror ishlamaydi"
    ],
    "answer": 0
  },
  {
    "id": 33,
    "question": "AWS EC2 User Data skripti qachon bajariladi?",
    "options": [
      "Har soatda cron orqali avtomatik (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Virtual mashina birinchi marta yaratilib, ishga tushirilayotgan (bootstrapping) paytda root huquqi bilan",
      "Foydalanuvchi SSH orqali kirgan paytda hamda yuqori yuklamalarda barqaror ishlamaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Server har safar o'chirilganda hamda yuqori yuklamalarda barqaror ishlamaydi (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 34,
    "question": "AWS da AMI (Amazon Machine Image) nima?",
    "options": [
      "Faqat serverning zaxira nusxasi olingan USB fleshka (ushbu rejimda avtomatik ravishda bekor qilinadi) hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Tarmoq xavfsizlik protokoli (zamonaviy tizimlarda eskirgan hisoblanadi) (faqat mahalliy tarmoq segmentida amal qiladi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Yangi virtual mashina ishga tushirish uchun zarur bo'lgan operatsion tizim, dasturlar va konfiguratsiyalar saqlangan shablon",
      "AWS konsolining interfeys mavzusi (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (zamonaviy tizimlarda eskirgan hisoblanadi) (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 2
  },
  {
    "id": 35,
    "question": "AWS Direct Connect xizmati nimani ta'minlaydi?",
    "options": [
      "Faqat Wi-Fi orqali serverga ulanishni va tizim resurslarini ortiqcha sarflashga olib keladi hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Barcha parollarni sms orqali yuborishni (zamonaviy tizimlarda eskirgan hisoblanadi) (protokol spetsifikatsiyasiga muvofiq emas) hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Mijozning data-markazidan AWS bulutiga to'g'ridan-to'g'ri maxsus ajratilgan (dedicated) xususiy jismoniy tarmoq ulanishini",
      "Oddiy internet orqali saytlarni ochishni va tizim resurslarini ortiqcha sarflashga olib keladi (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 36,
    "question": "AWS S3 (Simple Storage Service) qaysi turdagi saqlash tizimi hisoblanadi?",
    "options": [
      "Blokli saqlash tizimi (Block Storage) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Ob'ektli saqlash tizimi (Object Storage - cheksiz hajm, kalit-qiymat ko'rinishidagi metadata va fayllar)",
      "Faylli tarmoq tizimi (NFS) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Relyatsion ma'lumotlar bazasi hamda yuqori yuklamalarda barqaror ishlamaydi (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 1
  },
  {
    "id": 37,
    "question": "AWS S3 da 'Standard' va 'Glacier' saqlash sinflari (Storage Classes) o'rtasidagi asosiy farq nima?",
    "options": [
      "Glacier har doim bepul (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (zamonaviy tizimlarda eskirgan hisoblanadi) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Standard tez-tez kiriladigan ma'lumotlar uchun yuqori narxda tezkor kirish beradi, Glacier esa uzoq muddatli arzon arxiv bo'lib tiklash vaqt talab qiladi",
      "Glacier faqat video fayllarni saqlaydi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (faqat mahalliy tarmoq segmentida amal qiladi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Standard da ma'lumotlar shifrlanmaydi (protokol spetsifikatsiyasiga muvofiq emas) hamda yuqori yuklamalarda barqaror ishlamaydi (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 38,
    "question": "AWS S3 Bucket Policy nima uchun ishlatiladi?",
    "options": [
      "Veb-serverni sozlash uchun (yadro parametrlarida alohida yoqilishi shart) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "S3 savatchasi (bucket) va uning ichidagi ob'ektlarga kimlar qanday huquq bilan kira olishini belgilovchi JSON formati qoidalari",
      "Savatcha narxini hisoblash uchun va tizim resurslarini ortiqcha sarflashga olib keladi (faqat maxsus dasturiy ta'minot talab etiladi) (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Fayllarni ZIP formatiga o'tkazish uchun (zamonaviy tizimlarda eskirgan hisoblanadi) va tizim resurslarini ortiqcha sarflashga olib keladi"
    ],
    "answer": 1
  },
  {
    "id": 39,
    "question": "AWS S3 Lifecycle Rules (Hayotiy tsikl qoidalari) qanday vazifani avtomatlashtiradi?",
    "options": [
      "Internet tezligini cheklashni (zamonaviy tizimlarda eskirgan hisoblanadi) (faqat maxsus dasturiy ta'minot talab etiladi) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Savatcha nomini avtomatik o'zgartirishni (protokol spetsifikatsiyasiga muvofiq emas) (faqat maxsus dasturiy ta'minot talab etiladi) (yadro parametrlarida alohida yoqilishi shart)",
      "Fayllarni har kuni qayta yuklab olishni (standart konfiguratsiyada qo'llab-quvvatlanmaydi) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Vaqt o'tishi bilan ob'ektlarni avtomatik tarzda arzonroq sinflarga (masalan Glacier) o'tkazish yoki belgilangan kundan so'ng o'chirish"
    ],
    "answer": 3
  },
  {
    "id": 40,
    "question": "AWS S3 da 'Versioning' funksiyasi yoqilganda nima sodir bo'ladi?",
    "options": [
      "Eski fayllar butunlay yo'q qilinadi (faqat maxsus dasturiy ta'minot talab etiladi) (protokol spetsifikatsiyasiga muvofiq emas) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Fayl nomi avtomatik o'zgaradi (faqat maxsus dasturiy ta'minot talab etiladi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (protokol spetsifikatsiyasiga muvofiq emas)",
      "Bir xil nomdagi fayl qayta yuklanganda yoki o'chirilganda, uning barcha oldingi versiyalari saqlanib qoladi va qayta tiklanishi mumkin",
      "Fayl hajmi 10 barobar qisqaradi hamda yuqori yuklamalarda barqaror ishlamaydi (faqat maxsus dasturiy ta'minot talab etiladi) va tizim resurslarini ortiqcha sarflashga olib keladi"
    ],
    "answer": 2
  },
  {
    "id": 41,
    "question": "AWS EBS (Elastic Block Store) nima?",
    "options": [
      "EC2 instanslariga biriktiriladigan, fayl tizimi yaratish va ma'lumotlarni saqlash uchun blokli saqlash diski (SSD/HDD)",
      "Faqat DNS yozuvlarini saqlovchi baza (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (yadro parametrlarida alohida yoqilishi shart)",
      "Internet orqali ochiladigan veb-sayt (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Elektron pochta xizmati (faqat mahalliy tarmoq segmentida amal qiladi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 0
  },
  {
    "id": 42,
    "question": "AWS EBS da gp3 va io2 disklari o'rtasidagi farq nima?",
    "options": [
      "gp3 faqat Windows da ishlaydi (faqat mahalliy tarmoq segmentida amal qiladi) (yadro parametrlarida alohida yoqilishi shart) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "gp3 umumiy maqsadli SSD bo'lib narx/samaradorlik balansiga ega, io2 esa juda yuqori IOPS va barqarorlik talab qiluvchi kritik bazalar uchundir",
      "gp3 da IOPS ni sozlab bo'lmaydi (faqat maxsus dasturiy ta'minot talab etiladi) hamda yuqori yuklamalarda barqaror ishlamaydi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "io2 faqat magnitli eski disk (HDD) (yadro parametrlarida alohida yoqilishi shart) (zamonaviy tizimlarda eskirgan hisoblanadi) (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 43,
    "question": "AWS EBS Snapshot qayerda saqlanadi?",
    "options": [
      "Amazon S3 tizimida inkremental (faqat o'zgargan bloklar saqlanadigan) zaxira nusxa sifatida",
      "EC2 ning vaqtinchalik operativ xotirasida (RAM) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Foydalanuvchining shaxsiy noutbukida (standart konfiguratsiyada qo'llab-quvvatlanmaydi) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Mahalliy fleshkada (faqat mahalliy tarmoq segmentida amal qiladi) (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 0
  },
  {
    "id": 44,
    "question": "AWS Instance Store (Ephemeral Storage) ning xususiyati nima?",
    "options": [
      "Ma'lumotlar 10 yil davomida kafolatli saqlanadi (faqat maxsus dasturiy ta'minot talab etiladi) hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Tarmoq orqali uzoqdan ulanadigan sekin disk (ushbu rejimda avtomatik ravishda bekor qilinadi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Faqat arxivlash uchun ishlatiladi (faqat maxsus dasturiy ta'minot talab etiladi) (zamonaviy tizimlarda eskirgan hisoblanadi) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Server apparatiga bevosita ulangan juda tezkor jismoniy disk, lekin server to'xtatilganda (Stop) barcha ma'lumotlar o'chib ketadi"
    ],
    "answer": 3
  },
  {
    "id": 45,
    "question": "AWS EFS (Elastic File System) EBS dan nimasi bilan farq qiladi?",
    "options": [
      "EFS faqat bitta blokli xotira turidir (protokol spetsifikatsiyasiga muvofiq emas) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "EFS tarmoq fayl tizimi (NFS) bo'lib, yuzlab EC2 instanslari bir vaqtning o'zida unga birgalikda o'qish/yozish uchun ulanishi mumkin",
      "EFS faqat Windows tizimida ishlaydi hamda yuqori yuklamalarda barqaror ishlamaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (protokol spetsifikatsiyasiga muvofiq emas)",
      "EFS faqat bitta serverga ulanadi (faqat mahalliy tarmoq segmentida amal qiladi) va tizim resurslarini ortiqcha sarflashga olib keladi (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 1
  },
  {
    "id": 46,
    "question": "AWS RDS (Relational Database Service) da 'Multi-AZ Deployment' nima uchun yoqiladi?",
    "options": [
      "Ma'lumotlar bazasi narxini arzonlashtirish uchun (faqat maxsus dasturiy ta'minot talab etiladi) hamda xavfsizlik talablariga to'liq javob bermaydi va tizim resurslarini ortiqcha sarflashga olib keladi",
      "O'qish tezligini oshirish uchun (Read scalability) (ushbu rejimda avtomatik ravishda bekor qilinadi) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Faqat zaxira nusxalar olish tezligini oshirish uchun hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Yuqori mavjudlik va falokatga chidamlilik uchun: boshqa AZ da sinxron replika yaratiladi va asosiy baza buzilsa avtomatik o'tadi (failover)"
    ],
    "answer": 3
  },
  {
    "id": 47,
    "question": "AWS RDS da 'Read Replica' nima uchun ishlatiladi?",
    "options": [
      "Faqat parollarni tekshirish uchun va tizim resurslarini ortiqcha sarflashga olib keladi (faqat mahalliy tarmoq segmentida amal qiladi) (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Asinxron replikatsiya orqali ko'p o'qish talab qiluvchi so'rovlar (Read-heavy workloads) yukini asosiy bazadan yengillatish uchun",
      "Bazani butunlay o'chirib tashlash uchun (protokol spetsifikatsiyasiga muvofiq emas) (ushbu rejimda avtomatik ravishda bekor qilinadi) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Faqat bazaga yangi ma'lumot yozish tezligini oshirish uchun (yadro parametrlarida alohida yoqilishi shart) hamda xavfsizlik talablariga to'liq javob bermaydi"
    ],
    "answer": 1
  },
  {
    "id": 48,
    "question": "Amazon Aurora ma'lumotlar bazasining standart MySQL/PostgreSQL dan ustunligi nima?",
    "options": [
      "Faqat bitta serverda ishlaydi (faqat maxsus dasturiy ta'minot talab etiladi) hamda xavfsizlik talablariga to'liq javob bermaydi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Faqat bepul taqdim etiladi (ushbu rejimda avtomatik ravishda bekor qilinadi) (protokol spetsifikatsiyasiga muvofiq emas) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Bulut uchun qayta loyihalashtirilgan saqlash qatlami (6 ta nusxa 3 ta AZ bo'ylab) va 3-5 barobar yuqori o'tkazuvchanlik",
      "SQL so'rovlarini qo'llab-quvvatlamaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi) va tizim resurslarini ortiqcha sarflashga olib keladi"
    ],
    "answer": 2
  },
  {
    "id": 49,
    "question": "Amazon DynamoDB qanday ma'lumotlar bazasi hisoblanadi?",
    "options": [
      "Faqat fayllarni siqib saqlovchi arxiv hamda xavfsizlik talablariga to'liq javob bermaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Klassik relyatsion SQL jadval bazasi (ushbu rejimda avtomatik ravishda bekor qilinadi) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Faqat vaqtinchalik xotira (RAM) keshi va tizim resurslarini ortiqcha sarflashga olib keladi hamda xavfsizlik talablariga to'liq javob bermaydi",
      "To'liq boshqariladigan, serverless NoSQL (key-value va hujjatli) ma'lumotlar bazasi bo'lib bir xonali millisoniyali tezlik beradi"
    ],
    "answer": 3
  },
  {
    "id": 50,
    "question": "AWS ElastiCache qaysi ikkita mashhur ochiq kodli kesh mexanizmini qo'llab-quvvatlaydi?",
    "options": [
      "Elasticsearch va Solr",
      "Redis va Memcached",
      "PostgreSQL va Oracle",
      "MongoDB va Cassandra (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 51,
    "question": "AWS CloudFront xizmati nima?",
    "options": [
      "Butun dunyo bo'ylab Edge Locations (chetki serverlar) tarmog'i orqali statik va dinamik kontentni past kechikishda yetkazuvchi CDN",
      "Faqat video qo'ng'iroqlar ilovasi (zamonaviy tizimlarda eskirgan hisoblanadi) hamda xavfsizlik talablariga to'liq javob bermaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Virtual mashinalar yaratuvchi xizmat (faqat mahalliy tarmoq segmentida amal qiladi) (yadro parametrlarida alohida yoqilishi shart) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Faqat fayllarni shifrlash vositasi (protokol spetsifikatsiyasiga muvofiq emas) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 0
  },
  {
    "id": 52,
    "question": "AWS Route 53 nima?",
    "options": [
      "Yuqori darajada ishonchli va masshtablanuvchi bulutli DNS (Domain Name System) va trafik boshqaruv xizmati",
      "Faqat IP manzillarni yashirish xizmati hamda xavfsizlik talablariga to'liq javob bermaydi (yadro parametrlarida alohida yoqilishi shart)",
      "Faqat yangi operatsion tizim (yadro parametrlarida alohida yoqilishi shart) (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Konteynerlarni tahrirlash dasturi (protokol spetsifikatsiyasiga muvofiq emas) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 53,
    "question": "Route 53 da 'Latency-based Routing' qanday ishlaydi?",
    "options": [
      "Tasodifiy biron bir serverga yuboradi (zamonaviy tizimlarda eskirgan hisoblanadi) (faqat mahalliy tarmoq segmentida amal qiladi) (yadro parametrlarida alohida yoqilishi shart)",
      "Foydalanuvchi so'rovini unga eng kam tarmoq kechikishi (eng yaqin va eng tez) taqdim etuvchi AWS mintaqasiga yo'naltiradi",
      "Har doim faqat eng arzon serverga yuboradi (faqat maxsus dasturiy ta'minot talab etiladi) (yadro parametrlarida alohida yoqilishi shart)",
      "So'rovlarni 5 daqiqa kutdirib keyin jo'natadi (yadro parametrlarida alohida yoqilishi shart) (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 1
  },
  {
    "id": 54,
    "question": "Route 53 da 'Failover Routing' qachon ishga tushadi?",
    "options": [
      "Asosiy serverning Health Check tekshiruvi muvaffaqiyatsiz bo'lganda trafikni avtomatik ravishda zaxira (standby) serverga yo'naltiradi",
      "Internet uzilib qolganda saytni butunlay yopadi hamda yuqori yuklamalarda barqaror ishlamaydi (zamonaviy tizimlarda eskirgan hisoblanadi) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Har kuni soat 12:00 da (yadro parametrlarida alohida yoqilishi shart) (faqat maxsus dasturiy ta'minot talab etiladi) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Foydalanuvchi parolni noto'g'ri kiritganda (ushbu rejimda avtomatik ravishda bekor qilinadi) (yadro parametrlarida alohida yoqilishi shart) (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 55,
    "question": "AWS KMS (Key Management Service) nimaga xizmat qiladi?",
    "options": [
      "SSH parollarini barchaga ko'rsatish (protokol spetsifikatsiyasiga muvofiq emas) hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Ma'lumotlarni shifrlash uchun ishlatiladigan kriptografik kalitlarni xavfsiz yaratish, boshqarish va nazorat qilish",
      "Server xotirasini optimallashtirish (yadro parametrlarida alohida yoqilishi shart) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Foydalanuvchilarga bepul litsenziya kalitlari tarqatish (zamonaviy tizimlarda eskirgan hisoblanadi) hamda xavfsizlik talablariga to'liq javob bermaydi"
    ],
    "answer": 1
  },
  {
    "id": 56,
    "question": "AWS IAM (Identity and Access Management) da 'Role' (Rol) nima?",
    "options": [
      "Faqat bitta kompyuterga o'rnatilgan dastur (zamonaviy tizimlarda eskirgan hisoblanadi) (protokol spetsifikatsiyasiga muvofiq emas) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Faqat kredit karta ma'lumotlari saqlanadigan joy (faqat maxsus dasturiy ta'minot talab etiladi) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Oddiy xodimning shaxsiy elektron pochtasi (yadro parametrlarida alohida yoqilishi shart) (protokol spetsifikatsiyasiga muvofiq emas) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Doimiy parol yoki kalitga ega bo'lmagan, xizmatlar (masalan EC2) yoki foydalanuvchilar vaqtincha qabul qiladigan ruxsatlar to'plami"
    ],
    "answer": 3
  },
  {
    "id": 57,
    "question": "IAM da 'Least Privilege' (Minimal imtiyozlar) tamoyili nimani talab qiladi?",
    "options": [
      "Foydalanuvchi yoki xizmatga faqat o'z vazifasini bajarishi uchun zarur bo'lgan eng minimal huquqlarni berish",
      "Hech kimga hech qanday huquq bermaslik hamda yuqori yuklamalarda barqaror ishlamaydi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Barcha xodimlarga AdministratorAccess huquqini taqdim etish (faqat mahalliy tarmoq segmentida amal qiladi) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Faqat bitta umumiy paroldan foydalanish (faqat maxsus dasturiy ta'minot talab etiladi) (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 58,
    "question": "AWS Root Account (Ildiz hisob qaydnomasi) xavfsizligi bo'yicha eng yaxshi amaliyot nima?",
    "options": [
      "Root akkaunt orqali barcha kundalik skriptlarni ishga tushirish (yadro parametrlarida alohida yoqilishi shart) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "MFA ni o'chirib qo'yish hamda xavfsizlik talablariga to'liq javob bermaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi) hamda yuqori yuklamalarda barqaror ishlamaydi",
      "MFA ni yoqish, uning Access Key larini yaratmaslik (yoki o'chirish) va kundalik ishlar uchun IAM foydalanuvchilaridan foydalanish",
      "Root hisob parolini barcha jamoaga ulashish (ushbu rejimda avtomatik ravishda bekor qilinadi) (zamonaviy tizimlarda eskirgan hisoblanadi) (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 2
  },
  {
    "id": 59,
    "question": "AWS IAM Policy qaysi tilda yoziladi?",
    "options": [
      "JSON (JavaScript Object Notation) formatida (Effect, Action, Resource, Condition elementlari bilan)",
      "Faqat Python skriptida (zamonaviy tizimlarda eskirgan hisoblanadi) (yadro parametrlarida alohida yoqilishi shart)",
      "XML formatida (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (yadro parametrlarida alohida yoqilishi shart)",
      "Faqat Bash buyruqlarida (faqat maxsus dasturiy ta'minot talab etiladi) hamda yuqori yuklamalarda barqaror ishlamaydi"
    ],
    "answer": 0
  },
  {
    "id": 60,
    "question": "AWS CloudTrail xizmatining asosiy vazifasi nima?",
    "options": [
      "Tarmoq xarajatlarini avtomatik to'lash (protokol spetsifikatsiyasiga muvofiq emas) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Veb-saytlarni reklama qilish (faqat mahalliy tarmoq segmentida amal qiladi) (protokol spetsifikatsiyasiga muvofiq emas) (yadro parametrlarida alohida yoqilishi shart)",
      "AWS hisobidagi barcha API chaqiruvlari, foydalanuvchi harakatlari va boshqaruv hodisalarini auditi uchun yozib borish",
      "Serverlarning CPU va RAM grafigini chizish (yadro parametrlarida alohida yoqilishi shart) hamda yuqori yuklamalarda barqaror ishlamaydi"
    ],
    "answer": 2
  },
  {
    "id": 61,
    "question": "AWS CloudWatch va CloudTrail o'rtasidagi asosiy farq nima?",
    "options": [
      "CloudWatch faqat pul hisoblaydi, CloudTrail faqat dastur yozadi (yadro parametrlarida alohida yoqilishi shart) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "CloudWatch tizim samaradorligi (metrikalar, loglar, alertlar) ni kuzatadi, CloudTrail esa 'kim, qachon, qaysi API ni chaqirdi' auditini yuritadi",
      "Ikkalasi aynan bir xil vazifani bajaradi hamda xavfsizlik talablariga to'liq javob bermaydi (faqat mahalliy tarmoq segmentida amal qiladi) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "CloudTrail faqat xavfsizlik devori (yadro parametrlarida alohida yoqilishi shart) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) hamda xavfsizlik talablariga to'liq javob bermaydi"
    ],
    "answer": 1
  },
  {
    "id": 62,
    "question": "AWS Lambda da bitta funksiyaning maksimal ishlash vaqti (execution timeout) qancha?",
    "options": [
      "1 soat (3600 soniya) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "1 daqiqa (60 soniya)",
      "Cheksiz vaqt hamda xavfsizlik talablariga to'liq javob bermaydi",
      "15 daqiqa (900 soniya)"
    ],
    "answer": 3
  },
  {
    "id": 63,
    "question": "AWS Lambda da 'Cold Start' (Sovuq ishga tushish) nima?",
    "options": [
      "Server xonasining harorati pasayib ketishi (faqat mahalliy tarmoq segmentida amal qiladi) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Funksiyaning xato berib to'xtashi hamda xavfsizlik talablariga to'liq javob bermaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (protokol spetsifikatsiyasiga muvofiq emas)",
      "Uzoq vaqt chaqirilmagan funksiyani yangi konteyner muhitida yuklash va ishga tayyorlash uchun ketadigan dastlabki kechikish vaqti",
      "Funksiya kodining muzlatib qo'yilishi hamda yuqori yuklamalarda barqaror ishlamaydi (faqat mahalliy tarmoq segmentida amal qiladi) hamda xavfsizlik talablariga to'liq javob bermaydi"
    ],
    "answer": 2
  },
  {
    "id": 64,
    "question": "AWS Lambda resurslarini sozlashda qaysi asosiy parametr tanlanadi va u orqali CPU ham proporsional taqsimlanadi?",
    "options": [
      "Faqat qattiq disk hajmi (GB) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Operativ xotira miqdori (Memory: 128 MB dan 10240 MB gacha)",
      "Faqat protsessor chastotasi (GHz) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Faqat internet tezligi (Mbps) (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 1
  },
  {
    "id": 65,
    "question": "AWS SQS (Simple Queue Service) nima?",
    "options": [
      "Fayllarni arxivlash dasturi (yadro parametrlarida alohida yoqilishi shart) va tizim resurslarini ortiqcha sarflashga olib keladi (protokol spetsifikatsiyasiga muvofiq emas)",
      "Domen nomlarini sotish xizmati hamda yuqori yuklamalarda barqaror ishlamaydi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (yadro parametrlarida alohida yoqilishi shart)",
      "Faqat videolarni transkodlash vositasi (yadro parametrlarida alohida yoqilishi shart) va tizim resurslarini ortiqcha sarflashga olib keladi hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Tizim komponentlarini bir-biriga to'g'ridan-to'g'ri bog'lamaslik (decoupling) uchun to'liq boshqariladigan xabarlar navbati xizmati"
    ],
    "answer": 3
  },
  {
    "id": 66,
    "question": "AWS SQS da Standard Queue va FIFO Queue o'rtasidagi farq nima?",
    "options": [
      "FIFO xabarlarni tasodifiy tartibda tarqatadi hamda xavfsizlik talablariga to'liq javob bermaydi (protokol spetsifikatsiyasiga muvofiq emas) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Standard pullik, FIFO bepul (yadro parametrlarida alohida yoqilishi shart) (protokol spetsifikatsiyasiga muvofiq emas) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "FIFO qat'iy navbat tartibini (First-In-First-Out) va aynan 1 marta yetkazishni kafolatlaydi, Standard esa cheksiz o'tkazuvchanlik va kamida 1 marta yetkazishni ta'minlaydi",
      "Standard faqat raqamlarni saqlaydi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (protokol spetsifikatsiyasiga muvofiq emas) va tizim resurslarini ortiqcha sarflashga olib keladi"
    ],
    "answer": 2
  },
  {
    "id": 67,
    "question": "AWS SNS (Simple Notification Service) qaysi arxitektura modeliga asoslanadi?",
    "options": [
      "Faqat nuqtadan-nuqtaga (Point-to-point) yagona xabar uzatish va tizim resurslarini ortiqcha sarflashga olib keladi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Faqat fayllarni siqish (yadro parametrlarida alohida yoqilishi shart) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (protokol spetsifikatsiyasiga muvofiq emas)",
      "Faqat SQL so'rovlarini tahlil qilish va tizim resurslarini ortiqcha sarflashga olib keladi hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Publish/Subscribe (Pub/Sub) modeli bo'yicha bitta xabarni bir vaqtning o'zida ko'plab qabul qiluvchilarga (Fanout) tarqatish"
    ],
    "answer": 3
  },
  {
    "id": 68,
    "question": "AWS EventBridge (avvalgi CloudWatch Events) ning vazifasi nima?",
    "options": [
      "Virtual mashina o'rnatish (yadro parametrlarida alohida yoqilishi shart) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Faqat elektron pochtalarni o'chirish hamda xavfsizlik talablariga to'liq javob bermaydi hamda yuqori yuklamalarda barqaror ishlamaydi (protokol spetsifikatsiyasiga muvofiq emas)",
      "Faqat veb-sayt dizaynini o'zgartirish (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (zamonaviy tizimlarda eskirgan hisoblanadi) (protokol spetsifikatsiyasiga muvofiq emas)",
      "Turli AWS xizmatlari va SaaS ilovalaridan keluvchi hodisalar (events) asosida serverless marshrutlashni amalga oshiruvchi Event Bus"
    ],
    "answer": 3
  },
  {
    "id": 69,
    "question": "AWS API Gateway xizmatining asosiy vazifasi nima?",
    "options": [
      "Har qanday masshtabdagi REST, HTTP va WebSocket API larni yaratish, nashr qilish, himoyalash va nazorat qilish",
      "Faqat ma'lumotlar bazasini tozalash (faqat mahalliy tarmoq segmentida amal qiladi) (protokol spetsifikatsiyasiga muvofiq emas)",
      "Faqat qattiq disklarni formatlash (zamonaviy tizimlarda eskirgan hisoblanadi) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Faqat kompyuter tarmoq kabellarini sozlash (protokol spetsifikatsiyasiga muvofiq emas) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 70,
    "question": "AWS WAF (Web Application Firewall) nimadan himoya qiladi?",
    "options": [
      "Fizik qattiq disk sinishidan va tizim resurslarini ortiqcha sarflashga olib keladi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Serverning elektr ta'minoti uzilishidan (protokol spetsifikatsiyasiga muvofiq emas) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Barcha ichki xodimlarning kompyuterlaridan hamda yuqori yuklamalarda barqaror ishlamaydi (yadro parametrlarida alohida yoqilishi shart)",
      "SQL Injection, Cross-Site Scripting (XSS) va boshqa keng tarqalgan 7-pog'ona veb-hujumlaridan"
    ],
    "answer": 3
  },
  {
    "id": 71,
    "question": "AWS Shield xizmati nima uchun mo'ljallangan?",
    "options": [
      "Loglarni o'chirish uchun hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Spam xatlarni tozalash uchun hamda xavfsizlik talablariga to'liq javob bermaydi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "DDoS (Distributed Denial of Service) hujumlaridan boshqariladigan himoyani ta'minlash uchun",
      "Parollarni tiklash uchun va tizim resurslarini ortiqcha sarflashga olib keladi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 72,
    "question": "AWS Secrets Manager Parameter Store ga nisbatan qanday qo'shimcha muhim xususiyatga ega?",
    "options": [
      "Faqat matnli fayllarni saqlash imkoniyati (ushbu rejimda avtomatik ravishda bekor qilinadi) hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Mutlaqo bepul bo'lishi (ushbu rejimda avtomatik ravishda bekor qilinadi) (protokol spetsifikatsiyasiga muvofiq emas) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Ma'lumotlar bazasi parollari va API kalitlarini avtomatik rotatsiya qilish (avtomatik yangilash) imkoniyatiga",
      "Faqat bitta foydalanuvchi ishlashi (faqat mahalliy tarmoq segmentida amal qiladi) (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 73,
    "question": "AWS Systems Manager (SSM) Session Manager ning qulayligi nimada?",
    "options": [
      "EC2 instansiga 22-portni ochmasdan va bastion server talab qilmasdan IAM orqali xavfsiz brauzer yoki CLI terminal ulanishini beradi",
      "Serverga har doim parolsiz va hujjatsiz kirish imkoniyati (protokol spetsifikatsiyasiga muvofiq emas) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Faqat Windows da ishlashi (faqat maxsus dasturiy ta'minot talab etiladi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Internetni butunlay o'chirib qo'yishi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi hamda xavfsizlik talablariga to'liq javob bermaydi"
    ],
    "answer": 0
  },
  {
    "id": 74,
    "question": "AWS Config xizmati nima uchun javobgar?",
    "options": [
      "Domen nomlarini ro'yxatdan o'tkazish (yadro parametrlarida alohida yoqilishi shart) (faqat mahalliy tarmoq segmentida amal qiladi) (protokol spetsifikatsiyasiga muvofiq emas)",
      "AWS resurslarining konfiguratsiyalarini muntazam baholash, audit qilish va muvofiqlik (compliance) qoidalariga rioya etilishini tekshirish",
      "Foydalanuvchilarga sms jo'natish (protokol spetsifikatsiyasiga muvofiq emas) (yadro parametrlarida alohida yoqilishi shart) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Yangi virtual mashinalarni avtomatik sotib olish hamda yuqori yuklamalarda barqaror ishlamaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi) va tizim resurslarini ortiqcha sarflashga olib keladi"
    ],
    "answer": 1
  },
  {
    "id": 75,
    "question": "AWS Trusted Advisor qanday maslahatlarni taqdim etadi?",
    "options": [
      "Xarajatlarni optimallashtirish, samaradorlik, xavfsizlik, nosozliklarga chidamlilik va xizmat limitlari bo'yicha tavsiyalar",
      "Ofis mebellarini joylashtirish bo'yicha hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Kompaniya xodimlarini ishga olish bo'yicha hamda yuqori yuklamalarda barqaror ishlamaydi hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Qaysi dasturlash tilini o'rganish kerakligi bo'yicha (faqat mahalliy tarmoq segmentida amal qiladi) (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 0
  },
  {
    "id": 76,
    "question": "Google Cloud Platform (GCP) da barcha resurslar qanday iyerarxik tuzilma ostida tashkil etiladi?",
    "options": [
      "Projects -> Folders -> Organizations hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Subscriptions -> Resource Groups -> Resources va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Organization -> Folders -> Projects -> Resources",
      "Accounts -> Tenants -> Instances (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 2
  },
  {
    "id": 77,
    "question": "GCP da 'Project' (Loyiha) tushunchasi nimani anglatadi?",
    "options": [
      "Dasturchilarning shaxsiy kompyuteri hamda xavfsizlik talablariga to'liq javob bermaydi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Faqat bitta fayl nomi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Faqat bitta virtual mashina va tizim resurslarini ortiqcha sarflashga olib keladi (yadro parametrlarida alohida yoqilishi shart)",
      "Barcha bulut resurslari, hisob-kitoblar (billing) va IAM huquqlarini o'z ichiga oluvchi asosiy ajratilgan birlik"
    ],
    "answer": 3
  },
  {
    "id": 78,
    "question": "GCP Compute Engine nima?",
    "options": [
      "Google infratuzilmasida sozlanadigan virtual mashinalarni (VM) ishga tushirish uchun IaaS xizmati",
      "Faqat elektron pochta servisi hamda xavfsizlik talablariga to'liq javob bermaydi hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Mobil ilovalar do'koni (protokol spetsifikatsiyasiga muvofiq emas) (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Faqat konteynerlarni boshqarish dasturi hamda xavfsizlik talablariga to'liq javob bermaydi va tizim resurslarini ortiqcha sarflashga olib keladi"
    ],
    "answer": 0
  },
  {
    "id": 79,
    "question": "GCP Cloud Storage da saqlash birligi nima deb ataladi?",
    "options": [
      "Virtual Volumes (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Table va Rows (yadro parametrlarida alohida yoqilishi shart) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Bucket (savatcha) va uning ichidagi Objects (ob'ektlar)",
      "Folder va Drives hamda yuqori yuklamalarda barqaror ishlamaydi hamda xavfsizlik talablariga to'liq javob bermaydi"
    ],
    "answer": 2
  },
  {
    "id": 80,
    "question": "GCP Cloud Storage da 'Multi-regional' saqlash sinfi qanday afzallik beradi?",
    "options": [
      "Faqat bitta binoda saqlanadi (faqat mahalliy tarmoq segmentida amal qiladi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Ma'lumotlarni kamida ikkita turli geografik mintaqada ortiqchalik bilan saqlab, maksimal mavjudlik va qulaylikni ta'minlaydi",
      "Internet orqali kirish mumkin emas (protokol spetsifikatsiyasiga muvofiq emas) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Ma'lumotlar har 24 soatda o'chiriladi hamda yuqori yuklamalarda barqaror ishlamaydi (faqat mahalliy tarmoq segmentida amal qiladi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 81,
    "question": "GCP Cloud Run xizmati qanday vazifani bajaradi?",
    "options": [
      "Har qanday tildagi konteynerlarni (Docker) to'liq serverless rejimda, so'rovlar hajmiga qarab avtomatik 0 gacha masshtablab ishga tushiradi",
      "Virtual mashinaning operatsion tizimini yangilaydi hamda yuqori yuklamalarda barqaror ishlamaydi (faqat maxsus dasturiy ta'minot talab etiladi) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Faqat Python skriptlarini tekshiradi (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (protokol spetsifikatsiyasiga muvofiq emas) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Faqat DNS domenlarni boshqaradi (zamonaviy tizimlarda eskirgan hisoblanadi) (protokol spetsifikatsiyasiga muvofiq emas) (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 82,
    "question": "GCP Cloud Functions nima?",
    "options": [
      "Katta ma'lumotlar ombori hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Tarmoq xavfsizlik devori va tizim resurslarini ortiqcha sarflashga olib keladi hamda yuqori yuklamalarda barqaror ishlamaydi (yadro parametrlarida alohida yoqilishi shart)",
      "Hodisalarga (HTTP, Cloud Storage, Pub/Sub) javoban ishlovchi kichik kod parchalarini serverlarsiz ishga tushiruvchi FaaS xizmati",
      "SQL ma'lumotlar bazasi (yadro parametrlarida alohida yoqilishi shart) va tizim resurslarini ortiqcha sarflashga olib keladi (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 83,
    "question": "GCP VPC tarmog'ining boshqa bulutlardan ajralib turuvchi asosiy arxitektura afzalligi nima?",
    "options": [
      "GCP VPC lari global hisoblanadi (barcha mintaqalarni bitta virtual tarmoq orqali qamrab oladi, har bir mintaqada alohida subnet)",
      "GCP da VPC tushunchasi mavjud emas (protokol spetsifikatsiyasiga muvofiq emas) (faqat maxsus dasturiy ta'minot talab etiladi) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "GCP VPC faqat bitta kompyuterga ulanadi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "GCP tarmog'i har doim ochiq bo'ladi (ushbu rejimda avtomatik ravishda bekor qilinadi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 84,
    "question": "GCP BigQuery qanday xizmat hisoblanadi?",
    "options": [
      "Kichik operatsion kesh xizmati (faqat mahalliy tarmoq segmentida amal qiladi) (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Petabaytlab ma'lumotlar ustida SQL orqali soniyalar ichida tahlil o'tkazuvchi to'liq serverless Data Warehouse",
      "Faqat rasmlarni tahrirlash dasturi va tizim resurslarini ortiqcha sarflashga olib keladi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Tarmoq routerlarini boshqarish tizimi (faqat mahalliy tarmoq segmentida amal qiladi) hamda xavfsizlik talablariga to'liq javob bermaydi"
    ],
    "answer": 1
  },
  {
    "id": 85,
    "question": "GCP Cloud Spanner qanday noyob imkoniyatga ega relyatsion ma'lumotlar bazasi?",
    "options": [
      "Ma'lumotlarni faqat matn faylida saqlaydi (faqat maxsus dasturiy ta'minot talab etiladi) va tizim resurslarini ortiqcha sarflashga olib keladi (yadro parametrlarida alohida yoqilishi shart)",
      "Global miqyosda qat'iy ma'lumotlar yaxlitligi (ACID) va cheksiz gorizontal masshtablanuvchanlikni atom soatlar (TrueTime API) orqali birlashtiradi",
      "Faqat NoSQL so'rovlarini tushunadi (standart konfiguratsiyada qo'llab-quvvatlanmaydi) hamda yuqori yuklamalarda barqaror ishlamaydi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Faqat bitta serverda ishlaydi (yadro parametrlarida alohida yoqilishi shart) (protokol spetsifikatsiyasiga muvofiq emas) hamda yuqori yuklamalarda barqaror ishlamaydi"
    ],
    "answer": 1
  },
  {
    "id": 86,
    "question": "GCP Cloud SQL qaysi mashhur ma'lumotlar bazalarini boshqarishni taklif etadi?",
    "options": [
      "Faqat Cassandra va CouchDB",
      "Faqat MongoDB va Redis va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Faqat SQLite va Access hamda yuqori yuklamalarda barqaror ishlamaydi",
      "MySQL, PostgreSQL va SQL Server"
    ],
    "answer": 3
  },
  {
    "id": 87,
    "question": "GCP Cloud Pub/Sub nima uchun ishlatiladi?",
    "options": [
      "Faqat veb-sayt reklama qilish uchun (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (zamonaviy tizimlarda eskirgan hisoblanadi) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Xizmatlar o'rtasida katta hajmdagi asinxron xabarlar almashinuvini ta'minlovchi global, yuqori tezlikdagi xabarlar shinasi",
      "Fayllarni arxivlash uchun (faqat mahalliy tarmoq segmentida amal qiladi) (protokol spetsifikatsiyasiga muvofiq emas) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Domen nomlarini ro'yxatga olish uchun hamda yuqori yuklamalarda barqaror ishlamaydi (faqat mahalliy tarmoq segmentida amal qiladi) (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 1
  },
  {
    "id": 88,
    "question": "GCP da 'Service Account' nima?",
    "options": [
      "Oddiy xodimning Google pochtasi (ushbu rejimda avtomatik ravishda bekor qilinadi) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Bank hisob raqami (faqat maxsus dasturiy ta'minot talab etiladi) (yadro parametrlarida alohida yoqilishi shart) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Faqat kredit karta ma'lumotlari (ushbu rejimda avtomatik ravishda bekor qilinadi) hamda yuqori yuklamalarda barqaror ishlamaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Inson emas, balki dastur yoki virtual mashina GCP resurslariga autentifikatsiya qilib ulanishi uchun maxsus hisob qaydnomasi"
    ],
    "answer": 3
  },
  {
    "id": 89,
    "question": "GCP Cloud IAM da 'Role' lar qanday turlarga bo'linadi?",
    "options": [
      "Basic (Viewer, Editor, Owner), Predefined (masalan Storage Admin) va Custom rollar",
      "Faqat Bepul va Pullik (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (protokol spetsifikatsiyasiga muvofiq emas)",
      "Faqat Admin va User hamda yuqori yuklamalarda barqaror ishlamaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Faqat Lokal va Global hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi hamda xavfsizlik talablariga to'liq javob bermaydi"
    ],
    "answer": 0
  },
  {
    "id": 90,
    "question": "GCP Cloud Armor nimani ta'minlaydi?",
    "options": [
      "Google infratuzilmasi darajasida DDoS hujumlaridan himoya va WAF xavfsizlik qoidalarini",
      "Elektr toki uzilishidan himoyalashni (faqat maxsus dasturiy ta'minot talab etiladi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Serverlarni jismoniy sovutishni (faqat mahalliy tarmoq segmentida amal qiladi) hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Ofis kompyuterlariga antivirus o'rnatishni (faqat mahalliy tarmoq segmentida amal qiladi) va tizim resurslarini ortiqcha sarflashga olib keladi"
    ],
    "answer": 0
  },
  {
    "id": 91,
    "question": "GCP Cloud Build xizmati nima?",
    "options": [
      "Arxitektura chizmalari chizuvchi dastur (protokol spetsifikatsiyasiga muvofiq emas) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Faqat veb-sayt dizaynini yaratuvchi vosita (standart konfiguratsiyada qo'llab-quvvatlanmaydi) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Google Cloud'da kodni kompilyatsiya qilish, testlash va konteyner obrazlarini yig'uvchi serverless CI/CD platformasi",
      "Faqat SQL skriptlarini bajaruvchi baza va tizim resurslarini ortiqcha sarflashga olib keladi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 92,
    "question": "GCP Artifact Registry (avvalgi Container Registry) nima vazifani bajaradi?",
    "options": [
      "Faqat audio fayllarni saqlash va tizim resurslarini ortiqcha sarflashga olib keladi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Server xotirasini optimallashtirish hamda yuqori yuklamalarda barqaror ishlamaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Docker konteyner obrazlari, Maven, npm va boshqa dasturiy paketlarni xavfsiz saqlash va boshqarish",
      "Foydalanuvchi parollarini tiklash (zamonaviy tizimlarda eskirgan hisoblanadi) (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 93,
    "question": "GCP GKE (Google Kubernetes Engine) ning boshqa platformalardan ustunligi nima?",
    "options": [
      "Hech qanday konteynerlarni qo'llab-quvvatlamasligi (protokol spetsifikatsiyasiga muvofiq emas) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Kubernetesning vatani bo'lmish Google tomonidan chuqur optimallashtirilgan, avtomatik yangilanish va Autopilot boshqaruv rejimiga ega bo'lishi",
      "Faqat Windows operatsion tizimida ishlashi (protokol spetsifikatsiyasiga muvofiq emas) (faqat mahalliy tarmoq segmentida amal qiladi) (yadro parametrlarida alohida yoqilishi shart)",
      "Faqat bitta pod ishlatishga ruxsat berishi va tizim resurslarini ortiqcha sarflashga olib keladi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi"
    ],
    "answer": 1
  },
  {
    "id": 94,
    "question": "GKE Autopilot rejimi nima?",
    "options": [
      "Faqat test muhitlari uchun mo'ljallangan sekin rejim (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (protokol spetsifikatsiyasiga muvofiq emas) hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Klaster tugunlari (nodes), operatsion tizim va xavfsizlik Google tomonidan to'liq avtomatik boshqariladigan, faqat podlar uchun to'lanadigan rejim",
      "Klaster o'z-o'zidan barcha podlarni o'chirib tashlaydigan rejim hamda yuqori yuklamalarda barqaror ishlamaydi (yadro parametrlarida alohida yoqilishi shart)",
      "Faqat bitta tugunli bepul rejim va tizim resurslarini ortiqcha sarflashga olib keladi (faqat mahalliy tarmoq segmentida amal qiladi) (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 1
  },
  {
    "id": 95,
    "question": "GCP Anthos (hozirgi Google Cloud App Hub / GKE Enterprise) nima uchun kerak?",
    "options": [
      "GCP, boshqa bulutlar (AWS/Azure) va lokal (on-prem) serverlar bo'ylab gibrid va multi-bulutli Kubernetes ilovalarini yagona konsoldan boshqarish uchun",
      "Faqat elektron xatlarni saralash uchun (zamonaviy tizimlarda eskirgan hisoblanadi) va tizim resurslarini ortiqcha sarflashga olib keladi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Domen nomlarini sotib olish uchun hamda yuqori yuklamalarda barqaror ishlamaydi hamda xavfsizlik talablariga to'liq javob bermaydi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Faqat ma'lumotlar bazasini tozalash uchun (protokol spetsifikatsiyasiga muvofiq emas) hamda xavfsizlik talablariga to'liq javob bermaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 96,
    "question": "GCP Cloud Interconnect nima?",
    "options": [
      "Faqat mobil internet xizmati (ushbu rejimda avtomatik ravishda bekor qilinadi) (zamonaviy tizimlarda eskirgan hisoblanadi) hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Tashkilotning lokal data-markazini Google ning global tarmog'iga yuqori tezlikdagi korporativ xususiy kabel orqali ulash xizmati",
      "Faqat Bluetooth aloqasi (faqat mahalliy tarmoq segmentida amal qiladi) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Oddiy uy Wi-Fi ulanishi (protokol spetsifikatsiyasiga muvofiq emas) hamda xavfsizlik talablariga to'liq javob bermaydi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi"
    ],
    "answer": 1
  },
  {
    "id": 97,
    "question": "GCP Cloud Operations (avvalgi Stackdriver) nimalarni o'z ichiga oladi?",
    "options": [
      "Faqat Excel jadvallari va Word hujjatlari (zamonaviy tizimlarda eskirgan hisoblanadi) hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Faqat foydalanuvchi akkauntlarini o'chirish (yadro parametrlarida alohida yoqilishi shart)",
      "Cloud Logging, Cloud Monitoring, Cloud Trace, Error Reporting va Cloud Profiler",
      "Faqat serverlarni formatlash (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 98,
    "question": "GCP gcloud CLI orqali standart loyihani belgilash buyrug'i qaysi?",
    "options": [
      "gcloud set default-project <PROJECT_ID>",
      "gcloud switch project <PROJECT_ID>",
      "gcloud select <PROJECT_ID> (yadro parametrlarida alohida yoqilishi shart)",
      "gcloud config set project <PROJECT_ID>"
    ],
    "answer": 3
  },
  {
    "id": 99,
    "question": "GCP Cloud NAT nima vazifa bajaradi?",
    "options": [
      "Serverlarni o'chirib qo'yadi (protokol spetsifikatsiyasiga muvofiq emas) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Internetdan keluvchi barcha xakerlik hujumlarini qo'llab-quvvatlaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Tashqi ommaviy IP manzilga ega bo'lmagan VM instanslariga internetga xavfsiz chiquvchi ulanishni ta'minlaydi",
      "DNS serverlarni almashtiradi (protokol spetsifikatsiyasiga muvofiq emas) (zamonaviy tizimlarda eskirgan hisoblanadi) (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 2
  },
  {
    "id": 100,
    "question": "GCP da Preemptible VM yoki Spot VM nima?",
    "options": [
      "Faqat bitta dastur ishlaydigan VM (ushbu rejimda avtomatik ravishda bekor qilinadi) (zamonaviy tizimlarda eskirgan hisoblanadi) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Ortiqcha resurslar hisobiga 60-91% arzon taqdim etiladigan, ammo Google kerak bo'lganda istalgan vaqtda to'xtatishi mumkin bo'lgan qisqa muddatli VM",
      "Hech qachon o'chirilmaydigan doimiy server (yadro parametrlarida alohida yoqilishi shart) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Eng qimmat premium server turi hamda xavfsizlik talablariga to'liq javob bermaydi va tizim resurslarini ortiqcha sarflashga olib keladi (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 1
  },
  {
    "id": 101,
    "question": "Microsoft Azure da resurslar iyerarxiyasining to'g'ri tartibi qaysi?",
    "options": [
      "Resources -> Subscriptions -> Management Groups (protokol spetsifikatsiyasiga muvofiq emas)",
      "Subscriptions -> Resources -> Resource Groups hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Resource Groups -> Subscriptions -> Tenants (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Management Groups -> Subscriptions -> Resource Groups -> Resources"
    ],
    "answer": 3
  },
  {
    "id": 102,
    "question": "Azure 'Resource Group' (Resurslar guruhi) nima?",
    "options": [
      "Foydalanuvchilarning telefon raqamlari ro'yxati hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Loyiha uchun yaratilgan barcha bog'liq resurslarni (VM, tarmoq, saqlash) birgalikda boshqarish va guruhlash uchun mantiqiy konteyner",
      "Faqat server protsessorlarining soni (ushbu rejimda avtomatik ravishda bekor qilinadi) va tizim resurslarini ortiqcha sarflashga olib keladi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Faqat bitta fayl saqlanadigan papka (faqat mahalliy tarmoq segmentida amal qiladi) (protokol spetsifikatsiyasiga muvofiq emas) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 103,
    "question": "Azure Virtual Machines (VM) qaysi turdagi bulut xizmatiga misol bo'ladi?",
    "options": [
      "SaaS (yadro parametrlarida alohida yoqilishi shart)",
      "IaaS (Infratuzilma xizmat sifatida)",
      "FaaS hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "PaaS (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 104,
    "question": "Azure Blob Storage da saqlash qatlamlari (Access tiers) qaysilar?",
    "options": [
      "Premium, Silver, Bronze hamda yuqori yuklamalarda barqaror ishlamaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Fast, Medium, Slow hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Hot (tez-tez kirish), Cool (kam kirish), Cold va Archive (arzon uzoq muddatli saqlash)",
      "Public, Private, Secret va tizim resurslarini ortiqcha sarflashga olib keladi (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 2
  },
  {
    "id": 105,
    "question": "Azure Blob Storage qaysi turdagi ma'lumotlarni saqlash uchun mo'ljallangan?",
    "options": [
      "Faqat CPU kesh registrlari hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Faqat relyatsion SQL jadvallari (ushbu rejimda avtomatik ravishda bekor qilinadi) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Tuzilmagan katta hajmdagi ma'lumotlar: matnlar, rasmlar, videolar, audio va zaxira nusxalar",
      "Faqat operativ xotiradagi ma'lumotlar va tizim resurslarini ortiqcha sarflashga olib keladi (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 2
  },
  {
    "id": 106,
    "question": "Azure Virtual Network (VNet) nima?",
    "options": [
      "Azure bulutidagi shaxsiy izolyatsiyalangan tarmoq bo'lib, VM lar va boshqa resurslar o'zaro xavfsiz muloqot qiladi",
      "Faqat uy Wi-Fi routeri va tizim resurslarini ortiqcha sarflashga olib keladi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Internet-provayderning jismoniy kabeli hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (protokol spetsifikatsiyasiga muvofiq emas)",
      "Faqat brauzer kengaytmasi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 107,
    "question": "Azure Network Security Group (NSG) nima?",
    "options": [
      "Faqat fayllarni shifrlash vositasi (ushbu rejimda avtomatik ravishda bekor qilinadi) hamda xavfsizlik talablariga to'liq javob bermaydi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Elektron pochta filtri (zamonaviy tizimlarda eskirgan hisoblanadi) (faqat mahalliy tarmoq segmentida amal qiladi) (protokol spetsifikatsiyasiga muvofiq emas) (yadro parametrlarida alohida yoqilishi shart)",
      "Faqat foydalanuvchilarning login parolini saqlash (protokol spetsifikatsiyasiga muvofiq emas) (yadro parametrlarida alohida yoqilishi shart) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Subnet yoki tarmoq interfeysi (NIC) darajasida kiruvchi va chiquvchi trafikni IP, port va protokol bo'yicha ruxsat beruvchi yoki taqiqlovchi xavfsizlik devori"
    ],
    "answer": 3
  },
  {
    "id": 108,
    "question": "Azure VNet Peering qanday imkoniyat beradi?",
    "options": [
      "Virtual mashinalarni o'chirib tashlash (ushbu rejimda avtomatik ravishda bekor qilinadi) (faqat mahalliy tarmoq segmentida amal qiladi) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Foydalanuvchilarga bepul litsenziya tarqatish hamda yuqori yuklamalarda barqaror ishlamaydi (ushbu rejimda avtomatik ravishda bekor qilinadi) (protokol spetsifikatsiyasiga muvofiq emas)",
      "Internet orqali barcha portlarni ochiq qilib qo'yish (faqat maxsus dasturiy ta'minot talab etiladi) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Bir xil yoki turli mintaqalardagi ikkita Azure Virtual Network ni Microsoft ichki magistral tarmog'i orqali to'g'ridan-to'g'ri ulash"
    ],
    "answer": 3
  },
  {
    "id": 109,
    "question": "Microsoft Entra ID (avvalgi Azure Active Directory / Azure AD) nima?",
    "options": [
      "Bulutga asoslangan identifikatsiya va kirishni boshqarish (IAM) xizmati (Single Sign-On, MFA, foydalanuvchilar va guruhlar)",
      "Faqat kompyuterlarni formatlash dasturi (faqat maxsus dasturiy ta'minot talab etiladi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Tarmoq kabelini tekshiruvchi vosita hamda xavfsizlik talablariga to'liq javob bermaydi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Ma'lumotlar bazasini boshqarish tizimi (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 110,
    "question": "Azure App Service qanday turdagi xizmat hisoblanadi?",
    "options": [
      "Faqat apparat sotuvchi do'kon va tizim resurslarini ortiqcha sarflashga olib keladi (zamonaviy tizimlarda eskirgan hisoblanadi) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Faqat lokal server hamda yuqori yuklamalarda barqaror ishlamaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Veb-ilovalar, RESTful API lar va mobil ilovalar backendini infratuzilmani boshqarmasdan joylashtirish uchun PaaS xizmati",
      "IaaS xizmati (yadro parametrlarida alohida yoqilishi shart) va tizim resurslarini ortiqcha sarflashga olib keladi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi"
    ],
    "answer": 2
  },
  {
    "id": 111,
    "question": "Azure Functions nima?",
    "options": [
      "Excel jadvallaridagi matematik formulalar hamda yuqori yuklamalarda barqaror ishlamaydi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Microsoft Azure bulutidagi to'liq serverless FaaS xizmati bo'lib turli hodisalar asosida kodni bajaradi",
      "Faqat kompyuterni o'chirish tugmasi (protokol spetsifikatsiyasiga muvofiq emas) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Windows ning standart kalkulyatori (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 1
  },
  {
    "id": 112,
    "question": "Azure SQL Database ning an'anaviy SQL Server VM dan asosiy farqi nima?",
    "options": [
      "U faqat ofis kompyuterida ishlaydi (faqat maxsus dasturiy ta'minot talab etiladi) (yadro parametrlarida alohida yoqilishi shart) hamda yuqori yuklamalarda barqaror ishlamaydi",
      "U faqat bitta foydalanuvchini qo'llab-quvvatlaydi (faqat maxsus dasturiy ta'minot talab etiladi) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Unda SQL so'rovlarini bajarib bo'lmaydi (protokol spetsifikatsiyasiga muvofiq emas) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "To'liq boshqariladigan DBaaS (Database-as-a-Service) bo'lib, yangilanishlar, zaxiralash va yuqori mavjudlik avtomatik amalga oshiriladi"
    ],
    "answer": 3
  },
  {
    "id": 113,
    "question": "Azure Cosmos DB qanday ma'lumotlar bazasi hisoblanadi?",
    "options": [
      "Faqat lokal SQLite varianti (faqat maxsus dasturiy ta'minot talab etiladi) va tizim resurslarini ortiqcha sarflashga olib keladi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Faqat bitta shaharda ishlovchi baza (faqat maxsus dasturiy ta'minot talab etiladi) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Faqat fayllarni siquvchi arxiv hamda yuqori yuklamalarda barqaror ishlamaydi (faqat maxsus dasturiy ta'minot talab etiladi) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Global taqsimlangan, multi-model (hujjat, kalit-qiymat, grafik, ustunli) NoSQL ma'lumotlar bazasi bo'lib millisoniyali tezlik kafolatlaydi"
    ],
    "answer": 3
  },
  {
    "id": 114,
    "question": "Azure Key Vault xizmatining asosiy vazifasi nima?",
    "options": [
      "Kriptografik kalitlar, parollar, API tokenlari va SSL/TLS sertifikatlarini xavfsiz saqlash va boshqarish",
      "Foydalanuvchilarga bepul o'yinlar taqdim etish (ushbu rejimda avtomatik ravishda bekor qilinadi) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Internet tezligini o'lchash (zamonaviy tizimlarda eskirgan hisoblanadi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Server xotirasini tozalash hamda xavfsizlik talablariga to'liq javob bermaydi (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 115,
    "question": "Azure ExpressRoute nimani ta'minlaydi?",
    "options": [
      "Mahalliy infratuzilma bilan Azure o'rtasida ommaviy internet orqali o'tmaydigan xususiy, tezkor va xavfsiz ulanishni",
      "Faqat mobil internetni tezlashtirishni hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (protokol spetsifikatsiyasiga muvofiq emas)",
      "Faqat Bluetooth ulanishini (faqat maxsus dasturiy ta'minot talab etiladi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Oddiy uy internet ulanishini (zamonaviy tizimlarda eskirgan hisoblanadi) hamda xavfsizlik talablariga to'liq javob bermaydi (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 0
  },
  {
    "id": 116,
    "question": "Azure Monitor nimalarni nazorat qiladi?",
    "options": [
      "Azure va mahalliy muhitlardagi ilovalar va infratuzilmadan telemetriya ma'lumotlarini (metrikalar va loglar) yig'adi va tahlil qiladi",
      "Faqat kompyuter ekranining yorug'ligini (ushbu rejimda avtomatik ravishda bekor qilinadi) (protokol spetsifikatsiyasiga muvofiq emas) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Faqat xodimlarning ishga kelish vaqtini (faqat maxsus dasturiy ta'minot talab etiladi) (ushbu rejimda avtomatik ravishda bekor qilinadi) hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Faqat internet brauzeri tarixini (zamonaviy tizimlarda eskirgan hisoblanadi) (faqat mahalliy tarmoq segmentida amal qiladi) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi"
    ],
    "answer": 0
  },
  {
    "id": 117,
    "question": "Azure da 'Log Analytics Workspace' nima uchun ishlatiladi?",
    "options": [
      "Dastur kodini kompilyatsiya qilish uchun (faqat mahalliy tarmoq segmentida amal qiladi) hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Faqat rasmlarni saqlash uchun hamda xavfsizlik talablariga to'liq javob bermaydi hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Azure Monitor log ma'lumotlarini saqlash va KQL (Kusto Query Language) so'rov tili orqali chuqur tahlil qilish uchun",
      "Faqat parollarni shifrlash uchun (yadro parametrlarida alohida yoqilishi shart) (protokol spetsifikatsiyasiga muvofiq emas) (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 118,
    "question": "Azure Policy xizmatining asosiy vazifasi nima?",
    "options": [
      "Faqat domenlarni tekshirish (ushbu rejimda avtomatik ravishda bekor qilinadi) (faqat mahalliy tarmoq segmentida amal qiladi) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Serverlarni xarajatlar tufayli o'chirib tashlash (protokol spetsifikatsiyasiga muvofiq emas) hamda yuqori yuklamalarda barqaror ishlamaydi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Foydalanuvchilarni ishdan bo'shatish hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi hamda yuqori yuklamalarda barqaror ishlamaydi hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Kompaniya qoidalariga rioya etilishini ta'minlash uchun bulut resurslariga standartlar va cheklovlar o'rnatish (masalan faqat ma'lum mintaqada VM ochish)"
    ],
    "answer": 3
  },
  {
    "id": 119,
    "question": "Azure AKS (Azure Kubernetes Service) da 'Control Plane' (boshqaruv qatlami) uchun to'lov olinadimi?",
    "options": [
      "AKS butunlay pullik va ishchi tugunlar bepul (yadro parametrlarida alohida yoqilishi shart) (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Control Plane uchun doimiy alohida litsenziya talab qilinadi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Standart darajada bepul bo'lib, foydalanuvchi faqat klasterdagi ishchi tugunlar (Worker VMs) uchun to'laydi",
      "Har bir pod uchun oyiga 100 dollar to'lanadi hamda xavfsizlik talablariga to'liq javob bermaydi hamda yuqori yuklamalarda barqaror ishlamaydi"
    ],
    "answer": 2
  },
  {
    "id": 120,
    "question": "Azure CLI da login qilish uchun qaysi buyruq ishlatiladi?",
    "options": [
      "az login",
      "azure auth",
      "az signin hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "az connect"
    ],
    "answer": 0
  },
  {
    "id": 121,
    "question": "Bulutda 'Well-Architected Framework' ning 6 ta asosiy ustuniga (pillars) qaysilar kiradi?",
    "options": [
      "Operatsion mukammallik, Xavfsizlik, Ishonchlilik, Samaradorlik, Xarajatlarni optimallashtirish va Barqarorlik (Sustainability)",
      "Faqat Windows, Linux va macOS hamda xavfsizlik talablariga to'liq javob bermaydi (zamonaviy tizimlarda eskirgan hisoblanadi) (protokol spetsifikatsiyasiga muvofiq emas)",
      "Faqat CPU, RAM, Disk va Tarmoq hamda yuqori yuklamalarda barqaror ishlamaydi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Faqat narx, tezlik va hajm (ushbu rejimda avtomatik ravishda bekor qilinadi) va tizim resurslarini ortiqcha sarflashga olib keladi (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 122,
    "question": "FinOps (Cloud Financial Operations) tushunchasining asosiy maqsadi nima?",
    "options": [
      "Bulutdan butunlay voz kechib barcha serverlarni ofisga ko'chirish (faqat mahalliy tarmoq segmentida amal qiladi) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Barcha dasturchilarning oylik maoshini qisqartirish va tizim resurslarini ortiqcha sarflashga olib keladi hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Muhandislik, moliya va biznes jamoalarini birlashtirib, bulut sarf-xarajatlarini shaffof tahlil qilish va moliyaviy samaradorlikni oshirish",
      "Faqat bepul xizmatlardan foydalanish (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (zamonaviy tizimlarda eskirgan hisoblanadi) va tizim resurslarini ortiqcha sarflashga olib keladi"
    ],
    "answer": 2
  },
  {
    "id": 123,
    "question": "Bulutda xarajatlarni optimallashtirish bo'yicha 'Right-sizing' nima?",
    "options": [
      "Serverlarni har kuni qayta nomlash (ushbu rejimda avtomatik ravishda bekor qilinadi) (zamonaviy tizimlarda eskirgan hisoblanadi) hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Ishlatilmay yotgan yoki kam yuklangan virtual mashinalarning o'lchamini (CPU/RAM) real ehtiyojga mos ravishda kichraytirish",
      "Faqat yangi disklar sotib olish hamda xavfsizlik talablariga to'liq javob bermaydi (ushbu rejimda avtomatik ravishda bekor qilinadi) hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Barcha serverlarning o'lchamini eng kattasiga almashtirish (zamonaviy tizimlarda eskirgan hisoblanadi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 124,
    "question": "Bulutda 'Tagging' (Teglar qo'yish) strategiyasi nima uchun juda muhim?",
    "options": [
      "Fayllarning rasmlarini chiroyli ko'rsatish uchun hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Parollarni xavfsiz saqlash uchun (zamonaviy tizimlarda eskirgan hisoblanadi) va tizim resurslarini ortiqcha sarflashga olib keladi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Resurslarning internet tezligini oshirish uchun (faqat mahalliy tarmoq segmentida amal qiladi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Resurslarni loyiha, muhit (prod/dev), egasi va xarajat markazi bo'yicha aniq saralash, hisob-kitobni kuzatish va avtomatlashtirish uchun"
    ],
    "answer": 3
  },
  {
    "id": 125,
    "question": "Zero Trust (Nol ishonch) xavfsizlik arxitekturasining asosiy shiori nima?",
    "options": [
      "'Barcha parollarni bekor qil' (yadro parametrlarida alohida yoqilishi shart) (ushbu rejimda avtomatik ravishda bekor qilinadi) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "'Hech qachon ishonma, har doim tekshir' (Never trust, always verify - tarmoq ichida bo'lsa ham har bir so'rov tekshiriladi)",
      "'Ichki tarmoqdagi barcha kompyuterlarga to'liq ishon' (protokol spetsifikatsiyasiga muvofiq emas) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "'Faqat tashqi IP larni tekshir' (protokol spetsifikatsiyasiga muvofiq emas) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) hamda yuqori yuklamalarda barqaror ishlamaydi"
    ],
    "answer": 1
  },
  {
    "id": 126,
    "question": "Bulut infratuzilmasida 'Blast Radius' (Zararlanish radiusi) ni kamaytirish nimani anglatadi?",
    "options": [
      "Barcha foydalanuvchilarga umumiy admin huquqini berish (protokol spetsifikatsiyasiga muvofiq emas) (faqat maxsus dasturiy ta'minot talab etiladi) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Server xonasida yong'in o'chirgich o'rnatish (ushbu rejimda avtomatik ravishda bekor qilinadi) hamda xavfsizlik talablariga to'liq javob bermaydi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Barcha serverlarni bitta xonaga jamlash hamda xavfsizlik talablariga to'liq javob bermaydi (zamonaviy tizimlarda eskirgan hisoblanadi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Resurslar va tizimlarni shunday izolyatsiya qilishki, bitta komponent yoki hisob buzilganda butun tizim emas, faqat minimal qism zarar ko'rsin"
    ],
    "answer": 3
  },
  {
    "id": 127,
    "question": "Immutable Infrastructure (O'zgarmas infratuzilma) yondashuvida ishlab turgan serverda nosozlik bo'lsa nima qilinadi?",
    "options": [
      "Barcha foydalanuvchilar bloklanadi (faqat mahalliy tarmoq segmentida amal qiladi) (protokol spetsifikatsiyasiga muvofiq emas) (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Ishlab turgan serverga SSH orqali kirib o'zgartirish kiritilmaydi; uning o'rniga yangi konfiguratsiyali server yaratiladi va eskisi o'chiriladi",
      "Faqat server qayta yoqiladi va tizim resurslarini ortiqcha sarflashga olib keladi (faqat mahalliy tarmoq segmentida amal qiladi) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Server ichida qo'lda paketlar yangilanadi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (yadro parametrlarida alohida yoqilishi shart) (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 1
  },
  {
    "id": 128,
    "question": "Disaster Recovery strategiyalaridan 'Pilot Light' qanday ishlaydi?",
    "options": [
      "Ikkala mintaqada ham barcha serverlar 24/7 to'liq quvvatda ishlab turadi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Zaxira nusxalar faqat qog'ozga chop etiladi (zamonaviy tizimlarda eskirgan hisoblanadi) va tizim resurslarini ortiqcha sarflashga olib keladi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Avariya bo'lganda yangi serverlar qo'lda sotib olinadi (zamonaviy tizimlarda eskirgan hisoblanadi) (yadro parametrlarida alohida yoqilishi shart) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Kritik ma'lumotlar bazasi doimiy ravishda zaxira mintaqaga replikatsiya qilib turiladi, lekin hisoblash serverlari (VM) faqat avariya yuz berganda tezda ishga tushiriladi"
    ],
    "answer": 3
  },
  {
    "id": 129,
    "question": "Disaster Recovery strategiyalaridan 'Warm Standby' nima?",
    "options": [
      "Zaxira mintaqada barcha asosiy xizmatlarning kichraytirilgan, lekin to'liq ishchi nusxasi doimiy ishlab turadi va avariya paytida tezda kengaytiriladi",
      "Faqat har oyda bir marta zaxira olinadigan usul hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (yadro parametrlarida alohida yoqilishi shart) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Faqat lokal serverda ishlash (faqat maxsus dasturiy ta'minot talab etiladi) hamda yuqori yuklamalarda barqaror ishlamaydi (protokol spetsifikatsiyasiga muvofiq emas)",
      "Serverlarning qizib ketishini oldini oluvchi rejim (protokol spetsifikatsiyasiga muvofiq emas) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 130,
    "question": "Active-Active Multi-Region arxitekturasining asosiy afzalligi nima?",
    "options": [
      "Faqat bitta mintaqa ishlaydi, ikkinchisi har doim o'chiq turadi (zamonaviy tizimlarda eskirgan hisoblanadi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Ma'lumotlar faqat bitta mintaqada saqlanadi hamda xavfsizlik talablariga to'liq javob bermaydi (yadro parametrlarida alohida yoqilishi shart) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Arxitektura nihoyatda arzon va hech qanday sozlash talab qilmaydi hamda xavfsizlik talablariga to'liq javob bermaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Trafik bir vaqtning o'zida ikkita yoki undan ortiq mintaqadagi to'liq ishchi infratuzilmalarga taqsimlanadi (nolga yaqin RTO va RPO)"
    ],
    "answer": 3
  },
  {
    "id": 131,
    "question": "Bulutda 'Cloud-Native' ilova deganda qanday ilovalar tushuniladi?",
    "options": [
      "Faqat bitta tilda yozilgan dasturlar (protokol spetsifikatsiyasiga muvofiq emas) (yadro parametrlarida alohida yoqilishi shart) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Faqat eski fizik serverdagi dasturni o'zgartirmasdan bulutga ko'chirilgan (lift-and-shift) va tizim resurslarini ortiqcha sarflashga olib keladi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Boshidan bulut muhiti uchun maxsus loyihalashtirilgan: mikroxizmatlar, konteynerlar, serverless, dinamik boshqaruv va deklarativ API larga asoslangan",
      "Faqat ofis kompyuterida ishlovchi dasturlar (faqat maxsus dasturiy ta'minot talab etiladi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 132,
    "question": "Bulut migratsiyasida 'Lift and Shift' (Rehosting) strategiyasi nimani anglatadi?",
    "options": [
      "Ilovani butunlay o'chirib SaaS yechimga o'tish (ushbu rejimda avtomatik ravishda bekor qilinadi) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Faqat ma'lumotlar bazasini almashtirish (faqat mahalliy tarmoq segmentida amal qiladi) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Butun dastur kodini noldan serverless arxitekturasida qayta yozish hamda xavfsizlik talablariga to'liq javob bermaydi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Mavjud ilova va tizim kodini o'zgartirmasdan mahalliy serverlardan xuddi o'z holicha bulut virtual mashinalariga ko'chirish"
    ],
    "answer": 3
  },
  {
    "id": 133,
    "question": "Bulutda 'Cloud Custodian' kabi avtomatlashtirish vositalari nima uchun qo'llaniladi?",
    "options": [
      "Faqat yangi xodimlarga kompyuter buyurtma qilish hamda xavfsizlik talablariga to'liq javob bermaydi (protokol spetsifikatsiyasiga muvofiq emas) (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Bulut resurslarini real vaqtda xavfsizlik, muvofiqlik va xarajatlar bo'yicha siyosatlar asosida avtomatik tekshirish va noto'g'ri sozlanganlarini to'g'rilash/o'chirish",
      "Domen narxlarini tekshirish (ushbu rejimda avtomatik ravishda bekor qilinadi) va tizim resurslarini ortiqcha sarflashga olib keladi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Faqat veb-sayt dizaynini chizish (faqat maxsus dasturiy ta'minot talab etiladi) (protokol spetsifikatsiyasiga muvofiq emas) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 1
  },
  {
    "id": 134,
    "question": "Bulut xavfsizligida CSPM (Cloud Security Posture Management) ning maqsadi nima?",
    "options": [
      "Faqat kompyuter ekranini yozib olish va tizim resurslarini ortiqcha sarflashga olib keladi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Foydalanuvchilarning ishga kelish vaqtini qayd etish (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (ushbu rejimda avtomatik ravishda bekor qilinadi) hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Bulut infratuzilmasidagi noto'g'ri konfiguratsiyalar, zaifliklar va xavfsizlik xatolarini avtomatik aniqlash va xalqaro standartlarga (CIS, SOC2) muvofiqlikni tekshirish",
      "Faqat internet tezligini nazorat qilish hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (protokol spetsifikatsiyasiga muvofiq emas) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 135,
    "question": "Bulutda 'CWPP' (Cloud Workload Protection Platform) nimani himoya qiladi?",
    "options": [
      "Faqat kredit kartalarni hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi va tizim resurslarini ortiqcha sarflashga olib keladi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Faqat ofis binosining eshik qulflarini va tizim resurslarini ortiqcha sarflashga olib keladi hamda xavfsizlik talablariga to'liq javob bermaydi (yadro parametrlarida alohida yoqilishi shart)",
      "Faqat jismoniy serverlarning elektr ta'minotini (yadro parametrlarida alohida yoqilishi shart) va tizim resurslarini ortiqcha sarflashga olib keladi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Virtual mashinalar, konteynerlar va serverless funksiyalar ichidagi real vaqtdagi ish yuklamalarini (runtime) zararli dasturlar va xakerlik faoliyatidan"
    ],
    "answer": 3
  },
  {
    "id": 136,
    "question": "AWS App Runner xizmati nimaga mo'ljallangan?",
    "options": [
      "Faqat mobil o'yinlarni yuklab olish hamda yuqori yuklamalarda barqaror ishlamaydi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Konteynerlashtirilgan veb-ilovalar va API larni infratuzilma, yuklama balansi va shifrlashni avtomatik boshqarib tezkor ishga tushirish uchun",
      "Faqat DNS ro'yxatdan o'tkazish va tizim resurslarini ortiqcha sarflashga olib keladi (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (protokol spetsifikatsiyasiga muvofiq emas)",
      "Server xonasini tozalash va tizim resurslarini ortiqcha sarflashga olib keladi (faqat mahalliy tarmoq segmentida amal qiladi) hamda yuqori yuklamalarda barqaror ishlamaydi"
    ],
    "answer": 1
  },
  {
    "id": 137,
    "question": "GCP Cloud Load Balancing ning boshqa bulutlardan ajralib turuvchi asosiy arxitektura jihati nima?",
    "options": [
      "Har bir mintaqa uchun alohida IP manzil talab qiladi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Faqat HTTP 1.0 protokolini qo'llaydi hamda xavfsizlik talablariga to'liq javob bermaydi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Faqat bitta shaharda ishlaydi (yadro parametrlarida alohida yoqilishi shart) (ushbu rejimda avtomatik ravishda bekor qilinadi) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Bitta global Anycast IP manzil orqali butun dunyodagi barcha mintaqalardagi serverlarga so'rovlarni avtomatik optimal taqsimlaydi"
    ],
    "answer": 3
  },
  {
    "id": 138,
    "question": "Azure Cosmos DB qanday 5 ta mustahkamlik darajasini (Consistency Levels) taklif etadi?",
    "options": [
      "Acid, Base, Soft, Hard, Flat (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "High, Medium, Low, Minimum, None hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Strong, Bounded Staleness, Session, Consistent Prefix va Eventual",
      "Read, Write, Update, Delete, Sync (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 139,
    "question": "AWS Elastic Beanstalk xizmati qaysi toifaga kiradi?",
    "options": [
      "PaaS (Platform as a Service) - faqat kod yuklanadi, qolgan server, tarmoq va yuklama balansini avtomatik sozlaydi",
      "FaaS (protokol spetsifikatsiyasiga muvofiq emas) (yadro parametrlarida alohida yoqilishi shart) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "IaaS hamda yuqori yuklamalarda barqaror ishlamaydi (protokol spetsifikatsiyasiga muvofiq emas) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "SaaS hamda yuqori yuklamalarda barqaror ishlamaydi (zamonaviy tizimlarda eskirgan hisoblanadi) (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 140,
    "question": "Bulutda 'Cost Anomaly Detection' (Xarajat anomaliyalarini aniqlash) qanday ishlaydi?",
    "options": [
      "Mashinaviy o'rganish (ML) orqali odatiy xarajat modellarini tahlil qilib, to'satdan yuzaga kelgan noodatiy xarajat sakrashlari haqida darhol xabar beradi",
      "Barcha serverlarni avtomatik o'chiradi (zamonaviy tizimlarda eskirgan hisoblanadi) (faqat mahalliy tarmoq segmentida amal qiladi) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Tarmoq tezligini pasaytiradi (ushbu rejimda avtomatik ravishda bekor qilinadi) va tizim resurslarini ortiqcha sarflashga olib keladi hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Foydalanuvchi hisobidan jarima yechib oladi (protokol spetsifikatsiyasiga muvofiq emas) hamda xavfsizlik talablariga to'liq javob bermaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 0
  }
];
window.cloudQuestions = window.DEVOPS_QUESTIONS['cloud'];
