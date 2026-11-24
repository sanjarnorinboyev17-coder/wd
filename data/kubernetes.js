// DevOps Test Platformasi - KUBERNETES bo'limi (140 ta savol)
window.DEVOPS_QUESTIONS = window.DEVOPS_QUESTIONS || {};
window.DEVOPS_QUESTIONS['kubernetes'] = [
  {
    "id": 1,
    "question": "Kubernetes arxitekturasida barcha komponentlar bilan muloqot qiluvchi va API so'rovlarni qabul qiluvchi yagona markaziy kirish nuqtasi qaysi?",
    "options": [
      "etcd (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "kube-apiserver",
      "kubelet hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "kube-proxy"
    ],
    "answer": 1
  },
  {
    "id": 2,
    "question": "Kubernetes klasterining butun holati, konfiguratsiyalari va metadata ma'lumotlari qaysi taqsimlangan omborda saqlanadi?",
    "options": [
      "PostgreSQL ma'lumotlar bazasi hamda yuqori yuklamalarda barqaror ishlamaydi",
      "MySQL relyatsion bazasi (yadro parametrlarida alohida yoqilishi shart) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Redis kesh serveri (standart konfiguratsiyada qo'llab-quvvatlanmaydi) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "etcd (yuqori darajada ishonchli taqsimlangan kalit-qiymat ombori)"
    ],
    "answer": 3
  },
  {
    "id": 3,
    "question": "Yangi yaratilgan va hali tugun tayinlanmagan Podni resurs talablari va cheklovlariga qarab mos tugunga joylashtiruvchi komponent qaysi?",
    "options": [
      "containerd (faqat maxsus dasturiy ta'minot talab etiladi)",
      "kube-scheduler",
      "kube-controller-manager hamda yuqori yuklamalarda barqaror ishlamaydi",
      "kube-apiserver"
    ],
    "answer": 1
  },
  {
    "id": 4,
    "question": "Klaster holatini kuzatib, joriy holatni belgilangan maqsadli holatga (desired state) keltirish uchun mas'ul bo'lgan nazoratchilar to'plami qaysi?",
    "options": [
      "kube-proxy va tizim resurslarini ortiqcha sarflashga olib keladi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "etcdctl (faqat maxsus dasturiy ta'minot talab etiladi) (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "kubelet hamda xavfsizlik talablariga to'liq javob bermaydi hamda yuqori yuklamalarda barqaror ishlamaydi",
      "kube-controller-manager (Deployment, Node, ReplicaSet va boshqa nazoratchilar)"
    ],
    "answer": 3
  },
  {
    "id": 5,
    "question": "etcd klasteri barqaror ishlashi va konsensusga erishish uchun qaysi konsensus algoritmidan foydalanadi?",
    "options": [
      "Proof of Work (PoW)",
      "Paxos algoritmi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Raft konsensus algoritmi",
      "Two-Phase Commit (2PC) (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 2
  },
  {
    "id": 6,
    "question": "etcd klasteri to'g'ri ishlashi va kvorumni (quorum) yo'qotmaslik uchun nechtadan iborat toq sonli tugunlarda o'rnatilishi tavsiya etiladi?",
    "options": [
      "Kamida 10 ta tugunda hamda xavfsizlik talablariga to'liq javob bermaydi",
      "2 yoki 4 ta tugunda (faqat maxsus dasturiy ta'minot talab etiladi)",
      "3 yoki 5 ta tugunda (kvorum formulasi: (N/2) + 1)",
      "Faqat 1 ta tugunda (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 7,
    "question": "Bulut provayderlariga (AWS, GCP, Azure) xos bo'lgan yuklama balanslagichlar va yo'naltirish jadvallarini boshqaruvchi komponent qaysi?",
    "options": [
      "kube-scheduler (faqat maxsus dasturiy ta'minot talab etiladi)",
      "kubelet (faqat maxsus dasturiy ta'minot talab etiladi)",
      "cloud-controller-manager (CCM)",
      "kube-proxy hamda xavfsizlik talablariga to'liq javob bermaydi"
    ],
    "answer": 2
  },
  {
    "id": 8,
    "question": "Kubernetes Control Plane komponentlari orasida qaysi biri 'stateless' (holatsiz) hisoblanadi va gorizontal masshtablana oladi?",
    "options": [
      "kubelet (ushbu rejimda avtomatik ravishda bekor qilinadi) (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "kube-apiserver (chunki holat faqat etcd da saqlanadi)",
      "containerd va tizim resurslarini ortiqcha sarflashga olib keladi",
      "etcd va tizim resurslarini ortiqcha sarflashga olib keladi (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 1
  },
  {
    "id": 9,
    "question": "Kubernetes arxitekturasida komponentlar orasidagi o'zaro aloqa qaysi protokol va shifrlash orqali ta'minlanadi?",
    "options": [
      "Faqat FTP protokoli (yadro parametrlarida alohida yoqilishi shart) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Shifrlanmagan HTTP 1.0 hamda yuqori yuklamalarda barqaror ishlamaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "mTLS (mutual TLS) orqali shifrlangan gRPC va HTTPS protokollari",
      "Faqat ochiq Telnet (faqat mahalliy tarmoq segmentida amal qiladi) (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 10,
    "question": "etcd da 'Compaction' (zichlashtirish) jarayoni nima uchun zarur?",
    "options": [
      "Klasterdagi podlarni qayta yoqish uchun (standart konfiguratsiyada qo'llab-quvvatlanmaydi) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Tarmoq tezligini oshirish uchun hamda xavfsizlik talablariga to'liq javob bermaydi (faqat mahalliy tarmoq segmentida amal qiladi) (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Tahrirlash va o'chirishlardan so'ng qolgan eski tarixiy kalit versiyalarini tozalab, disk hajmi to'lib ketishining oldini olish uchun",
      "Parollarni yangilash uchun (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (zamonaviy tizimlarda eskirgan hisoblanadi) (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 11,
    "question": "Kubernetes klasterida barcha resurslarning deklarativ ta'riflari qaysi standart ma'lumotlar formatida yoziladi?",
    "options": [
      "YAML (yoki JSON) formatida",
      "INI formatida (faqat maxsus dasturiy ta'minot talab etiladi)",
      "XML formatida hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Faqat Python sintaksisida (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 12,
    "question": "Kubernetes API versiyalanishida 'v1beta1' va 'v1' o'rtasidagi asosiy farq nima?",
    "options": [
      "Hech qanday farqi yo'q (faqat maxsus dasturiy ta'minot talab etiladi) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "'v1' to'liq barqaror (stable) va ishlab chiqarish muhitlari uchun mo'ljallangan, 'beta' esa sinovdan o'tayotgan va o'zgarishi mumkin bo'lgan versiyadir",
      "'beta' da resurslar ikki barobar sekin ishlaydi (yadro parametrlarida alohida yoqilishi shart) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "'v1' faqat pullik versiyada ishlaydi (zamonaviy tizimlarda eskirgan hisoblanadi) hamda xavfsizlik talablariga to'liq javob bermaydi (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 1
  },
  {
    "id": 13,
    "question": "Kubernetesda 'Reconciliation Loop' (Muvofiqlashtirish sikli) nimani anglatadi?",
    "options": [
      "Foydalanuvchi parollarini tekshiruvchi sikl (yadro parametrlarida alohida yoqilishi shart) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Nazoratchilarning muntazam ravishda klasterdagi amaldagi holatni (actual state) kerakli holat (desired state) bilan solishtirib, farqni tuzatib borish uzluksiz jarayoni",
      "Podlarni har 5 daqiqada majburan o'chirib qayta yoqish (faqat maxsus dasturiy ta'minot talab etiladi) hamda yuqori yuklamalarda barqaror ishlamaydi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Faqat zaxira nusxa oluvchi jarayon (ushbu rejimda avtomatik ravishda bekor qilinadi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 14,
    "question": "Kubernetesda boshqaruv komponentlari buzilganda (masalan apiserver to'xtaganda), ishchi tugunlardagi mavjud Podlar nima bo'ladi?",
    "options": [
      "Barcha ma'lumotlar yo'qoladi (yadro parametrlarida alohida yoqilishi shart) (zamonaviy tizimlarda eskirgan hisoblanadi) (protokol spetsifikatsiyasiga muvofiq emas)",
      "Klaster o'z-o'zidan formatlanadi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Barcha ishchi tugunlardagi podlar bir zumda o'chib ketadi (yadro parametrlarida alohida yoqilishi shart) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Mavjud Podlar o'z ishini davom ettiraveradi, lekin yangi Pod yaratish yoki klaster holatini o'zgartirish imkonsiz bo'lib qoladi"
    ],
    "answer": 3
  },
  {
    "id": 15,
    "question": "Kubernetesda API so'rovi etcd ga yozilishidan oldin uni tekshirish va o'zgartirish uchun qanday mexanizm qo'llaniladi?",
    "options": [
      "IPtables zanjirlari hamda xavfsizlik talablariga to'liq javob bermaydi va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Kube-proxy qoidalari (ushbu rejimda avtomatik ravishda bekor qilinadi) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Admission Controllers (Mutating va Validating Admission Webhooks)",
      "CronJob nazoratchisi va tizim resurslarini ortiqcha sarflashga olib keladi (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 16,
    "question": "Har bir ishchi tugunda (Worker Node) ishlab, Podlar va konteynerlarning belgilangan holatda ishlayotganini ta'minlovchi asosiy agent qaysi?",
    "options": [
      "kube-scheduler",
      "etcd",
      "kubelet",
      "kube-controller-manager (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 17,
    "question": "Ishchi tugunda tarmoq qoidalarini (iptables yoki IPVS) boshqarib, Servislarga keluvchi trafikni tegishli Podlarga yo'naltiruvchi komponent qaysi?",
    "options": [
      "kube-proxy",
      "cAdvisor",
      "kubelet (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "CoreDNS (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 0
  },
  {
    "id": 18,
    "question": "Kubernetesda konteynerlarni to'g'ridan-to'g'ri ishga tushirish uchun kubelet qaysi standart interfeys (spetsifikatsiya) orqali Container Runtime bilan muloqot qiladi?",
    "options": [
      "CNI (Container Network Interface)",
      "CRI (Container Runtime Interface)",
      "OCI (Open Container Initiative)",
      "CSI (Container Storage Interface) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 19,
    "question": "Kubernetes v1.24 versiyasidan boshlab qaysi komponent butunlay olib tashlandi (deprecated and removed)?",
    "options": [
      "CRI-O va tizim resurslarini ortiqcha sarflashga olib keladi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Dockershim (Docker uchun oraliq moslashtiruvchi qatlam)",
      "kubelet (ushbu rejimda avtomatik ravishda bekor qilinadi) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "containerd (yadro parametrlarida alohida yoqilishi shart) (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 20,
    "question": "Bugungi kunda Kubernetes klasterlarida eng keng tarqalgan ikkita to'g'ridan-to'g'ri CRI konteyner muhiti qaysilar?",
    "options": [
      "Apache va Nginx hamda xavfsizlik talablariga to'liq javob bermaydi",
      "VirtualBox va VMware",
      "containerd va CRI-O",
      "OpenVZ va LXC (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 2
  },
  {
    "id": 21,
    "question": "kubelet tomonidan tugun va undagi konteynerlarning resurs sarfi (CPU, xotira, disk) haqidagi metrikalarni yig'uvchi ichki vosita qaysi?",
    "options": [
      "cAdvisor (Container Advisor)",
      "iptables (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "systemd-networkd (protokol spetsifikatsiyasiga muvofiq emas)",
      "kube-proxy hamda xavfsizlik talablariga to'liq javob bermaydi"
    ],
    "answer": 0
  },
  {
    "id": 22,
    "question": "kube-proxy ning 'IPVS' (IP Virtual Server) rejimi 'iptables' rejimiga nisbatan qanday afzallikka ega?",
    "options": [
      "Faqat bitta podni qo'llab-quvvatlaydi hamda xavfsizlik talablariga to'liq javob bermaydi (zamonaviy tizimlarda eskirgan hisoblanadi) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Faqat IPv6 bilan ishlay oladi va tizim resurslarini ortiqcha sarflashga olib keladi (protokol spetsifikatsiyasiga muvofiq emas) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Hech qanday xotira sarflamaydi (ushbu rejimda avtomatik ravishda bekor qilinadi) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "O(1) murakkablikka ega bo'lib, o'n minglab servislar mavjud bo'lgan ulkan klasterlarda tarmoq unumdorligini keskin oshiradi"
    ],
    "answer": 3
  },
  {
    "id": 23,
    "question": "Static Pod (Statik pod) nima?",
    "options": [
      "IP manzilga ega bo'lmagan Pod hamda yuqori yuklamalarda barqaror ishlamaydi (faqat mahalliy tarmoq segmentida amal qiladi) (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Faqat statik HTML sayt saqlaydigan Pod (standart konfiguratsiyada qo'llab-quvvatlanmaydi) hamda yuqori yuklamalarda barqaror ishlamaydi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "kube-apiserver tomonidan emas, balki bevosita tugundagi kubelet tomonidan ma'lum bir papkadagi fayllar asosida boshqariladigan Pod",
      "Hech qachon o'chmaydigan oddiy Pod (faqat mahalliy tarmoq segmentida amal qiladi) hamda xavfsizlik talablariga to'liq javob bermaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 24,
    "question": "kubelet konfiguratsiyasida statik podlar joylashgan yo'l qaysi parametr orqali ko'rsatiladi?",
    "options": [
      "manifestDir (yadro parametrlarida alohida yoqilishi shart)",
      "clusterPodFolder (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "staticPodPath (odatda /etc/kubernetes/manifests)",
      "podConfigPath (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 25,
    "question": "Tugun resurslari tugab qolganda (DiskPressure, MemoryPressure) kubelet qanday harakatni amalga oshiradi?",
    "options": [
      "Barcha podlarning limitini 2 barobar oshiradi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Tugunni darhol qayta yoqadi va tizim resurslarini ortiqcha sarflashga olib keladi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Tugundagi kamroq ustuvor (past QoS) Podlarni quvib chiqarishni (Eviction) boshlaydi",
      "Tarmoqni uzib qo'yadi (faqat mahalliy tarmoq segmentida amal qiladi) (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 2
  },
  {
    "id": 26,
    "question": "Kubernetesda eng kichik hisoblash va joylashtirish (deploy) birligi nima?",
    "options": [
      "Pod (bitta yoki bir nechta birga ishlovchi konteynerlar majmuasi)",
      "Service (ushbu rejimda avtomatik ravishda bekor qilinadi) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Container hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Deployment (faqat mahalliy tarmoq segmentida amal qiladi) (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 27,
    "question": "Bitta Pod ichidagi bir nechta konteynerlar qanday umumiy resurslarni o'zaro bo'lishadi?",
    "options": [
      "Har biri alohida IP manzilga ega bo'ladi (ushbu rejimda avtomatik ravishda bekor qilinadi) (protokol spetsifikatsiyasiga muvofiq emas)",
      "Ular o'rtasida hech qanday umumiy narsa bo'lmaydi va tizim resurslarini ortiqcha sarflashga olib keladi (protokol spetsifikatsiyasiga muvofiq emas)",
      "Faqat CPU yadrolarini bo'lishadi va tizim resurslarini ortiqcha sarflashga olib keladi hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Yagona Network Namespace (bitta IP manzil va umumiy portlar) hamda umumiy saqlash jildlarini (Volumes)"
    ],
    "answer": 3
  },
  {
    "id": 28,
    "question": "Bitta Pod ichidagi konteynerlar o'zaro qanday manzil orqali muloqot qiladi?",
    "options": [
      "localhost (127.0.0.1) va turli port raqamlari orqali",
      "Muloqot qilish mutlaqo imkonsiz hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Tashqi DNS domen orqali va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Har doim faqat internet orqali hamda xavfsizlik talablariga to'liq javob bermaydi"
    ],
    "answer": 0
  },
  {
    "id": 29,
    "question": "Pod ichida asosiy dastur konteyneri ishga tushishidan OLDIN navbatma-navbat bajariladigan maxsus konteyner turi qaysi?",
    "options": [
      "Ephemeral Container (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Init Container (initsializatsiya konteyneri)",
      "Pause Container hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Sidecar Container hamda yuqori yuklamalarda barqaror ishlamaydi"
    ],
    "answer": 1
  },
  {
    "id": 30,
    "question": "Init konteyner xatolik bilan to'xtab qolsa (chiqish kodi 0 bo'lmasa) Kubernetes nima qiladi?",
    "options": [
      "Barcha boshqa podlarni to'xtatadi va tizim resurslarini ortiqcha sarflashga olib keladi (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Podni klasterdan o'chirib tashlaydi (faqat mahalliy tarmoq segmentida amal qiladi) (yadro parametrlarida alohida yoqilishi shart) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Asosiy dasturni darhol ishga tushiradi (yadro parametrlarida alohida yoqilishi shart) (faqat mahalliy tarmoq segmentida amal qiladi) (protokol spetsifikatsiyasiga muvofiq emas)",
      "Podning restartPolicy qoidasiga ko'ra Init konteynerni qayta ishga tushiradi va u muvaffaqiyatli tugamaguncha asosiy dasturni boshlamaydi"
    ],
    "answer": 3
  },
  {
    "id": 31,
    "question": "Kubernetes Pod ichidagi 'Pause Container' ning asosiy vazifasi nima?",
    "options": [
      "Parollarni tekshirish (faqat mahalliy tarmoq segmentida amal qiladi) (protokol spetsifikatsiyasiga muvofiq emas) hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Xatoliklarni log faylga yozish (ushbu rejimda avtomatik ravishda bekor qilinadi) va tizim resurslarini ortiqcha sarflashga olib keladi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Pod uchun tarmoq va IPC nomlar fazosini (Network Namespace) ushlab turish va konteynerlar uchun ota jarayon (PID 1) bo'lib xizmat qilish",
      "Podni vaqtincha to'xtatib turish hamda xavfsizlik talablariga to'liq javob bermaydi (zamonaviy tizimlarda eskirgan hisoblanadi) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi"
    ],
    "answer": 2
  },
  {
    "id": 32,
    "question": "Ishlab turgan Pod ichida nosozliklarni tahlil qilish uchun vaqtincha biriktiriladigan, o'zgarishsiz ishlovchi konteyner turi qaysi?",
    "options": [
      "Ephemeral Container (vaqtinchalik nosozliklarni tuzatuvchi konteyner)",
      "Static Container (protokol spetsifikatsiyasiga muvofiq emas) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Daemon Container (zamonaviy tizimlarda eskirgan hisoblanadi) hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Init Container (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 0
  },
  {
    "id": 33,
    "question": "Sidecar konteyner namunasi (pattern) ko'pincha qanday maqsadlarda qo'llaniladi?",
    "options": [
      "Klaster foydalanuvchilarini ro'yxatga olish hamda yuqori yuklamalarda barqaror ishlamaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Faqat ma'lumotlar bazasini o'chirish (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Asosiy dasturga tegmasdan loglarni yig'ish, metrikalarni eksport qilish yoki proxy (masalan Envoy) vazifasini bajarish",
      "Faqat operatsion tizimni yangilash hamda yuqori yuklamalarda barqaror ishlamaydi (faqat maxsus dasturiy ta'minot talab etiladi) (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 2
  },
  {
    "id": 34,
    "question": "Podning hayotiy tsiklida (Lifecycle Phase) qaysi fazalar mavjud?",
    "options": [
      "Created, Initialized, Executed, Terminated (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Starting, Working, Paused, Stopped (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Pending, Running, Succeeded, Failed, Unknown",
      "New, Ready, Active, Closed (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 2
  },
  {
    "id": 35,
    "question": "Pod holatida 'CrashLoopBackOff' nimani bildiradi?",
    "options": [
      "Tugun disk xotirasi to'lib qolganligini va tizim resurslarini ortiqcha sarflashga olib keladi (ushbu rejimda avtomatik ravishda bekor qilinadi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Pod muvaffaqiyatli yakunlanganligini (zamonaviy tizimlarda eskirgan hisoblanadi) (protokol spetsifikatsiyasiga muvofiq emas) hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Konteyner ishga tushishi bilan xatolik tufayli to'xtab qolyapti va Kubernetes uni vaqt oralig'ini oshirib (backoff) qayta-qayta ishga tushirmoqda",
      "Tarmoq kabeli uzilganligini va tizim resurslarini ortiqcha sarflashga olib keladi hamda yuqori yuklamalarda barqaror ishlamaydi hamda xavfsizlik talablariga to'liq javob bermaydi"
    ],
    "answer": 2
  },
  {
    "id": 36,
    "question": "Pod holatida 'ImagePullBackOff' yoki 'ErrImagePull' qanday xatolikdan dalolat beradi?",
    "options": [
      "Konteyner obrazining nomi noto'g'ri, tegi mavjud emas yoki omborga kirish uchun maxfiy kalit (ImagePullSecret) yo'q",
      "CPU quvvati yetishmayotganligini (standart konfiguratsiyada qo'llab-quvvatlanmaydi) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Kubernetes litsenziyasi tugaganligini hamda yuqori yuklamalarda barqaror ishlamaydi (yadro parametrlarida alohida yoqilishi shart)",
      "Pod xotirasi to'lganligini (standart konfiguratsiyada qo'llab-quvvatlanmaydi) hamda xavfsizlik talablariga to'liq javob bermaydi"
    ],
    "answer": 0
  },
  {
    "id": 37,
    "question": "Podda 'OOMKilled' (Out Of Memory Killed, exit code 137) nimani anglatadi?",
    "options": [
      "Dasturchi uni qo'lda o'chirgan (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (zamonaviy tizimlarda eskirgan hisoblanadi) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Konteyner diski to'lib qolgan hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (faqat mahalliy tarmoq segmentida amal qiladi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Konteyner o'ziga belgilangan xotira chegarasidan (memory limit) ko'p operativ xotira sarflagani sababli Linux yadrosi (OOM Killer) tomonidan o'ldirilgan",
      "Tarmoq vaqti tugagan (protokol spetsifikatsiyasiga muvofiq emas) hamda yuqori yuklamalarda barqaror ishlamaydi (ushbu rejimda avtomatik ravishda bekor qilinadi) hamda xavfsizlik talablariga to'liq javob bermaydi"
    ],
    "answer": 2
  },
  {
    "id": 38,
    "question": "Pod spetsifikatsiyasida 'restartPolicy' qanday qiymatlarni qabul qilishi mumkin?",
    "options": [
      "True, False, Auto va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Always, OnFailure, Never",
      "Restart, Stop, Terminate (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Daily, Weekly, Monthly"
    ],
    "answer": 1
  },
  {
    "id": 39,
    "question": "Kubernetesda Podga berilgan Graceful Termination davri (yakunlash uchun kutish vaqti) standart holda qancha soniya?",
    "options": [
      "60 soniya (protokol spetsifikatsiyasiga muvofiq emas) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "30 soniya (terminationGracePeriodSeconds: 30)",
      "5 soniya (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "10 soniya (zamonaviy tizimlarda eskirgan hisoblanadi) (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 40,
    "question": "Pod o'chirilayotganda konteynerga birinchi bo'lib qaysi Linux signali yuboriladi va u javob bermasa qaysi biri bilan majburan to'xtatiladi?",
    "options": [
      "Faqat SIGHUP yuboriladi (faqat maxsus dasturiy ta'minot talab etiladi) (protokol spetsifikatsiyasiga muvofiq emas)",
      "Avval SIGTERM yuboriladi, belgilangan vaqt o'tgach SIGKILL bilan majburan o'ldiriladi",
      "Faqat SIGINT yuboriladi (faqat maxsus dasturiy ta'minot talab etiladi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Avval SIGKILL, keyin SIGSTOP hamda yuqori yuklamalarda barqaror ishlamaydi (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 41,
    "question": "Kubernetesda ilovalarni deklarativ yangilash, orqaga qaytarish (rollback) va masshtablashni ta'minlovchi eng mashhur ish yuklamasi nazoratchisi qaysi?",
    "options": [
      "ConfigMap (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "DaemonSet",
      "Job (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Deployment"
    ],
    "answer": 3
  },
  {
    "id": 42,
    "question": "Deployment ostida to'g'ridan-to'g'ri Podlarning belgilangan sonini (replicas) saqlab turuvchi quyi obyekt qaysi?",
    "options": [
      "Ingress (faqat mahalliy tarmoq segmentida amal qiladi)",
      "StatefulSet",
      "Namespace",
      "ReplicaSet"
    ],
    "answer": 3
  },
  {
    "id": 43,
    "question": "Deployment yangilanishida 'RollingUpdate' strategiyasi qanday ishlaydi?",
    "options": [
      "Eski podlarni birin-ketin sekin-asta yangilariga almashtiradi, natijada xizmat uzilishlarsiz (zero-downtime) yangilanadi",
      "Faqat serverni o'chirib yoqadi (standart konfiguratsiyada qo'llab-quvvatlanmaydi) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Barcha eski podlarni bir vaqtda o'chirib, keyin yangilarini boshlaydi va tizim resurslarini ortiqcha sarflashga olib keladi hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Yangilashni bekor qiladi (faqat mahalliy tarmoq segmentida amal qiladi) (zamonaviy tizimlarda eskirgan hisoblanadi) va tizim resurslarini ortiqcha sarflashga olib keladi"
    ],
    "answer": 0
  },
  {
    "id": 44,
    "question": "Deployment 'RollingUpdate' parametrlarida 'maxUnavailable' va 'maxSurge' nimani belgilaydi?",
    "options": [
      "maxUnavailable yangilanish paytida ruxsat etilgan maksimal ishlamay turgan podlar soni, maxSurge esa kutilgan nusxalar sonidan ortiq yaratilishi mumkin bo'lgan maksimal podlar soni",
      "Maksimal vaqt va kutish soniyalari (faqat maxsus dasturiy ta'minot talab etiladi) (zamonaviy tizimlarda eskirgan hisoblanadi) (faqat mahalliy tarmoq segmentida amal qiladi) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "CPU va xotira chegaralari (faqat maxsus dasturiy ta'minot talab etiladi) hamda yuqori yuklamalarda barqaror ishlamaydi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Foydalanuvchilar va so'rovlar soni (ushbu rejimda avtomatik ravishda bekor qilinadi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (faqat mahalliy tarmoq segmentida amal qiladi) (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 45,
    "question": "Deployment strategiyalaridan 'Recreate' tanlanganda nima yuz beradi?",
    "options": [
      "Podlar hech qachon o'chirilmaydi (faqat mahalliy tarmoq segmentida amal qiladi) va tizim resurslarini ortiqcha sarflashga olib keladi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Podlar avtomatik boshqa klasterga ko'chiriladi hamda yuqori yuklamalarda barqaror ishlamaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (protokol spetsifikatsiyasiga muvofiq emas)",
      "Faqat bitta pod yangilanadi (protokol spetsifikatsiyasiga muvofiq emas) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Mavjud barcha eski podlar birdaniga to'liq o'chiriladi va faqat shundan keyingina yangi versiyadagi podlar yaratiladi (qisqa uzilish yuz beradi)"
    ],
    "answer": 3
  },
  {
    "id": 46,
    "question": "Muvaffaqiyatsiz yangilanishdan so'ng Deploymentni oldingi versiyasiga qaytarish (rollback) buyrug'i qaysi?",
    "options": [
      "kubectl restore deployment/<nomi>",
      "kubectl rollout undo deployment/<nomi>",
      "kubectl revert deployment/<nomi> (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "kubectl rollback deployment/<nomi> (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 47,
    "question": "StatefulSet nazoratchisi Deployment dan qanday muhim xususiyatlari bilan ajralib turadi?",
    "options": [
      "Unda podlar tasodifiy nomlanadi va hech qanday disk ulanmaydi (yadro parametrlarida alohida yoqilishi shart) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Har bir Podga barqaror noyob tarmoq identifikatori (pod-0, pod-1) va alohida doimiy disk (PVC) biriktiriladi hamda ular qat'iy tartibda ishga tushadi",
      "Faqat Windows da ishlaydi (protokol spetsifikatsiyasiga muvofiq emas) (ushbu rejimda avtomatik ravishda bekor qilinadi) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Faqat bitta pod yaratish mumkin va tizim resurslarini ortiqcha sarflashga olib keladi (faqat mahalliy tarmoq segmentida amal qiladi) (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 1
  },
  {
    "id": 48,
    "question": "StatefulSet uchun har bir podga alohida DNS A yozuvi yaratish uchun qaysi turdagi xizmat (Service) talab etiladi?",
    "options": [
      "Headless Service (clusterIP: None)",
      "NodePort Service (faqat maxsus dasturiy ta'minot talab etiladi)",
      "LoadBalancer Service (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "ExternalName Service (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 0
  },
  {
    "id": 49,
    "question": "Klasterdagi BARCHA (yoki filtrlangan) ishchi tugunlarning har birida aynan bittadan Pod ishlashini kafolatlovchi nazoratchi qaysi?",
    "options": [
      "DaemonSet (masalan log yig'uvchi Fluentd yoki tarmoq plagini Calico uchun)",
      "Deployment (ushbu rejimda avtomatik ravishda bekor qilinadi) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "StatefulSet va tizim resurslarini ortiqcha sarflashga olib keladi hamda xavfsizlik talablariga to'liq javob bermaydi",
      "ReplicaSet hamda xavfsizlik talablariga to'liq javob bermaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 50,
    "question": "Vazifani bir marta (yoki belgilangan muvaffaqiyatlar sonigacha) bajarib, so'ng muvaffaqiyatli to'xtaydigan (run to completion) nazoratchi qaysi?",
    "options": [
      "CronJob",
      "DaemonSet (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Deployment",
      "Job"
    ],
    "answer": 3
  },
  {
    "id": 51,
    "question": "Job larni belgilangan vaqt jadvali (cron formati: masalan '0 2 * * *') bo'yicha muntazam ishga tushiruvchi obyekt qaysi?",
    "options": [
      "AutoJob (protokol spetsifikatsiyasiga muvofiq emas)",
      "TimerJob",
      "ScheduledDeployment (faqat mahalliy tarmoq segmentida amal qiladi)",
      "CronJob"
    ],
    "answer": 3
  },
  {
    "id": 52,
    "question": "CronJob spetsifikatsiyasida oldingi ish tugamay turib yangi jadval vaqti kelib qolganda xatti-harakatni belgilovchi parametr qaysi?",
    "options": [
      "concurrencyPolicy (Allow, Forbid, Replace)",
      "overlapPolicy hamda xavfsizlik talablariga to'liq javob bermaydi",
      "scheduleConflictMode (protokol spetsifikatsiyasiga muvofiq emas)",
      "parallelExecution (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 0
  },
  {
    "id": 53,
    "question": "Deployment tarixidagi barcha versiyalarni (revision) ko'rish buyrug'i qaysi?",
    "options": [
      "kubectl get history deployment/<nomi> (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "kubectl show versions deployment/<nomi>",
      "kubectl diff deployment/<nomi> (yadro parametrlarida alohida yoqilishi shart)",
      "kubectl rollout history deployment/<nomi>"
    ],
    "answer": 3
  },
  {
    "id": 54,
    "question": "Deploymentni vaqtincha to'xtatib turish (pause) va o'zgarishlar kiritilgach yana davom ettirish (resume) nima uchun kerak?",
    "options": [
      "Loglarni tozalash uchun hamda yuqori yuklamalarda barqaror ishlamaydi (zamonaviy tizimlarda eskirgan hisoblanadi) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Klaster narxini kamaytirish uchun (yadro parametrlarida alohida yoqilishi shart) (faqat maxsus dasturiy ta'minot talab etiladi) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Bir nechta konfiguratsiyalarni ketma-ket kiritib, har bir o'zgarish uchun alohida keraksiz rollout bo'lishining oldini olish uchun",
      "Podlarni o'chirib yuborish uchun (ushbu rejimda avtomatik ravishda bekor qilinadi) (yadro parametrlarida alohida yoqilishi shart) (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 55,
    "question": "Kubernetesda 'HPA' (Horizontal Pod Autoscaler) Podlar sonini qaysi ko'rsatkichlarga asosan masshtablaydi?",
    "options": [
      "Faqat kunning vaqtiga qarab (zamonaviy tizimlarda eskirgan hisoblanadi) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Faqat tasodifiy ravishda (protokol spetsifikatsiyasiga muvofiq emas) hamda yuqori yuklamalarda barqaror ishlamaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Dasturchi soniga qarab (yadro parametrlarida alohida yoqilishi shart) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "O'rtacha CPU yoki xotira yuklanishi, yoki Metrics Server/Prometheus orqali olingan maxsus metrikalar asosida"
    ],
    "answer": 3
  },
  {
    "id": 56,
    "question": "Kubernetesda Service (Xizmat) obyektining asosiy vazifasi nima?",
    "options": [
      "Konteynerlarni formatlash (faqat maxsus dasturiy ta'minot talab etiladi) (ushbu rejimda avtomatik ravishda bekor qilinadi) hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Dinamik o'zgarib turuvchi Podlar guruhi ustida barqaror yagona virtual IP (ClusterIP) va DNS nom orqali yuklamani taqsimlash",
      "Faqat zaxira nusxa olish (zamonaviy tizimlarda eskirgan hisoblanadi) (protokol spetsifikatsiyasiga muvofiq emas) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Pod ichidagi kodni kompilyatsiya qilish (yadro parametrlarida alohida yoqilishi shart) (protokol spetsifikatsiyasiga muvofiq emas) (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 57,
    "question": "Kubernetes Service qaysi mexanizm orqali qaysi Podlarga trafik yo'naltirishni aniqlaydi?",
    "options": [
      "Label Selector (yorliqlar selektori) orqali",
      "Faqat Pod nomlari orqali hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Tasodifiy tanlash orqali (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Podlarning IP manzillari ro'yxatini qo'lda kiritish orqali (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 58,
    "question": "Kubernetes Servis turlaridan qaysi biri standart bo'lib, faqat klaster ichida ko'rinadi?",
    "options": [
      "LoadBalancer (yadro parametrlarida alohida yoqilishi shart)",
      "NodePort",
      "ExternalName",
      "ClusterIP"
    ],
    "answer": 3
  },
  {
    "id": 59,
    "question": "Barcha ishchi tugunlarning belgilangan portini (standart 30000-32767 oralig'ida) ochib, xizmatni tashqi tarmoqqa chiqaruvchi servis turi qaysi?",
    "options": [
      "HostPort (faqat maxsus dasturiy ta'minot talab etiladi)",
      "InternalPort",
      "ClusterIP (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "NodePort"
    ],
    "answer": 3
  },
  {
    "id": 60,
    "question": "Bulut provayderida (masalan AWS, GCP) avtomatik ravishda tashqi yuklama balanslagichini (NLB/ALB) yaratib ulovchi servis turi qaysi?",
    "options": [
      "ExternalName",
      "NodePort",
      "LoadBalancer",
      "ClusterIP (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 61,
    "question": "Klaster ichidagi DNS so'rovini tashqi tashkilot domeniga (masalan my-db.example.com) CNAME sifatida yo'naltiruvchi servis turi qaysi?",
    "options": [
      "ExternalName",
      "Headless (yadro parametrlarida alohida yoqilishi shart)",
      "ClusterIP (yadro parametrlarida alohida yoqilishi shart)",
      "NodePort"
    ],
    "answer": 0
  },
  {
    "id": 62,
    "question": "Servis orqasida turgan haqiqiy Podlarning IP manzillari va portlari ro'yxatini saqlovchi ichki obyekt nima deb ataladi?",
    "options": [
      "Endpoints (va zamonaviy EndpointSlices)",
      "ProxyRoute hamda xavfsizlik talablariga to'liq javob bermaydi",
      "PodRegistry (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "TargetList (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 0
  },
  {
    "id": 63,
    "question": "Klaster ichidagi CoreDNS servisi orqali boshqa namespacedagi servisga ulanish uchun to'liq domen nomi (FQDN) qanday ko'rinishda bo'ladi?",
    "options": [
      "<namespace>.<servis-nomi>.node hamda yuqori yuklamalarda barqaror ishlamaydi",
      "service.<namespace>.k8s.lan hamda xavfsizlik talablariga to'liq javob bermaydi",
      "<servis-nomi>.<namespace>.svc.cluster.local",
      "<servis-nomi>.<pod-nomi>.internal (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 64,
    "question": "Kubernetesda 7-pog'ona (HTTP/HTTPS) kiruvchi marshrutlash, SSL/TLS terminatsiyasi va host/path bo'yicha yo'naltirishni ta'minlovchi resurs qaysi?",
    "options": [
      "Ingress (va uni boshqaruvchi Ingress Controller)",
      "kube-proxy (protokol spetsifikatsiyasiga muvofiq emas) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "ClusterIP (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "NodePort (faqat maxsus dasturiy ta'minot talab etiladi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 65,
    "question": "Ingress resursi ishlashi uchun klasterda qanday qo'shimcha komponent o'rnatilgan bo'lishi shart?",
    "options": [
      "Hech narsa kerak emas (yadro parametrlarida alohida yoqilishi shart) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Faqat ikkinchi etcd hamda yuqori yuklamalarda barqaror ishlamaydi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Faqat yangi kubelet (yadro parametrlarida alohida yoqilishi shart) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Ingress Controller (masalan ingress-nginx, Traefik yoki Contour)"
    ],
    "answer": 3
  },
  {
    "id": 66,
    "question": "Kubernetes Gateway API ning an'anaviy Ingress resursidan asosiy ustunligi nima?",
    "options": [
      "Rolga asoslangan (Infratuzilma egasi, Klaster admini, Dasturchi), yanada boyroq xususiyatlarga ega va kengaytiriladigan zamonaviy standart bo'lishi",
      "Faqat lokal minikubeda ishlashi hamda xavfsizlik talablariga to'liq javob bermaydi (protokol spetsifikatsiyasiga muvofiq emas) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Faqat bitta podni qo'llab-quvvatlashi (yadro parametrlarida alohida yoqilishi shart) (protokol spetsifikatsiyasiga muvofiq emas) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Unda SSL ulanishlar taqiqlanganligi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (protokol spetsifikatsiyasiga muvofiq emas) va tizim resurslarini ortiqcha sarflashga olib keladi"
    ],
    "answer": 0
  },
  {
    "id": 67,
    "question": "Kubernetes Tarmoq Modeli (Network Model) bo'yicha asosiy qoidalar qaysilar?",
    "options": [
      "Faqat internet orqali muloqot qilinadi (yadro parametrlarida alohida yoqilishi shart) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (protokol spetsifikatsiyasiga muvofiq emas)",
      "Podlar bir-birini ko'ra olmaydi va tizim resurslarini ortiqcha sarflashga olib keladi hamda yuqori yuklamalarda barqaror ishlamaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Har bir Pod o'zining noyob IP siga ega; barcha Podlar NAT siz bir-biri bilan muloqot qila oladi; tugunlar barcha Podlar bilan muloqot qila oladi",
      "Barcha podlar umumiy bitta IP dan foydalanadi va tizim resurslarini ortiqcha sarflashga olib keladi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi"
    ],
    "answer": 2
  },
  {
    "id": 68,
    "question": "Kubernetesda tarmoq interfeyslarini sozlash va Podlarga IP tarqatish uchun qaysi standart interfeys qo'llaniladi?",
    "options": [
      "CSI hamda xavfsizlik talablariga to'liq javob bermaydi",
      "OCI (yadro parametrlarida alohida yoqilishi shart)",
      "CNI (Container Network Interface)",
      "CRI (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 69,
    "question": "Linux yadrosining zamonaviy eBPF texnologiyasiga asoslangan, juda tezkor va kuchli xavfsizlik imkoniyatlarini taqdim etuvchi CNI plagini qaysi?",
    "options": [
      "Flannel (protokol spetsifikatsiyasiga muvofiq emas)",
      "Cilium",
      "Bridge (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Host-local"
    ],
    "answer": 1
  },
  {
    "id": 70,
    "question": "Kubernetesda Podlar o'rtasidagi tarmoq trafigini IP, port va namespace bo'yicha ruxsat beruvchi yoki taqiqlovchi xavfsizlik resursi qaysi?",
    "options": [
      "NetworkPolicy",
      "ResourceQuota",
      "SecurityContext",
      "LimitRange va tizim resurslarini ortiqcha sarflashga olib keladi"
    ],
    "answer": 0
  },
  {
    "id": 71,
    "question": "Agar Pod joylashgan namespaceda NetworkPolicy yoqilmagan bo'lsa, standart tarmoq holati qanday bo'ladi?",
    "options": [
      "Faqat klaster ichi ochiq va tizim resurslarini ortiqcha sarflashga olib keladi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Default-deny (barcha trafik bloklangan bo'ladi) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Non-isolated (barcha kiruvchi va chiquvchi trafik mutlaqo ochiq bo'ladi)",
      "Faqat HTTP ochiq hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi hamda yuqori yuklamalarda barqaror ishlamaydi"
    ],
    "answer": 2
  },
  {
    "id": 72,
    "question": "NetworkPolicy da 'podSelector: {}' bo'sh ko'rsatilsa bu nimani anglatadi?",
    "options": [
      "Faqat yangi podlarga qo'llaniladi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Hech qaysi podga qo'llanilmaydi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Xatolik beradi (faqat mahalliy tarmoq segmentida amal qiladi) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Ushbu namespacedagi barcha Podlarga nisbatan qo'llaniladi"
    ],
    "answer": 3
  },
  {
    "id": 73,
    "question": "NetworkPolicy to'liq ishlashi uchun nima talab qilinadi?",
    "options": [
      "Hech narsa kerak emas (faqat maxsus dasturiy ta'minot talab etiladi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) hamda yuqori yuklamalarda barqaror ishlamaydi",
      "kube-apiserverni o'chirish hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Faqat Windows server o'rnatish (protokol spetsifikatsiyasiga muvofiq emas) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Klasterdagi CNI plagini NetworkPolicy spetsifikatsiyasini qo'llab-quvvatlashi shart (masalan Calico, Cilium, Weave)"
    ],
    "answer": 3
  },
  {
    "id": 74,
    "question": "Service da 'sessionAffinity: ClientIP' parametri nima vazifani bajaradi?",
    "options": [
      "Ayni bir mijoz IP manzilidan kelgan so'rovlarni ma'lum vaqt davomida har safar bitta Podga yo'naltiradi (Sticky Session)",
      "Mijozning parolini eslab qoladi (yadro parametrlarida alohida yoqilishi shart) (faqat mahalliy tarmoq segmentida amal qiladi) (protokol spetsifikatsiyasiga muvofiq emas)",
      "Barcha so'rovlarni tasodifiy taqsimlaydi hamda yuqori yuklamalarda barqaror ishlamaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Mijozni bloklab qo'yadi (protokol spetsifikatsiyasiga muvofiq emas) (yadro parametrlarida alohida yoqilishi shart) (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 75,
    "question": "Ingress orqali HTTPS ulanishni shifrlash uchun SSL/TLS sertifikat va maxfiy kalit qaysi obyektda saqlanadi?",
    "options": [
      "ConfigMap (faqat mahalliy tarmoq segmentida amal qiladi)",
      "PersistentVolume hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Service hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Kubernetes Secret (type: kubernetes.io/tls)"
    ],
    "answer": 3
  },
  {
    "id": 76,
    "question": "Maxfiy bo'lmagan konfiguratsiya parametrlarini (kalit-qiymat, konfiguratsiya fayllari) saqlash va Podlarga uzatish resursi qaysi?",
    "options": [
      "VolumeClaim va tizim resurslarini ortiqcha sarflashga olib keladi",
      "ConfigMap",
      "Secret",
      "StatefulSet"
    ],
    "answer": 1
  },
  {
    "id": 77,
    "question": "Parollar, tokenlar va sertifikatlarni Base64 kodlangan holda saqlovchi Kubernetes resursi qaysi?",
    "options": [
      "Secret",
      "EnvironmentVariable",
      "PublicData va tizim resurslarini ortiqcha sarflashga olib keladi",
      "ConfigMap hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi"
    ],
    "answer": 0
  },
  {
    "id": 78,
    "question": "Kubernetes Secret lari etcd da standart holatda qanday saqlanadi va ularni himoyalashning eng yaxshi amaliyoti nima?",
    "options": [
      "Faqat xotirada saqlanadi (protokol spetsifikatsiyasiga muvofiq emas) (zamonaviy tizimlarda eskirgan hisoblanadi) (yadro parametrlarida alohida yoqilishi shart)",
      "Har doim kuchli AES-512 bilan avtomatik shifrlanadi hamda xavfsizlik talablariga to'liq javob bermaydi va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Hech qanday maxfiy ma'lumot saqlab bo'lmaydi hamda xavfsizlik talablariga to'liq javob bermaydi hamda yuqori yuklamalarda barqaror ishlamaydi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Standart holatda faqat Base64 (ochiq matn), eng yaxshi amaliyot: KMS yordamida 'Encryption at Rest' ni yoqish yoki HashiCorp Vault integratsiyasi"
    ],
    "answer": 3
  },
  {
    "id": 79,
    "question": "ConfigMap yoki Secret ni Pod ichiga qaysi ikki asosiy usulda biriktirish (inject) mumkin?",
    "options": [
      "Faqat SSH orqali nusxalab (yadro parametrlarida alohida yoqilishi shart) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Faqat Pod kodiga qo'shib kompilyatsiya qilib hamda yuqori yuklamalarda barqaror ishlamaydi hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Faqat internet orqali yuklab (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Muhit o'zgaruvchilari (Environment Variables) sifatida yoki fayl sifatida jildga montaj qilib (Volume Mount)"
    ],
    "answer": 3
  },
  {
    "id": 80,
    "question": "Fayl sifatida montaj qilingan ConfigMap qiymati tahrirlanganda Pod ichidagi fayl nima bo'ladi?",
    "options": [
      "kubelet tomonidan bir necha daqiqa ichida avtomatik yangilanadi (muhit o'zgaruvchilari esa Pod qayta ishga tushmaguncha yangilanmaydi)",
      "Hech qachon o'zgarmaydi hamda yuqori yuklamalarda barqaror ishlamaydi (faqat mahalliy tarmoq segmentida amal qiladi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Fayl o'chib ketadi (protokol spetsifikatsiyasiga muvofiq emas) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Pod darhol halokatga uchraydi (faqat mahalliy tarmoq segmentida amal qiladi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 81,
    "question": "Pod ichidagi ilovalarga Kubernetes API serveriga autentifikatsiya qilib ulanish imkonini beruvchi hisob qaydnomasi nima?",
    "options": [
      "SystemAdmin (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "UserAccount hamda yuqori yuklamalarda barqaror ishlamaydi",
      "ServiceAccount",
      "RootUser (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 2
  },
  {
    "id": 82,
    "question": "Kubernetesda foydalanuvchilar va xizmatlarning huquqlarini boshqarish uchun qaysi avtorizatsiya modeli standart qo'llaniladi?",
    "options": [
      "DAC va tizim resurslarini ortiqcha sarflashga olib keladi",
      "RBAC (Role-Based Access Control)",
      "ABAC hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "MAC (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 1
  },
  {
    "id": 83,
    "question": "Kubernetes RBAC da 'Role' va 'ClusterRole' o'rtasidagi asosiy farq nima?",
    "options": [
      "Role pullik, ClusterRole bepul hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (faqat maxsus dasturiy ta'minot talab etiladi) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Role faqat podlar uchun, ClusterRole faqat tugunlar uchun (protokol spetsifikatsiyasiga muvofiq emas) (faqat maxsus dasturiy ta'minot talab etiladi) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Hech qanday farqi yo'q (ushbu rejimda avtomatik ravishda bekor qilinadi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (protokol spetsifikatsiyasiga muvofiq emas)",
      "Role faqat bitta aniq Namespace doirasida amal qiladi, ClusterRole esa butun klaster bo'ylab (yoki klaster miqyosidagi resurslar uchun) amal qiladi"
    ],
    "answer": 3
  },
  {
    "id": 84,
    "question": "Foydalanuvchi yoki ServiceAccount ga ClusterRole dagi huquqlarni butun klaster miqyosida biriktirish uchun qaysi obyekt yaratiladi?",
    "options": [
      "PermissionAttachment",
      "UserRoleMapper va tizim resurslarini ortiqcha sarflashga olib keladi",
      "ClusterRoleBinding",
      "RoleBinding (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 85,
    "question": "Agar foydalanuvchiga ClusterRole berilsa-yu, lekin u RoleBinding orqali faqat bitta 'dev' namespaciga bog'lansa nima bo'ladi?",
    "options": [
      "Xatolik beradi va ishlamaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi) hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Butun klasterga ega bo'ladi (yadro parametrlarida alohida yoqilishi shart) (protokol spetsifikatsiyasiga muvofiq emas)",
      "Barcha huquqlari bekor bo'ladi (faqat maxsus dasturiy ta'minot talab etiladi) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Foydalanuvchi ushbu huquqlarga faqat o'sha 'dev' namespace doirasida ega bo'ladi"
    ],
    "answer": 3
  },
  {
    "id": 86,
    "question": "Konteyner xavfsizligida 'SecurityContext' orqali konteynerni root foydalanuvchi sifatida ishlashini taqiqlash qaysi parametr bilan qilinadi?",
    "options": [
      "disableRoot: true",
      "runAsNonRoot: true",
      "noRootUser: true hamda yuqori yuklamalarda barqaror ishlamaydi",
      "nonPrivileged: true"
    ],
    "answer": 1
  },
  {
    "id": 87,
    "question": "Konteyner fayl tizimiga yozishni to'liq taqiqlab, faqat o'qish rejimiga o'tkazuvchi xavfsizlik parametri qaysi?",
    "options": [
      "lockFilesystem: true hamda yuqori yuklamalarda barqaror ishlamaydi",
      "immutableDisk: true (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "writeProtect: true (faqat mahalliy tarmoq segmentida amal qiladi)",
      "readOnlyRootFilesystem: true"
    ],
    "answer": 3
  },
  {
    "id": 88,
    "question": "Kubernetesda eskirgan PSP (PodSecurityPolicy) o'rniga kelgan zamonaviy standart qaysi?",
    "options": [
      "AppArmor Profiles (ushbu rejimda avtomatik ravishda bekor qilinadi) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Pod Security Standards (PSS: Privileged, Baseline, Restricted) va Pod Security Admission",
      "KubeGuard (ushbu rejimda avtomatik ravishda bekor qilinadi) hamda yuqori yuklamalarda barqaror ishlamaydi",
      "SELinux Module (faqat maxsus dasturiy ta'minot talab etiladi) (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 1
  },
  {
    "id": 89,
    "question": "Pod Security Standards ning eng yuqori darajadagi eng qat'iy xavfsizlik profili qaysi?",
    "options": [
      "Restricted (qat'iy qoidalar: root taqiqlangan, imtiyozlar bekor qilingan, cheklangan hajm)",
      "Baseline hamda yuqori yuklamalarda barqaror ishlamaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Default hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Privileged (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 90,
    "question": "Foydalanuvchining ma'lum bir amalni bajarishga huquqi bor-yo'qligini tekshirish uchun qaysi kubectl buyrug'i qulay?",
    "options": [
      "kubectl auth can-i <amal> <resurs> (masalan: kubectl auth can-i create pods)",
      "kubectl check permission (faqat mahalliy tarmoq segmentida amal qiladi) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "kubectl rbac test (faqat mahalliy tarmoq segmentida amal qiladi) hamda yuqori yuklamalarda barqaror ishlamaydi",
      "kubectl verify access (faqat maxsus dasturiy ta'minot talab etiladi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 91,
    "question": "ServiceAccount tokenlarining muddatsiz bo'lmasligi va avtomatik yangilanib turishi uchun qaysi mexanizm joriy etilgan?",
    "options": [
      "Permanent Token Secret (standart konfiguratsiyada qo'llab-quvvatlanmaydi) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Static Secret Token (protokol spetsifikatsiyasiga muvofiq emas) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Legacy Token Controller va tizim resurslarini ortiqcha sarflashga olib keladi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Bound Service Account Token Volume (qisqa muddatli, auditoriya bilan cheklangan tokenlar)"
    ],
    "answer": 3
  },
  {
    "id": 92,
    "question": "Tashqi autentifikatsiya uchun Kubernetes klasteri qaysi mashhur protokol orqali SSO tizimlariga (Keycloak, Okta, Google) ulanishi mumkin?",
    "options": [
      "OIDC (OpenID Connect)",
      "SNMP hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Telnet (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "FTP va tizim resurslarini ortiqcha sarflashga olib keladi"
    ],
    "answer": 0
  },
  {
    "id": 93,
    "question": "Kubernetesda ma'lum bir Namespace ichidagi barcha resurslarni (Podlar, Servislar) guruhlash va mantiqiy ajratishning maqsadi nima?",
    "options": [
      "Klasterdagi serverlar sonini ko'paytirish (protokol spetsifikatsiyasiga muvofiq emas) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Fayllarni arxivlash (protokol spetsifikatsiyasiga muvofiq emas) (faqat mahalliy tarmoq segmentida amal qiladi) (yadro parametrlarida alohida yoqilishi shart)",
      "Turli loyihalar, jamoalar yoki muhitlarni (dev, stage, prod) bitta klaster ichida xavfsiz izolyatsiya qilish va kvotalar belgilash",
      "Internet tezligini chegaralash va tizim resurslarini ortiqcha sarflashga olib keladi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi"
    ],
    "answer": 2
  },
  {
    "id": 94,
    "question": "Namespace ichidagi Podlar jami qancha CPU va RAM sarflashi mumkinligini cheklovchi obyekt qaysi?",
    "options": [
      "LimitRange",
      "ResourceQuota",
      "PodDisruptionBudget (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "SecurityPolicy"
    ],
    "answer": 1
  },
  {
    "id": 95,
    "question": "Namespace ichida har bir alohida Pod yoki Konteyner uchun standart (default), minimal va maksimal resurs chegaralarini o'rnatuvchi obyekt qaysi?",
    "options": [
      "PriorityClass hamda yuqori yuklamalarda barqaror ishlamaydi",
      "ResourceQuota (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "LimitRange",
      "HorizontalPodAutoscaler"
    ],
    "answer": 2
  },
  {
    "id": 96,
    "question": "Pod qayta ishga tushganda yoki o'chirilganda ma'lumotlar o'chib ketadigan, vaqtinchalik xotira jildi qaysi?",
    "options": [
      "emptyDir",
      "nfs",
      "hostPath (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "persistentVolumeClaim"
    ],
    "answer": 0
  },
  {
    "id": 97,
    "question": "Ishchi tugunning o'z fayl tizimidagi fayl yoki papkani to'g'ridan-to'g'ri Pod ichiga montaj qiluvchi hajm turi qaysi?",
    "options": [
      "configMap (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "hostPath (xavfsizlik nuqtai nazaridan ishlab chiqarishda ehtiyotkorlik bilan qo'llaniladi)",
      "emptyDir (zamonaviy tizimlarda eskirgan hisoblanadi) hamda yuqori yuklamalarda barqaror ishlamaydi hamda xavfsizlik talablariga to'liq javob bermaydi",
      "secret (yadro parametrlarida alohida yoqilishi shart) hamda yuqori yuklamalarda barqaror ishlamaydi (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 98,
    "question": "Kubernetesda klaster administratori tomonidan yaratilgan yoki dinamik tayyorlanadigan doimiy saqlash resursi nima deb ataladi?",
    "options": [
      "StorageClass (yadro parametrlarida alohida yoqilishi shart)",
      "PV (PersistentVolume)",
      "PVC (PersistentVolumeClaim)",
      "VolumeAttachment"
    ],
    "answer": 1
  },
  {
    "id": 99,
    "question": "Dasturchi yoki Pod tomonidan ma'lum hajmdagi va xususiyatdagi doimiy diskni so'rab olingan talabnoma nima deb ataladi?",
    "options": [
      "StorageRequest (protokol spetsifikatsiyasiga muvofiq emas)",
      "PV (PersistentVolume) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "PVC (PersistentVolumeClaim)",
      "DiskOrder (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 2
  },
  {
    "id": 100,
    "question": "PV va PVC o'rtasidagi bog'lanish holati qanday nomlanadi?",
    "options": [
      "Connected hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Linked (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Attached (yadro parametrlarida alohida yoqilishi shart)",
      "Bound (bog'langan)"
    ],
    "answer": 3
  },
  {
    "id": 101,
    "question": "StorageClass obyektining asosiy vazifasi nima?",
    "options": [
      "Tarmoq marshrutlarini boshqarish (ushbu rejimda avtomatik ravishda bekor qilinadi) hamda yuqori yuklamalarda barqaror ishlamaydi (protokol spetsifikatsiyasiga muvofiq emas)",
      "Dinamik ta'minlash (Dynamic Provisioning) orqali PVC yaratilganda bulutda (AWS EBS, GCP PD) avtomatik disk yaratib berish",
      "Podlarni o'chirish (protokol spetsifikatsiyasiga muvofiq emas) (faqat mahalliy tarmoq segmentida amal qiladi) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Parollarni shifrlash hamda yuqori yuklamalarda barqaror ishlamaydi (protokol spetsifikatsiyasiga muvofiq emas) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 102,
    "question": "PV da 'Reclaim Policy' (Qaytarib olish siyosati) ning qaysi qiymati PVC o'chirilganda diskdagi ma'lumotlarni saqlab qoladi?",
    "options": [
      "Retain",
      "Archive",
      "Recycle hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Delete"
    ],
    "answer": 0
  },
  {
    "id": 103,
    "question": "PV 'Reclaim Policy' ning 'Delete' qiymati tanlanganda PVC o'chirilishi bilan nima sodir bo'ladi?",
    "options": [
      "Disk boshqa podga o'tadi (standart konfiguratsiyada qo'llab-quvvatlanmaydi) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Xatolik beradi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "PV va unga mos bulutdagi tashqi disk (masalan AWS EBS hajmi) ham to'liq o'chirib tashlanadi",
      "Disk saqlanib qoladi (yadro parametrlarida alohida yoqilishi shart) va tizim resurslarini ortiqcha sarflashga olib keladi"
    ],
    "answer": 2
  },
  {
    "id": 104,
    "question": "Kubernetes saqlash tizimlarida 'ReadWriteOnce' (RWO) kirish rejimi (Access Mode) nimani bildiradi?",
    "options": [
      "Faqat bir marta yozib keyin bloklanadi hamda yuqori yuklamalarda barqaror ishlamaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Faqat bitta Pod o'qishi mumkin hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Butun dunyo bo'ylab barcha tugunlar yozishi mumkin va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Jild faqat bitta Tugun (Node) tomonidan o'qish va yozish uchun montaj qilinishi mumkin"
    ],
    "answer": 3
  },
  {
    "id": 105,
    "question": "'ReadWriteMany' (RWX) kirish rejimi nimani anglatadi?",
    "options": [
      "Faqat o'qish uchun ruxsat beriladi va tizim resurslarini ortiqcha sarflashga olib keladi (protokol spetsifikatsiyasiga muvofiq emas) (yadro parametrlarida alohida yoqilishi shart)",
      "Jild bir vaqtning o'zida ko'plab turli tugunlar tomonidan birgalikda o'qish va yozish uchun ulanishi mumkin (masalan NFS, CephFS)",
      "Ma'lumotlar har soatda o'chiriladi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Faqat bitta tugun o'qishi mumkin (ushbu rejimda avtomatik ravishda bekor qilinadi) hamda xavfsizlik talablariga to'liq javob bermaydi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi"
    ],
    "answer": 1
  },
  {
    "id": 106,
    "question": "AWS EBS yoki GCP Persistent Disk kabi blokli disklarda qaysi kirish rejimi qo'llab-quvvatlanadi?",
    "options": [
      "ReadWriteMany (RWX)",
      "ReadWriteOnce (RWO)",
      "FullAccessAll hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "ReadOnlyMany (ROX) va tizim resurslarini ortiqcha sarflashga olib keladi"
    ],
    "answer": 1
  },
  {
    "id": 107,
    "question": "Kubernetes saqlash plaginlarini standartlashtirish va tashqi saqlash provayderlarini klasterga ulash interfeysi qaysi?",
    "options": [
      "OCI (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "CRI (protokol spetsifikatsiyasiga muvofiq emas)",
      "CSI (Container Storage Interface)",
      "CNI (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 108,
    "question": "StorageClass da 'volumeBindingMode: WaitForFirstConsumer' parametri nima uchun muhim?",
    "options": [
      "Disk darhol birinchi soniyada yaratiladi (faqat maxsus dasturiy ta'minot talab etiladi) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Foydalanuvchi tasdiqlashini kutadi (ushbu rejimda avtomatik ravishda bekor qilinadi) (faqat mahalliy tarmoq segmentida amal qiladi) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Disk faqat kechasi ochiladi hamda yuqori yuklamalarda barqaror ishlamaydi (ushbu rejimda avtomatik ravishda bekor qilinadi) (protokol spetsifikatsiyasiga muvofiq emas)",
      "PV faqat uni ishlatuvchi Pod ma'lum bir tugunga rejalashtirilgach (schedule bo'lgach) o'sha tugunning Availability Zonesida yaratiladi"
    ],
    "answer": 3
  },
  {
    "id": 109,
    "question": "Kubernetesda mavjud PersistentVolume dan zahira nusxa olish va uni klonlash uchun qaysi resurs qo'llaniladi?",
    "options": [
      "DiskBackup (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "VolumeCopy (faqat maxsus dasturiy ta'minot talab etiladi)",
      "SnapshotManager hamda xavfsizlik talablariga to'liq javob bermaydi",
      "VolumeSnapshot va VolumeSnapshotClass"
    ],
    "answer": 3
  },
  {
    "id": 110,
    "question": "Pod spetsifikatsiyasida 'volumeMounts' va 'volumes' o'rtasidagi farq nima?",
    "options": [
      "'volumeMounts' faqat tarmoq uchun hamda yuqori yuklamalarda barqaror ishlamaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "'volumes' faqat Windows da ishlaydi va tizim resurslarini ortiqcha sarflashga olib keladi (zamonaviy tizimlarda eskirgan hisoblanadi) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Ikkalasi aynan bir xil vazifani bajaradi (yadro parametrlarida alohida yoqilishi shart) va tizim resurslarini ortiqcha sarflashga olib keladi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "'volumes' Pod uchun qaysi saqlash manbalari mavjudligini e'lon qiladi, 'volumeMounts' esa konteyner ichidagi qaysi yo'lga montaj qilinishini belgilaydi"
    ],
    "answer": 3
  },
  {
    "id": 111,
    "question": "Kubernetesda tugunga ma'lum bir Podlarning joylashishini rad etish (repel) uchun qanday cheklov qo'yiladi?",
    "options": [
      "Selector (protokol spetsifikatsiyasiga muvofiq emas)",
      "Affinity (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Taint (dog' / cheklov)",
      "Toleration hamda yuqori yuklamalarda barqaror ishlamaydi"
    ],
    "answer": 2
  },
  {
    "id": 112,
    "question": "Taint qo'yilgan tugunga Pod joylasha olishi uchun Pod spetsifikatsiyasiga nima qo'shilishi shart?",
    "options": [
      "Toleration (chidam / toqat)",
      "AntiAffinity (faqat maxsus dasturiy ta'minot talab etiladi)",
      "NodeSelector (protokol spetsifikatsiyasiga muvofiq emas)",
      "Privilege (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 113,
    "question": "Taint effektlaridan (Taint Effects) qaysi biri agar mos Toleration bo'lmasa, Podni bu tugunga mutlaqo rejalashtirmaydi?",
    "options": [
      "BlockSchedule (faqat maxsus dasturiy ta'minot talab etiladi)",
      "PreferNoSchedule hamda yuqori yuklamalarda barqaror ishlamaydi",
      "NoSchedule",
      "NoExecute"
    ],
    "answer": 2
  },
  {
    "id": 114,
    "question": "Taint effekti 'NoExecute' bo'lsa va tugunga yangi Taint qo'yilsa, unda allaqachon ishlab turgan Podlar nima bo'ladi?",
    "options": [
      "Podlar o'z ishini davom ettiraveradi (ushbu rejimda avtomatik ravishda bekor qilinadi) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Tugun o'chadi (zamonaviy tizimlarda eskirgan hisoblanadi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Podlar to'xtatilib muzlatiladi hamda xavfsizlik talablariga to'liq javob bermaydi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Agar Podda mos Toleration bo'lmasa, u darhol ushbu tugundan quvib chiqariladi (evicted)"
    ],
    "answer": 3
  },
  {
    "id": 115,
    "question": "Podni faqat ma'lum bir yorliqqa (label) ega tugunlarga joylashtirishning eng oddiy usuli qaysi?",
    "options": [
      "limitRange (faqat maxsus dasturiy ta'minot talab etiladi)",
      "nodeSelector",
      "tolerations",
      "podAffinity (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 1
  },
  {
    "id": 116,
    "question": "Node Affinity da 'requiredDuringSchedulingIgnoredDuringExecution' nimani anglatadi?",
    "options": [
      "Pod har doim o'chiriladi (faqat maxsus dasturiy ta'minot talab etiladi) (ushbu rejimda avtomatik ravishda bekor qilinadi) hamda yuqori yuklamalarda barqaror ishlamaydi",
      "Rejalashtirish paytida shart qat'iy bajarilishi shart (hard rule), lekin pod allaqachon ishlab turganda tugun yorlig'i o'zgarsa, pod chiqarib yuborilmaydi",
      "Shart bajarilmasa ham ixtiyoriy joylashtiriladi (ushbu rejimda avtomatik ravishda bekor qilinadi) (protokol spetsifikatsiyasiga muvofiq emas) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "Faqat bitta pod uchun amal qiladi (zamonaviy tizimlarda eskirgan hisoblanadi) (faqat mahalliy tarmoq segmentida amal qiladi) hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi"
    ],
    "answer": 1
  },
  {
    "id": 117,
    "question": "Bir-biriga bog'liq bo'lmagan podlarni turli tugunlarga tarqatib joylashtirish (masalan ikkita baza replikasi bitta serverda bo'lib qolmasligi uchun) nima orqali qilinadi?",
    "options": [
      "Pod Anti-Affinity",
      "NodeSelector (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Tolerations (yadro parametrlarida alohida yoqilishi shart)",
      "Pod Affinity hamda xavfsizlik talablariga to'liq javob bermaydi"
    ],
    "answer": 0
  },
  {
    "id": 118,
    "question": "Podlarni butun klaster bo'ylab turli Availability Zone va tugunlarga bir tekis muvozanatli taqsimlash uchun zamonaviy mexanizm qaysi?",
    "options": [
      "PodSpreader (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "EqualBalancer hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "TopologySpreadConstraints",
      "ZoneDistributor (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 2
  },
  {
    "id": 119,
    "question": "Pod spetsifikatsiyasida resurslar uchun 'requests' va 'limits' o'rtasidagi asosiy farq nima?",
    "options": [
      "'limits' faqat disk uchun ishlatiladi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (faqat maxsus dasturiy ta'minot talab etiladi) (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "'requests' Pod ishlashi uchun kafolatlangan minimal miqdor (scheduler joy tanlashda shunga qaraydi), 'limits' esa maksimal oshishi mumkin bo'lmagan qat'iy chegara",
      "Ikkalasi aynan bir xil ma'noni beradi (yadro parametrlarida alohida yoqilishi shart) (zamonaviy tizimlarda eskirgan hisoblanadi) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "'requests' maksimal chegara, 'limits' esa minimal miqdor hamda xavfsizlik talablariga to'liq javob bermaydi hamda yuqori yuklamalarda barqaror ishlamaydi hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi"
    ],
    "answer": 1
  },
  {
    "id": 120,
    "question": "Kubernetesda Podlarning QoS (Quality of Service) sinflari qanday aniqlanadi?",
    "options": [
      "Guaranteed (requests == limits), Burstable (requests < limits), BestEffort (requests ham, limits ham belgilanmagan)",
      "Gold, Silver, Bronze hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "High, Medium, Low va tizim resurslarini ortiqcha sarflashga olib keladi (faqat maxsus dasturiy ta'minot talab etiladi) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Production, Staging, Development (faqat maxsus dasturiy ta'minot talab etiladi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 121,
    "question": "Tugunda operativ xotira (RAM) yetishmay qolganda, birinchi bo'lib qaysi QoS toifasidagi Podlar chiqarib yuboriladi (evicted)?",
    "options": [
      "Burstable toifasidagi Podlar",
      "BestEffort toifasidagi Podlar",
      "Guaranteed toifasidagi Podlar (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Barcha podlar birdaniga hamda yuqori yuklamalarda barqaror ishlamaydi"
    ],
    "answer": 1
  },
  {
    "id": 122,
    "question": "Tugunni texnik xizmat ko'rsatishga tayyorlash uchun unga yangi podlar rejalashtirishni taqiqlash buyrug'i qaysi?",
    "options": [
      "kubectl freeze <tugun-nomi>",
      "kubectl cordon <tugun-nomi>",
      "kubectl lock <tugun-nomi> va tizim resurslarini ortiqcha sarflashga olib keladi",
      "kubectl stop <tugun-nomi>"
    ],
    "answer": 1
  },
  {
    "id": 123,
    "question": "Tugundagi barcha mavjud Podlarni xavfsiz boshqa tugunlarga ko'chirib, tugunni to'liq bo'shatish buyrug'i qaysi?",
    "options": [
      "kubectl drain <tugun-nomi> --ignore-daemonsets",
      "kubectl flush <tugun-nomi> (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "kubectl evict <tugun-nomi> (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "kubectl clear <tugun-nomi> hamda xavfsizlik talablariga to'liq javob bermaydi"
    ],
    "answer": 0
  },
  {
    "id": 124,
    "question": "Tugun texnik xizmatdan so'ng yana normal ish rejimiga qaytarilib yangi podlarni qabul qilishi uchun qaysi buyruq bajariladi?",
    "options": [
      "kubectl uncordon <tugun-nomi>",
      "kubectl unlock <tugun-nomi>",
      "kubectl resume <tugun-nomi> hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "kubectl start <tugun-nomi>"
    ],
    "answer": 0
  },
  {
    "id": 125,
    "question": "Klaster yangilanganda yoki tugunlar o'chirilganda ilovaning minimal qancha nusxasi har doim ishlab turishini kafolatlovchi obyekt qaysi?",
    "options": [
      "LimitRange (protokol spetsifikatsiyasiga muvofiq emas)",
      "ResourceQuota (protokol spetsifikatsiyasiga muvofiq emas)",
      "HorizontalPodAutoscaler (yadro parametrlarida alohida yoqilishi shart)",
      "PDB (PodDisruptionBudget)"
    ],
    "answer": 3
  },
  {
    "id": 126,
    "question": "Konteynerning hali ham sog'lom ishlayotganini va agar u qotib qolgan (deadlock) bo'lsa uni qayta ishga tushirish (restart) kerakligini tekshiruvchi prob qaysi?",
    "options": [
      "Liveness Probe",
      "Startup Probe (protokol spetsifikatsiyasiga muvofiq emas)",
      "Health Probe",
      "Readiness Probe"
    ],
    "answer": 0
  },
  {
    "id": 127,
    "question": "Konteyner so'rovlarni qabul qilishga tayyor yoki tayyor emasligini tekshirib, tayyor bo'lmaguncha unga Service trafigini yubormaydigan prob qaysi?",
    "options": [
      "Deadlock Probe (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Readiness Probe",
      "Liveness Probe hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Startup Probe"
    ],
    "answer": 1
  },
  {
    "id": 128,
    "question": "Sekin ishga tushadigan (legacy yoki og'ir) ilovalar to'liq yuklanguncha Liveness probining uni erta o'ldirib yuborishidan himoyalovchi prob qaysi?",
    "options": [
      "Init Probe (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Readiness Probe",
      "Delay Probe",
      "Startup Probe"
    ],
    "answer": 3
  },
  {
    "id": 129,
    "question": "Kubernetes problari (Probes) konteyner salomatligini qaysi uchta mexanizm orqali tekshirishi mumkin?",
    "options": [
      "Faqat log faylni o'qish (protokol spetsifikatsiyasiga muvofiq emas) (standart konfiguratsiyada qo'llab-quvvatlanmaydi) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Faqat ping yuborish hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi (yadro parametrlarida alohida yoqilishi shart) hamda xavfsizlik talablariga to'liq javob bermaydi",
      "httpGet (HTTP status 200-399), tcpSocket (port ochiqligi), exec (konteyner ichida buyruq bajarib chiqish kodini tekshirish)",
      "Faqat CPU haroratini o'lchash (faqat maxsus dasturiy ta'minot talab etiladi) hamda yuqori yuklamalarda barqaror ishlamaydi (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 2
  },
  {
    "id": 130,
    "question": "Problarda 'initialDelaySeconds' parametri nimani bildiradi?",
    "options": [
      "Prob necha marta takrorlanishi hamda xavfsizlik talablariga to'liq javob bermaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Podni o'chirish vaqti hamda xavfsizlik talablariga to'liq javob bermaydi (yadro parametrlarida alohida yoqilishi shart)",
      "Probning javob berish maksimal vaqti (zamonaviy tizimlarda eskirgan hisoblanadi) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Konteyner ishga tushgandan so'ng prob tekshiruvini boshlashdan oldin qancha soniya kutish kerakligi"
    ],
    "answer": 3
  },
  {
    "id": 131,
    "question": "Klasterdagi Podlar, Tugunlar yoki boshqa obyektlar haqidagi batafsil hodisalar (Events) va xatoliklarni ko'rish uchun eng asosiy buyruq qaysi?",
    "options": [
      "kubectl check <resurs> (protokol spetsifikatsiyasiga muvofiq emas)",
      "kubectl get <resurs> va tizim resurslarini ortiqcha sarflashga olib keladi",
      "kubectl describe <resurs-turi> <resurs-nomi>",
      "kubectl test <resurs> (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 2
  },
  {
    "id": 132,
    "question": "Pod ichidagi ishlayotgan konteynerda interaktiv terminal ochish (masalan bash sessiyasi) buyrug'i qaysi?",
    "options": [
      "kubectl exec -it <pod-nomi> -- /bin/bash (yoki sh)",
      "kubectl connect <pod-nomi> (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "kubectl terminal <pod-nomi> (faqat mahalliy tarmoq segmentida amal qiladi)",
      "kubectl ssh <pod-nomi> hamda xavfsizlik talablariga to'liq javob bermaydi"
    ],
    "answer": 0
  },
  {
    "id": 133,
    "question": "Lokal kompyuterdagi portni klaster ichidagi Pod yoki Servis portiga to'g'ridan-to'g'ri tunnellash buyrug'i qaysi?",
    "options": [
      "kubectl port-forward <pod-yoki-servis> <lokal-port>:<masofaviy-port>",
      "kubectl route-port (ushbu rejimda avtomatik ravishda bekor qilinadi) va tizim resurslarini ortiqcha sarflashga olib keladi",
      "kubectl expose-port (faqat maxsus dasturiy ta'minot talab etiladi) (protokol spetsifikatsiyasiga muvofiq emas)",
      "kubectl tunnel <port> hamda xavfsizlik talablariga to'liq javob bermaydi (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 134,
    "question": "Oldingi xatolik tufayli to'xtab qolgan (crashed) konteynerning oxirgi loglarini o'qish uchun qaysi bayroq qo'shiladi?",
    "options": [
      "kubectl logs <pod-nomi> --crashed (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "kubectl logs <pod-nomi> --last",
      "kubectl logs <pod-nomi> --old",
      "kubectl logs <pod-nomi> --previous"
    ],
    "answer": 3
  },
  {
    "id": 135,
    "question": "Tugunlar va Podlarning real vaqtdagi CPU va RAM sarfini ko'rsatuvchi buyruq qaysi (Metrics Server talab qilinadi)?",
    "options": [
      "kubectl monitor (yadro parametrlarida alohida yoqilishi shart)",
      "kubectl top nodes va kubectl top pods",
      "kubectl htop va tizim resurslarini ortiqcha sarflashga olib keladi",
      "kubectl status resources hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi"
    ],
    "answer": 1
  },
  {
    "id": 136,
    "question": "Kubernetes uchun paketlar menejeri (Package Manager) vazifasini bajaruvchi mashhur vosita qaysi?",
    "options": [
      "pip",
      "Helm",
      "npm",
      "apt va tizim resurslarini ortiqcha sarflashga olib keladi"
    ],
    "answer": 1
  },
  {
    "id": 137,
    "question": "Helm da ilovaning barcha Kubernetes manifestlari, andozalari (templates) va standart sozlamalari jamlangan paket nima deb ataladi?",
    "options": [
      "Helm Image hamda tegishli ishlab chiqarish standartlariga to'g'ri kelmaydi",
      "Helm Chart",
      "Helm Module hamda xavfsizlik talablariga to'liq javob bermaydi",
      "Helm Bundle"
    ],
    "answer": 1
  },
  {
    "id": 138,
    "question": "Helm Chart ichidagi andozalarni sozlash uchun foydalanuvchi parametrlari odatda qaysi faylda saqlanadi?",
    "options": [
      "config.json faylida",
      "values.yaml faylida",
      "parameters.env faylida (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "settings.ini faylida"
    ],
    "answer": 1
  },
  {
    "id": 139,
    "question": "Muvaffaqiyatsiz yangilangan Helm relizini oldingi versiyaga qaytarish buyrug'i qaysi?",
    "options": [
      "helm rollback <reliz-nomi> <versiya-raqami>",
      "helm back <reliz-nomi> (protokol spetsifikatsiyasiga muvofiq emas)",
      "helm revert <reliz-nomi> hamda yuqori yuklamalarda barqaror ishlamaydi",
      "helm undo <reliz-nomi> hamda yuqori yuklamalarda barqaror ishlamaydi"
    ],
    "answer": 0
  },
  {
    "id": 140,
    "question": "Andozalarsiz (template-free), faqat deklarativ YAML fayllar ustiga qatlamlar (overlays: base, dev, prod) qo'yish orqali boshqaruvchi va kubectl ga integratsiyalashgan vosita qaysi?",
    "options": [
      "Helm (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Ansible (protokol spetsifikatsiyasiga muvofiq emas)",
      "Kustomize (kubectl apply -k .)",
      "Terraform (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  }
];
window.kubernetesQuestions = window.DEVOPS_QUESTIONS['kubernetes'];
