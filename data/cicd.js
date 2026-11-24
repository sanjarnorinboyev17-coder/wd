// DevOps Test Platformasi - CICD bo'limi (140 ta savol)
window.DEVOPS_QUESTIONS = window.DEVOPS_QUESTIONS || {};
window.DEVOPS_QUESTIONS['cicd'] = [
  {
    "id": 1,
    "question": "Continuous Integration (Uzluksiz integratsiya - CI) ning asosiy falsafasi va maqsadi nima?",
    "options": [
      "Ma'lumotlar bazasining zaxira nusxasini olish (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Kodni har oyda bir marta ishlab chiqarishga yuklash (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Faqat server xavfsizlik devorlarini yangilash (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Dasturchilar tomonidan yozilgan yangi kodlarni kuniga bir necha bor umumiy omborga qo'shish va avtomatlashtirilgan testlar orqali xatolarni zudlik bilan aniqlash"
    ],
    "answer": 3
  },
  {
    "id": 2,
    "question": "Continuous Delivery (CD) va Continuous Deployment (CD) o'rtasidagi asosiy nozik farq nima?",
    "options": [
      "Continuous Delivery faqat test muhiti uchun, Continuous Deployment faqat staging uchun (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Ikkalasi aynan bir xil tushuncha (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Continuous Delivery'da ishlab chiqarishga (production) deploy qilish insonning qo'lda tasdig'i (manual trigger) bilan bo'ladi, Continuous Deployment'da esa barcha testlardan o'tgan kod 100% to'liq avtomatik tarzda production'ga tushadi",
      "Continuous Delivery faqat Docker bilan ishlaydi (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 3,
    "question": "Blue-Green deployment strategiyasining mohiyati nimada?",
    "options": [
      "Ilovani avval faqat tungi vaqtda o'rnatish (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Foydalanuvchilarni tasodifiy ikki guruhga ajratib har xil dizayn ko'rsatish (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Ikkita aynan bir xil muhit (Blue va Green) mavjud bo'lib, yangi versiya Green'ga o'rnatilib sinovdan o'tgach, router/load balancer orqali trafik bir lahzada yangi muhitga buriladi",
      "Eski serverlarni formatlab o'rniga yangi server sotib olish (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 4,
    "question": "Canary deployment strategiyasi qanday ishlaydi?",
    "options": [
      "Yangi versiya dastlab haqiqiy foydalanuvchilarning juda kichik qismiga (masalan 2-5% trafikka) beriladi va xatolar yo'qligi kuzatilgach asta-sekin 100% ga yetkaziladi",
      "Ilova faqat oflayn rejimda sinovdan o'tkaziladi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Barcha foydalanuvchilarga birdaniga yangi versiya ko'rsatiladi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Faqat qushlar haqidagi ilovalarda qo'llaniladi (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 0
  },
  {
    "id": 5,
    "question": "Rolling Update (bosqichma-bosqich yangilash) strategiyasining afzalligi nima?",
    "options": [
      "Serverlarni bir vaqtda to'xtatib qayta yoqish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Eski konteynerlar/instanslar birin-ketin navbatma-navbat yangilanadi, bu esa xizmatning uzilishisiz (Zero-Downtime) va qo'shimcha ikki barobar server resurslarisiz amalga oshadi",
      "Foydalanuvchi ma'lumotlarini o'chirish (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Tarmoq tezligini oshirish (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 6,
    "question": "Recreate deployment strategiyasi qachon qo'llaniladi va uning kamchiligi nima?",
    "options": [
      "Faqat ma'lumotlar bazasi bo'lmaganda qo'llaniladi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Faqat bir kishilik jamoalarda qo'llaniladi (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Eski versiyaning barcha nusxalari to'liq to'xtatilib, so'ng yangi versiya ishga tushiriladi; kamchiligi: qisqa muddatli uzilish (Downtime) yuzaga keladi",
      "Kamchiligi yo'q, eng xavfsiz strategiya (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 2
  },
  {
    "id": 7,
    "question": "DevOps xavfsizligida 'Shift-Left' (chapga surish) yondashuvi nimani anglatadi?",
    "options": [
      "Faqat frontend xavfsizligiga e'tibor qaratish (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Deploy jarayonini dam olish kunlariga surish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Xavfsizlik tekshiruvlarini (SAST, linters, audit) ishlab chiqarish (production) bosqichida emas, balki rivojlanishning eng erta bosqichlarida (kod yozish va CI da) amalga oshirish",
      "Dasturchilar ish stolini chap tomonga ko'chirish (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 2
  },
  {
    "id": 8,
    "question": "SAST (Static Application Security Testing) va DAST (Dynamic Application Security Testing) o'rtasidagi asosiy farq nima?",
    "options": [
      "Ikkalasi aynan bir xil skaner vositasi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "SAST dastur kodini ishga tushirmasdan turib (oq quti usulida) tekshiradi, DAST esa ishlayotgan ilovaga tashqaridan haqiqiy xakerlik so'rovlari yuborib (qora quti usulida) zaifliklarni qidiradi",
      "DAST faqat Windows da ishlaydi, SAST esa Linux da (faqat maxsus dasturiy ta'minot talab etiladi)",
      "SAST faqat tarmoqni tekshiradi, DAST faqat kodni (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 9,
    "question": "Koddagi xavfsizlik zaifliklari, kod hidi (code smells) va test qamrovini CI quvurida tekshiruvchi dunyodagi eng mashhur SAST platformasi qaysi?",
    "options": [
      "Terraform Cloud",
      "Prometheus (yadro parametrlarida alohida yoqilishi shart)",
      "Jenkins Core",
      "SonarQube (yoki SonarCloud)"
    ],
    "answer": 3
  },
  {
    "id": 10,
    "question": "DAST sinovlarini o'tkazish uchun OWASP tashkiloti tomonidan taqdim etilgan eng mashhur ochiq kodli vosita qaysi?",
    "options": [
      "OWASP ZAP (Zed Attack Proxy)",
      "Wireshark (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "SonarQube (faqat mahalliy tarmoq segmentida amal qiladi)",
      "OWASP Top 10 (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 11,
    "question": "SCA (Software Composition Analysis) vositalarining (masalan Snyk, Dependabot) asosiy vazifasi nima?",
    "options": [
      "Server apparat ta'minotini tekshirish (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Fayllarni siqish (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Loyihada ishlatilgan ochiq kodli tashqi kutubxonalar (open-source dependencies) ichidagi ma'lum bo'lgan zaifliklar (CVE) va litsenziya xavflarini aniqlash",
      "Dasturchilar ish soatini hisoblash (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 12,
    "question": "Git omboriga tasodifan push qilib yuborilgan parollar, API kalitlar va maxfiy ma'lumotlarni qidirib topuvchi vositalar qaysilar?",
    "options": [
      "Docker Scout",
      "TruffleHog va Gitleaks",
      "Pytest (protokol spetsifikatsiyasiga muvofiq emas)",
      "SonarQube"
    ],
    "answer": 1
  },
  {
    "id": 13,
    "question": "GitOps paradigmasining 4 ta asosiy tamoyilidan eng birinchisi nima?",
    "options": [
      "Ma'lumotlar bazasi faqat bulutda bo'lishi kerak (yadro parametrlarida alohida yoqilishi shart)",
      "Kodni faqat bosh dasturchi tasdiqlashi kerak (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Butun tizim holati (infratuzilma va ilovalar) Git omborida deklarativ tarzda tavsiflanishi shart",
      "Barcha serverlar qo'lda sozlanishi shart (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 2
  },
  {
    "id": 14,
    "question": "Kubernetes uchun eng mashhur ikkita GitOps operatori qaysilar?",
    "options": [
      "Jenkins va GitLab",
      "Prometheus va Grafana (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "ArgoCD va FluxCD",
      "Terraform va Ansible"
    ],
    "answer": 2
  },
  {
    "id": 15,
    "question": "GitOps da 'Drift Detection' (og'ishni aniqlash) nimani anglatadi?",
    "options": [
      "Server soatining orqada qolishi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Jonli klasterdagi haqiqiy holat Git omborida yozilgan deklarativ holatdan farq qilganda buni aniqlash va avtomatik Git holatiga sinxronlash (Self-Healing)",
      "Internet trafigining pasayib ketishi (yadro parametrlarida alohida yoqilishi shart)",
      "Konteynerlarning xotirasi to'lishi (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 16,
    "question": "Jenkins'da quvurlar (pipelines) qaysi faylda va qaysi dasturlash tili sintaksisida tavsiflanadi?",
    "options": [
      "Jenkinsfile faylida (Groovy tili asosida)",
      ".jenkins.yml faylida (YAML) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "jenkins.config faylida (XML)",
      "pipeline.json faylida (JSON)"
    ],
    "answer": 0
  },
  {
    "id": 17,
    "question": "Jenkins Declarative Pipeline ning asosiy sintaktik tuzilishi qaysi blok bilan boshlanadi?",
    "options": [
      "node { stage('Build') { ... } } (bu Scripted Pipeline)",
      "workflow { steps { ... } }",
      "job { runner { ... } } (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "pipeline { agent any; stages { ... } }"
    ],
    "answer": 3
  },
  {
    "id": 18,
    "question": "GitHub Actions'da turli operatsion tizimlar (Ubuntu, Windows, macOS) va turli Node.js/Python versiyalarida bir vaqtda parallel testlash mexanizmi nima deb ataladi?",
    "options": [
      "Batch Testing (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Multi-Run Group (yadro parametrlarida alohida yoqilishi shart)",
      "Matrix Strategy (strategy: matrix: ...)",
      "Parallel Cluster (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 2
  },
  {
    "id": 19,
    "question": "GitHub Actions'da maxfiy kalitlar va parollarni xavfsiz saqlash va workflow ichida ishlatish sintaksisi qaysi?",
    "options": [
      "$SECRETS_MAXFIY_KALIT (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "${{ secrets.MAXFIY_KALIT }}",
      "{{ env.MAXFIY_KALIT }}",
      "secrets('MAXFIY_KALIT')"
    ],
    "answer": 1
  },
  {
    "id": 20,
    "question": "GitHub Actions'da boshqa jamoalar yoki jamiyat tomonidan yaratilgan tayyor harakatlarni (actions) chaqirish kalit so'zi qaysi?",
    "options": [
      "import: actions/checkout (faqat maxsus dasturiy ta'minot talab etiladi)",
      "run: actions/checkout",
      "include: actions/checkout",
      "uses: actions/checkout@v4"
    ],
    "answer": 3
  },
  {
    "id": 21,
    "question": "GitHub Actions'da 'pull_request' hodisasida workflow qachon ishga tushishini qaysi trigger belgilaydi?",
    "options": [
      "events: [ pr ] (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "listen: pull_requests (faqat mahalliy tarmoq segmentida amal qiladi)",
      "on:\n  pull_request:\n    branches: [ main ]",
      "trigger: on_pr_main (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 22,
    "question": "Workflow'ni GitHub veb-interfeysidan tugma orqali qo'lda ishga tushirish imkonini beruvchi trigger qaysi?",
    "options": [
      "manual_trigger: (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "workflow_dispatch:",
      "custom_click:",
      "run_by_hand:"
    ],
    "answer": 1
  },
  {
    "id": 23,
    "question": "GitHub Actions'da quvur (workflow) muvaffaqiyatli yakunlangach, yaratilgan binar fayllarni yoki hisobotlarni saqlab qolish qaysi action orqali qilinadi?",
    "options": [
      "actions/save-files",
      "actions/cache-build (faqat mahalliy tarmoq segmentida amal qiladi)",
      "actions/upload-artifact@v4",
      "actions/store-output"
    ],
    "answer": 2
  },
  {
    "id": 24,
    "question": "Oldingi bosqichda saqlangan artefaktni keyingi job'da yuklab olish actioni qaysi?",
    "options": [
      "actions/download-artifact@v4",
      "actions/restore-artifact (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "actions/fetch-output",
      "actions/get-files"
    ],
    "answer": 0
  },
  {
    "id": 25,
    "question": "Kutubxonalarni (masalan ~/.npm yoki ~/.m2/repository) har bir buildda qayta yuklab olmaslik uchun GitHub Actions'da keshlovchi action qaysi?",
    "options": [
      "actions/fast-build",
      "actions/cache@v4",
      "actions/keep-cache (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "actions/save-dependencies"
    ],
    "answer": 1
  },
  {
    "id": 26,
    "question": "GitLab CI da kesh (cache) va artefakt (artifacts) o'rtasidagi asosiy farq nima?",
    "options": [
      "Artefaktlar faqat loglarni saqlaydi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Kesh quvur tezligini oshirish uchun vaqtinchalik loyiha bog'liqliklarini saqlaydi, artefaktlar esa ish bosqichlaridan chiqqan yakuniy binar/hisobot fayllarini keyingi bosqichlarga yoki yuklab olishga kafolatli yetkazadi",
      "Kesh faqat pullik versiyada ishlaydi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Ikkalasi aynan bir xil mexanizm (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 27,
    "question": "GitLab CI da ma'lum bir job faqat 'main' branchga kod push qilingandagina ishlashini belgilashning zamonaviy usuli qaysi?",
    "options": [
      "only: [ master_only ] (protokol spetsifikatsiyasiga muvofiq emas)",
      "rules:\n  - if: $CI_COMMIT_BRANCH == 'main'",
      "when: on_master (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "filter: branch=main (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 28,
    "question": "GitLab CI da bir bosqichdagi barcha joblar qanday tartibda bajariladi?",
    "options": [
      "Bitta stage ichidagi barcha joblar parallel ravishda bir vaqtda bajariladi",
      "Alifbo tartibida ketma-ket (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Faqat bittasi tanlanadi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Qat'iy yozilish tartibida bittalab (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 29,
    "question": "GitLab CI da turli bosqichlar (stages) qanday tartibda bajariladi?",
    "options": [
      ".gitlab-ci.yml faylining 'stages' bo'limida qanday ketma-ketlikda e'lon qilingan bo'lsa, xuddi shu tartibda",
      "Har doim parallel (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Doimo build -> test -> deploy tartibida o'zgarmas qilib qo'yilgan (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Tasodifiy tartibda (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 0
  },
  {
    "id": 30,
    "question": "GitLab CI da agar test muvaffaqiyatsiz bo'lsa ham butun quvur to'xtab qolmasligi va keyingi bosqich davom etishi uchun qaysi parametr qo'yiladi?",
    "options": [
      "ignore_errors: true",
      "skip_failure: true",
      "continue_on_error: true (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "allow_failure: true"
    ],
    "answer": 3
  },
  {
    "id": 31,
    "question": "Docker konteynerlariga kriptografik raqamli imzo qo'yish va ularning yaxlitligini ta'minlash uchun Sigstore loyihasining qaysi vositasi ishlatiladi?",
    "options": [
      "GPG-Docker",
      "DockerSign (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Cosign",
      "CryptoDocker"
    ],
    "answer": 2
  },
  {
    "id": 32,
    "question": "SBOM (Software Bill of Materials) tushunchasi nimani anglatadi?",
    "options": [
      "Foydalanuvchilarning login parollari (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Serverdagi xotira hajmi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Dasturiy ta'minot mahsuloti tarkibiga kiruvchi barcha komponentlar, kutubxonalar va ularning aniq versiyalarining to'liq pasporti (ro'yxati)",
      "Kompaniyaning moliyaviy hisoboti (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 2
  },
  {
    "id": 33,
    "question": "SBOM yaratish uchun mashhur ochiq kodli vosita qaysi?",
    "options": [
      "Bash (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Webpack",
      "Git",
      "Syft (yoki Trivy)"
    ],
    "answer": 3
  },
  {
    "id": 34,
    "question": "SBOM formatlaridan qaysilari xalqaro sanoat standarti hisoblanadi?",
    "options": [
      "JSON va XML (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "YAML va TOML",
      "SPDX va CycloneDX",
      "PDF va CSV"
    ],
    "answer": 2
  },
  {
    "id": 35,
    "question": "Feature Flags (Funksiyalar bayrog'i) texnologiyasi nima beradi?",
    "options": [
      "Kodni kompilyatsiya qilish (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Kodni yangidan deploy qilmasdan turib, yangi funksiyalarni ishlab chiqarishda (production) ma'lum foydalanuvchilar uchun masofadan yoqish yoki o'chirish",
      "Serverni qayta yuklash (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Parollarni tekshirish (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 36,
    "question": "Feature Flags boshqarish uchun ommabop ochiq kodli yoki bulutli platforma qaysi?",
    "options": [
      "Prometheus (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Jenkins (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Terraform (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Unleash (yoki LaunchDarkly / Flagsmith)"
    ],
    "answer": 3
  },
  {
    "id": 37,
    "question": "Database Migration (ma'lumotlar bazasi migratsiyasi) ni noldan uzilishsiz (zero-downtime) amalga oshirishning mashhur arxitektura andozasi qaysi?",
    "options": [
      "Expand and Contract (kengaytirish va qisqartirish) andozasi",
      "Direct Alter andozasi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Drop and Recreate andozasi (protokol spetsifikatsiyasiga muvofiq emas)",
      "Backup and Restore andozasi (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 0
  },
  {
    "id": 38,
    "question": "Expand and Contract andozasida jadval ustuni nomini o'zgartirish qanday bosqichlardan o'tadi?",
    "options": [
      "1) Yangi ustun qo'shiladi; 2) Ilova ikkala ustunga yozadi; 3) Eski ma'lumotlar ko'chiriladi; 4) Ilova yangi ustunga o'tadi; 5) Eski ustun o'chiriladi",
      "Jadval butunlay o'chiriladi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Eski ustun darhol o'chirilib yangisi yaratiladi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Baza to'xtatilib server qayta yuklanadi (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 0
  },
  {
    "id": 39,
    "question": "Dasturiy ta'minot artefaktlarini (Java JAR/WAR, npm paketlar, Python wheels, Docker imijlar) xavfsiz markazlashtirib saqlash uchun mashhur ombor tizimlari qaysilar?",
    "options": [
      "Apache HTTPD va Nginx (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "GitHub Pages va S3 (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "GitLab Pages va WordPress",
      "JFrog Artifactory va Sonatype Nexus"
    ],
    "answer": 3
  },
  {
    "id": 40,
    "question": "Jenkins'da barcha vazifalarni asosiy (master/controller) tugunda emas, balki ishchi agentlarda (agents/nodes) bajarish nima uchun qat'iy tavsiya etiladi?",
    "options": [
      "Boshqa sababi yo'q (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Agentlar bepul bo'lgani uchun (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Master tugun xavfsizligini ta'minlash, resurslarni teng taqsimlash va zarur bo'lganda agentlarni konteynerlarda (Kubernetes/Docker) dinamik yaratish uchun",
      "Master tugunda disk bo'lmagani uchun (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 41,
    "question": "A/B Testing strategiyasining Canary deployment'dan asosiy farqi nima?",
    "options": [
      "Canary faqat pullik ilovalarda qo'llaniladi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "A/B testing faqat mobil ilovalarda ishlaydi (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Canary tizim barqarorligi va texnik xatolarni o'lchaydi, A/B testing esa foydalanuvchilarning biznes xatti-harakatlarini (konversiya, daromad, qiziqish) o'lchaydi",
      "Ikkalasi aynan bir xil narsa (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 42,
    "question": "Smoke Testing (tutun testi) CI/CD quvurining qaysi nuqtasida va nima maqsadda bajariladi?",
    "options": [
      "Faqat server qizib ketganda (protokol spetsifikatsiyasiga muvofiq emas)",
      "Kod yozishdan oldin (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Har oyning oxirgi kunida (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Deploy qilingandan so'ng darhol; tizimning eng asosiy funksiyalari (tizimga kirish, asosiy sahifa) ishlayotganini tezkor tekshirish uchun"
    ],
    "answer": 3
  },
  {
    "id": 43,
    "question": "Sanity Testing nima?",
    "options": [
      "Server xotirasini tekshirish (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Yangi relizda qilingan kichik o'zgarish yoki xatolik tuzatilgandan so'ng, aynan o'sha funksiya kutilganidek ishlayotganini qisqa tekshirish",
      "Dasturchilar salomatligini tekshirish (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Xavfsizlik sertifikatlarini tekshirish (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 1
  },
  {
    "id": 44,
    "question": "Chaos Engineering (Tartibsizlik muhandisligi) ning asosiy g'oyasi nima?",
    "options": [
      "Kompaniya xodimlarini ishdan bo'shatish (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Tizimning kutilmagan favqulodda vaziyatlarga (server o'chishi, tarmoq uzilishi) bardoshliligini tekshirish uchun ishlab chiqarish muhitida ataylab sun'iy nosozliklar keltirib chiqarish",
      "Barcha kodlarni aralashtirib yuborish (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Testlarni o'tkazmasdan deploy qilish (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 1
  },
  {
    "id": 45,
    "question": "Chaos Engineering sohasidagi eng mashhur vositalar qaysilar?",
    "options": [
      "Selenium va Cypress (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Jenkins va TeamCity (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Chaos Mesh, LitmusChaos va Netflix Chaos Monkey",
      "Postman va Newman (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 46,
    "question": "Blue-Green deployment'da yangi versiyada kritik xatolik aniqlansa, ortga qaytish (rollback) qanday amalga oshiriladi?",
    "options": [
      "Load balancer/router orqali trafikni darhol orqada ishlab turgan eski Blue muhitiga qayta burish orqali (bir necha soniyada)",
      "Eski kodni qaytadan git pull qilib noldan qurish (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Barcha serverlarni formatlash (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Foydalanuvchilardan kutishni so'rash (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 47,
    "question": "CI/CD da 'Dark Launching' tushunchasi nimani anglatadi?",
    "options": [
      "Saytni qora ro'yxatga kiritish (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Faqat tungi soatlarda dasturni yangilash (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Ilovani qorong'i (dark mode) rejimda chiqarish (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Yangi funksiyani production'ga chiqarish, lekin uning interfeysini foydalanuvchilarga ko'rsatmasdan, orqa fonda server yuklamasini sinovdan o'tkazish"
    ],
    "answer": 3
  },
  {
    "id": 48,
    "question": "Continuous Integration jarayonida Unit testlar va Integration testlar o'rtasidagi asosiy farq nima?",
    "options": [
      "Unit testlar faqat dasturchi tomonidan qo'lda bosiladi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Unit testlar kodning alohida kichik funksiyalarini tashqi bog'liqliklarsiz (mock qilib) tekshiradi, Integration testlar esa modullarning bir-biri yoki baza/API bilan o'zaro hamkorligini tekshiradi",
      "Unit testlar juda sekin ishlaydi, Integration testlar soniyalarda (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Ikkalasining farqi yo'q (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 49,
    "question": "End-to-End (E2E) testlar nimani tekshiradi?",
    "options": [
      "Foydalanuvchining real xatti-harakatlarini brauzer yoki ilova orqali (UI dan tortib ma'lumotlar bazasigacha) butun tizim bo'ylab to'liq simulyatsiya qilish",
      "Faqat ma'lumotlar bazasining ulanishini (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Faqat bitta matematik funksiyani (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Server operatsion tizimini (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 0
  },
  {
    "id": 50,
    "question": "Veb-ilovalar uchun E2E testlarni avtomatlashtirishda eng zamonaviy va tezkor vositalar qaysilar?",
    "options": [
      "JMeter",
      "Playwright va Cypress",
      "Postman (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Eskirgan Selenium RC"
    ],
    "answer": 1
  },
  {
    "id": 51,
    "question": "CI/CD quvurlarida OIDC (OpenID Connect) integratsiyasining eng katta xavfsizlik afzalligi nima?",
    "options": [
      "Barcha testlarni o'chirish (yadro parametrlarida alohida yoqilishi shart)",
      "Internet trafigini shifrlash (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Quvur tezligini 10 barobar oshirish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Bulut provayderlariga (AWS, GCP, Azure) kirish uchun uzoq muddatli statik kalitlar (Access Keys) saqlamasdan, har bir build uchun qisqa muddatli vaqtinchalik xavfsiz tokenlar olish"
    ],
    "answer": 3
  },
  {
    "id": 52,
    "question": "GitHub Actions'da AWS bilan OIDC orqali bog'lanish uchun workflow job'iga qaysi minimal ruxsatnoma (permissions) berilishi shart?",
    "options": [
      "permissions: all (yadro parametrlarida alohida yoqilishi shart)",
      "permissions: admin (faqat mahalliy tarmoq segmentida amal qiladi)",
      "permissions:\n  aws: true (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "permissions:\n  id-token: write\n  contents: read"
    ],
    "answer": 3
  },
  {
    "id": 53,
    "question": "GitHub Actions'da yangi commit push qilinganda ayni o'sha branchdagi ishlab turgan eski bekorchi quvurni avtomatik to'xtatish (cancel) mexanizmi qaysi?",
    "options": [
      "cancel_old_jobs: on (faqat mahalliy tarmoq segmentida amal qiladi)",
      "auto_cancel: true (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "stop_previous: true (faqat mahalliy tarmoq segmentida amal qiladi)",
      "concurrency:\n  group: ${{ github.ref }}\n  cancel-in-progress: true"
    ],
    "answer": 3
  },
  {
    "id": 54,
    "question": "GitHub Actions'da testlar uchun vaqtinchalik ma'lumotlar bazasini (masalan Postgres yoki Redis) yonma-yon ishga tushirish qaysi bo'lim orqali qilinadi?",
    "options": [
      "sidecars:\n  postgres: true (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "databases:\n  postgres: 15 (faqat maxsus dasturiy ta'minot talab etiladi)",
      "services:\n  postgres:\n    image: postgres:15",
      "containers:\n  postgres: latest"
    ],
    "answer": 2
  },
  {
    "id": 55,
    "question": "GitHub Actions'da bitta qadamdan (step) olingan qiymatni keyingi qadamlar foydalanishi uchun chiqarish (step output) zamonaviy sintaksisi qaysi?",
    "options": [
      "echo \"my_var=qiymat\" >> \"$GITHUB_OUTPUT\"",
      "echo \"::set-output name=my_var::qiymat\" (eskirgan deb topilgan)",
      "export my_var=qiymat (faqat maxsus dasturiy ta'minot talab etiladi)",
      "echo $my_var >> env (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 56,
    "question": "GitHub Actions workflow faylida ma'lum bir job qancha vaqtdan oshib ketsa avtomatik to'xtatilishini (timeout) belgilash parametri qaysi?",
    "options": [
      "max-time: 30m",
      "timeout-minutes: 30",
      "deadline: 30 (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "job-timeout: 30"
    ],
    "answer": 1
  },
  {
    "id": 57,
    "question": "GitHub Actions'da bir nechta bosqichlarni birlashtirib qayta ishlatiluvchi o'z harakatingizni (custom action) yaratishning eng sodda turi qaysi?",
    "options": [
      "Docker Action (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Shell Action (faqat maxsus dasturiy ta'minot talab etiladi)",
      "JavaScript Action (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Composite Action (action.yml fayli bilan)"
    ],
    "answer": 3
  },
  {
    "id": 58,
    "question": "GitHub Actions'da butun boshli workflow'ni boshqa omborlardan yoki loyihalardan parametrlar bilan chaqirish imkoniyati nima deb ataladi?",
    "options": [
      "Nested Workflows (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Inherited Jobs (protokol spetsifikatsiyasiga muvofiq emas)",
      "Shared Pipelines (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Reusable Workflows (workflow_call triggeri orqali)"
    ],
    "answer": 3
  },
  {
    "id": 59,
    "question": "GitHub Actions'da 'if: always()' sharti qachon qo'llaniladi?",
    "options": [
      "Oldingi qadamlar xato bilan tugagan bo'lsa ham ushbu qadam (masalan tozalash yoki hisobot yuklash) baribir bajarilishi uchun",
      "Faqat muvaffaqiyatli bo'lganda (yadro parametrlarida alohida yoqilishi shart)",
      "Har doim yangi server ochish uchun (protokol spetsifikatsiyasiga muvofiq emas)",
      "Faqat dam olish kunlari (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 60,
    "question": "GitHub Actions'da 'if: failure()' sharti nimani bildiradi?",
    "options": [
      "Har qanday holatda (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Faqat xatolik bo'lmaganda (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Server to'xtaganda (yadro parametrlarida alohida yoqilishi shart)",
      "Faqat oldingi qadamlardan birortasi muvaffaqiyatsiz (xatolik bilan) tugagan taqdirdagina ushbu qadamni bajarish"
    ],
    "answer": 3
  },
  {
    "id": 61,
    "question": "GitLab CI da murakkab quvurlarni bir nechta fayllarga bo'lib, ularni asosiy konfiguratsiyaga ulash kalit so'zi qaysi?",
    "options": [
      "import: (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "source: (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "require: (protokol spetsifikatsiyasiga muvofiq emas)",
      "include: (local, project, remote yoki template)"
    ],
    "answer": 3
  },
  {
    "id": 62,
    "question": "GitLab CI da bir xil konfiguratsiyani takrorlamaslik (DRY) uchun andoza job'lardan meros olish qaysi kalit so'z orqali qilinadi?",
    "options": [
      "copy_from: (yadro parametrlarida alohida yoqilishi shart)",
      "implements: (protokol spetsifikatsiyasiga muvofiq emas)",
      "inherit: (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "extends: .mening_andozam (yoki YAML anchor '<<: *baza')"
    ],
    "answer": 3
  },
  {
    "id": 63,
    "question": "GitLab CI da bir job boshqa bosqichdagi barcha joblar tugashini kutmasdan, faqat o'ziga kerakli job tugashi bilanoq darhol boshlanishi uchun (DAG quvuri) nima yoziladi?",
    "options": [
      "wait_for: [ \"job\" ]",
      "after_job: [ \"job\" ] (faqat maxsus dasturiy ta'minot talab etiladi)",
      "depends_on: [ \"job\" ]",
      "needs: [ \"aniq_job_nomi\" ]"
    ],
    "answer": 3
  },
  {
    "id": 64,
    "question": "GitLab CI da quvur ichidagi job xato bersa, uni avtomatik 2 marta qayta urinish (retry) sozlamasi qaysi?",
    "options": [
      "retry: 2 (yoki retry: { max: 2, when: runner_system_failure })",
      "re-run: 2 (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "attempts: 2 (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "try_again: 2 (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 65,
    "question": "GitLab CI da quvur ish vaqtida dinamik ravishda yangi quvur faylini generatsiya qilib uni pastki quvur sifatida yurgizish texnologiyasi qaysi?",
    "options": [
      "Dynamic Runners (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Static Sub-Pipelines (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Dynamic Child Pipelines (trigger: include: artifact: ...)",
      "Recursive Jobs (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 2
  },
  {
    "id": 66,
    "question": "Jenkins Declarative Pipeline'da barcha bosqichlar tugagandan so'ng xabar jo'natish yoki tozalash qaysi maxsus blokda yoziladi?",
    "options": [
      "post { always { ... } success { ... } failure { ... } }",
      "after { ... } (faqat maxsus dasturiy ta'minot talab etiladi)",
      "finally { ... } (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "cleanup { ... } (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 67,
    "question": "Jenkinsfile'da ma'lum bir stage faqat ma'lum bir shart bajarilgandagina (masalan faqat 'main' branchda) ishlashi uchun qaysi blok ishlatiladi?",
    "options": [
      "if { branch 'main' } (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "only { branch 'main' }",
      "when { branch 'main' }",
      "condition { branch 'main' }"
    ],
    "answer": 2
  },
  {
    "id": 68,
    "question": "Jenkins'da barcha loyihalar bo'ylab qayta ishlatiluvchi umumiy Groovy funksiyalari to'plami nima deb ataladi?",
    "options": [
      "Jenkins Shared Libraries",
      "Jenkins Modules",
      "Jenkins Packages (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Jenkins Plugins"
    ],
    "answer": 0
  },
  {
    "id": 69,
    "question": "Jenkins'da Git omboridagi barcha mavjud branchlar va Pull Requestlarni avtomatik aniqlab har biri uchun alohida quvur yaratuvchi loyiha turi qaysi?",
    "options": [
      "Folder Project (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Multibranch Pipeline",
      "Matrix Project",
      "Freestyle Project"
    ],
    "answer": 1
  },
  {
    "id": 70,
    "question": "Kubernetes klasterida mahalliy (native) ishlovchi, har bir qadami alohida konteynerda bajariluvchi bulutli CI/CD freymvorki qaysi?",
    "options": [
      "Tekton Pipelines",
      "Spinnaker",
      "Drone CI",
      "Jenkins X (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 71,
    "question": "Tekton arxitekturasida bitta mustaqil ish bajaruvchi birlik va uning yurgizilishi nima deb ataladi?",
    "options": [
      "Step va StepRun",
      "Task va TaskRun",
      "Action va ActionRun (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Job va JobRun"
    ],
    "answer": 1
  },
  {
    "id": 72,
    "question": "Kubernetes'da ilg'or Canary va Blue-Green deploymentlarni amalga oshiruvchi maxsus CRD kontrolleri qaysi?",
    "options": [
      "Argo Rollouts",
      "Helm Controller (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Kubernetes Deployment",
      "Argo Events"
    ],
    "answer": 0
  },
  {
    "id": 73,
    "question": "Argo Rollouts'da Canary chiqarish paytida Prometheus metrikalari (masalan xatolar 1% dan oshsa avtomatik orqaga qaytarish) qaysi resurs orqali tekshiriladi?",
    "options": [
      "AlertRule",
      "MetricChecker (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "AnalysisTemplate",
      "PrometheusWatcher"
    ],
    "answer": 2
  },
  {
    "id": 74,
    "question": "Kubernetes uchun avtomatlashtirilgan progressiv yetkazib berish (Progressive Delivery) operatori qaysi (Flagger)?",
    "options": [
      "IstioCore (faqat mahalliy tarmoq segmentida amal qiladi)",
      "ArgoCD (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Rancher (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Flagger (Flux oilasiga kiradi)"
    ],
    "answer": 3
  },
  {
    "id": 75,
    "question": "Conventional Commits standarti bo'yicha 'feat: yangi login' commit'i qilinganda Semantic Versioning bo'yicha qaysi versiya raqami oshadi?",
    "options": [
      "Hech qaysi o'zgarmaydi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "MAJOR versiya oshadi (protokol spetsifikatsiyasiga muvofiq emas)",
      "MINOR versiya oshadi (masalan 1.2.0 -> 1.3.0)",
      "PATCH versiya oshadi (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 76,
    "question": "Conventional Commits bo'yicha 'fix: xatolik tuzatildi' commit'i qilinganda qaysi versiya raqami oshadi?",
    "options": [
      "PATCH versiya oshadi (masalan 1.2.0 -> 1.2.1)",
      "BUILD raqami oshadi (yadro parametrlarida alohida yoqilishi shart)",
      "MINOR versiya oshadi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "MAJOR versiya oshadi (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 0
  },
  {
    "id": 77,
    "question": "Conventional Commits'da 'BREAKING CHANGE:' yoki commit turidan keyin '!' qo'yilsa (masalan feat!:) qaysi versiya oshadi?",
    "options": [
      "MAJOR versiya oshadi (masalan 1.2.1 -> 2.0.0)",
      "PATCH versiya oshadi (protokol spetsifikatsiyasiga muvofiq emas)",
      "Barcha versiyalar nollanadi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "MINOR versiya oshadi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 78,
    "question": "Commit xabarlari asosida avtomatik ravishda yangi versiya raqamini hisoblab, CHANGELOG.md faylini yangilovchi va Git Tag qo'yuvchi vosita qaysi?",
    "options": [
      "AutoTag (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "GitVersion (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "semantic-release (yoki Google Release Please)",
      "ChangelogGenerator (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 79,
    "question": "Katta monorepo (yagona ombor) loyihalarida faqat o'zgargan paketlarni aniqlab, faqat o'shalarni build va test qiluvchi zamonaviy vositalar qaysilar?",
    "options": [
      "Webpack va Vite (protokol spetsifikatsiyasiga muvofiq emas)",
      "Docker Compose",
      "Nx, Turborepo va Bazel",
      "Jenkins Core"
    ],
    "answer": 2
  },
  {
    "id": 80,
    "question": "GitHub Actions'da faqat ma'lum bir papkadagi fayllar o'zgargandagina workflow ishlashi uchun qaysi filtr sozlanadi?",
    "options": [
      "only_path: 'backend/**' (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "watch_folder: 'backend/' (protokol spetsifikatsiyasiga muvofiq emas)",
      "filter: 'backend/**' (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "on:\n  push:\n    paths:\n      - 'backend/**'"
    ],
    "answer": 3
  },
  {
    "id": 81,
    "question": "Dasturiy ta'minot ta'minot zanjiri xavfsizligini (Supply-chain security) baholovchi xalqaro model nima deb ataladi?",
    "options": [
      "ISO 9001 (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "SOC 2 Type II (yadro parametrlarida alohida yoqilishi shart)",
      "SLSA (Supply-chain Levels for Software Artifacts)",
      "OWASP Top 10 (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 82,
    "question": "Dasturchilar tomonidan yozilgan kodni avtomatik ravishda xatoliklardan tozalash va bir xil formatga keltirish vositasi nima deb ataladi?",
    "options": [
      "Debugger (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Linter va Formatter (masalan ESLint, Prettier, Black, Ruff)",
      "Compiler (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Profiler (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 83,
    "question": "CI/CD da 'Flaky Tests' (beqaror / aldamchi testlar) deb nimaga aytiladi?",
    "options": [
      "Kodda hech qanday o'zgarish bo'lmasa ham, goh o'tib, goh kutilmaganda yiqiladigan (masalan tarmoq kechikishi yoki poyga holati tufayli) ishonchsiz testlar",
      "Parolni so'rovchi testlar (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Faqat xato yozilgan testlar (protokol spetsifikatsiyasiga muvofiq emas)",
      "Juda sekin ishlaydigan testlar (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 0
  },
  {
    "id": 84,
    "question": "Flaky testlarning CI/CD tizimiga eng katta salbiy ta'siri nima?",
    "options": [
      "Kodni o'chirib tashlaydi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Server xotirasini to'ldirib qo'yadi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Dasturchilarning test natijalariga ishonchini yo'qotadi, quvurlarni qayta-qayta ishga tushirishga va vaqt behuda ketishiga olib keladi",
      "Hech qanday zarari yo'q (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 2
  },
  {
    "id": 85,
    "question": "ChatOps tushunchasi nimani anglatadi?",
    "options": [
      "Jamoaviy chatlar (Slack, MS Teams, Telegram) orqali bot buyruqlari yordamida deploylarni boshqarish va CI/CD hodisalarini kuzatish",
      "Xodimlarni nazorat qilish tizimi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Faqat chat ilovalari yaratish (protokol spetsifikatsiyasiga muvofiq emas)",
      "Dasturchilar o'rtasida ovozli muloqot (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 0
  },
  {
    "id": 86,
    "question": "ChatOps uchun qulay ochiq kodli bot freymvorklari qaysilar?",
    "options": [
      "Prometheus",
      "Nginx (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Hubot va Errbot",
      "Jenkins"
    ],
    "answer": 2
  },
  {
    "id": 87,
    "question": "GitHub da 'Environments' bo'limida ishlab chiqarish (production) muhitiga deploydan oldin mas'ul shaxslar tasdig'ini talab qilish nima deb ataladi?",
    "options": [
      "Branch Lock (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Deploy Ban (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Manual Override (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Required Reviewers (muhitni himoyalash qoidasi)"
    ],
    "answer": 3
  },
  {
    "id": 88,
    "question": "GitHub Actions'da o'z shaxsiy serveringizni yoki virtual mashinangizni ishchi agent sifatida ulash nima deb ataladi?",
    "options": [
      "Custom Node",
      "Local Executor",
      "Private Agent (protokol spetsifikatsiyasiga muvofiq emas)",
      "Self-Hosted Runner"
    ],
    "answer": 3
  },
  {
    "id": 89,
    "question": "Self-Hosted Runner larning ommaviy (public) repozitoriyalarda ishlatilishi nega xavfli hisoblanadi?",
    "options": [
      "Faqat litsenziyasi cheklangan (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Har qanday foydalanuvchi yuborgan Pull Request orqali serveringiz ichida zararli buyruqlarni ishga tushirib, ichki tarmoqqa kirib olishi mumkin",
      "Server internetini sekinlashtiradi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Hech qanday xavfi yo'q (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 90,
    "question": "CI/CD da 'Immutable Infrastructure' (o'zgarmas infratuzilma) tamoyili nimani anglatadi?",
    "options": [
      "Serverlarni o'chirib bo'lmaslik (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Infratuzilmani hech qachon yangilamaslik (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Faqat bitta serverda ishlash (protokol spetsifikatsiyasiga muvofiq emas)",
      "Ishlayotgan serverlarga kirib qo'lda o'zgarishlar kiritilmaydi; har bir yangi relizda yangi server/imij yaratilib eskisining o'rniga qo'yiladi"
    ],
    "answer": 3
  },
  {
    "id": 91,
    "question": "Infratuzilma o'zgarmasligiga qarama-qarshi bo'lgan, vaqt o'tishi bilan serverlarning har biri turlicha bo'lib ketishi muammosi nima deb ataladi?",
    "options": [
      "Memory Leak (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Server Aging (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Configuration Drift (yoki Snowflake Servers)",
      "Kernel Fault (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 2
  },
  {
    "id": 92,
    "question": "Docker konteyner imijlarini CI quvurida qurishda 'multi-stage' build vaqtini sezilarli qisqartirish uchun qaysi kesh mexanizmi ishlatiladi?",
    "options": [
      "--ram-cache (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "--cache-from va --cache-to (registry keshidan foydalanish)",
      "--save-stage (yadro parametrlarida alohida yoqilishi shart)",
      "--quick-build (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 93,
    "question": "ArgoCD da 'Auto-Sync' rejimi yoqilgan bo'lsa nima yuz beradi?",
    "options": [
      "Testlar bekor qilinadi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Git omboriga yangi o'zgarish commit qilinishi bilanoq ArgoCD klaster holatini avtomatik yangilaydi (inson aralashuvisiz)",
      "Git ombori avtomatik o'chadi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Klaster qayta yuklanadi (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 94,
    "question": "ArgoCD da 'Self-Heal' (o'zini tiklash) sozlamasi nima qiladi?",
    "options": [
      "Klaster xatolarini Google dan qidiradi (yadro parametrlarida alohida yoqilishi shart)",
      "Agar kimdir klasterdagi resursni qo'lda o'zgartirsa yoki o'chirsa, ArgoCD darhol uni Git'dagi asl holatiga qaytarib qo'yadi",
      "CPU haroratini tushiradi (yadro parametrlarida alohida yoqilishi shart)",
      "Buzilgan podlarni o'chiradi (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 1
  },
  {
    "id": 95,
    "question": "ArgoCD da 'Prune' optsiyasi nima uchun xizmat qiladi?",
    "options": [
      "Loglarni o'chirish (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Klaster sertifikatlarini yangilash (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Keshni tozalash (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Git omboridan o'chirib tashlangan Kubernetes resurslarini klasterdan ham avtomatik ravishda o'chirib tozalash"
    ],
    "answer": 3
  },
  {
    "id": 96,
    "question": "Spinnaker platformasi nima maqsadda qo'llaniladi?",
    "options": [
      "Test yozish freymvorki (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Kodni tahlil qilish vositasi (protokol spetsifikatsiyasiga muvofiq emas)",
      "Ma'lumotlar bazasi drayveri (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Netflix tomonidan yaratilgan ko'p bulutli (multi-cloud) ilg'or Continuous Delivery platformasi"
    ],
    "answer": 3
  },
  {
    "id": 97,
    "question": "GitLab CI da ma'lum bir jobni faqat qo'lda tugma bosilgandagina ishga tushirish (manual deployment) sozlamasi qaysi?",
    "options": [
      "when: manual",
      "action: wait_for_user",
      "trigger: hand (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "mode: human_click"
    ],
    "answer": 0
  },
  {
    "id": 98,
    "question": "GitLab CI da quvur bajarilishining umumiy maksimal vaqt chegarasi qaysi parametr orqali cheklanadi?",
    "options": [
      "deadline: 90 (faqat mahalliy tarmoq segmentida amal qiladi)",
      "max_execution: 90m",
      "duration: 1.5h",
      "timeout: 1h 30m"
    ],
    "answer": 3
  },
  {
    "id": 99,
    "question": "Jenkins Blue Ocean nima?",
    "options": [
      "Tarmoq protokoli (yadro parametrlarida alohida yoqilishi shart)",
      "Ma'lumotlar bazasi (protokol spetsifikatsiyasiga muvofiq emas)",
      "Yangi xavfsizlik plagini (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Jenkins uchun zamonaviy, chiroyli va qulay vizual foydalanuvchi interfeysi (UI)"
    ],
    "answer": 3
  },
  {
    "id": 100,
    "question": "Jenkins'da parollar va SSH kalitlarni Jenkinsfile ichida xavfsiz ochish va o'zgaruvchilarga bog'lash uchun qaysi plagin qo'llaniladi?",
    "options": [
      "Credentials Binding Plugin (withCredentials([usernamePassword(...)]))",
      "Secret Manager Plugin (yadro parametrlarida alohida yoqilishi shart)",
      "Auth Linker (protokol spetsifikatsiyasiga muvofiq emas)",
      "Password Exposer (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 101,
    "question": "Jenkinsfile'da ma'lum bir bosqichni (stage) bir vaqtning o'zida bir nechta parallel yo'nalishlarda bajarish bloki qaysi?",
    "options": [
      "parallel { stage('Unit') { ... } stage('Integration') { ... } }",
      "threads { ... } (yadro parametrlarida alohida yoqilishi shart)",
      "concurrent { ... } (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "async { ... } (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 0
  },
  {
    "id": 102,
    "question": "GitHub Actions'da 'continue-on-error: true' qo'yilgan qadam xato bersa nima bo'ladi?",
    "options": [
      "Quvur qaytadan boshlanadi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Ushbu qadam qizil (xato) deb belgilanadi, lekin butun job to'xtamaydi va keyingi qadamlar ishlashda davom etadi",
      "Xato butunlay yashiriladi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Job zudlik bilan to'xtaydi (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 103,
    "question": "GitHub Actions'da bitta job faqat boshqa 2 ta job muvaffaqiyatli tugagandan so'ng ishlashi kerak bo'lsa qanday yoziladi?",
    "options": [
      "needs: [ build, test ]",
      "after: [ build, test ] (faqat mahalliy tarmoq segmentida amal qiladi)",
      "depends: [ build, test ]",
      "require: [ build, test ]"
    ],
    "answer": 0
  },
  {
    "id": 104,
    "question": "CI/CD tizimlarida 'Artifact Poisoning' (artefaktni zaharlash) hujumi qanday xavf tug'diradi?",
    "options": [
      "Git commit xabarini o'zgartiradi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Tajovuzkor qurish quvuriga suqilib kirib, ishlab chiqarishga boradigan binar faylga zararli kod joylashtirishi (Supply-Chain Attack)",
      "Server xotirasini o'chiradi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Faqat sayt dizaynini buzadi (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 1
  },
  {
    "id": 105,
    "question": "SolarWinds va Codecov kabi mashhur kiberhujumlar qaysi turdagi zaiflikka yorqin misol bo'ladi?",
    "options": [
      "Fizik serverni o'g'irlash (protokol spetsifikatsiyasiga muvofiq emas)",
      "CI/CD va ta'minot zanjiri (Software Supply Chain) hujumlari",
      "Oddiy SQL Injection (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Faqat Wi-Fi orqali hujum (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 106,
    "question": "Buildkite vositasining boshqa CI platformalaridan asosiy arxitekturaviy farqi nimada?",
    "options": [
      "Faqat mobil ilovalar uchun ishlaydi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Gibrid model: boshqaruv paneli bulutda saqlanadi, quvurlar esa to'liq foydalanuvchining o'z serverlaridagi agentlarda bajariladi",
      "Web interfeysi yo'q (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Faqat pullik (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 107,
    "question": "Drone CI platformasining o'ziga xos xususiyati nimada?",
    "options": [
      "Hech qanday server talab qilmaydi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Faqat Java tilida yozilgan (yadro parametrlarida alohida yoqilishi shart)",
      "To'liq konteynerlarga asoslangan, juda yengil va har bir quvur qadami alohida Docker konteynerida bajariladi",
      "Faqat Windows da ishlaydi (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 2
  },
  {
    "id": 108,
    "question": "CircleCI da takrorlanuvchi konfiguratsiya bloklarini parametrlar bilan modulli qilish mexanizmi nima deb ataladi?",
    "options": [
      "Plugins",
      "Orbs (CircleCI Orbs)",
      "Extensions",
      "Packs (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 109,
    "question": "CI/CD tizimlarida 'Fail-Fast' tamoyili nimani anglatadi?",
    "options": [
      "Xatolik yuz berishi bilanoq butun jarayonni zudlik bilan to'xtatib, keraksiz vaqt va resurslar sarflanishining oldini olish",
      "Barcha testlarni tezda o'tkazib yuborish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Faqat oxirida xabardor qilish (protokol spetsifikatsiyasiga muvofiq emas)",
      "Xatoliklarni e'tiborsiz qoldirish (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 110,
    "question": "CI/CD da 'Post-Mortem' (hodisadan keyingi tahlil) hujjati nima maqsadda yoziladi?",
    "options": [
      "Zarar summasini hisoblash uchun (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Xodimlarni jazolash uchun (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Ishlab chiqarishda yuz bergan nosozlik sabablarini aybdorlarni qidirmasdan (blameless) tahlil qilish va kelajakda takrorlanmasligi uchun choralar belgilash",
      "Mijozlardan uzr so'rash xati (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 111,
    "question": "CI/CD quvurida ma'lumotlar bazasi paroli yoki xavfsizlik kalitlarini kod ichida saqlamaslik uchun qaysi tashqi xizmatlar bilan integratsiya qilinadi?",
    "options": [
      "Redis Cache (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Git LFS (faqat maxsus dasturiy ta'minot talab etiladi)",
      "HashiCorp Vault, AWS Secrets Manager yoki Azure Key Vault",
      "Nginx Proxy (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 2
  },
  {
    "id": 112,
    "question": "Kubernetes klasterida yangi Docker imij paydo bo'lganini avtomatik aniqlab Git omboridagi versiyani yangilab beruvchi vosita qaysi?",
    "options": [
      "AutoTagBot (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "ArgoCD Image Updater (yoki Flux Image Automation)",
      "Docker Watcher (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "KubeUpdate (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 1
  },
  {
    "id": 113,
    "question": "GitHub Actions'da 'workflow_run' triggeri qachon ishga tushadi?",
    "options": [
      "Faqat fayl o'zgarganda (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Boshqa bir workflow to'liq bajarilib yakunlangandan so'ng (masalan CI tugagach CD ni boshlash uchun)",
      "Har bir commit da (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Har soatda (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 114,
    "question": "GitHub Actions'da repozitoriy tashqarisidagi uchinchi tomon tizimidan (masalan webhook orqali) workflow'ni chaqirish triggeri qaysi?",
    "options": [
      "remote_event:",
      "webhook_trigger: (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "external_call:",
      "repository_dispatch:"
    ],
    "answer": 3
  },
  {
    "id": 115,
    "question": "GitHub Actions'da ifoda (expression) ichida matnlarni solishtirish yoki funksiyalarni chaqirish qaysi qavslar ichida yoziladi?",
    "options": [
      "${{ ... }}",
      "[[ ... ]] (faqat maxsus dasturiy ta'minot talab etiladi)",
      "(( ... ))",
      "{{ ... }}"
    ],
    "answer": 0
  },
  {
    "id": 116,
    "question": "GitHub Actions'da matnning ma'lum bir qism bilan boshlanishini tekshiruvchi o'rnatilgan funksiya qaysi?",
    "options": [
      "hasPrefix() (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "isStart() (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "beginsWith() (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "startsWith(qidiruv, prefiks)"
    ],
    "answer": 3
  },
  {
    "id": 117,
    "question": "GitHub Actions'da massiv yoki matn ichida element borligini tekshiruvchi funksiya qaysi?",
    "options": [
      "has() (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "in() (yadro parametrlarida alohida yoqilishi shart)",
      "includes() (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "contains(qidiruv, element)"
    ],
    "answer": 3
  },
  {
    "id": 118,
    "question": "GitLab CI da o'rnatilgan barcha o'zgaruvchilar orasida joriy commit'ning to'liq SHA heshini saqlovchi o'zgaruvchi qaysi?",
    "options": [
      "$CI_HASH",
      "$COMMIT_ID",
      "$CI_COMMIT_SHA",
      "$GIT_COMMIT (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 119,
    "question": "GitLab CI da quvurni ishga tushirgan foydalanuvchi loginini ko'rsatuvchi o'zgaruvchi qaysi?",
    "options": [
      "$TRIGGER_AUTHOR (protokol spetsifikatsiyasiga muvofiq emas)",
      "$CI_USER",
      "$GITLAB_USER_LOGIN",
      "$RUNNER_USER"
    ],
    "answer": 2
  },
  {
    "id": 120,
    "question": "GitLab CI da joriy job ishlayotgan stage nomini ko'rsatuvchi o'zgaruvchi qaysi?",
    "options": [
      "$CI_STAGE",
      "$CI_JOB_STAGE",
      "$CURRENT_STAGE (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "$STAGE_NAME"
    ],
    "answer": 1
  },
  {
    "id": 121,
    "question": "Jenkins'da barcha ma'lumotlar, quvur konfiguratsiyalari va build tarixi standart Linuxda qaysi katalogda saqlanadi?",
    "options": [
      "/etc/jenkins/ (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "/opt/jenkins/data/ (protokol spetsifikatsiyasiga muvofiq emas)",
      "/var/lib/jenkins/ (yoki JENKINS_HOME)",
      "/usr/share/jenkins/ (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 2
  },
  {
    "id": 122,
    "question": "Jenkins'da xavfsizlik nuqtai nazaridan foydalanuvchilar sessiyasini boshqarish va rollarga asoslangan ruxsat berish (RBAC) plagini qaysi?",
    "options": [
      "Role-based Authorization Strategy (Role Strategy Plugin)",
      "Matrix Security (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Simple Auth (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Jenkins RBAC Core (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 0
  },
  {
    "id": 123,
    "question": "Jenkins boshqaruvchisining xavfsizligini ta'minlash uchun 'Script Security' plagini qanday xavfni to'sadi?",
    "options": [
      "Fayllarni shifrlaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Dasturchilar tomonidan yozilgan Jenkinsfile skriptlari orqali Jenkins serverining operatsion tizimiga ruxsatsiz kirib ketishni (Groovy sandbox)",
      "Tarmoq hujumlarini to'sadi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Faqat parollarni tekshiradi (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 1
  },
  {
    "id": 124,
    "question": "CI/CD da 'Canary Analysis' jarayonida foydalaniladigan eng muhim uchta asosiy metrika qaysilar?",
    "options": [
      "Faqat commitlar soni (yadro parametrlarida alohida yoqilishi shart)",
      "Faqat saytga tashrif buyuruvchilar soni (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Xatoliklar foizi (Error rate), Kechikish vaqti (Latency) va Tizim resurslari (CPU/Xotira sarfi)",
      "Faqat dasturchilar soni (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 125,
    "question": "Progressive Delivery'da trafikni konteynerlar o'rtasida foizlarda bo'lib berish uchun odatda qaysi Service Mesh yoki Ingress ishlatiladi?",
    "options": [
      "Faqat IPTables (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Istio, Linkerd yoki Nginx Ingress Controller",
      "Faqat Linux bonding (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Faqat DNS round-robin (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 126,
    "question": "CI/CD quvurlarida avtomatlashtirilgan yuklama testlarini (Load / Stress testing) o'tkazish uchun eng mashhur zamonaviy vositalar qaysilar?",
    "options": [
      "k6 (Grafana k6), Locust va Apache JMeter",
      "Curl (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Postman (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "SonarQube (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 0
  },
  {
    "id": 127,
    "question": "Grafana k6 vositasida yuklama testlari qaysi dasturlash tilida yoziladi?",
    "options": [
      "Go",
      "JavaScript (ES6)",
      "Python (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Java"
    ],
    "answer": 1
  },
  {
    "id": 128,
    "question": "Locust vositasida yuklama testlari qaysi tilda yoziladi?",
    "options": [
      "C++",
      "Ruby (protokol spetsifikatsiyasiga muvofiq emas)",
      "JavaScript",
      "Python"
    ],
    "answer": 3
  },
  {
    "id": 129,
    "question": "CI/CD quvurida API hujjatlarini (Swagger / OpenAPI) avtomatik tekshiruvdan o'tkazuvchi linter vositasi qaysi?",
    "options": [
      "Spectral (Stoplight Spectral)",
      "SwaggerLint (faqat maxsus dasturiy ta'minot talab etiladi)",
      "APICheck (protokol spetsifikatsiyasiga muvofiq emas)",
      "OpenAPILint (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 130,
    "question": "CI/CD da 'Zero-Downtime Deployment' (uzilishsiz yangilash) bo'lishi uchun dastur kodi darajasida qanday talab qo'yiladi?",
    "options": [
      "Faqat statik HTML bo'lishi kerak (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Ma'lumotlar bazasi butunlay o'chirilishi kerak (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Ilova faqat bitta serverda ishlashi kerak (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Ilovaning yangi versiyasi eski ma'lumotlar bazasi sxemasi bilan, eski versiyasi esa yangi sxema bilan orqaga mos (backward-compatible) ishlashi shart"
    ],
    "answer": 3
  },
  {
    "id": 131,
    "question": "Kubernetes'da yangi pod ishga tushganda unga trafik darhol yuborilmasdan, u so'rovlarni qabul qilishga tayyor bo'lgungacha kutish probasi qaysi?",
    "options": [
      "Readiness Probe",
      "Liveness Probe",
      "Health Probe (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Startup Probe"
    ],
    "answer": 0
  },
  {
    "id": 132,
    "question": "Konteyner to'xtatilayotganda kutilmaganda so'rovlar uzilib qolmasligi uchun Kubernetes'da qaysi 'lifecycle hook' orqali bir necha soniya tanaffus qilinadi?",
    "options": [
      "graceStop hook (yadro parametrlarida alohida yoqilishi shart)",
      "preStop hook (masalan: exec: command: ['sleep', '15'])",
      "postStop hook (protokol spetsifikatsiyasiga muvofiq emas)",
      "preStart hook (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 133,
    "question": "CI quvurida Docker imij qurishda 'docker buildx' ning '--output type=image,push=true' parametrlari nima qiladi?",
    "options": [
      "Imijni mahalliy saqlash joyiga yuklamasdan to'g'ridan-to'g'ri masofaviy reestrga qurib yuboradi",
      "Buildni bekor qiladi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Imijni o'chirib yuboradi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Faqat loglarni ko'rsatadi (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 0
  },
  {
    "id": 134,
    "question": "GitLab CI da 'parallel: matrix' xususiyati nima vazifani bajaradi?",
    "options": [
      "Fayllarni shifrlash (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Runnerlarni o'chirish (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Quvurni to'xtatib turish (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Bitta jobni bir nechta o'zgaruvchilar kombinatsiyasi bo'yicha ko'paytirib, bir vaqtda parallel yurgizish"
    ],
    "answer": 3
  },
  {
    "id": 135,
    "question": "GitHub Actions'da 'jobs.<job_id>.outputs' nima uchun kerak?",
    "options": [
      "Bitta job ichidagi hisoblangan natijani boshqa keyingi job'larga o'zgaruvchi sifatida uzatish",
      "Xatoliklarni yashirish (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Parollarni eksport qilish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Faqat log fayl yaratish (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 136,
    "question": "GitHub Actions'da boshqa repozitoriyalardagi workflow'larni chaqirishda versiya barqarorligini ta'minlashning eng xavfsiz usuli qaysi?",
    "options": [
      "Action'ni teg (masalan @v4) bilan emas, balki uning to'liq qaytarilmas commit SHA heshi (masalan @a1b2c3d...) bilan chaqirish",
      "Faqat mahalliy skriptlardan foydalanish (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Doimo @latest ishlatish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Action nomini ko'rsatmaslik (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 137,
    "question": "Jenkins'da 'stash' va 'unstash' qadamlarining vazifasi nima?",
    "options": [
      "Git stash buyrug'ini bajarish (protokol spetsifikatsiyasiga muvofiq emas)",
      "Ma'lumotlar bazasini saqlash (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Bitta quvur ichida turli agentlar yoki tugunlar o'rtasida fayllarni vaqtinchalik saqlash va boshqa agentga uzatish",
      "Loglarni arxivlash (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 138,
    "question": "CI/CD da 'Trunk-Based Development' yondashuvining asosiy sharti nima?",
    "options": [
      "Faqat bitta kompyuterda ishlash (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Kodni faqat har yili birlashtirish (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Hech qachon test yozmaslik (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Dasturchilar o'z branchlarini uzoq muddat ushlamasdan, har kuni yoki bir necha soatda asosiy 'trunk' (main) branchga merge qilib turishi"
    ],
    "answer": 3
  },
  {
    "id": 139,
    "question": "GitHub Actions'da barcha bajarilgan amallar va joblar natijasi haqida chiroyli Markdown formatidagi xulosani chiqarish fayli qaysi?",
    "options": [
      "$GITHUB_STEP_SUMMARY fayli",
      "$GITHUB_OUTPUT",
      "$GITHUB_REPORT (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "$GITHUB_ENV"
    ],
    "answer": 0
  },
  {
    "id": 140,
    "question": "GitHub Actions'da muhit o'zgaruvchisini butun workflow davomida keyingi barcha qadamlar uchun saqlab qolish sintaksisi qaysi?",
    "options": [
      "echo \"::set-env name=...\" (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "echo \"OZGARUVCHI=qiymat\" >> \"$GITHUB_ENV\"",
      "export OZGARUVCHI=qiymat (faqat mahalliy tarmoq segmentida amal qiladi)",
      "setenv OZGARUVCHI qiymat (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 1
  }
];
window.cicdQuestions = window.DEVOPS_QUESTIONS['cicd'];
