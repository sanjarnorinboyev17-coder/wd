// DevOps Test Platformasi - ANSIBLE bo'limi (140 ta savol)
window.DEVOPS_QUESTIONS = window.DEVOPS_QUESTIONS || {};
window.DEVOPS_QUESTIONS['ansible'] = [
  {
    "id": 1,
    "question": "Ansible arxitekturasining Chef yoki Puppet kabi boshqa konfiguratsiyani boshqarish vositalaridan asosiy afzalligi nima?",
    "options": [
      "Pullik litsenziyaga egaligi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Faqat ma'lumotlar bazalarini boshqarishi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Agentless (boshqariluvchi serverlarda maxsus agent o'rnatish shart emas, SSH va Python yetarli)",
      "Faqat Windows da ishlashi (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 2
  },
  {
    "id": 2,
    "question": "Ansible'da 'Idempotentlik' (Idempotence) tamoyili nimani anglatadi?",
    "options": [
      "Fayllarni har safar qaytadan yozish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Serverlarni avtomatik qayta yoqish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Playbook necha marta qayta-qayta ishga tushirilishidan qat'i nazar, agar tizim kerakli holatda bo'lsa hech qanday ortiqcha o'zgarish qilmaslik (OK) va bir xil yakuniy natijani kafolatlash",
      "Har bir vazifani 10 soniyada bajarish (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 3,
    "question": "Barcha boshqariladigan serverlarga 'ad-hoc' tarzda tezkor ping yuborib tekshirish buyrug'i qaysi?",
    "options": [
      "ansible-playbook ping.yml (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "ansible all -m ping",
      "ansible all ping",
      "ansible ping --all"
    ],
    "answer": 1
  },
  {
    "id": 4,
    "question": "Ansible'da boshqaruvchi tugun (Control Node) qaysi operatsion tizimlarda o'rnatilishi mumkin?",
    "options": [
      "Faqat Windows Server da (yadro parametrlarida alohida yoqilishi shart)",
      "Istalgan operatsion tizimda, jumladan sof Windows da ham (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Faqat FreeBSD da (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Linux, macOS yoki WSL2 (to'g'ridan-to'g'ri Windows tizimi Control Node bo'la olmaydi)"
    ],
    "answer": 3
  },
  {
    "id": 5,
    "question": "Ansible Playbook fayllari qaysi formatda yoziladi?",
    "options": [
      "XML formatida (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "INI formatida (faqat mahalliy tarmoq segmentida amal qiladi)",
      "YAML formatida (.yml yoki .yaml)",
      "JSON formatida (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 6,
    "question": "Ansible Playbook'ni ishga tushirish buyrug'i qaysi?",
    "options": [
      "ansible run playbook.yml (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "ansible execute playbook.yml (protokol spetsifikatsiyasiga muvofiq emas)",
      "ansible-playbook -i inventory.ini playbook.yml",
      "ansible-play playbook.yml (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 2
  },
  {
    "id": 7,
    "question": "Playbook'ni serverlarga amalda qo'llamasdan, faqat sintaktik xatolarni va nimalar o'zgarishini ko'rish (Dry-Run) rejimi qaysi?",
    "options": [
      "ansible-playbook playbook.yml --dry-run (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "ansible-playbook playbook.yml --check",
      "ansible-playbook playbook.yml --test",
      "ansible-playbook playbook.yml --preview"
    ],
    "answer": 1
  },
  {
    "id": 8,
    "question": "Playbook'dagi o'zgarishlar paytida fayllar ichida aynan qaysi satrlar qo'shilishi yoki o'chirilishini ko'rish bayrog'i qaysi?",
    "options": [
      "ansible-playbook playbook.yml --diff",
      "ansible-playbook playbook.yml --changes (faqat mahalliy tarmoq segmentida amal qiladi)",
      "ansible-playbook playbook.yml --compare",
      "ansible-playbook playbook.yml -v-diff"
    ],
    "answer": 0
  },
  {
    "id": 9,
    "question": "Ansible'da 'command' va 'shell' modullari o'rtasidagi asosiy farq nima?",
    "options": [
      "Ikkalasi aynan bir xil ishlaydi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "'shell' har doim idempotent, 'command' esa yo'q (yadro parametrlarida alohida yoqilishi shart)",
      "'command' buyruqni bevosita xavfsiz chaqiradi (quvurlar '|', qayta yo'naltirishlar '>' va muhit o'zgaruvchilari ishlamaydi), 'shell' esa buyruqni to'liq /bin/sh orqali yurgizadi",
      "'command' faqat Windows da ishlaydi, 'shell' faqat Linux da (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 2
  },
  {
    "id": 10,
    "question": "Nega 'command' yoki 'shell' modullari o'rniga maxsus Ansible modullarini (apt, yum, copy, systemd) ishlatish tavsiya etiladi?",
    "options": [
      "Boshqa sababi yo'q (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Maxsus modullar idempotentlikni to'liq ta'minlaydi, 'command' va 'shell' esa har safar 'changed' holatini keltirib chiqaradi",
      "Maxsus modullar tezroq yuklanadi (protokol spetsifikatsiyasiga muvofiq emas)",
      "Maxsus modullar internet talab qilmaydi (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 11,
    "question": "Agar 'command' moduli faqat ma'lum bir fayl mavjud bo'lmagandagina bajarilishi kerak bo'lsa (idempotentlik uchun) qaysi parametr qo'shiladi?",
    "options": [
      "unless_present: /yo'l/fayl.txt (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "if_not_exists: /yo'l/fayl.txt",
      "creates: /yo'l/fayl.txt",
      "condition_file: /yo'l/fayl.txt"
    ],
    "answer": 2
  },
  {
    "id": 12,
    "question": "Agar 'command' moduli faqat ma'lum bir fayl mavjud bo'lsagina bajarilishi va u o'chib ketsa qayta bajarilmasligi uchun qaysi parametr qo'yiladi?",
    "options": [
      "only_if: /yo'l/fayl.txt",
      "removes: /yo'l/fayl.txt",
      "file_exists: /yo'l/fayl.txt",
      "delete_check: /yo'l/fayl.txt (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 1
  },
  {
    "id": 13,
    "question": "Ansible'da root imtiyozlariga o'tish (sudo huquqini olish) kalit so'zi qaysi?",
    "options": [
      "as_root: true",
      "become: true",
      "sudo: true (eskirgan deb topilgan)",
      "admin: true"
    ],
    "answer": 1
  },
  {
    "id": 14,
    "question": "Boshqariladigan serverlardan operatsion tizim, IP manzillar, CPU va xotira kabi ma'lumotlarni avtomatik yig'ish mexanizmi nima deb ataladi?",
    "options": [
      "System Info Gatherer (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Ansible Facts (gather_facts: true)",
      "Server Discovery (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Ansible Specs (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 1
  },
  {
    "id": 15,
    "question": "Faqat faktlarni (facts) terminalda ko'rish uchun qaysi ad-hoc modul chaqiriladi?",
    "options": [
      "ansible server_nomi -m setup",
      "ansible server_nomi -m gather",
      "ansible server_nomi -m info (yadro parametrlarida alohida yoqilishi shart)",
      "ansible server_nomi -m facts"
    ],
    "answer": 0
  },
  {
    "id": 16,
    "question": "Playbook bajarilishini tezlashtirish uchun faktlarni yig'ishni o'chirib qo'yish sozlamasi qaysi?",
    "options": [
      "skip_gathering: true",
      "no_facts: true",
      "gather_facts: false",
      "facts: off (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 2
  },
  {
    "id": 17,
    "question": "Vazifa (task) faqat ma'lum bir holat yuz bergandagina (masalan konfiguratsiya fayli o'zgarganda) bajarilishi uchun qaysi mexanizm ishlatiladi?",
    "options": [
      "Triggers va 'call: ...' (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Hooks va 'on_change: ...' (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Events va 'emit: ...' (yadro parametrlarida alohida yoqilishi shart)",
      "Handlers va 'notify: xizmatni_qayta_yoqish'"
    ],
    "answer": 3
  },
  {
    "id": 18,
    "question": "Bitta Playbook davomida bir nechta vazifalar ayni bitta handlerni notify qilsa, ushbu handler necha marta bajariladi?",
    "options": [
      "Bajarilmaydi (yadro parametrlarida alohida yoqilishi shart)",
      "Faqat bir marta (barcha tasklar tugagandan so'ng play oxirida)",
      "Ikki marta (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Har bir notify qilinganda bir martadan (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 19,
    "question": "Handlerlarni kutmasdan darhol zudlik bilan ishga tushirish uchun qaysi maxsus modul chaqiriladi?",
    "options": [
      "meta: flush_handlers",
      "handlers: execute_now (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "service: run_handlers",
      "system: trigger_handlers"
    ],
    "answer": 0
  },
  {
    "id": 20,
    "question": "Ansible'da ro'yxat bo'ylab takrorlanuvchi amallarni bajarish (loop) zamonaviy sintaksisi qaysi?",
    "options": [
      "loop: \"{{ mening_royxatim }}\"",
      "foreach: \"{{ mening_royxatim }}\" (faqat maxsus dasturiy ta'minot talab etiladi)",
      "for: \"{{ mening_royxatim }}\"",
      "with_items: \"{{ mening_royxatim }}\" (eskirgan usul)"
    ],
    "answer": 0
  },
  {
    "id": 21,
    "question": "Loop ichida joriy aylanayotgan element qiymatiga murojaat qilish o'zgaruvchisi qaysi?",
    "options": [
      "current (faqat mahalliy tarmoq segmentida amal qiladi)",
      "this",
      "element",
      "item"
    ],
    "answer": 3
  },
  {
    "id": 22,
    "question": "Vazifaning bajarilish shartini (conditional) tekshirish kalit so'zi qaysi?",
    "options": [
      "if: ansible_os_family == \"Debian\" (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "case: ansible_os_family == \"Debian\"",
      "when: ansible_os_family == \"Debian\"",
      "condition: ansible_os_family == \"Debian\""
    ],
    "answer": 2
  },
  {
    "id": 23,
    "question": "Vazifa chiqargan natijani (stdout, rc, changed) ushlab olib o'zgaruvchiga saqlash kalit so'zi qaysi?",
    "options": [
      "save_as: buyruq_natijasi",
      "output: buyruq_natijasi",
      "capture: buyruq_natijasi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "register: buyruq_natijasi"
    ],
    "answer": 3
  },
  {
    "id": 24,
    "question": "Ansible'da rollarning (Roles) standart to'liq katalog strukturasi qaysi papkalarni o'z ichiga oladi?",
    "options": [
      "playbooks/, inventories/, modules/ (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "code/, scripts/, config/, data/ (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "tasks/, handlers/, templates/, files/, vars/, defaults/, meta/",
      "src/, bin/, lib/, doc/ (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 2
  },
  {
    "id": 25,
    "question": "Yangi rolni barcha standart papkalari bilan noldan yaratish buyrug'i qaysi?",
    "options": [
      "ansible create-role rol_nomi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "ansible-galaxy role init rol_nomi",
      "ansible-playbook init-role rol_nomi",
      "ansible-role new rol_nomi"
    ],
    "answer": 1
  },
  {
    "id": 26,
    "question": "Rol ichidagi 'defaults/main.yml' va 'vars/main.yml' o'rtasidagi asosiy farq nima?",
    "options": [
      "'vars' o'chirilmaydi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "'defaults' faqat raqamlar bilan ishlaydi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Ikkalasi aynan bir xil ustuvorlikda (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "'defaults' eng past ustuvorlikka (precedence) ega va uni tashqaridan oson o'zgartirish mumkin, 'vars' esa juda yuqori ustuvorlikka ega"
    ],
    "answer": 3
  },
  {
    "id": 27,
    "question": "Ansible o'zgaruvchilari ustuvorligi (Variable Precedence) ierarxiyasida eng yuqori (barcha boshqalarni yenguvchi) ustuvorlik qaysi?",
    "options": [
      "role defaults (faqat maxsus dasturiy ta'minot talab etiladi)",
      "group_vars (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Extra vars (-e \"var=val\" buyruqlar satrida berilgan qiymatlar)",
      "Playbook vars (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 2
  },
  {
    "id": 28,
    "question": "Ansible o'zgaruvchilari orasida eng past (eng oson yengiluvchi) ustuvorlik qaysi?",
    "options": [
      "Role defaults (defaults/main.yml)",
      "inventory vars (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "host_vars (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "group_vars (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 29,
    "question": "Parollar, shaxsiy SSH kalitlar va maxfiy ma'lumotlarni AES-256 shifrlash orqali himoyalovchi Ansible vositasi qaysi?",
    "options": [
      "Ansible Secret",
      "Ansible Shield",
      "Ansible Lock (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Ansible Vault"
    ],
    "answer": 3
  },
  {
    "id": 30,
    "question": "Yangi shifrlangan fayl yaratish uchun qaysi Ansible Vault buyrug'i beriladi?",
    "options": [
      "ansible-vault encrypt-new maxfiy.yml (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "ansible encrypt maxfiy.yml",
      "ansible-vault new maxfiy.yml",
      "ansible-vault create maxfiy.yml"
    ],
    "answer": 3
  },
  {
    "id": 31,
    "question": "Mavjud ochiq matnli faylni shifrlash buyrug'i qaysi?",
    "options": [
      "ansible-vault encrypt fayl.yml",
      "ansible-vault secure fayl.yml",
      "ansible-vault lock fayl.yml (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "ansible-vault protect fayl.yml"
    ],
    "answer": 0
  },
  {
    "id": 32,
    "question": "Shifrlangan faylni tahrirlash buyrug'i qaysi?",
    "options": [
      "ansible-vault edit maxfiy.yml",
      "ansible-vault open maxfiy.yml",
      "ansible-vault modify maxfiy.yml",
      "ansible-vault nano maxfiy.yml (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 33,
    "question": "Playbook ishga tushirilganda Vault fayllarini ochish uchun parol faylini ko'rsatish bayrog'i qaysi?",
    "options": [
      "--key-file /yo'l/parol.txt (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "--vault-password-file /yo'l/parol.txt (yoki --ask-vault-pass)",
      "--secret-file /yo'l/parol.txt (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "--pass-file /yo'l/parol.txt (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 34,
    "question": "Ansible'da Jinja2 shablonlarini (template) o'zgaruvchilar bilan to'ldirib serverga joylashtirish moduli qaysi?",
    "options": [
      "render moduli",
      "jinja moduli",
      "copy moduli (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "template moduli"
    ],
    "answer": 3
  },
  {
    "id": 35,
    "question": "Ansible'da 'copy' va 'template' modullari o'rtasidagi asosiy farq nima?",
    "options": [
      "'copy' faqat Linuxda ishlaydi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Hech qanday farqi yo'q (faqat mahalliy tarmoq segmentida amal qiladi)",
      "'template' fayllarni siqib uzatadi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "'copy' faylni qanday bo'lsa shundayligicha (literal) ko'chiradi, 'template' esa Jinja2 andozasidagi o'zgaruvchilarni hisoblab generatsiya qilib ko'chiradi"
    ],
    "answer": 3
  },
  {
    "id": 36,
    "question": "Bir vaqtning o'zida parallel boshqarilishi mumkin bo'lgan serverlar sonini belgilovchi parametr qaysi (standarti 5 ta)?",
    "options": [
      "forks = 50 (ansible.cfg faylida)",
      "threads = 50 (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "parallel = 50 (faqat maxsus dasturiy ta'minot talab etiladi)",
      "concurrency = 50 (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 0
  },
  {
    "id": 37,
    "question": "SSH ulanish tezligini sezilarli darajada oshiruvchi, bir nechta SSH sessiyalarini bitta ulanishda yurgizuvchi sozlama qaysi?",
    "options": [
      "pipelining = true (ansible.cfg dagi ssh_connection bo'limida)",
      "speedup = true (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "ssh_fast = true (protokol spetsifikatsiyasiga muvofiq emas)",
      "reuse_ssh = true (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 0
  },
  {
    "id": 38,
    "question": "Katta klasterdagi serverlarni rolling-update tarzda bosqichma-bosqich (masalan, bir vaqtda faqat 20% serverlarda) yangilash kalit so'zi qaysi?",
    "options": [
      "step_by_step: 20%",
      "batch: 2 (faqat mahalliy tarmoq segmentida amal qiladi)",
      "serial: \"20%\" (yoki serial: 2)",
      "chunk: 2 (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 39,
    "question": "Barcha serverlar uchun emas, faqat bitta serverda bir marta bajarilishi kerak bo'lgan vazifa (masalan bazani migratsiya qilish) uchun qaysi kalit so'z qo'yiladi?",
    "options": [
      "first_only: true",
      "once: true (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "run_once: true",
      "single_run: true"
    ],
    "answer": 2
  },
  {
    "id": 40,
    "question": "Vazifani maqsadli serverda emas, boshqaruvchi (control node / localhost) serverida yoki boshqa aniq serverda bajarish uchun qaysi parametr qo'yiladi?",
    "options": [
      "switch_to: localhost",
      "delegate_to: localhost",
      "execute_at: localhost",
      "run_on: localhost (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 41,
    "question": "Boshqariladigan serverda foydalanuvchi hisobini yaratish, guruhga qo'shish va SSH kalitini biriktirish moduli qaysi?",
    "options": [
      "account moduli (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "auth_user moduli (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "adduser moduli (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "user moduli va authorized_key moduli"
    ],
    "answer": 3
  },
  {
    "id": 42,
    "question": "Linux tizimida xizmatlarni (systemd services) yoqish, o'chirish, restart qilish va avtomatik yuklanishini boshqarish moduli qaysi?",
    "options": [
      "daemon moduli (protokol spetsifikatsiyasiga muvofiq emas)",
      "init moduli (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "systemd moduli (yoki service moduli)",
      "process moduli (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 2
  },
  {
    "id": 43,
    "question": "Debian/Ubuntu tizimlarida paketlarni o'rnatish, o'chirish va repozitoriyalarni yangilash moduli qaysi?",
    "options": [
      "package_deb moduli",
      "deb moduli",
      "apt moduli",
      "dpkg moduli (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 44,
    "question": "RHEL/CentOS/Rocky tizimlarida paketlarni boshqarish zamonaviy moduli qaysi?",
    "options": [
      "rpm moduli",
      "rhel_pkg moduli",
      "redhat moduli (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "dnf moduli (yoki yum)"
    ],
    "answer": 3
  },
  {
    "id": 45,
    "question": "Operatsion tizim turidan qat'i nazar, umumiy paket menejerini avtomatik tanlab paket o'rnatuvchi universal modul qaysi?",
    "options": [
      "os_package moduli",
      "universal_pkg moduli",
      "install moduli (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "package moduli"
    ],
    "answer": 3
  },
  {
    "id": 46,
    "question": "Serverdagi fayl yoki papkaning ruxsatlarini (chmod), egasini (chown) va mavjudligini boshqarish moduli qaysi?",
    "options": [
      "path moduli",
      "filesystem moduli",
      "chmod moduli (faqat mahalliy tarmoq segmentida amal qiladi)",
      "file moduli"
    ],
    "answer": 3
  },
  {
    "id": 47,
    "question": "Serverdagi matnli fayl ichida aniq bir qator borligini kafolatlash (yoki almashtirish) uchun eng mashhur modul qaysi?",
    "options": [
      "lineinfile moduli",
      "append_line moduli (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "replace moduli",
      "textfile moduli"
    ],
    "answer": 0
  },
  {
    "id": 48,
    "question": "Matnli fayl ichidagi ma'lum bir qolipga (regex) to'g'ri keluvchi barcha so'zlarni almashtirish moduli qaysi?",
    "options": [
      "replace moduli",
      "sed moduli",
      "regex_replace moduli (faqat mahalliy tarmoq segmentida amal qiladi)",
      "substitute moduli"
    ],
    "answer": 0
  },
  {
    "id": 49,
    "question": "Web orqali (URL dan) fayllarni yuklab olish (wget yoki curl kabi) moduli qaysi?",
    "options": [
      "fetch_url moduli",
      "download moduli (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "get_url moduli",
      "curl moduli"
    ],
    "answer": 2
  },
  {
    "id": 50,
    "question": "Masofaviy boshqarilayotgan serverdan faylni boshqaruvchi (control node) serveriga yuklab olib kelish moduli qaysi?",
    "options": [
      "fetch moduli",
      "pull moduli",
      "retrieve moduli (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "download_back moduli"
    ],
    "answer": 0
  },
  {
    "id": 51,
    "question": "Ansible'da 'block', 'rescue' va 'always' konstruksiyasining vazifasi nima?",
    "options": [
      "Dasturlashdagi try-except-finally kabi xatoliklarni ushlab qolish va xatolik yuz berganda qutqaruvchi vazifalarni bajarish",
      "Serverlarni guruhlash (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Parollarni shifrlash (yadro parametrlarida alohida yoqilishi shart)",
      "Faqat loglarni arxivlash (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 52,
    "question": "Vazifa xato bilan tugagan deb hisoblanish shartini qo'lda sozlash parametri qaysi?",
    "options": [
      "error_if: \"'FATAL' in natija\" (yadro parametrlarida alohida yoqilishi shart)",
      "check_error: \"...\" (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "failed_when: \"'FATAL' in natija.stderr\"",
      "fail_condition: \"...\" (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 53,
    "question": "Vazifa har doim muvaffaqiyatli bajarilsa ham, u tizim holatini o'zgartirmagan deb ko'rsatish (changed: false qilish) parametri qaysi?",
    "options": [
      "skip_change: true",
      "is_changed: no",
      "no_diff: true (faqat mahalliy tarmoq segmentida amal qiladi)",
      "changed_when: false"
    ],
    "answer": 3
  },
  {
    "id": 54,
    "question": "O'zgaruvchi qiymatini yoki matnli xabarni terminalga chiqarib debug qilish moduli qaysi?",
    "options": [
      "log moduli (protokol spetsifikatsiyasiga muvofiq emas)",
      "print moduli (faqat maxsus dasturiy ta'minot talab etiladi)",
      "debug moduli (debug: var=o'zgaruvchi yoki debug: msg=\"...\")",
      "echo moduli (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 55,
    "question": "Ansible buyruqlar satrida SSH ulanishining to'liq past darajadagi tafsilotlarini ko'rish uchun qaysi bayroq beriladi?",
    "options": [
      "--trace-ssh",
      "--debug-all",
      "-v (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "-vvvv (to'rtta v harfi)"
    ],
    "answer": 3
  },
  {
    "id": 56,
    "question": "Masofaviy serverni xavfsiz qayta yuklash (reboot qilish) va u qayta tarmoqqa chiqib tayyor bo'lishini kutuvchi maxsus modul qaysi?",
    "options": [
      "restart_host moduli",
      "power_cycle moduli (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "system_restart moduli",
      "reboot moduli"
    ],
    "answer": 3
  },
  {
    "id": 57,
    "question": "Serverda ma'lum bir port (masalan 3306 yoki 80) ochilishini yoki ma'lum bir fayl paydo bo'lishini kutib turuvchi modul qaysi?",
    "options": [
      "wait_for moduli (masalan wait_for: port=80 delay=10 timeout=300)",
      "probe_port moduli (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "sleep_until moduli (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "hold_on moduli (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 58,
    "question": "Fayl haqida to'liq ma'lumot (mavjudligi, egasi, hajmi, md5 heshi) olish uchun qaysi modul chaqiriladi?",
    "options": [
      "inspect_file moduli",
      "ls moduli",
      "stat moduli",
      "file_info moduli (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 59,
    "question": "Tar.gz yoki ZIP arxivlarni serverda ochish (uncompress) uchun qaysi modul ishlatiladi?",
    "options": [
      "extract moduli",
      "unzip moduli (protokol spetsifikatsiyasiga muvofiq emas)",
      "untar moduli",
      "unarchive moduli"
    ],
    "answer": 3
  },
  {
    "id": 60,
    "question": "Serverda cron jadvaliga yangi rejalashtirilgan vazifa qo'shish yoki o'chirish moduli qaysi?",
    "options": [
      "scheduler moduli (yadro parametrlarida alohida yoqilishi shart)",
      "crontab moduli",
      "cron moduli",
      "timer moduli"
    ],
    "answer": 2
  },
  {
    "id": 61,
    "question": "Git omboridan kodni serverga klonlab olish yoki yangilash moduli qaysi?",
    "options": [
      "clone moduli (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "git moduli",
      "vcs moduli",
      "git_repo moduli"
    ],
    "answer": 1
  },
  {
    "id": 62,
    "question": "REST API ga HTTP so'rovlar (GET, POST, PUT, DELETE) yuborish va javob kodini tekshirish moduli qaysi?",
    "options": [
      "rest moduli",
      "http moduli",
      "curl moduli (protokol spetsifikatsiyasiga muvofiq emas)",
      "uri moduli"
    ],
    "answer": 3
  },
  {
    "id": 63,
    "question": "Playbook ichida faqat ma'lum bir vazifalarni tanlab ishga tushirish uchun qaysi mexanizm ishlatiladi?",
    "options": [
      "Teglar (tags) va '--tags teg_nomi' bayrog'i",
      "Faqat nomlar bo'yicha qidirish (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Faqat alohida faylga bo'lish",
      "Faqat line raqamlari orqali (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 64,
    "question": "Vazifaga 'always' tegi (tags: ['always']) berilsa nima yuz beradi?",
    "options": [
      "Qaysi teglar tanlanishidan qat'i nazar, ushbu vazifa har doim bajariladi (agar maxsus --skip-tags always berilmagan bo'lsa)",
      "Vazifa hech qachon ishlamaydi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Vazifa faqat root huquqida ishlaydi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Vazifa har 1 soniyada takrorlanadi (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 0
  },
  {
    "id": 65,
    "question": "Vazifaga 'never' tegi berilsa nima yuz beradi?",
    "options": [
      "Vazifa butunlay o'chiriladi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Ushbu vazifa standart holatda hech qachon bajarilmaydi, faqat uning tegi buyruqlar satrida aniq ko'rsatilgandagina bajariladi",
      "Playbook to'xtaydi (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Vazifa xatolik beradi (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 1
  },
  {
    "id": 66,
    "question": "Ansible'da boshqaruvchi kompyuterdagi faylni o'qib uning tarkibini o'zgaruvchiga o'zlashtirish qaysi lookup orqali qilinadi?",
    "options": [
      "read_file('/yo'l/fayl.txt')",
      "lookup('file', '/yo'l/fayl.txt')",
      "import_file('/yo'l/fayl.txt')",
      "file.get('/yo'l/fayl.txt') (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 67,
    "question": "Boshqaruvchi kompyuterning muhit o'zgaruvchisini Playbook ichida o'qish lookup'i qaysi?",
    "options": [
      "get_env('...') (faqat mahalliy tarmoq segmentida amal qiladi)",
      "lookup('env', 'O'ZGARUVCHI_NOMI')",
      "env('O'ZGARUVCHI_NOMI') (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "$ENV.O'ZGARUVCHI (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 68,
    "question": "Jinja2 da agar o'zgaruvchi aniqlanmagan bo'lsa unga standart qiymat berish filtri qaysi?",
    "options": [
      "{{ mening_var or 'standart_qiymat' }}",
      "{{ default(mening_var, '...') }} (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "{{ mening_var | default('standart_qiymat') }}",
      "{{ mening_var ?? 'standart' }}"
    ],
    "answer": 2
  },
  {
    "id": 69,
    "question": "Jinja2 da agar o'zgaruvchi berilmagan bo'lsa darhol xatolik chiqarib Playbook'ni to'xtatish filtri qaysi?",
    "options": [
      "{{ mening_var | mandatory }}",
      "{{ mening_var | strict }} (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "{{ mening_var | required }}",
      "{{ must_have(mening_var) }}"
    ],
    "answer": 0
  },
  {
    "id": 70,
    "question": "Jinja2 da obyektni chiroyli va o'qilishi qulay YAML formatiga aylantirish filtri qaysi?",
    "options": [
      "{{ to_yaml_format(mening_obyekt) }}",
      "{{ mening_obyekt | yaml }}",
      "{{ mening_obyekt | to_nice_yaml }}",
      "{{ mening_obyekt | as_yaml }} (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 2
  },
  {
    "id": 71,
    "question": "Jinja2 da matnni Base64 dan dekodlash filtri qaysi?",
    "options": [
      "{{ from_base64(matn) }} (faqat mahalliy tarmoq segmentida amal qiladi)",
      "{{ shifrlangan_matn | unbase64 }}",
      "{{ shifrlangan_matn | b64decode }}",
      "{{ decode_base64(matn) }}"
    ],
    "answer": 2
  },
  {
    "id": 72,
    "question": "Parolni Linux /etc/shadow uchun SHA-512 heshiga aylantiruvchi Jinja2 filtri qaysi?",
    "options": [
      "{{ xom_parol | password_hash('sha512') }}",
      "{{ hash_password(xom_parol) }} (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "{{ shadow_hash(xom_parol) }}",
      "{{ xom_parol | sha512 }} (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 0
  },
  {
    "id": 73,
    "question": "Ansible'da guruhlar ichida boshqa guruhlarni birlashtirish (Children groups) INI formatida qanday belgilanadi?",
    "options": [
      "[umumiy_guruh:members] (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "[umumiy_guruh:includes] (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "[umumiy_guruh:subgroups] (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "[umumiy_guruh:children]\nwebserverlar\ndatabases"
    ],
    "answer": 3
  },
  {
    "id": 74,
    "question": "Butun bir serverlar guruhi uchun umumiy o'zgaruvchilarni inventory ichida belgilash INI sintaksisi qaysi?",
    "options": [
      "[webserverlar:vars]\nhttp_port=80",
      "[webserverlar:env]",
      "[webserverlar:variables] (faqat mahalliy tarmoq segmentida amal qiladi)",
      "[webserverlar:settings]"
    ],
    "answer": 0
  },
  {
    "id": 75,
    "question": "Ansible loyihasida alohida fayllarda guruhlar uchun o'zgaruvchilar saqlanadigan standart katalog qaysi?",
    "options": [
      "group_vars/ papkasi (masalan group_vars/webserverlar.yml)",
      "inventory_vars/ papkasi (protokol spetsifikatsiyasiga muvofiq emas)",
      "vars/groups/ papkasi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "configs/groups/ papkasi (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 0
  },
  {
    "id": 76,
    "question": "Alohida aniq bitta xost uchun o'zgaruvchilar saqlanadigan standart katalog qaysi?",
    "options": [
      "host_vars/ papkasi (masalan host_vars/server1.yml)",
      "hosts_config/ papkasi (yadro parametrlarida alohida yoqilishi shart)",
      "node_vars/ papkasi (yadro parametrlarida alohida yoqilishi shart)",
      "vars/hosts/ papkasi (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 77,
    "question": "Ansible konfiguratsiya fayllari (ansible.cfg) qidirilish tartibida eng yuqori ustuvorlikka ega bo'lgan joy qaysi?",
    "options": [
      "ANSIBLE_CONFIG muhit o'zgaruvchisida ko'rsatilgan fayl yo'li",
      "/etc/ansible/ansible.cfg (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Joriy ishchi katalogdagi ./ansible.cfg (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Foydalanuvchi uy katalogidagi ~/.ansible.cfg (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 78,
    "question": "Agar ANSIBLE_CONFIG o'zgaruvchisi bo'lmasa, qaysi ansible.cfg fayli ustuvor hisoblanadi?",
    "options": [
      "/etc/ansible/ansible.cfg (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Joriy loyiha ishchi katalogidagi ./ansible.cfg",
      "/usr/share/ansible.cfg (faqat mahalliy tarmoq segmentida amal qiladi)",
      "~/.ansible.cfg (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 1
  },
  {
    "id": 79,
    "question": "Ansible'da SSH orqali yangi serverga birinchi marta ulanganda 'host key checking' so'rovini o'chirish sozlamasi qaysi?",
    "options": [
      "ssh_ignore_keys = True (protokol spetsifikatsiyasiga muvofiq emas)",
      "host_key_checking = False (ansible.cfg faylida)",
      "disable_known_hosts = 1 (protokol spetsifikatsiyasiga muvofiq emas)",
      "strict_host_key = off (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 80,
    "question": "Nega ishlab chiqarishda (production) 'host_key_checking = False' qilish xavfsizlik nuqtai nazaridan tavsiya etilmaydi?",
    "options": [
      "Server parolini o'chiradi (protokol spetsifikatsiyasiga muvofiq emas)",
      "Man-in-the-Middle (MitM) orqali soxta serverga ulanib qolish xavfiga yo'l ochadi",
      "Fayllarni shikastlaydi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "SSH tezligini tushirib yuboradi (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 1
  },
  {
    "id": 81,
    "question": "Ansible Collections (kolleksiyalar) nima?",
    "options": [
      "Faqat pullik plaginlar (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Serverlar ro'yxati (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Modullar, plaginlar, rollar va hujjatlarni yagona nomlar maydonida (namespace.collection) birlashtiruvchi zamonaviy tarqatish formati",
      "Zaxira nusxalari (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 2
  },
  {
    "id": 82,
    "question": "Ansible Galaxy orqali kolleksiyani o'rnatish buyrug'i qaysi?",
    "options": [
      "ansible-galaxy get community.general",
      "ansible-pkg install community.general",
      "ansible-galaxy collection install community.general",
      "ansible install-collection community.general (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 83,
    "question": "Loyiha uchun barcha kerakli rol va kolleksiyalarni bitta faylda e'lon qilib o'rnatish fayli qaysi?",
    "options": [
      "ansible-deps.yml",
      "galaxy.config (faqat mahalliy tarmoq segmentida amal qiladi)",
      "requirements.yml fayli",
      "dependencies.yml"
    ],
    "answer": 2
  },
  {
    "id": 84,
    "question": "Ansible kodlarini sifat, xavfsizlik va eng yaxshi amaliyotlar bo'yicha statik tekshiruvchi asosiy linter vositasi qaysi?",
    "options": [
      "ansible-check (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "playbook-validator",
      "ansible-lint",
      "yamllint (faqat sintaksis uchun)"
    ],
    "answer": 2
  },
  {
    "id": 85,
    "question": "Ansible rollarini Docker, Vagrant yoki virtual mashinalarda avtomatlashtirilgan tarzda to'liq sinovdan o'tkazuvchi freymvork qaysi?",
    "options": [
      "Pytest-ansible",
      "Testinfra (protokol spetsifikatsiyasiga muvofiq emas)",
      "Molecule",
      "ServerSpec"
    ],
    "answer": 2
  },
  {
    "id": 86,
    "question": "Molecule test senariysida sinov qadami qaysi faylda sozlanadi?",
    "options": [
      "molecule.json (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "test-plan.yml (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      ".molecule.cfg (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "molecule/default/molecule.yml"
    ],
    "answer": 3
  },
  {
    "id": 87,
    "question": "Ansible Tower ning ochiq kodli (upstream) bepul hamjamiyat versiyasi nima deb ataladi?",
    "options": [
      "AWX",
      "Ansible Open (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "RedHat Controller",
      "FreeTower"
    ],
    "answer": 0
  },
  {
    "id": 88,
    "question": "AWX / Ansible Tower ning asosiy vazifasi nima?",
    "options": [
      "Ansible playbooklarini veb-interfeys, REST API, RBAC ruxsatlar, jadvallar va audit orqali markazlashgan korporativ boshqarish",
      "Server xotirasini monitoring qilish (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Faqat yangi modullar yozish (protokol spetsifikatsiyasiga muvofiq emas)",
      "Linux yadrosini yangilash (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 0
  },
  {
    "id": 89,
    "question": "AWS EC2 dagi barcha instanslarni teglari bo'yicha avtomatik topib dinamik inventar yaratuvchi zamonaviy plagin qaysi?",
    "options": [
      "ec2.py skripti (eskirgan)",
      "cloud_fetcher (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "aws_inventory.sh (faqat maxsus dasturiy ta'minot talab etiladi)",
      "amazon.aws.aws_ec2 inventar plagini"
    ],
    "answer": 3
  },
  {
    "id": 90,
    "question": "Dinamik inventar plaginlari konfiguratsiya fayllari odatda qanday nomlanishi shart?",
    "options": [
      "har qanday fayl (protokol spetsifikatsiyasiga muvofiq emas)",
      "faqat aws.json (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "faqat dynamic.ini (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "fayl_nomi.aws_ec2.yml (yoki tegishli plagin kengaytmasi bilan tugashi shart)"
    ],
    "answer": 3
  },
  {
    "id": 91,
    "question": "Playbook ishga tushganda foydalanuvchidan terminalda interaktiv qiymat (masalan parol) so'rab olish bo'limi qaysi?",
    "options": [
      "ask_input bo'limi",
      "vars_prompt bo'limi",
      "read_vars bo'limi",
      "interactive_vars bo'limi (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 92,
    "question": "Boshqarilayotgan serverda maxsus (custom) faktlar joylashtiriladigan standart katalog qaysi?",
    "options": [
      "/var/lib/ansible/facts/ (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "/opt/ansible/custom/ (yadro parametrlarida alohida yoqilishi shart)",
      "/etc/ansible/facts.d/ (*.fact fayllari)",
      "/etc/facts/ (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 93,
    "question": "Playbook'da ma'lum bir vazifani bajarishda kutilmagan xatolik yuz bersa ham butun Playbook to'xtamasligi uchun qaysi parametr beriladi?",
    "options": [
      "continue_on_fail: true",
      "allow_failure: true (faqat maxsus dasturiy ta'minot talab etiladi)",
      "ignore_errors: true",
      "skip_error: on"
    ],
    "answer": 2
  },
  {
    "id": 94,
    "question": "Vazifaning qancha vaqt ichida bajarilishini maksimal cheklash (timeout) parametri qaysi?",
    "options": [
      "async va poll (masalan: async: 300, poll: 5)",
      "deadline: 300 (yadro parametrlarida alohida yoqilishi shart)",
      "timeout: 300 (yadro parametrlarida alohida yoqilishi shart)",
      "max_time: 300 (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 0
  },
  {
    "id": 95,
    "question": "Vazifani fonga (asinxron) yuborib, uning tugashini kutmasdan ('fire and forget') darhol keyingi vazifaga o'tib ketish uchun poll qanday belgilanadi?",
    "options": [
      "background: true (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "poll: false",
      "async: 300, poll: 0",
      "async: 300, poll: -1"
    ],
    "answer": 2
  },
  {
    "id": 96,
    "question": "Oldinroq fonga yuborilgan asinxron vazifaning holatini keyinchalik tekshirib olish uchun qaysi modul ishlatiladi?",
    "options": [
      "check_async moduli (protokol spetsifikatsiyasiga muvofiq emas)",
      "async_status moduli (jid parametri orqali)",
      "task_status moduli (faqat mahalliy tarmoq segmentida amal qiladi)",
      "poll_status moduli (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 97,
    "question": "Ansible'da 'linear' va 'free' bajarish strategiyalari (strategy: free) o'rtasidagi farq nima?",
    "options": [
      "Ikkalasi aynan bir xil ishlaydi (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "'linear' har bir vazifani barcha serverlar tugatishini kutib birin-ketin o'tadi, 'free' esa har bir serverga vazifalarni mustaqil maksimal tezlikda bajarishga ruxsat beradi",
      "'free' bepul versiyada ishlaydi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "'linear' xatoliklarni yashiradi (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 1
  },
  {
    "id": 98,
    "question": "Serverda iptables yoki ufw fayrvol qoidalarini boshqarish modullari qaysilar?",
    "options": [
      "iptables moduli va ufw moduli (yoki firewalld)",
      "sec_rule moduli (faqat mahalliy tarmoq segmentida amal qiladi)",
      "netfilter moduli (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "firewall_core moduli (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 0
  },
  {
    "id": 99,
    "question": "Lokal faylni masofaviy serverga sinxronlashtirishda tezkor rsync mexanizmidan foydalanuvchi modul qaysi?",
    "options": [
      "synchronize moduli",
      "sync_files moduli (protokol spetsifikatsiyasiga muvofiq emas)",
      "delta_copy moduli",
      "rsync moduli"
    ],
    "answer": 0
  },
  {
    "id": 100,
    "question": "Docker konteynerlarini Ansible orqali to'g'ridan-to'g'ri boshqarish (ishga tushirish, to'xtatish) moduli qaysi?",
    "options": [
      "community.docker.docker_container",
      "docker_manage moduli",
      "docker_service moduli (yadro parametrlarida alohida yoqilishi shart)",
      "container_run moduli"
    ],
    "answer": 0
  },
  {
    "id": 101,
    "question": "Docker Compose fayllarini Ansible orqali yurgizish moduli qaysi?",
    "options": [
      "docker_stack (yadro parametrlarida alohida yoqilishi shart)",
      "compose_runner (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "community.docker.docker_compose_v2",
      "docker_compose moduli"
    ],
    "answer": 2
  },
  {
    "id": 102,
    "question": "PostgreSQL ma'lumotlar bazasida yangi baza yoki foydalanuvchi yaratish modullari qaysilar?",
    "options": [
      "community.postgresql.postgresql_db va postgresql_user",
      "pg_database moduli (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "sql_manage moduli (faqat maxsus dasturiy ta'minot talab etiladi)",
      "postgres_admin moduli (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 103,
    "question": "MySQL bazasini boshqarish rasmiy kolleksiyasi qaysi?",
    "options": [
      "mysql_admin (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "community.mysql (mysql_db, mysql_user)",
      "ansible.mysql (faqat mahalliy tarmoq segmentida amal qiladi)",
      "sql.mysql (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 1
  },
  {
    "id": 104,
    "question": "Kubernetes manifestlarini Ansible orqali qo'llash moduli qaysi?",
    "options": [
      "kube_manifest moduli",
      "k8s_apply moduli",
      "k8s_resource (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "kubernetes.core.k8s"
    ],
    "answer": 3
  },
  {
    "id": 105,
    "question": "Helm chartlarini Ansible orqali o'rnatish va yangilash moduli qaysi?",
    "options": [
      "helm_package",
      "helm_install moduli",
      "kubernetes.core.helm",
      "kube_helm moduli (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 106,
    "question": "Ansible'da bitta vazifani muvaffaqiyatli bo'lgunicha bir necha marta qayta urinish (until / retries / delay) sintaksisi qaysi?",
    "options": [
      "repeat_while: failed (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "register: res\nuntil: res is not failed\nretries: 5\ndelay: 10",
      "retry_count: 5\nwait: 10 (faqat maxsus dasturiy ta'minot talab etiladi)",
      "loop_until: success\nmax: 5 (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 107,
    "question": "Ansible'da 'assert' moduli nima maqsadda ishlatiladi?",
    "options": [
      "Parollarni tekshirish (protokol spetsifikatsiyasiga muvofiq emas)",
      "Berilgan shartlar to'g'riligini tekshirish va agar shart bajarilmasa maxsus xabar bilan Playbook'ni to'xtatish",
      "Serverni qayta yuklash (yadro parametrlarida alohida yoqilishi shart)",
      "Fayllarni solishtirish (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 108,
    "question": "Ansible'da 'fail' moduli nima qiladi?",
    "options": [
      "Ko'rsatilgan maxsus xatolik matni bilan Playbook ijrosini majburan to'xtatadi",
      "Keshni tozalaydi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Serverni o'chiradi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Barcha o'zgarishlarni bekor qiladi (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 109,
    "question": "Ansible'da o'zgaruvchining turi ro'yxat (list) ekanligini Jinja2 da tekshirish testi qaysi?",
    "options": [
      "when: mening_var.is_array()",
      "when: mening_var is iterable",
      "when: mening_var is list (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "when: type(mening_var) == 'list'"
    ],
    "answer": 1
  },
  {
    "id": 110,
    "question": "O'zgaruvchi umuman e'lon qilingan yoki yo'qligini tekshirish testi qaysi?",
    "options": [
      "when: has_var(mening_var) (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "when: mening_var is defined (yoki is not defined)",
      "when: exists(mening_var) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "when: mening_var != null (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 111,
    "question": "Matnli o'zgaruvchi bo'sh emasligini tekshirish testi qaysi?",
    "options": [
      "when: not_empty(mening_var) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "when: mening_var is present (faqat maxsus dasturiy ta'minot talab etiladi)",
      "when: mening_var != '' (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "when: mening_var is not none and mening_var | length > 0"
    ],
    "answer": 3
  },
  {
    "id": 112,
    "question": "Ansible Vault'da bitta fayl ichidagi faqat bitta aniq o'zgaruvchi qiymatini shifrlash (Vault ID bilan) nima deb ataladi?",
    "options": [
      "In-line Vault (ansible-vault encrypt_string)",
      "Var Shield (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Partial Vault (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Key Encryption (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 113,
    "question": "'ansible-vault encrypt_string' buyrug'ining afzalligi nima?",
    "options": [
      "Butun YAML faylini emas, faqat parolni shifrlab qolgan konfiguratsiyani Git'da ochiq va o'qilishi qulay qilib qoldirish",
      "Tezroq yuklanish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Parolni xotirada saqlamaslik (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Shifrlashni o'chirib qo'yish (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 0
  },
  {
    "id": 114,
    "question": "Ansible'da bir nechta turli parollarga ega bo'lgan Vault fayllarini boshqarish uchun qaysi mexanizm ishlatiladi?",
    "options": [
      "Key Rings (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Multi-Key Vault (yadro parametrlarida alohida yoqilishi shart)",
      "Vault IDs (--vault-id dev@prompt, --vault-id prod@parol_fayl)",
      "Dual Password Mode (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 2
  },
  {
    "id": 115,
    "question": "Shifrlangan faylning parolini yangilash (rekey qilish) buyrug'i qaysi?",
    "options": [
      "ansible-vault reset-key maxfiy.yml",
      "ansible-vault rekey maxfiy.yml",
      "ansible-vault change-password maxfiy.yml (faqat maxsus dasturiy ta'minot talab etiladi)",
      "ansible-vault update-pass maxfiy.yml"
    ],
    "answer": 1
  },
  {
    "id": 116,
    "question": "Masofaviy Windows serverlarini boshqarish uchun Ansible qaysi protokoldan foydalanadi?",
    "options": [
      "Telnet (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "RDP (Remote Desktop) (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "SMB/CIFS (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "WinRM (Windows Remote Management) yoki SSH for Windows"
    ],
    "answer": 3
  },
  {
    "id": 117,
    "question": "Windows serverlari bilan ishlash uchun inventory'da ulanish turi qanday belgilanadi?",
    "options": [
      "ansible_connection=winrm",
      "ansible_connection=rdp (yadro parametrlarida alohida yoqilishi shart)",
      "ansible_connection=windows",
      "ansible_connection=powershell"
    ],
    "answer": 0
  },
  {
    "id": 118,
    "question": "Windows da paketlarni o'rnatish uchun Ansible'ning maxsus moduli qaysi?",
    "options": [
      "windows_pkg (yadro parametrlarida alohida yoqilishi shart)",
      "win_apt (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "win_install (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "ansible.windows.win_chocolatey (yoki win_package)"
    ],
    "answer": 3
  },
  {
    "id": 119,
    "question": "Windows serverida xizmatlarni boshqarish moduli qaysi?",
    "options": [
      "ansible.windows.win_service",
      "service_windows (protokol spetsifikatsiyasiga muvofiq emas)",
      "win_systemd (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "win_daemon (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 120,
    "question": "Windows fayl tizimida katalog yaratish yoki ruxsatlarni boshqarish moduli qaysi?",
    "options": [
      "windows_fs",
      "ansible.windows.win_file",
      "win_chmod (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "win_dir (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 121,
    "question": "Ansible'da dinamik inventar skriptlari o'rniga inventar plaginlarini ishlatish nega tavsiya etiladi?",
    "options": [
      "Skriptlar faqat Python 2 da ishlaydi (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Plaginlar tezroq ishlaydi, keshlanishni qo'llab-quvvatlaydi va YAML konfiguratsiyasi orqali boshqariladi",
      "Skriptlar taqiqlangan (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Plaginlar pullik bo'lgani uchun (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 1
  },
  {
    "id": 122,
    "question": "Inventory faylida xost uchun maxsus SSH portini (standart 22 bo'lmagan) ko'rsatuvchi parametr qaysi?",
    "options": [
      "ssh_custom_port=2222 (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "ansible_ssh_port=2222 (eskirgan)",
      "port=2222",
      "ansible_port=2222"
    ],
    "answer": 3
  },
  {
    "id": 123,
    "question": "Inventory faylida ulanish uchun maxsus SSH foydalanuvchisini ko'rsatish parametri qaysi?",
    "options": [
      "remote_username=ubuntu",
      "user=ubuntu (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "ansible_ssh_user=ubuntu (eskirgan)",
      "ansible_user=ubuntu"
    ],
    "answer": 3
  },
  {
    "id": 124,
    "question": "Inventory faylida aniq SSH shaxsiy kalit faylini ko'rsatish parametri qaysi?",
    "options": [
      "ansible_key=/yo'l/id_rsa (yadro parametrlarida alohida yoqilishi shart)",
      "ssh_identity_file=/yo'l/id_rsa",
      "private_key=/yo'l/id_rsa (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "ansible_ssh_private_key_file=/yo'l/id_rsa"
    ],
    "answer": 3
  },
  {
    "id": 125,
    "question": "Inventory'dagi xost nomidan farqli bo'lgan haqiqiy IP manzilni ko'rsatish parametri qaysi?",
    "options": [
      "real_ip=192.168.1.50",
      "ansible_host=192.168.1.50",
      "ip_address=192.168.1.50 (faqat mahalliy tarmoq segmentida amal qiladi)",
      "ansible_ip=192.168.1.50"
    ],
    "answer": 1
  },
  {
    "id": 126,
    "question": "Ansible'da 'set_fact' modulining vazifasi nima?",
    "options": [
      "Server vaqtini o'zgartirish (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Faktlarni o'chirish (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Faylni tahrirlash (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Playbook bajarilish vaqtida dinamik ravishda yangi fakt yoki o'zgaruvchi yaratish va uni keyingi vazifalarda ishlatish"
    ],
    "answer": 3
  },
  {
    "id": 127,
    "question": "Ansible'da 'include_tasks' va 'import_tasks' o'rtasidagi asosiy farq nima?",
    "options": [
      "'include_tasks' tezroq ishlaydi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Hech qanday farqi yo'q (protokol spetsifikatsiyasiga muvofiq emas)",
      "'import_tasks' faqat bitta marta ishlaydi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "'import_tasks' statik bo'lib Playbook tahlil qilinayotganda yuklanadi, 'include_tasks' esa dinamik bo'lib faqat ijro vaqtida (runtime) yuklanadi"
    ],
    "answer": 3
  },
  {
    "id": 128,
    "question": "'import_role' va 'include_role' o'rtasidagi farq nima?",
    "options": [
      "'include_role' faqat sinov uchun (faqat maxsus dasturiy ta'minot talab etiladi)",
      "'import_role' rollarni o'chiradi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "'import_role' statik tahlil qilinadi, 'include_role' esa vazifalar bajarilayotgan paytda dinamik yuklanadi (sikllar ichida ishlatish mumkin)",
      "Ikkalasi aynan bir xil (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 2
  },
  {
    "id": 129,
    "question": "Barcha vazifalar bajarilishiga ketgan aniq vaqtni o'lchash va sekin ishlayotgan vazifalarni topish uchun qaysi callback plagini yoqiladi?",
    "options": [
      "enable_profiler = true (faqat maxsus dasturiy ta'minot talab etiladi)",
      "callbacks_enabled = timer, profile_tasks (ansible.cfg faylida)",
      "measure_performance = true (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "time_tracker = on (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 1
  },
  {
    "id": 130,
    "question": "Ansible'da 'meta: end_play' buyrug'i nima qiladi?",
    "options": [
      "Serverni o'chiradi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Playbookni xato bilan to'xtatadi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Barcha serverlarni qayta yuklaydi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Hech qanday xatoliksiz joriy play bajarilishini darhol muloyimlik bilan yakunlaydi"
    ],
    "answer": 3
  },
  {
    "id": 131,
    "question": "Ansible'da 'meta: refresh_inventory' buyrug'i nima uchun kerak?",
    "options": [
      "Keshni tozalash (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Playbook davomida yangi yaratilgan virtual mashinalar yoki konteynerlarni inventar ro'yxatiga darhol qo'shib olish",
      "Parollarni yangilash (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Faktlarni o'chirish (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 1
  },
  {
    "id": 132,
    "question": "Joriy boshqarilayotgan barcha xostlar ro'yxatini Playbook ichida saqlovchi maxsus o'zgaruvchi qaysi?",
    "options": [
      "ansible_play_hosts (yoki groups['all'])",
      "all_servers (protokol spetsifikatsiyasiga muvofiq emas)",
      "target_nodes (yadro parametrlarida alohida yoqilishi shart)",
      "inventory_hosts (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 133,
    "question": "Boshqa serverning o'zgaruvchisi yoki faktini o'qish sintaksisi qaysi?",
    "options": [
      "get_var('boshqa_server', 'ip') (yadro parametrlarida alohida yoqilishi shart)",
      "remote_facts['boshqa_server'] (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "hostvars['boshqa_server']['ansible_default_ipv4']['address']",
      "servers['boshqa_server'].ip (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 134,
    "question": "Ansible'da 'ansible-inventory --graph' buyrug'i nima beradi?",
    "options": [
      "Server xaritasini ochish (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Grafik chizish (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Tarmoq tezligini o'lchash (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Barcha inventar guruhlari va xostlar ierarxiyasini konsolda daraxt ko'rinishida chiqarish"
    ],
    "answer": 3
  },
  {
    "id": 135,
    "question": "Ansible'da 'ansible-inventory --list' buyrug'i inventarni qaysi formatda chiqaradi?",
    "options": [
      "Oddiy matn formatida (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "To'liq JSON formatida",
      "YAML formatida",
      "XML formatida"
    ],
    "answer": 1
  },
  {
    "id": 136,
    "question": "O'zgaruvchining bo'sh (empty) emasligini Jinja2 da tekshirishning eng toza usuli qaysi?",
    "options": [
      "when: mening_var is full (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "when: mening_var != 0 (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "when: check_empty(mening_var) (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "when: mening_var | length > 0 (yoki when: mening_var)"
    ],
    "answer": 3
  },
  {
    "id": 137,
    "question": "Faylni blok darajasida (masalan ma'lum bir markerlar orasiga) qo'shish yoki yangilash moduli qaysi?",
    "options": [
      "multiline_file moduli (faqat mahalliy tarmoq segmentida amal qiladi)",
      "blockinfile moduli (marker: \"# {mark} ANSIBLE MANAGED BLOCK\")",
      "insert_block moduli (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "append_block moduli (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 1
  },
  {
    "id": 138,
    "question": "Ansible'da 'assemble' moduli nima vazifani bajaradi?",
    "options": [
      "Arxivlarni ochish (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Kodni kompilyatsiya qilish (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Konteynerlarni yig'ish (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Papkadagi bir nechta kichik konfiguratsiya bo'laklarini alifbo tartibida birlashtirib yagona yakuniy fayl hosil qilish"
    ],
    "answer": 3
  },
  {
    "id": 139,
    "question": "Masofaviy serverda yangi katalog (papka) yaratish uchun 'file' modulida qaysi parametr beriladi?",
    "options": [
      "action: mkdir",
      "state: directory",
      "type: folder (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "kind: dir"
    ],
    "answer": 1
  },
  {
    "id": 140,
    "question": "Masofaviy serverdagi fayl yoki papkani o'chirish uchun 'file' modulida qaysi parametr beriladi?",
    "options": [
      "state: removed",
      "state: absent",
      "state: deleted",
      "action: delete (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 1
  }
];
window.ansibleQuestions = window.DEVOPS_QUESTIONS['ansible'];
