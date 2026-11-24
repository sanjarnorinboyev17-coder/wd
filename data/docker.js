// DevOps Test Platformasi - DOCKER bo'limi (140 ta savol)
window.DEVOPS_QUESTIONS = window.DEVOPS_QUESTIONS || {};
window.DEVOPS_QUESTIONS['docker'] = [
  {
    "id": 1,
    "question": "Docker arxitekturasida OCI (Open Container Initiative) standartidagi past darajadagi konteynerlarni bevosita yurgizuvchi yadro dvigateli qaysi?",
    "options": [
      "dockerd (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "docker-shim",
      "containerd",
      "runc"
    ],
    "answer": 3
  },
  {
    "id": 2,
    "question": "Dockerfile'da 'ENTRYPOINT' va 'CMD' ko'rsatmalari o'rtasidagi asosiy farq nima?",
    "options": [
      "ENTRYPOINT konteynerning asosiy bajariluvchi dasturini belgilaydi, CMD esa unga standart argumentlarni beradi va 'docker run' da oson o'zgartirilishi mumkin",
      "Ikkalasi aynan bir xil vazifani bajaradi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "ENTRYPOINT faqat bitta marta ishlaydi, CMD har doim (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "CMD faqat fon rejimida ishlaydi, ENTRYPOINT esa oldingi planda (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 0
  },
  {
    "id": 3,
    "question": "Dockerfile'da buyruqni exec form formatida yozish nima uchun tavsiya etiladi (masalan: CMD [\"node\", \"app.js\"])?",
    "options": [
      "Fayl hajmini qisqartiradi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Dastur PID 1 sifatida to'g'ridan-to'g'ri ishga tushadi va Linux signallarini (SIGTERM) bevosita qabul qilib to'g'ri to'xtaydi",
      "Internetga ulanishni talab qilmaydi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Kodni tezroq kompilyatsiya qiladi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 4,
    "question": "Dockerfile'da 'COPY' va 'ADD' ko'rsatmalari o'rtasidagi asosiy farq nima?",
    "options": [
      "ADD xavfsizroq va tavsiya etiladi (yadro parametrlarida alohida yoqilishi shart)",
      "COPY faqat lokal fayllarni nusxalaydi, ADD esa tar arxivlarini avtomatik ochishi va masofaviy URL lardan fayl yuklab olishi mumkin",
      "Ikkalasining hech qanday farqi yo'q (faqat mahalliy tarmoq segmentida amal qiladi)",
      "COPY faqat papkalarni ko'chiradi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 5,
    "question": "Dockerfile'da 'ARG' va 'ENV' direktivalari o'rtasidagi asosiy farq nima?",
    "options": [
      "ENV faqat sonlar bilan ishlaydi, ARG matnlar bilan (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "ARG faqat imijni qurish (build-time) jarayonida mavjud bo'ladi, ENV esa ishlayotgan konteyner ichida (run-time) ham saqlanib qoladi",
      "ARG konteyner ichida doimiy qoladi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "ARG faqat root huquqida ishlaydi (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 1
  },
  {
    "id": 6,
    "question": "Konteyner imijining hajmini keskin kamaytirish va xavfsizligini oshirish uchun qaysi ilg'or Dockerfile yondashuvi qo'llaniladi?",
    "options": [
      "Fayllarni ZIP arxivga aylantirish",
      "Multi-stage build (ko'p bosqichli qurilish)",
      "Docker daemonni qayta yuklash (protokol spetsifikatsiyasiga muvofiq emas)",
      "Faqat 'RUN rm -rf /' buyrug'ini berish"
    ],
    "answer": 1
  },
  {
    "id": 7,
    "question": "Multi-stage build paytida oldingi bosqichdan (masalan 'builder' bosqichidan) faqat tayyor binar faylni ko'chirib olish sintaksisi qaysi?",
    "options": [
      "COPY /builder/app/bin /app/bin (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "IMPORT --from=builder /app/bin",
      "COPY --from=builder /app/bin /app/bin",
      "ADD --stage=builder /app/bin"
    ],
    "answer": 2
  },
  {
    "id": 8,
    "question": "Docker konteyneri uchun eng minimal, xavfsiz va operatsion tizim paketlaridan holi bo'lgan (Google tomonidan yaratilgan) baza imijlarni nima deb ataladi?",
    "options": [
      "Scratch (faqat nol baytli bo'sh) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Alpine imijlar",
      "Distroless imijlar",
      "CentOS Minimal"
    ],
    "answer": 2
  },
  {
    "id": 9,
    "question": "Dockerfile'da butunlay bo'sh (0 baytli) boshlang'ich imijdan foydalanish uchun qaysi maxsus nom yoziladi (odatda Go va Rust binar fayllari uchun)?",
    "options": [
      "FROM empty",
      "FROM null (yadro parametrlarida alohida yoqilishi shart)",
      "FROM zero",
      "FROM scratch"
    ],
    "answer": 3
  },
  {
    "id": 10,
    "question": "Konteyner ichidagi ilovaning sog'lomligini muntazam tekshirib turish uchun Dockerfile'da qaysi ko'rsatma belgilanadi?",
    "options": [
      "HEALTHCHECK --interval=30s --timeout=3s CMD curl -f http://localhost/ || exit 1",
      "CHECK_ALIVE --port 80 (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "MONITOR --every 30s (faqat mahalliy tarmoq segmentida amal qiladi)",
      "PROBE --type=health /status (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 11,
    "question": "Dockerfile'da keshni (layer cache) samarali ishlatish uchun paket menejeri va bog'liqliklar (masalan package.json yoki requirements.txt) qachon nusxalanishi kerak?",
    "options": [
      "Asosiy kod nusxalangandan so'ng eng oxirida (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Faqat konteyner ishga tushganda (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Asosiy dastur kodi nusxalanishidan oldin (chunki kod tez-tez o'zgaradi, kutubxonalar esa kamdan-kam)",
      "Ixtiyoriy vaqtda, farqi yo'q (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 12,
    "question": "Dockerfile'da bir nechta RUN buyruqlarini '&&' orqali birlashtirish va keshni tozalash (masalan: apt-get clean && rm -rf /var/lib/apt/lists/*) nima uchun kerak?",
    "options": [
      "Konteyner IP manzilini qotirish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Oraliq qatlamlar (layers) sonini kamaytirish va vaqtinchalik o'rnatish keshlarini imij qatlamida qolib ketishining oldini olish",
      "Docker daemon tezligini oshirish (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Internet trafigini tejash (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 1
  },
  {
    "id": 13,
    "question": "Konteynerni xavfsizlik nuqtai nazaridan root foydalanuvchi nomidan emas, oddiy xavfsiz foydalanuvchi nomidan ishga tushirish uchun qaysi ko'rsatma beriladi?",
    "options": [
      "USER appuser",
      "SWITCH appuser",
      "NONROOT true (yadro parametrlarida alohida yoqilishi shart)",
      "AUTH appuser"
    ],
    "answer": 0
  },
  {
    "id": 14,
    "question": "Dockerfile'da konteyner ma'lum bir portni tinglashini faqat hujjatlashtirish (metadata) uchun qaysi ko'rsatma yoziladi?",
    "options": [
      "PORT 8080",
      "PUBLISH 8080",
      "EXPOSE 8080",
      "OPEN 8080 (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 2
  },
  {
    "id": 15,
    "question": "Konteyner portini host kompyuterining 80-portiga bog'lab (publish qilib) ishga tushirish bayrog'i qaysi?",
    "options": [
      "docker run --expose 80 imij_nomi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "docker run -p 8080:80 imij_nomi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "docker run -p 80:8080 imij_nomi (host_port:container_port)",
      "docker run -port 80 imij_nomi (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 2
  },
  {
    "id": 16,
    "question": "Konteynerga tasodifiy bo'sh host portini avtomatik biriktirish (EXPOSE qilingan barcha portlar uchun) bayrog'i qaysi?",
    "options": [
      "docker run -p auto (faqat maxsus dasturiy ta'minot talab etiladi)",
      "docker run -P (katta P)",
      "docker run --all-ports",
      "docker run -a"
    ],
    "answer": 1
  },
  {
    "id": 17,
    "question": "Konteyner to'xtaganidan so'ng uning o'zini avtomatik ravishda o'chirib tashlash (diskda chiqindi qolmasligi uchun) bayrog'i qaysi?",
    "options": [
      "docker run -d --temp (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "docker run --cleanup",
      "docker run --rm imij_nomi",
      "docker run --delete"
    ],
    "answer": 2
  },
  {
    "id": 18,
    "question": "Konteynerni terminalga bog'lamasdan, orqa fonda (detached mode) ishga tushirish bayrog'i qaysi?",
    "options": [
      "docker run --daemon imij_nomi (yadro parametrlarida alohida yoqilishi shart)",
      "docker run -f imij_nomi",
      "docker run -d imij_nomi",
      "docker run -b imij_nomi"
    ],
    "answer": 2
  },
  {
    "id": 19,
    "question": "Ishlab turgan konteyner ichida interaktiv bash terminalini ochish buyrug'i qaysi?",
    "options": [
      "docker exec -it konteyner_id /bin/bash",
      "docker enter konteyner_id",
      "docker attach konteyner_id",
      "docker run -it konteyner_id /bin/bash (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 20,
    "question": "Docker'da 'docker attach' va 'docker exec' o'rtasidagi asosiy farq nima?",
    "options": [
      "'attach' konteynerning asosiy ishlayotgan jarayoniga (PID 1) ulanadi, 'exec' esa konteyner ichida mutlaqo yangi mustaqil jarayon ochadi",
      "'attach' konteynerni to'xtatadi (yadro parametrlarida alohida yoqilishi shart)",
      "Hech qanday farqi yo'q (faqat maxsus dasturiy ta'minot talab etiladi)",
      "'exec' faqat fayllarni ko'rish uchun, 'attach' tahrirlash uchun (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 21,
    "question": "Docker konteynerlarining loglarini real vaqt rejimida (jonli oqimda) kuzatish buyrug'i qaysi?",
    "options": [
      "docker monitor konteyner_id",
      "docker logs -f konteyner_id",
      "docker trace konteyner_id (faqat mahalliy tarmoq segmentida amal qiladi)",
      "docker tail -f konteyner_id"
    ],
    "answer": 1
  },
  {
    "id": 22,
    "question": "Konteyner loglarining faqat so'nggi 50 ta qatorini ko'rish parametri qaysi?",
    "options": [
      "docker logs --lines 50 konteyner_id",
      "docker logs --tail 50 konteyner_id",
      "docker logs -n 50 konteyner_id (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "docker logs -l 50 konteyner_id"
    ],
    "answer": 1
  },
  {
    "id": 23,
    "question": "Docker'da ma'lumotlarni doimiy (persistent) saqlash uchun eng xavfsiz va Docker tomonidan to'liq boshqariladigan saqlash mexanizmi qaysi?",
    "options": [
      "Bind Mount (protokol spetsifikatsiyasiga muvofiq emas)",
      "Container Writable Layer (faqat mahalliy tarmoq segmentida amal qiladi)",
      "tmpfs mount (protokol spetsifikatsiyasiga muvofiq emas)",
      "Named Volume (nomlangan hajm)"
    ],
    "answer": 3
  },
  {
    "id": 24,
    "question": "Host kompyuteridagi aniq bir papkani (masalan /home/user/app) konteyner ichidagi papkaga to'g'ridan-to'g'ri ulash nima deb ataladi?",
    "options": [
      "Named Volume",
      "Bind Mount",
      "NFS attach",
      "Virtual Drive (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 25,
    "question": "Docker volume'larini yaratish va ro'yxatini ko'rish buyruqlari qaysi?",
    "options": [
      "docker storage add vol_nomi (yadro parametrlarida alohida yoqilishi shart)",
      "docker volume create vol_nomi va docker volume ls",
      "docker disk create vol_nomi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "docker mount create vol_nomi (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 26,
    "question": "Ishlatilmayotgan (hech qaysi konteynerga ulanmagan) barcha bo'sh volume'larni o'chirish buyrug'i qaysi?",
    "options": [
      "docker volume prune",
      "docker volume clean --all",
      "docker volume rm -a",
      "docker volume purge (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 0
  },
  {
    "id": 27,
    "question": "Docker standart tarmoq drayverlaridan qaysi biri bitta hostdagi konteynerlar o'rtasida izolyatsiyalangan xususiy tarmoq hosil qiladi?",
    "options": [
      "macvlan drayveri",
      "overlay drayveri (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "bridge drayveri",
      "host drayveri"
    ],
    "answer": 2
  },
  {
    "id": 28,
    "question": "Konteyner tarmoq izolyatsiyasini butunlay o'chirib, host kompyuterining barcha tarmoq interfeyslari va portlaridan to'g'ridan-to'g'ri foydalanish drayveri qaysi?",
    "options": [
      "host drayveri (--network host)",
      "none drayveri (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "bridge drayveri",
      "direct drayveri"
    ],
    "answer": 0
  },
  {
    "id": 29,
    "question": "Bir nechta turli jismoniy serverlarda joylashgan Docker konteynerlarini yagona umumiy virtual tarmoqqa birlashtirish drayveri qaysi (Swarm / K8s asosida)?",
    "options": [
      "overlay drayveri",
      "bridge drayveri",
      "local drayveri (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "host drayveri"
    ],
    "answer": 0
  },
  {
    "id": 30,
    "question": "Foydalanuvchi tomonidan yaratilgan maxsus bridge tarmog'ining (User-defined bridge) standart 'default bridge' dan eng katta afzalligi nima?",
    "options": [
      "Internet tezligini 10 barobar oshiradi (yadro parametrlarida alohida yoqilishi shart)",
      "Konteynerlar bir-biri bilan IP manzil orqali emas, avtomatik ravishda konteyner nomlari (DNS name resolution) orqali bog'lana oladi",
      "Konteynerlarni shifrlaydi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Xotira sarfini kamaytiradi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 31,
    "question": "Konteynerning operativ xotirasini (RAM) 512 megabayt bilan cheklash bayrog'i qaysi?",
    "options": [
      "docker run -m 512m imij_nomi",
      "docker run --ram 512m imij_nomi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "docker run -mem 512 imij_nomi",
      "docker run --limit-memory 512 imij_nomi"
    ],
    "answer": 0
  },
  {
    "id": 32,
    "question": "Konteynerning CPU yadrolari sarfini maksimal 1.5 ta yadro bilan cheklash bayrog'i qaysi?",
    "options": [
      "docker run --cpus=\"1.5\" imij_nomi",
      "docker run -c 1.5 imij_nomi",
      "docker run --cores 1.5 imij_nomi",
      "docker run --max-cpu 1.5 imij_nomi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 33,
    "question": "Konteyner ichidagi asosiy jarayon xato bilan to'xtasa yoki kutilmaganda halokatga uchrasa, uni avtomatik qayta ishga tushirish siyosati qaysi?",
    "options": [
      "--restart loop (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "--restart on-failure (yoki --restart always)",
      "--restart repeat (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "--restart auto (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 34,
    "question": "Docker konteyneri qattiq diskida faqat o'qish rejimida ishlashi (xavfsizlik uchun fayl tizimiga yozishni taqiqlash) parametri qaysi?",
    "options": [
      "docker run --ro-disk imij_nomi",
      "docker run --lock-fs imij_nomi",
      "docker run --read-only imij_nomi",
      "docker run --immutable imij_nomi (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 35,
    "question": "Docker konteyneriga Linux yadrosining barcha maxsus huquqlarini (root imkoniyatlarini) xavfli tarzda to'liq berib yuborish bayrog'i qaysi?",
    "options": [
      "--super-root",
      "--privileged",
      "--kernel-admin (faqat mahalliy tarmoq segmentida amal qiladi)",
      "--full-access"
    ],
    "answer": 1
  },
  {
    "id": 36,
    "question": "Xavfsizlik nuqtai nazaridan konteynerdan barcha yadro imtiyozlarini olib tashlash (drop capabilities) qanday qilinadi?",
    "options": [
      "--drop-root",
      "--disable-capabilities (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "--cap-drop=ALL",
      "--no-caps"
    ],
    "answer": 2
  },
  {
    "id": 37,
    "question": "Docker Compose faylining standart zamonaviy nomi qaysi?",
    "options": [
      "compose.config (yadro parametrlarida alohida yoqilishi shart)",
      "container-compose.json (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "docker.compose (protokol spetsifikatsiyasiga muvofiq emas)",
      "compose.yaml (yoki docker-compose.yml)"
    ],
    "answer": 3
  },
  {
    "id": 38,
    "question": "Docker Compose orqali barcha xizmatlarni fonda qurib ishga tushirish buyrug'i qaysi?",
    "options": [
      "docker compose init (faqat mahalliy tarmoq segmentida amal qiladi)",
      "docker compose run --daemon",
      "docker compose start -all",
      "docker compose up -d --build"
    ],
    "answer": 3
  },
  {
    "id": 39,
    "question": "Docker Compose orqali ishga tushirilgan barcha konteynerlar, tarmoqlar va volume'larni to'liq to'xtatib tozalash buyrug'i qaysi?",
    "options": [
      "docker compose stop --purge",
      "docker compose down -v",
      "docker compose rm -f",
      "docker compose kill --all (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 40,
    "question": "Docker Compose'da bitta xizmat boshqa xizmat faqat sog'lom holatga (healthy) kelgandagina ishga tushishi kerakligini belgilash qanday yoziladi?",
    "options": [
      "depends_on:\n  db:\n    condition: service_healthy",
      "after: db.ready (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "require_service: db (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "wait_for: db_alive (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 0
  },
  {
    "id": 41,
    "question": "Docker BuildKit dvigatelini yoqish uchun qaysi muhit o'zgaruvchisi sozlanadi?",
    "options": [
      "export DOCKER_BUILDKIT=1",
      "export DOCKER_V2=on",
      "export DOCKER_TURBO=1 (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "export BUILDKIT_ENABLE=true"
    ],
    "answer": 0
  },
  {
    "id": 42,
    "question": "BuildKit yordamida imij qurish paytida SSH kalitlari yoki parollarni yakuniy imij qatlamlariga tushib qolmasdan xavfsiz uzatish mexanizmi qaysi?",
    "options": [
      "ARG SECRET_KEY (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "RUN --mount=type=secret,id=mysecret ...",
      "COPY --secret=mysecret (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "ENV SECRET_KEY (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 1
  },
  {
    "id": 43,
    "question": "BuildKit yordamida paket o'rnatish keshlarini (masalan /root/.cache/pip) saqlab qolish va keyingi buildlarni tezlashtirish usuli qaysi?",
    "options": [
      "ENV CACHE=true (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "RUN --keep-cache (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "VOLUME /root/.cache (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "RUN --mount=type=cache,target=/root/.cache ..."
    ],
    "answer": 3
  },
  {
    "id": 44,
    "question": "Turli xil protsessor arxitekturalari (x86_64 va ARM64) uchun bitta umumiy ko'p arxitekturaviy imij qurish vositasi qaysi?",
    "options": [
      "docker compile --cross-platform (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "docker build --all-arch (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "docker multi-arch build (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "docker buildx build --platform linux/amd64,linux/arm64 ..."
    ],
    "answer": 3
  },
  {
    "id": 45,
    "question": "Docker imijlarini boshqa serverga internet omborisiz (offline) ko'chirish uchun imijni TAR arxivga eksport qilish buyrug'i qaysi?",
    "options": [
      "docker export -o imij.tar imij_nomi",
      "docker archive imij_nomi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "docker dump imij_nomi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "docker save -o imij.tar imij_nomi:teg"
    ],
    "answer": 3
  },
  {
    "id": 46,
    "question": "TAR arxivga saqlangan Docker imijini yangi serverga qayta yuklash buyrug'i qaysi?",
    "options": [
      "docker unpack imij.tar",
      "docker restore imij.tar",
      "docker load -i imij.tar",
      "docker import imij.tar (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 47,
    "question": "'docker save' va 'docker export' o'rtasidagi asosiy farq nima?",
    "options": [
      "'save' butun imijni uning barcha qatlamlari (layers) va metama'lumotlari bilan saqlaydi, 'export' esa faqat bitta konteyner fayl tizimining yassi (flat) nusxasini oladi",
      "Hech qanday farqi yo'q (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "'export' faqat Windows da ishlaydi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "'save' konteynerni saqlaydi, 'export' imijni (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 0
  },
  {
    "id": 48,
    "question": "Docker daemonining global konfiguratsiya fayli Linuxda qaysi yo'lda joylashadi?",
    "options": [
      "/usr/local/docker/daemon.yml",
      "/etc/docker.conf",
      "/var/lib/docker/config.json (faqat mahalliy tarmoq segmentida amal qiladi)",
      "/etc/docker/daemon.json"
    ],
    "answer": 3
  },
  {
    "id": 49,
    "question": "Docker'da konteynerlarning standart log drayverini JSON fayllar o'rniga systemd journald ga yoki logstash/fluentd ga o'zgartirish qayerda sozlanadi?",
    "options": [
      "Dockerfile ichida (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "/etc/syslog.conf orqali (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "/etc/docker/daemon.json dagi 'log-driver' parametri orqali",
      "docker-compose da faqat (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 2
  },
  {
    "id": 50,
    "question": "Konteynerlar log fayllari kattalashib diskni to'ldirib yubormasligi uchun log aylanishini (log rotation) cheklash parametrlari qaysi?",
    "options": [
      "'limit-log': '100m' (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "'max-size': '10m' va 'max-file': '3'",
      "'auto-clean': 'true' (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "'log-rotate': 'daily' (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 51,
    "question": "Barcha to'xtagan konteynerlar, ishlatilmayotgan tarmoqlar va keraksiz kesh qatlamlarini bitta buyruq bilan tozalash buyrug'i qaysi?",
    "options": [
      "docker clean --all",
      "docker reset --force",
      "docker delete-everything (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "docker system prune -a --volumes"
    ],
    "answer": 3
  },
  {
    "id": 52,
    "question": "Docker imijidagi ma'lum bo'lgan CVE xavfsizlik zaifliklarini skanerlash uchun zamonaviy mashhur vosita qaysi?",
    "options": [
      "Valgrind (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Trivy (yoki Grype / Snyk / Docker Scout)",
      "Wireshark (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Nmap (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 1
  },
  {
    "id": 53,
    "question": "Rootless Docker rejimining asosiy afzalligi nima?",
    "options": [
      "Barcha tarmoqlarni birlashtirish (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Docker daemoni va konteynerlarni xavfsizlik maqsadida root imtiyozlarisiz, oddiy foydalanuvchi huquqlarida yurgizish",
      "Konteynerlar tezligini 200% ga oshirish (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Fayllarni avtomatik shifrlash (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 54,
    "question": "Docker konteynerlarining real vaqtda CPU, xotira, tarmoq I/O sarfini ko'rsatuvchi o'rnatilgan buyruq qaysi?",
    "options": [
      "docker ps -s",
      "docker stats",
      "docker monitor (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "docker top"
    ],
    "answer": 1
  },
  {
    "id": 55,
    "question": "Konteyner ichida aynan qaysi jarayonlar (Linux jarayonlari) ishlayotganini ko'rish buyrug'i qaysi?",
    "options": [
      "docker ps --processes (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "docker top konteyner_id",
      "docker inspect --tasks",
      "docker stats -p"
    ],
    "answer": 1
  },
  {
    "id": 56,
    "question": "Konteyner yoki imijning barcha ichki metama'lumotlarini (IP, muhit o'zgaruvchilari, volume yo'llari) batafsil JSON ko'rinishida chiqarish buyrug'i qaysi?",
    "options": [
      "docker inspect ob'ekt_id",
      "docker metadata ob'ekt_id (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "docker info ob'ekt_id",
      "docker view ob'ekt_id"
    ],
    "answer": 0
  },
  {
    "id": 57,
    "question": "Konteyner fayl tizimida qaysi fayllar qo'shilgan, o'zgartirilgan yoki o'chirilganini ko'rish buyrug'i qaysi?",
    "options": [
      "docker diff konteyner_id",
      "docker changes (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "docker status --files",
      "docker compare"
    ],
    "answer": 0
  },
  {
    "id": 58,
    "question": "Docker'da .dockerignore faylining vazifasi nima?",
    "options": [
      "Parollarni shifrlash (protokol spetsifikatsiyasiga muvofiq emas)",
      "Docker qurish kontekstiga (Build Context) ortiqcha fayllar (.git, node_modules, loglar) yuborilishini to'xtatib, buildni tezlashtirish",
      "Konteynerga kirishni bloklash (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Imijlarni o'chirishni taqiqlash (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 59,
    "question": "Linuxda Docker ma'lumotlari (imijlar, konteynerlar, volumelar) standart holda qaysi katalogda saqlanadi?",
    "options": [
      "/usr/share/docker/ (protokol spetsifikatsiyasiga muvofiq emas)",
      "/etc/docker/",
      "/var/lib/docker/",
      "/opt/docker/"
    ],
    "answer": 2
  },
  {
    "id": 60,
    "question": "Docker'ning zamonaviy standart Linux saqlash drayveri (Storage Driver) qaysi?",
    "options": [
      "devicemapper (yadro parametrlarida alohida yoqilishi shart)",
      "btrfs",
      "aufs",
      "overlay2"
    ],
    "answer": 3
  },
  {
    "id": 61,
    "question": "Konteyner to'xtatilganda (docker stop) unga dastlab qaysi muloyim signal yuboriladi va u javob bermasa qancha kutib SIGKILL beriladi?",
    "options": [
      "SIGHUP yuboriladi va 60 soniya kutiladi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Darhol SIGKILL yuboriladi (protokol spetsifikatsiyasiga muvofiq emas)",
      "SIGINT yuboriladi va 5 soniya kutiladi (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "SIGTERM yuboriladi va standart 10 soniyadan so'ng SIGKILL beriladi"
    ],
    "answer": 3
  },
  {
    "id": 62,
    "question": "Konteynerni to'xtatishda kutish vaqtini 30 soniyaga uzaytirish bayrog'i qaysi?",
    "options": [
      "docker stop --delay 30",
      "docker stop --wait 30",
      "docker stop -s 30 (protokol spetsifikatsiyasiga muvofiq emas)",
      "docker stop -t 30 konteyner_id"
    ],
    "answer": 3
  },
  {
    "id": 63,
    "question": "Docker konteynerini to'xtatmasdan uni zudlik bilan majburiy o'ldirish buyrug'i qaysi?",
    "options": [
      "docker stop -f konteyner_id (faqat maxsus dasturiy ta'minot talab etiladi)",
      "docker terminate konteyner_id",
      "docker destroy konteyner_id",
      "docker kill konteyner_id"
    ],
    "answer": 3
  },
  {
    "id": 64,
    "question": "O'zgarishlar kiritilgan konteynerning joriy holatidan yangi Docker imij yaratish buyrug'i qaysi?",
    "options": [
      "docker commit konteyner_id yangi_imij:teg",
      "docker make-image konteyner_id",
      "docker save-as yangi_imij (faqat maxsus dasturiy ta'minot talab etiladi)",
      "docker snapshot konteyner_id (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 65,
    "question": "Host kompyuterdan konteyner ichiga (yoki teskarisi) fayl nusxalash buyrug'i qaysi?",
    "options": [
      "docker copy fayl.txt konteyner_id:/app/",
      "docker push-file fayl.txt konteyner_id (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "docker cp fayl.txt konteyner_id:/app/fayl.txt",
      "docker scp fayl.txt konteyner_id:/app/"
    ],
    "answer": 2
  },
  {
    "id": 66,
    "question": "Konteyner jarayonlarini vaqtinchalik muzlatib qo'yish (barcha CPU sarfini to'xtatish) va qayta faollashtirish buyruqlari qaysi?",
    "options": [
      "docker pause konteyner_id va docker unpause konteyner_id",
      "docker sleep va docker wake (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "docker suspend va docker resume (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "docker freeze va docker unfreeze (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 67,
    "question": "Docker Content Trust (DCT) nima beradi?",
    "options": [
      "Docker Hub tezligini oshirish (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Konteyner parollarini xavfsiz qilish (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Fayllarni avtomatik skanerlash (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Docker imijlariga raqamli imzo qo'yish va faqat imzolangan ishonchli imijlarni yuklab olish (pull) imkonini beradi"
    ],
    "answer": 3
  },
  {
    "id": 68,
    "question": "Docker Content Trust'ni yoqish uchun qaysi muhit o'zgaruvchisi '1' ga tenglashtiriladi?",
    "options": [
      "export DOCKER_SIGNED_ONLY=1 (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "export DCT_ENABLE=true",
      "export DOCKER_SECURITY=high",
      "export DOCKER_CONTENT_TRUST=1"
    ],
    "answer": 3
  },
  {
    "id": 69,
    "question": "Docker Compose da bir nechta nusxada (masalan web xizmatidan 5 ta konteyner) ishga tushirish (scaling) buyrug'i qaysi?",
    "options": [
      "docker compose replicate web 5 (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "docker compose scale web 5",
      "docker compose up -d --scale web=5",
      "docker compose run --count=5 web"
    ],
    "answer": 2
  },
  {
    "id": 70,
    "question": "Docker Compose fayllarida o'zgaruvchilarni tashqi '.env' faylidan avtomatik o'qish qanday ishlaydi?",
    "options": [
      "Faqat --env-file ko'rsatilsagina yuklaydi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Fayl nomi majburiy 'compose.env' bo'lishi shart (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Docker Compose o'zi turgan katalogdagi '.env' faylini standart holatda avtomatik yuklaydi",
      "Hech qachon avtomatik o'qimaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 71,
    "question": "Docker Swarm klasterini yaratish va boshqaruvchi (manager) tugunni ishga tushirish buyrug'i qaysi?",
    "options": [
      "docker swarm init",
      "docker init-swarm (faqat mahalliy tarmoq segmentida amal qiladi)",
      "docker cluster create",
      "docker swarm start"
    ],
    "answer": 0
  },
  {
    "id": 72,
    "question": "Boshqa ishchi tugunni (worker node) mavjud Docker Swarm klasteriga qo'shish buyrug'i qaysi?",
    "options": [
      "docker node add <manager_ip> (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "docker swarm join --token <token> <manager_ip>:2377",
      "docker swarm connect <manager_ip> (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "docker cluster join (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 1
  },
  {
    "id": 73,
    "question": "Docker konteyneriga maxsus DNS server manzilini biriktirib ishga tushirish bayrog'i qaysi?",
    "options": [
      "docker run -dns=8.8.8.8",
      "docker run --dns 8.8.8.8 imij_nomi",
      "docker run --resolve 8.8.8.8",
      "docker run --nameserver 8.8.8.8 (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 74,
    "question": "Konteynerga maxsus hostname biriktirish bayrog'i qaysi?",
    "options": [
      "docker run --hostname app-server imij_nomi",
      "docker run --host app-server (faqat mahalliy tarmoq segmentida amal qiladi)",
      "docker run --name app-server (bu konteyner nomini belgilaydi)",
      "docker run -h app-server (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 75,
    "question": "Docker konteynerining /etc/hosts fayliga yangi yozuv qo'shib ishga tushirish bayrog'i qaysi?",
    "options": [
      "docker run --dns-entry api.local=192.168.1.100 (protokol spetsifikatsiyasiga muvofiq emas)",
      "docker run --add-host api.local:192.168.1.100 imij_nomi",
      "docker run --hosts '192.168.1.100 api.local'",
      "docker run --custom-host api.local (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 1
  },
  {
    "id": 76,
    "question": "Harbor nima?",
    "options": [
      "Xavfsizlik skaneri (Vulnerability Scanner), RBAC va imzolashga ega bo'lgan ochiq kodli korporativ Docker Registry",
      "Docker monitoring dasturi (yadro parametrlarida alohida yoqilishi shart)",
      "Fayrvol boshqaruvchisi (yadro parametrlarida alohida yoqilishi shart)",
      "Kubernetes o'rnini bosuvchi yangi dvigatel (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 77,
    "question": "Dockerfile'da boshqa imijlar undan meros olganda (FROM qilinganda) bajarilishi kerak bo'lgan trigger qaysi ko'rsatma orqali beriladi?",
    "options": [
      "INHERIT (faqat maxsus dasturiy ta'minot talab etiladi)",
      "DEFERRED",
      "ONBUILD",
      "TRIGGER"
    ],
    "answer": 2
  },
  {
    "id": 78,
    "question": "Dockerfile'da buyruqlarni bajarish uchun standart qobiqni (default shell) o'zgartirish ko'rsatmasi qaysi?",
    "options": [
      "SHELL [\"/bin/bash\", \"-c\"] (yoki Windows uchun powershell)",
      "ENV SHELL=/bin/bash (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "SETSHELL /bin/bash (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "TERMINAL /bin/bash (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 79,
    "question": "Konteyner to'xtatilayotganda standart SIGTERM o'rniga boshqa tizim signali yuborilishini belgilash ko'rsatmasi qaysi (masalan Nginx uchun SIGQUIT)?",
    "options": [
      "EXITSIGNAL SIGQUIT",
      "HALTSIGNAL SIGQUIT (protokol spetsifikatsiyasiga muvofiq emas)",
      "SIGNALSEND SIGQUIT",
      "STOPSIGNAL SIGQUIT"
    ],
    "answer": 3
  },
  {
    "id": 80,
    "question": "Dockerfile'da imijga muallif, litsenziya yoki versiya kabi metama'lumotlarni biriktirish uchun qaysi zamonaviy ko'rsatma ishlatiladi?",
    "options": [
      "LABEL version=\"1.0.0\" maintainer=\"DevOps\"",
      "TAG info=\"1.0.0\" (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "METADATA version=\"1.0.0\" (protokol spetsifikatsiyasiga muvofiq emas)",
      "MAINTAINER (eskirgan deb hisoblanadi)"
    ],
    "answer": 0
  },
  {
    "id": 81,
    "question": "Dockerfile'da WORKDIR ketma-ket bir necha marta nisbiy yo'l bilan berilsa (masalan: WORKDIR a; WORKDIR b; WORKDIR c), yakuniy ishchi yo'l qayerga tushadi?",
    "options": [
      "Xatolik ro'y berib build to'xtaydi",
      "/root/c katalogiga (faqat mahalliy tarmoq segmentida amal qiladi)",
      "/a/b/c katalogiga",
      "/c katalogiga"
    ],
    "answer": 2
  },
  {
    "id": 82,
    "question": "Dockerfile'da WORKDIR mavjud bo'lmagan papka ko'rsatilsa nima yuz beradi?",
    "options": [
      "Ildiz papkasiga (/ root) o'tib ketadi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Docker ushbu papkani avtomatik ravishda o'zi yaratadi",
      "/tmp papkasiga yo'naltiriladi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Konteyner qurilishi xatolik bilan to'xtaydi (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 83,
    "question": "Konteyner ichida GPU (grafik karta) resurslaridan (masalan Nvidia CUDA, AI modellari uchun) foydalanish uchun qaysi bayroq qo'llaniladi?",
    "options": [
      "docker run --gpus all imij_nomi",
      "docker run --cuda imij_nomi",
      "docker run --enable-gpu imij_nomi",
      "docker run -g all imij_nomi (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 84,
    "question": "Docker konteyneriga apparat qurilmasini (masalan /dev/ttyUSB0 yoki /dev/video0) to'g'ridan-to'g'ri ulash bayrog'i qaysi?",
    "options": [
      "docker run -v /dev/ttyUSB0 (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "docker run --attach-dev /dev/ttyUSB0",
      "docker run --device /dev/ttyUSB0 imij_nomi",
      "docker run --hardware /dev/ttyUSB0"
    ],
    "answer": 2
  },
  {
    "id": 85,
    "question": "Konteyner ichidagi ochiq fayllar limiti (ulimit) ni oshirib ishga tushirish qanday qilinadi?",
    "options": [
      "docker run --ulimit nofile=65535:65535 imij_nomi",
      "docker run -u nofile=65535 (faqat mahalliy tarmoq segmentida amal qiladi)",
      "docker run --limits files=65535 (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "docker run --max-files 65535 imij_nomi (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 86,
    "question": "Konteyner host kompyuterining barcha jarayonlarini ko'ra olishi (PID namespace ulashish) bayrog'i qaysi?",
    "options": [
      "docker run --host-processes imij_nomi",
      "docker run --pid-all imij_nomi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "docker run --share-pid imij_nomi",
      "docker run --pid=host imij_nomi"
    ],
    "answer": 3
  },
  {
    "id": 87,
    "question": "Konteynerlar o'rtasida umumiy IPC (Inter-Process Communication / shared memory) xotirasini ulashish bayrog'i qaysi?",
    "options": [
      "docker run --ipc=container:boshqa_konteyner",
      "docker run --share-mem boshqa_konteyner",
      "docker run --link-ipc boshqa_konteyner",
      "docker run --shm-join boshqa_konteyner (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 88,
    "question": "Docker konteynerining /dev/shm (Shared Memory) hajmini 1 gigabaytgacha oshirish bayrog'i qaysi?",
    "options": [
      "docker run --shared-ram 1g imij_nomi",
      "docker run -m-shm 1g imij_nomi",
      "docker run --ram-disk 1g imij_nomi (protokol spetsifikatsiyasiga muvofiq emas)",
      "docker run --shm-size=1g imij_nomi"
    ],
    "answer": 3
  },
  {
    "id": 89,
    "question": "Docker CLI orqali bir vaqtning o'zida turli masofaviy Docker daemonlarini (masalan lokal, staging, production) boshqarish vositasi qaysi?",
    "options": [
      "docker environment (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "docker profile (faqat maxsus dasturiy ta'minot talab etiladi)",
      "docker context (masalan docker context use staging)",
      "docker remote-switch (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 90,
    "question": "Docker CLI masofaviy serverdagi Docker daemon bilan muloqot qilishi uchun qaysi muhit o'zgaruvchisi sozlanadi?",
    "options": [
      "export DOCKER_HOST=\"tcp://remote-server-ip:2376\"",
      "export DOCKER_SERVER=\"remote-server-ip\"",
      "export DOCKER_PORT=2376 (protokol spetsifikatsiyasiga muvofiq emas)",
      "export DOCKER_REMOTE=true (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 0
  },
  {
    "id": 91,
    "question": "Docker daemon masofaviy TCP ulanishlar uchun xavfsiz shifrlangan TLS rejimida standart qaysi portni tinglaydi?",
    "options": [
      "8080-port (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "22-port (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "4433-port (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "2376-port (shifrlanmagan esa 2375-port)"
    ],
    "answer": 3
  },
  {
    "id": 92,
    "question": "Ishlayotgan konteynerni yangi tarmoqqa to'xtatmasdan ulash buyrug'i qaysi?",
    "options": [
      "docker network join tarmoq_nomi konteyner_id (yadro parametrlarida alohida yoqilishi shart)",
      "docker network attach tarmoq_nomi konteyner_id",
      "docker network link tarmoq_nomi konteyner_id",
      "docker network connect tarmoq_nomi konteyner_id"
    ],
    "answer": 3
  },
  {
    "id": 93,
    "question": "Konteynerni tarmoqdan uzish buyrug'i qaysi?",
    "options": [
      "docker network unlink tarmoq_nomi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "docker network detach tarmoq_nomi konteyner_id",
      "docker network disconnect tarmoq_nomi konteyner_id",
      "docker network remove-container tarmoq_nomi"
    ],
    "answer": 2
  },
  {
    "id": 94,
    "question": "Docker tarmoqlarining barcha ro'yxatini ko'rish buyrug'i qaysi?",
    "options": [
      "docker network list-all (yadro parametrlarida alohida yoqilishi shart)",
      "docker network show",
      "docker net status",
      "docker network ls"
    ],
    "answer": 3
  },
  {
    "id": 95,
    "question": "Ishlatilmayotgan barcha Docker tarmoqlarini tozalash buyrug'i qaysi?",
    "options": [
      "docker network rm -a (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "docker network delete-unused",
      "docker network clean",
      "docker network prune"
    ],
    "answer": 3
  },
  {
    "id": 96,
    "question": "Docker imijining barcha qatlamlari (layers), ularning hajmi va qaysi buyruqlar orqali yaratilganini ko'rish buyrug'i qaysi?",
    "options": [
      "docker inspect --layers imij_nomi",
      "docker log imij_nomi",
      "docker history imij_nomi",
      "docker layers imij_nomi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 97,
    "question": "Ko'p bosqichli Dockerfile'da (multi-stage) faqat bitta aniq bosqichgacha qurish (target) bayrog'i qaysi?",
    "options": [
      "docker build --stop-at bosqich_nomi .",
      "docker build --only bosqich_nomi .",
      "docker build --target bosqich_nomi -t test-img .",
      "docker build --stage bosqich_nomi . (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 2
  },
  {
    "id": 98,
    "question": "Docker imij qurish paytida keshlardan umuman foydalanmasdan noldan yangitdan yig'ish bayrog'i qaysi?",
    "options": [
      "docker build --force-rebuild -t app . (faqat mahalliy tarmoq segmentida amal qiladi)",
      "docker build --no-cache -t app .",
      "docker build --clean-cache -t app .",
      "docker build --fresh -t app ."
    ],
    "answer": 1
  },
  {
    "id": 99,
    "question": "Docker Hub yoki xususiy reestrga kirish uchun autentifikatsiya buyrug'i qaysi?",
    "options": [
      "docker signin <reestr_url>",
      "docker auth <reestr_url>",
      "docker connect <reestr_url> (protokol spetsifikatsiyasiga muvofiq emas)",
      "docker login <reestr_url>"
    ],
    "answer": 3
  },
  {
    "id": 100,
    "question": "Konteyner ishlayotgan vaqtda uning xotira limitini dinamik ravishda to'xtatmasdan o'zgartirish buyrug'i qaysi?",
    "options": [
      "docker modify -m 1g konteyner_id (yadro parametrlarida alohida yoqilishi shart)",
      "docker config -m 1g konteyner_id (protokol spetsifikatsiyasiga muvofiq emas)",
      "docker update --memory 1g --memory-swap 2g konteyner_id",
      "docker set-limit --mem 1g konteyner_id (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 101,
    "question": "Docker Compose da barcha xizmatlarning joriy holatini va portlarini ko'rish buyrug'i qaysi?",
    "options": [
      "docker compose ps",
      "docker compose list",
      "docker compose status",
      "docker compose check (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 0
  },
  {
    "id": 102,
    "question": "Docker Compose da barcha xizmatlarning birlashgan loglarini ko'rish buyrug'i qaysi?",
    "options": [
      "docker compose logs -f",
      "docker compose output (faqat maxsus dasturiy ta'minot talab etiladi)",
      "docker compose tail",
      "docker compose show-logs"
    ],
    "answer": 0
  },
  {
    "id": 103,
    "question": "Docker Compose faylida sintaktik xatolarni tekshirish va yakuniy konfiguratsiyani chiqarish buyrug'i qaysi?",
    "options": [
      "docker compose verify",
      "docker compose config",
      "docker compose validate (faqat mahalliy tarmoq segmentida amal qiladi)",
      "docker compose check-syntax"
    ],
    "answer": 1
  },
  {
    "id": 104,
    "question": "Docker Compose da faqat bitta xizmatni qayta ishga tushirish (restart) buyrug'i qaysi?",
    "options": [
      "docker compose refresh xizmat_nomi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "docker compose bounce xizmat_nomi",
      "docker compose reload xizmat_nomi",
      "docker compose restart xizmat_nomi"
    ],
    "answer": 3
  },
  {
    "id": 105,
    "question": "Docker Compose faylida maxsus fayl nomini ko'rsatib ishga tushirish bayrog'i qaysi?",
    "options": [
      "docker compose -c prod.yaml (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "docker compose --compose-file prod.yaml",
      "docker compose --file-name prod.yaml",
      "docker compose -f prod.yaml up -d"
    ],
    "answer": 3
  },
  {
    "id": 106,
    "question": "HEALTHCHECK parametrlarida konteyner endi ishga tushganda ilova yuklanib olishi uchun dastlabki tekshiruvlarni hisobga olmaslik vaqti nima deb ataladi?",
    "options": [
      "--warmup=40s",
      "--initial-delay=40s",
      "--grace-period=40s (faqat maxsus dasturiy ta'minot talab etiladi)",
      "--start-period=40s"
    ],
    "answer": 3
  },
  {
    "id": 107,
    "question": "HEALTHCHECK parametrlarida necha marta ketma-ket muvaffaqiyatsiz bo'lsa konteyner 'unhealthy' deb topilishini belgilash qaysi?",
    "options": [
      "--retries=3",
      "--max-fails=3",
      "--threshold=3 (faqat mahalliy tarmoq segmentida amal qiladi)",
      "--attempts=3"
    ],
    "answer": 0
  },
  {
    "id": 108,
    "question": "HEALTHCHECK da tekshiruvlar orasidagi interval vaqti qaysi parametr orqali sozlanadi?",
    "options": [
      "--interval=30s",
      "--period=30s",
      "--frequency=30s",
      "--every=30s (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 109,
    "question": "Tmpfs mount mexanizmining o'ziga xosligi nima?",
    "options": [
      "Ma'lumotlar xost kompyuterining qattiq diskiga emas, to'g'ridan-to'g'ri operativ xotirasiga (RAM) yoziladi va konteyner to'xtaganda butunlay yo'qoladi",
      "Fayllar shifrlangan holda diskda qoladi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Avtomatik zaxira nusxa oladi (protokol spetsifikatsiyasiga muvofiq emas)",
      "Faqat Windows tizimlarida ishlaydi (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 110,
    "question": "Konteynerga tmpfs mount ulash bayrog'i qaysi?",
    "options": [
      "docker run --tmpfs /app/cache imij_nomi",
      "docker run --ram-mount /app/cache imij_nomi",
      "docker run -v tmpfs:/app/cache imij_nomi",
      "docker run --mount-ram /app/cache imij_nomi (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 0
  },
  {
    "id": 111,
    "question": "Docker konteynerida Linux Capabilities ro'yxatidan faqat tarmoq boshqaruvini (CAP_NET_ADMIN) qo'shish bayrog'i qaysi?",
    "options": [
      "docker run --caps=NET_ADMIN imij_nomi",
      "docker run --cap-add=NET_ADMIN imij_nomi",
      "docker run --add-cap=NET_ADMIN imij_nomi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "docker run --allow-net-admin imij_nomi"
    ],
    "answer": 1
  },
  {
    "id": 112,
    "question": "Konteynerda yangi imtiyozlarni (privilege escalation / setuid binar fayllar orqali) olishni qat'iy taqiqlash parametri qaysi?",
    "options": [
      "docker run --no-privilege-escalation imij_nomi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "docker run --secure-caps imij_nomi (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "docker run --security-opt no-new-privileges:true imij_nomi",
      "docker run --disable-suid imij_nomi (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 2
  },
  {
    "id": 113,
    "question": "Portainer nima?",
    "options": [
      "Konteyner xavfsizlik skaneri (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Tarmoq routeri (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Docker, Swarm va Kubernetes muhitlarini veb-brauzer orqali qulay boshqarish imkonini beruvchi ommabop grafik (GUI) boshqaruv paneli",
      "Docker o'rnini bosuvchi yangi til (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 114,
    "question": "Docker konteyneri chiqarayotgan barcha hodisalarni (events: start, stop, die, oom) real vaqtda kuzatish buyrug'i qaysi?",
    "options": [
      "docker trace-events",
      "docker events",
      "docker audit",
      "docker journal (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 115,
    "question": "Docker'da 'dangling images' (osilib qolgan <none>:<none> imijlar) deb nimaga aytiladi?",
    "options": [
      "Paroli yo'q imijlar (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Yuklab olinmagan imijlar (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Yangi imij qurilganda uning tegi olib qo'yilib, hech qanday tegga ega bo'lmay qolgan eski qatlamlar",
      "Buzilgan imijlar (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 2
  },
  {
    "id": 116,
    "question": "Faqat dangling imijlarni o'chirib tashlash buyrug'i qaysi?",
    "options": [
      "docker image rm -f (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "docker image prune",
      "docker image clean",
      "docker rmi --dangling"
    ],
    "answer": 1
  },
  {
    "id": 117,
    "question": "Barcha ishlatilmayotgan imijlarni (hatto teglari bo'lsa ham) tozalash bayrog'i qaysi?",
    "options": [
      "docker clean-images",
      "docker image prune --all-tags",
      "docker rmi --all (yadro parametrlarida alohida yoqilishi shart)",
      "docker image prune -a"
    ],
    "answer": 3
  },
  {
    "id": 118,
    "question": "Docker Compose da xizmatga muhit o'zgaruvchilari faylini ulash ko'rsatmasi qaysi?",
    "options": [
      "load_env: .env",
      "import_env: .env",
      "env_file:\n  - .env.production",
      "environment_file: .env (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 119,
    "question": "Docker Compose da konteynerlar to'xtaganda ularni qayta yuklash siyosatlaridan qaysi biri qo'lda to'xtatilmagan bo'lsa doimo qayta ishga tushirishni bildiradi?",
    "options": [
      "restart: on-failure",
      "restart: do-not-stop (protokol spetsifikatsiyasiga muvofiq emas)",
      "restart: unless-stopped",
      "restart: always"
    ],
    "answer": 2
  },
  {
    "id": 120,
    "question": "Docker konteyneri qaysi foydalanuvchi (UID:GID) nomidan ishlayotganini inspect orqali ko'rish filtri qaysi?",
    "options": [
      "docker show-user konteyner_id (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "docker inspect .User konteyner_id (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "docker inspect -f '{{.Config.User}}' konteyner_id",
      "docker inspect --user konteyner_id"
    ],
    "answer": 2
  },
  {
    "id": 121,
    "question": "Docker imijining arxitekturasini (amd64 yoki arm64) tekshirish filtri qaysi?",
    "options": [
      "docker info imij_nomi (protokol spetsifikatsiyasiga muvofiq emas)",
      "docker inspect --arch imij_nomi (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "docker arch imij_nomi (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "docker inspect -f '{{.Architecture}}' imij_nomi"
    ],
    "answer": 3
  },
  {
    "id": 122,
    "question": "Konteynerning ichki IP manzilini tezkor bilish uchun to'g'ri 'docker inspect' formati qaysi?",
    "options": [
      "docker get-ip konteyner_id (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "docker network ip konteyner_id (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' konteyner_id",
      "docker inspect --ip konteyner_id (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 123,
    "question": "Docker'da 'macvlan' tarmoq drayverining maqsadi nima?",
    "options": [
      "Faqat Mac kompyuterlarida ishlash (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Internetni butunlay o'chirish (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Konteynerga xuddi fizik tarmoqqa ulangan alohida jismoniy kompyuter kabi shaxsiy MAC manzil va lokal routerdan to'g'ridan-to'g'ri IP olish imkonini berish",
      "Tarmoq trafigini siqish (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 124,
    "question": "Konteyner tarmoq trafigini butunlay o'chirib qo'yish (loopback dan boshqa tarmoqsiz xavfsiz izolyatsiya) drayveri qaysi?",
    "options": [
      "--network none",
      "--network isolated (yadro parametrlarida alohida yoqilishi shart)",
      "--network block",
      "--network disable"
    ],
    "answer": 0
  },
  {
    "id": 125,
    "question": "Boshqa bir konteynerning tarmoq stekidan (Network Namespace) to'liq birgalikda foydalanish bayrog'i qaysi?",
    "options": [
      "docker run --net-share asosiy_konteyner (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "docker run --with-net asosiy_konteyner (faqat mahalliy tarmoq segmentida amal qiladi)",
      "docker run --join-net asosiy_konteyner (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "docker run --network container:asosiy_konteyner imij_nomi"
    ],
    "answer": 3
  },
  {
    "id": 126,
    "question": "Docker Hub'dagi rasmiy (official) imijlar odatda nomlanishida qanday farq qiladi?",
    "options": [
      "Ularning barchasi pullik bo'ladi (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Ularda tashkilot prefiksi bo'lmaydi (masalan to'g'ridan-to'g'ri 'python' yoki 'nginx', foydalanuvchi imijlarida esa 'user/app')",
      "Ular '.official' kengaytmasiga ega bo'ladi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Ularning nomi katta harflar bilan yoziladi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 127,
    "question": "Docker daemon ma'lumotlar bazasida saqlanadigan ma'lumotlar katalogini (/var/lib/docker o'rniga boshqa diskka) o'zgartirish parametri qaysi?",
    "options": [
      "'storage-path' parametri (faqat mahalliy tarmoq segmentida amal qiladi)",
      "'docker-dir' parametri (protokol spetsifikatsiyasiga muvofiq emas)",
      "/etc/docker/daemon.json faylidagi 'data-root' parametri",
      "'graph-dir' parametri (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 128,
    "question": "Docker daemoni har safar konteynerlar ishga tushganda yoki yangilanganda o'chib qolmasligi uchun (zero-downtime daemon updates) qaysi sozlama yoqiladi?",
    "options": [
      "'daemon-ha': true",
      "'keep-alive': true",
      "'live-restore': true",
      "'hot-reload': true (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 2
  },
  {
    "id": 129,
    "question": "Konteyner xotirasi to'lib OOM (Out Of Memory) killer tomonidan o'ldirilmasligi uchun uning ustuvorligini pasaytirish parametri qaysi?",
    "options": [
      "docker run --priority high imij_nomi",
      "docker run --disable-oom imij_nomi",
      "docker run --no-kill imij_nomi (protokol spetsifikatsiyasiga muvofiq emas)",
      "docker run --oom-score-adj=-1000 imij_nomi"
    ],
    "answer": 3
  },
  {
    "id": 130,
    "question": "Konteyner ichidagi ilovaning disk I/O operatsiyalari tezligini (masalan soniyasiga 10MB yozish bilan) cheklash bayrog'i qaysi?",
    "options": [
      "docker run --limit-io 10m imij_nomi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "docker run --disk-speed 10mb imij_nomi",
      "docker run -io 10m imij_nomi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "docker run --device-write-bps /dev/sda:10mb imij_nomi"
    ],
    "answer": 3
  },
  {
    "id": 131,
    "question": "Docker imijiga yangi nom yoki qo'shimcha teg (tag) biriktirish buyrug'i qaysi?",
    "options": [
      "docker alias eski_imij yangi_imij",
      "docker rename eski_imij yangi_imij",
      "docker tag eski_imij:oxirgi yangi_imij:v1.0",
      "docker set-tag eski_imij v1.0 (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 132,
    "question": "Konteynerni qayta ishga tushirmasdan uning fayllari saqlangan holda nomini o'zgartirish buyrug'i qaysi?",
    "options": [
      "docker modify --name yangi_nom",
      "docker rename eski_nom yangi_nom",
      "docker set-name yangi_nom (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "docker container name yangi_nom"
    ],
    "answer": 1
  },
  {
    "id": 133,
    "question": "Docker CLI ning barcha buyruqlari haqida tizimli ma'lumot va Docker server versiyasini ko'rish buyrug'i qaysi?",
    "options": [
      "docker check (yadro parametrlarida alohida yoqilishi shart)",
      "docker version va docker info",
      "docker status (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "docker debug (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 1
  },
  {
    "id": 134,
    "question": "Konteyner tomonidan yaratilgan va o'zgartirilgan fayllarning umumiy hajmini ko'rish uchun 'docker ps' ga qaysi bayroq qo'shiladi?",
    "options": [
      "docker ps -v",
      "docker ps -h",
      "docker ps --disk (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "docker ps -s (yoki --size)"
    ],
    "answer": 3
  },
  {
    "id": 135,
    "question": "Docker registry'dagi imij manifestini yuklab olmasdan turib ko'rish buyrug'i qaysi?",
    "options": [
      "docker show-manifest imij_nomi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "docker manifest inspect imij_nomi:teg",
      "docker query imij_nomi",
      "docker inspect --remote imij_nomi"
    ],
    "answer": 1
  },
  {
    "id": 136,
    "question": "Docker konteynerining standart vaqt mintaqasini (timezone) host vaqt mintaqasi bilan bir xil qilishning eng oson yo'li qaysi?",
    "options": [
      "Buni o'zgartirib bo'lmaydi (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Konteyner ichida ntp o'rnatish (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "--sync-clock bayrog'ini berish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "-v /etc/localtime:/etc/localtime:ro bind mount qilish yoki TZ=Asia/Tashkent muhit o'zgaruvchisini berish"
    ],
    "answer": 3
  },
  {
    "id": 137,
    "question": "Docker konteyneri to'xtaganda xotiradagi (tmpfs) ma'lumotlar bilan nima yuz beradi?",
    "options": [
      "Barcha tmpfs dagi ma'lumotlar operativ xotiradan butunlay o'chib ketadi",
      "Yangi konteynerga avtomatik o'tadi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Shifrlangan faylga aylanadi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Xost kompyuterning diskiga saqlanadi (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 138,
    "question": "WSL2 (Windows Subsystem for Linux 2) da Docker Desktop qanday asosiy afzallik beradi?",
    "options": [
      "Faqat Windows binar fayllarini yurgizish (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Internet tezligini oshirish (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Docker Desktop pullik bo'lishini to'xtatish (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Gipervizorsiz, Linux yadrosining haqiqiy cgroups va namespaces imkoniyatlaridan to'liq foydalanib yuqori tezlik va kam resurs sarflash"
    ],
    "answer": 3
  },
  {
    "id": 139,
    "question": "Docker imijlarini boshqarishda 'Semantic Versioning' (SemVer: MAJOR.MINOR.PATCH) tamoyili bo'yicha teglash nima beradi?",
    "options": [
      "Dasturdagi o'zgarishlar darajasini (mos kelmaydigan o'zgarishlar, yangi funksiyalar yoki xatolar tuzatilishi) aniq tushunish va yangilanishlarni xavfsiz boshqarish",
      "Keshdan foydalanishni majburlash (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Imij hajmini qisqartirish (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Docker Hub da yuqori o'rinni olish (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 0
  },
  {
    "id": 140,
    "question": "Nega ishlab chiqarishda (production) Docker konteynerlarida ':latest' tegidan foydalanish tavsiya etilmaydi?",
    "options": [
      "':latest' imijlar pullik bo'ladi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Har bir yangi build 'latest' tegi ostidagi kodni o'zgartirishi mumkin, bu esa ishlab chiqarish muhitining bir xilligini (reproducibility) buzadi",
      "':latest' tegi tezroq eskiradi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Docker daemoni latest tegni bloklaydi (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 1
  }
];
window.dockerQuestions = window.DEVOPS_QUESTIONS['docker'];
