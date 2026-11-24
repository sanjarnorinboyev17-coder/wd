// DevOps Test Platformasi - LINUX bo'limi (140 ta savol)
window.DEVOPS_QUESTIONS = window.DEVOPS_QUESTIONS || {};
window.DEVOPS_QUESTIONS['linux'] = [
  {
    "id": 1,
    "question": "Linux tizimida fayl yoki katalogning ruxsatlarini (permissions) raqamli ko'rinishda 755 dan 644 ga o'zgartirish uchun qaysi buyruq ishlatiladi?",
    "options": [
      "chown 644 fayl_nomi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "chmod 644 fayl_nomi",
      "setfacl -m 644 fayl_nomi",
      "umask 644 fayl_nomi"
    ],
    "answer": 1
  },
  {
    "id": 2,
    "question": "Jarayonni zudlik bilan to'xtatish va uni e'tiborsiz qoldirib bo'lmaydigan qilib yakunlash uchun qaysi signal yuboriladi?",
    "options": [
      "SIGKILL (signal raqami 9)",
      "SIGHUP (signal raqami 1)",
      "SIGTERM (signal raqami 15)",
      "SIGINT (signal raqami 2) (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 3,
    "question": "Linux operatsion tizimida virtual fayl tizimi hisoblanib, ishlayotgan jarayonlar va yadro holati haqida jonli ma'lumot beruvchi katalog qaysi?",
    "options": [
      "/proc katalogi",
      "/sys katalogi",
      "/var katalogi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "/dev katalogi"
    ],
    "answer": 0
  },
  {
    "id": 4,
    "question": "Tizim yuklanishi (Load Average) ko'rsatkichidagi 3 ta son nimani ifodalaydi?",
    "options": [
      "So'nggi 1, 10 va 60 soniyadagi protsessor bandligini (yadro parametrlarida alohida yoqilishi shart)",
      "Joriy kundagi minimal, o'rtacha va maksimal CPU yukini",
      "Foydalanuvchi, tizim va kutish (I/O wait) foizlarini",
      "So'nggi 1, 5 va 15 daqiqadagi o'rtacha yuklanishni"
    ],
    "answer": 3
  },
  {
    "id": 5,
    "question": "Qaysi buyruq ochiq tarmoq soketlari, tinglanayotgan portlar va ularga bog'liq jarayonlarni (PID) ko'rsatishda zamonaviy va tezkor hisoblanadi?",
    "options": [
      "netstat -lntu",
      "ss -tulpn",
      "lsof -i :80",
      "ip route show (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 6,
    "question": "Fayl tizimidagi bo'sh disk hajmini inson o'qiy oladigan (human-readable: MB, GB) formatda ko'rsatuvchi buyruq qaysi?",
    "options": [
      "du -sh *",
      "fdisk -l",
      "df -h",
      "lsblk -f (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 2
  },
  {
    "id": 7,
    "question": "Muayyan papkaning va uning ichidagi fayllarning egallab turgan umumiy disk hajmini bilish uchun qaysi buyruqdan foydalaniladi?",
    "options": [
      "ls -lh /papka/yo'li",
      "df -h /papka/yo'li (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "stat -f /papka/yo'li",
      "du -sh /papka/yo'li"
    ],
    "answer": 3
  },
  {
    "id": 8,
    "question": "Faylga yumshoq havola (symbolic link / symlink) yaratish uchun to'g'ri sintaksis qaysi?",
    "options": [
      "link -sym /haqiqiy/fayl /havola",
      "ln -s /haqiqiy/fayl /havola/nomi",
      "ln /haqiqiy/fayl /havola/nomi",
      "mklink /haqiqiy/fayl /havola (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 9,
    "question": "Qattiq havola (Hard link) va ramziy havola (Soft/Symbolic link) o'rtasidagi asosiy farq nima?",
    "options": [
      "Hard link fayl hajmini ikki barobarga oshiradi va qo'shimcha disk band qiladi",
      "Hard link faqat kataloglar uchun yaratiladi, soft link esa faqat fayllar uchun",
      "Soft link o'chirilsa asl fayl ham avtomatik tarzda butunlay o'chib ketadi (yadro parametrlarida alohida yoqilishi shart)",
      "Hard link bir xil inode raqamini ulashadi va boshqa fayl tizimlariga o'ta olmaydi"
    ],
    "answer": 3
  },
  {
    "id": 10,
    "question": "systemd tizimida xizmat (service) operatsion tizim yoqilganda avtomatik ishga tushishini ta'minlash uchun qaysi buyruq beriladi?",
    "options": [
      "systemctl mask xizmat_nomi",
      "systemctl enable xizmat_nomi",
      "systemctl reload xizmat_nomi",
      "systemctl start xizmat_nomi (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 1
  },
  {
    "id": 11,
    "question": "Xizmatning real vaqt rejimidagi so'nggi loglarini (jonli oqimda) kuzatish uchun qaysi journalctl buyrug'i qo'llaniladi?",
    "options": [
      "journalctl -u xizmat_nomi -f",
      "journalctl -u xizmat_nomi -b",
      "tail -f /var/log/dmesg (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "journalctl -xe --now"
    ],
    "answer": 0
  },
  {
    "id": 12,
    "question": "Linuxda 'sticky bit' maxsus ruxsati katalogga berilganda (masalan, /tmp) qanday xususiyat paydo bo'ladi?",
    "options": [
      "Katalogdagi barcha yangi fayllar guruh ruxsatini avtomatik meros qilib oladi",
      "Har qanday foydalanuvchi katalog ichidagi barcha fayllarni erkin o'chira oladi (protokol spetsifikatsiyasiga muvofiq emas)",
      "Faylni faqat uning egasi yoki root foydalanuvchi o'chira oladi",
      "Fayllar faqat o'qish uchun ochiladi va ularni tahrirlash butunlay taqiqlanadi"
    ],
    "answer": 2
  },
  {
    "id": 13,
    "question": "Yangi yaratiladigan fayl va kataloglarning boshlang'ich standart ruxsatlarini cheklash uchun qaysi vosita qo'llaniladi?",
    "options": [
      "chown ruxsati (yadro parametrlarida alohida yoqilishi shart)",
      "setfacl qoidasi",
      "umask qiymati",
      "chmod maskasi"
    ],
    "answer": 2
  },
  {
    "id": 14,
    "question": "Linux yadrosi (kernel) parametrlarini ish vaqtida o'zgartirish va /etc/sysctl.conf faylidagi sozlamalarni qayta yuklash buyrug'i qaysi?",
    "options": [
      "systemctl reload kernel",
      "modprobe -r",
      "sysctl --reload-all (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "sysctl -p"
    ],
    "answer": 3
  },
  {
    "id": 15,
    "question": "Qaysi buyruq orqali Linux tizimidagi ochiq fayllar va ularni ushlab turgan jarayonlar ro'yxatini ko'rish mumkin?",
    "options": [
      "lsof",
      "fstat (yadro parametrlarida alohida yoqilishi shart)",
      "procstat",
      "fuser -k"
    ],
    "answer": 0
  },
  {
    "id": 16,
    "question": "Jarayonning tizim chaqiriqlarini (system calls) va signallarini qadamma-qadam kuzatish (trace qilish) uchun qaysi vosita ishlatiladi?",
    "options": [
      "ltrace buyrug'i (faqat maxsus dasturiy ta'minot talab etiladi)",
      "perf profayleri",
      "strace buyrug'i",
      "gdb debug vositasi"
    ],
    "answer": 2
  },
  {
    "id": 17,
    "question": "Fayl tizimida inode'lar soni tugab qolganligini qanday buyruq yordamida tekshirish mumkin?",
    "options": [
      "lsblk -i",
      "tune2fs -l (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "df -i",
      "du --inodes"
    ],
    "answer": 2
  },
  {
    "id": 18,
    "question": "Linuxda RAM xotira yetishmay qolganda eng ko'p resurs yeyotgan jarayonni majburiy to'xtatuvchi yadro mexanizmi nima deb ataladi?",
    "options": [
      "Swapper Allocation Fault",
      "Kernel Panic Handler",
      "Process Reaper Daemon (yadro parametrlarida alohida yoqilishi shart)",
      "OOM (Out Of Memory) Killer"
    ],
    "answer": 3
  },
  {
    "id": 19,
    "question": "Xotira holatini va xususan Swap ishlatilishini megabaytlarda ko'rish uchun qaysi buyruq eng qulay?",
    "options": [
      "top -b -n 1",
      "vmstat -d",
      "free -m",
      "cat /proc/swaps (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 20,
    "question": "Foydalanuvchiga sudo huquqlarini xavfsiz berish uchun /etc/sudoers faylini qaysi maxsus buyruq orqali tahrirlash tavsiya etiladi?",
    "options": [
      "visudo",
      "nano /etc/sudoers",
      "edit /etc/sudoers (faqat maxsus dasturiy ta'minot talab etiladi)",
      "vim /etc/sudoers"
    ],
    "answer": 0
  },
  {
    "id": 21,
    "question": "Jarayonning ustuvorligini (priority/niceness) belgilashda -20 dan 19 gacha qiymatlar ishlatiladi. Eng yuqori ustuvorlik qaysi?",
    "options": [
      "100 (eng yuqori ustuvorlik)",
      "0 (eng yuqori ustuvorlik) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "-20 (eng yuqori ustuvorlik)",
      "19 (eng yuqori ustuvorlik)"
    ],
    "answer": 2
  },
  {
    "id": 22,
    "question": "Ishlayotgan jarayonning nice qiymatini o'zgartirish uchun qaysi buyruqdan foydalaniladi?",
    "options": [
      "renice",
      "nice -u",
      "setnice (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "chpriority"
    ],
    "answer": 0
  },
  {
    "id": 23,
    "question": "Foydalanuvchi tizimdan chiqqanida (terminal yopilganda) ham fon jarayoni to'xtamasligi uchun qaysi buyruq yordamida ishga tushiriladi?",
    "options": [
      "disown -all",
      "nohup buyruq &",
      "bg buyruq",
      "screen -d (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 24,
    "question": "Linuxda tarmoq interfeyslarini boshqarish va IP manzillarni ko'rish uchun eskirgan 'ifconfig' o'rniga qaysi zamonaviy buyruq kelgan?",
    "options": [
      "nmcli dev show",
      "ip addr (yoki ip a)",
      "netstat -i",
      "route -n (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 25,
    "question": "Linuxda standart routing jadvalini (default gateway) ko'rish uchun qaysi ip buyrug'i ishlatiladi?",
    "options": [
      "netstat -rn",
      "ip gateway get (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "ip link list",
      "ip route show"
    ],
    "answer": 3
  },
  {
    "id": 26,
    "question": "/etc/fstab faylidagi barcha ulanmagan fayl tizimlarini bir vaqtning o'zida mount qilish buyrug'i qaysi?",
    "options": [
      "systemctl mount-all (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "umount -a",
      "mount -a",
      "mount --all-fstab"
    ],
    "answer": 2
  },
  {
    "id": 27,
    "question": "Fayl tizimining blok qurilmalari va ularning UUID'larini aniqlash uchun qaysi buyruq qulay?",
    "options": [
      "parted -l",
      "blkid",
      "fdisk -s",
      "uuidgen (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 1
  },
  {
    "id": 28,
    "question": "LVM (Logical Volume Manager) iyerarxiyasida to'g'ri ketma-ketlik qaysi?",
    "options": [
      "Logical Volume (LV) -> Volume Group (VG) -> Physical Volume (PV)",
      "Volume Group (VG) -> Physical Volume (PV) -> Logical Volume (LV) (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Physical Volume (PV) -> Volume Group (VG) -> Logical Volume (LV)",
      "Physical Volume (PV) -> Logical Volume (LV) -> Volume Group (VG)"
    ],
    "answer": 2
  },
  {
    "id": 29,
    "question": "Mavjud LVM Volume Group'ni yangi qattiq disk hisobiga kengaytirish uchun qaysi buyruq ishlatiladi?",
    "options": [
      "vgextend",
      "pvcreate",
      "lvextend",
      "vgresize (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 30,
    "question": "Fayllarni arxivlash va siqishda (tar.gz formatida) to'g'ri parametrlar kombinatsiyasi qaysi?",
    "options": [
      "tar -xzvf arxiv.tar.gz /katalog",
      "tar -czvf arxiv.tar.gz /katalog",
      "tar -cjvf arxiv.tar.gz /katalog (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "tar -cuf arxiv.tar.gz /katalog"
    ],
    "answer": 1
  },
  {
    "id": 31,
    "question": "Tar arxivini ochish (extract qilish) uchun qaysi parametrlar ishlatiladi?",
    "options": [
      "tar -czvf arxiv.tar.gz (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "tar -rzvf arxiv.tar.gz",
      "tar -tzvf arxiv.tar.gz",
      "tar -xzvf arxiv.tar.gz"
    ],
    "answer": 3
  },
  {
    "id": 32,
    "question": "SELinux rejimini vaqtinchalik 'Permissive' holatiga o'tkazish uchun qaysi buyruq beriladi?",
    "options": [
      "setenforce 0",
      "systemctl stop selinux (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "setenforce 1",
      "sestatus --disable"
    ],
    "answer": 0
  },
  {
    "id": 33,
    "question": "SELinux ning joriy holatini (Enforcing, Permissive yoki Disabled) tekshirish buyrug'i qaysi?",
    "options": [
      "setenforce --status",
      "getenforce",
      "cat /etc/selinux (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "chkconfig selinux"
    ],
    "answer": 1
  },
  {
    "id": 34,
    "question": "Faylga yoki katalogga berilgan ACL (Access Control List) ruxsatlarini ko'rish uchun qaysi buyruq ishlatiladi?",
    "options": [
      "showfacl fayl_nomi",
      "getfacl fayl_nomi",
      "setfacl -l fayl_nomi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "lsattr fayl_nomi"
    ],
    "answer": 1
  },
  {
    "id": 35,
    "question": "Faylga o'chirish va tahrirlash taqiqlangan 'immutable' (o'zgarmas) atributini berish uchun qaysi buyruq qo'llaniladi?",
    "options": [
      "setfacl -r fayl_nomi",
      "chmod 000 fayl_nomi",
      "chattr +i fayl_nomi",
      "chflags readonly fayl_nomi (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 36,
    "question": "Faylning maxsus atributlarini (masalan, +i, +a) ko'rish uchun qaysi buyruq ishlatiladi?",
    "options": [
      "stat --attr fayl_nomi",
      "fileattr fayl_nomi",
      "lsattr fayl_nomi",
      "getfacl fayl_nomi (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 37,
    "question": "Linux yadrosi (kernel) versiyasini va arxitekturasini aniqlash buyrug'i qaysi?",
    "options": [
      "uname -a",
      "kernel-version",
      "cat /etc/os-release (protokol spetsifikatsiyasiga muvofiq emas)",
      "hostnamectl --version"
    ],
    "answer": 0
  },
  {
    "id": 38,
    "question": "Yadroga dinamik modul (driver) yuklash uchun qaysi buyruqdan foydalaniladi?",
    "options": [
      "modprobe modul_nomi",
      "insmod --all modul_nomi",
      "lsmod -load modul_nomi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "depmod -a"
    ],
    "answer": 0
  },
  {
    "id": 39,
    "question": "Yadro xabarlari buferini (kernel ring buffer) ko'rish va drayverlar ishga tushishini tekshirish uchun qaysi buyruq beriladi?",
    "options": [
      "cat /var/log/kernel (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "dmesg",
      "klogd -v",
      "journalctl -k -b"
    ],
    "answer": 1
  },
  {
    "id": 40,
    "question": "Foydalanuvchining barcha ochiq fayllar, jarayonlar soni va xotira limitlarini ko'rsatuvchi/boshqaruvchi ichki buyruq qaysi?",
    "options": [
      "quota -v",
      "limit --list (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "ulimit -a",
      "sysctl fs.file-max"
    ],
    "answer": 2
  },
  {
    "id": 41,
    "question": "Tizimda har daqiqada bajariladigan cron vazifasi crontab'da qanday belgilanadi?",
    "options": [
      "*/60 * * * * /skript.sh",
      "0 0 * * * /skript.sh (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "1 * * * * /skript.sh",
      "* * * * * /skript.sh"
    ],
    "answer": 3
  },
  {
    "id": 42,
    "question": "Joriy foydalanuvchining crontab jadvalini tahrirlash uchun qaysi buyruq ishlatiladi?",
    "options": [
      "crontab -l",
      "nano /etc/crontab (protokol spetsifikatsiyasiga muvofiq emas)",
      "crontab -r",
      "crontab -e"
    ],
    "answer": 3
  },
  {
    "id": 43,
    "question": "Bir marta ma'lum bir vaqtda bajariladigan vazifani rejalashtirish uchun qaysi tizim xizmati ishlatiladi?",
    "options": [
      "systemd-run",
      "at buyrug'i",
      "cron xizmati (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "batch xizmati"
    ],
    "answer": 1
  },
  {
    "id": 44,
    "question": "Linux tizimida parollar va ularning shifrlangan heshlari (shadowed hashes) qaysi faylda saqlanadi?",
    "options": [
      "/etc/security/limits.conf",
      "/etc/shadow",
      "/etc/gshadow (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "/etc/passwd"
    ],
    "answer": 1
  },
  {
    "id": 45,
    "question": "Foydalanuvchilarning asosiy hisoblari (login, UID, GID, home dir, shell) ro'yxati qaysi faylda ochiq saqlanadi?",
    "options": [
      "/var/log/auth.log",
      "/etc/shadow",
      "/etc/passwd",
      "/etc/profile (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 46,
    "question": "Foydalanuvchini mavjud guruhga (masalan, 'docker' guruhiga) qo'shish uchun to'g'ri usmod buyrug'i qaysi?",
    "options": [
      "usmod -G docker foydalanuvchi_nomi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "gpasswd -d foydalanuvchi_nomi docker",
      "groupadd docker foydalanuvchi_nomi",
      "usmod -aG docker foydalanuvchi_nomi"
    ],
    "answer": 3
  },
  {
    "id": 47,
    "question": "SUID (Set User ID) biti bajariluvchi faylga qo'yilganda nima sodir bo'ladi?",
    "options": [
      "Fayl uni ishga tushirgan shaxs emas, fayl egasining huquqlari bilan bajariladi",
      "Fayl fonda xizmat (daemon) sifatida doimiy ishlab turadi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Fayl xotirada qulflanadi va uning nusxasini olib bo'lmaydi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Faylni faqat root foydalanuvchi ishga tushirish huquqiga ega bo'ladi"
    ],
    "answer": 0
  },
  {
    "id": 48,
    "question": "SUID ruxsatini raqamli ko'rinishda berish uchun qaysi birinchi raqam ishlatiladi (masalan, 4755)?",
    "options": [
      "7 (masalan, chmod 7755 fayl)",
      "4 (masalan, chmod 4755 fayl)",
      "1 (masalan, chmod 1755 fayl) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "2 (masalan, chmod 2755 fayl)"
    ],
    "answer": 1
  },
  {
    "id": 49,
    "question": "SGID (Set Group ID) biti berilgan katalogda yangi fayl yaratilsa nima yuz beradi?",
    "options": [
      "Yangi fayl uni yaratgan odamning emas, o'sha katalog guruhining egaligini oladi",
      "Katalogdagi barcha fayllar avtomatik ravishda shifrlanadi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Fayl yaratish uchun root ruxsati majburiy talab qilinadi (yadro parametrlarida alohida yoqilishi shart)",
      "Faylni faqat katalog guruhi a'zolari o'chira oladigan bo'ladi (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 50,
    "question": "Jarayon fon rejimida ishlashi uchun buyruq oxiriga qaysi belgi qo'yiladi?",
    "options": [
      "& belgisi",
      "&& operatori",
      "| quvuri (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "; belgisi"
    ],
    "answer": 0
  },
  {
    "id": 51,
    "question": "Terminalda vaqtinchalik to'xtatilgan (Ctrl+Z bosilgan) jarayonni fonda davom ettirish buyrug'i qaysi?",
    "options": [
      "fg",
      "bg",
      "resume",
      "jobs -r (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 1
  },
  {
    "id": 52,
    "question": "Fonda ishlayotgan jarayonni oldingi planga (foreground) chiqarish buyrug'i qaysi?",
    "options": [
      "bg (yadro parametrlarida alohida yoqilishi shart)",
      "fg",
      "top",
      "unpause"
    ],
    "answer": 1
  },
  {
    "id": 53,
    "question": "Zombie (zombi) jarayon nima?",
    "options": [
      "Root huquqisiz fonda yashirincha ishlayotgan virus jarayon (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Xotiradan o'chirilmay qolib ketgan va diskka swap qilingan dastur (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Protsessorni 100% band qilib qo'ygan cheksiz sikldagi jarayon (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Bajarilishi tugagan, lekin ota jarayon uning chiqish kodini (exit status) hali o'qib olmagan jarayon"
    ],
    "answer": 3
  },
  {
    "id": 54,
    "question": "Orphan (yetim) jarayon vujudga kelganda, uning yangi ota jarayoni (parent PID) qaysi bo'lib qoladi?",
    "options": [
      "Kthreadd jarayoni (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "init yoki systemd (PID 1)",
      "Kernel (PID 0)",
      "Hech qanday ota jarayonsiz yo'q bo'lib ketadi"
    ],
    "answer": 1
  },
  {
    "id": 55,
    "question": "Linuxda barcha o'rnatilgan disklar va partitsiyalar daraxtini ko'rish uchun eng qulay buyruq qaysi?",
    "options": [
      "mount -l",
      "lsblk",
      "fdisk -v (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "parted -a"
    ],
    "answer": 1
  },
  {
    "id": 56,
    "question": "EXT4 fayl tizimidagi nosozliklarni tekshirish va tuzatish uchun qaysi buyruq xavfsiz ishlatiladi?",
    "options": [
      "fsck /dev/sdX1 (partitsiya mount qilingan holda)",
      "fsck -y /dev/sdX1 (partitsiya unmount qilingan holatda)",
      "mkfs.ext4 /dev/sdX1 (yadro parametrlarida alohida yoqilishi shart)",
      "tune2fs -C 0 /dev/sdX1 (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 57,
    "question": "Yangi partitsiyada ext4 fayl tizimini formatlash (yaratish) buyrug'i qaysi?",
    "options": [
      "parted format /dev/sdX1 (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "tune2fs -j /dev/sdX1",
      "fdisk --format ext4 /dev/sdX1",
      "mkfs.ext4 /dev/sdX1"
    ],
    "answer": 3
  },
  {
    "id": 58,
    "question": "Swap xotirani faollashtirish uchun qaysi buyruq qo'llaniladi?",
    "options": [
      "swapon /swapfayl",
      "mkswap -enable",
      "sysctl vm.swappiness=100",
      "swapoff -a (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 59,
    "question": "Yadro darajasida disk keshini zudlik bilan tozalash (drop caches) uchun to'g'ri usul qaysi?",
    "options": [
      "sync; echo 3 > /proc/sys/vm/drop_caches",
      "swapoff -a && swapon -a (protokol spetsifikatsiyasiga muvofiq emas)",
      "free -c 3 (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "systemctl restart kswapd"
    ],
    "answer": 0
  },
  {
    "id": 60,
    "question": "vm.swappiness parametri nimani belgilaydi?",
    "options": [
      "Yadroning jismoniy operativ xotiradan swap xotiraga sahifalarni ko'chirishga moyilligini (0-100 oralig'ida)",
      "Diskdagi swap faylining maksimal umumiy hajmini (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Bir vaqtning o'zida swapga yozilishi mumkin bo'lgan jarayonlar limitini (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Swap faylidagi kesh xotira xatolarining ruxsat etilgan foizini (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 0
  },
  {
    "id": 61,
    "question": "SSH server konfiguratsiyasi odatda qaysi faylda saqlanadi?",
    "options": [
      "/etc/sshd.conf",
      "/etc/ssh/sshd_config",
      "/etc/ssh/ssh_config (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "/var/run/sshd/config"
    ],
    "answer": 1
  },
  {
    "id": 62,
    "question": "SSH orqali parolsiz (kalit orqali) kirish uchun ommaviy kalitni (public key) serverga yuklash buyrug'i qaysi?",
    "options": [
      "ssh-add -p foydalanuvchi@server_ip (protokol spetsifikatsiyasiga muvofiq emas)",
      "scp ~/.ssh/id_rsa foydalanuvchi@server_ip",
      "ssh-copy-id foydalanuvchi@server_ip",
      "ssh-keygen -u foydalanuvchi@server_ip"
    ],
    "answer": 2
  },
  {
    "id": 63,
    "question": "SSH ulanishida xavfsizlik uchun root foydalanuvchining to'g'ridan-to'g'ri parol bilan kirishini taqiqlash qaysi direktiva orqali qilinadi?",
    "options": [
      "RootAccess disabled (faqat maxsus dasturiy ta'minot talab etiladi)",
      "AllowRootLogin false (protokol spetsifikatsiyasiga muvofiq emas)",
      "DenyUsers root (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "PermitRootLogin no (yoki prohibit-password)"
    ],
    "answer": 3
  },
  {
    "id": 64,
    "question": "Iptables orqali kiruvchi 80-portni (HTTP) ochish uchun to'g'ri qoida qaysi?",
    "options": [
      "iptables -I FORWARD -p tcp --sport 80 -j ACCEPT",
      "iptables -D INPUT -p tcp --dport 80 -j ACCEPT",
      "iptables -A OUTPUT -p tcp --dport 80 -j ACCEPT (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "iptables -A INPUT -p tcp --dport 80 -j ACCEPT"
    ],
    "answer": 3
  },
  {
    "id": 65,
    "question": "Iptables qoidalarini joriy sessiyada ro'yxat qilib (raqamlari bilan) ko'rish buyrug'i qaysi?",
    "options": [
      "nft list all (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "iptables --show-rules",
      "iptables -L -n -v --line-numbers",
      "iptables -S --all"
    ],
    "answer": 2
  },
  {
    "id": 66,
    "question": "Ubuntu/Debian tizimlarida soddalashtirilgan UFW fayrvolda 443-portni ochish buyrug'i qaysi?",
    "options": [
      "ufw open port 443",
      "ufw enable 443 (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "ufw forward 443",
      "ufw allow 443/tcp"
    ],
    "answer": 3
  },
  {
    "id": 67,
    "question": "Tarmoq paketlarini real vaqtda interfeysdan ushlab tahlil qilish uchun qaysi CLI vositasi ishlatiladi?",
    "options": [
      "iptraf-ng",
      "ethtool",
      "tcpdump",
      "wireshark-cli (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 68,
    "question": "Tarmoq interfeysining apparat tezligi, dupleks rejimi va drayver parametrlarini ko'rish uchun qaysi buyruq qo'llaniladi?",
    "options": [
      "mii-tool --all (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "ethtool interfeys_nomi",
      "ifconfig -v interfeys_nomi",
      "ip link stats interfeys_nomi"
    ],
    "answer": 1
  },
  {
    "id": 69,
    "question": "Linux tizimida DNS serverlar ro'yxati (nameserver) qaysi konfiguratsiya faylida saqlanadi?",
    "options": [
      "/etc/network/interfaces",
      "/etc/resolv.conf",
      "/etc/nsswitch.conf (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "/etc/hosts"
    ],
    "answer": 1
  },
  {
    "id": 70,
    "question": "Lokal IP manzillarni domen nomlariga qo'lda bog'lash (DNS'siz) qaysi fayl orqali amalga oshiriladi?",
    "options": [
      "/etc/hosts",
      "/etc/resolv.conf (faqat maxsus dasturiy ta'minot talab etiladi)",
      "/etc/hostname",
      "/etc/networks"
    ],
    "answer": 0
  },
  {
    "id": 71,
    "question": "Tizimning hostname nomini o'zgartirish uchun zamonaviy systemd buyrug'i qaysi?",
    "options": [
      "echo yangi_nom > /etc/host",
      "hostnamectl set-hostname yangi_nom",
      "hostname -w yangi_nom",
      "uname -S yangi_nom (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 72,
    "question": "NFS (Network File System) mijoz tomondan ulanayotganda qaysi buyruqdan foydalaniladi?",
    "options": [
      "mount -t nfs server_ip:/ulashilgan_papka /lokal_papka",
      "mount -t cifs server_ip:/papka /lokal_papka",
      "connect-nfs server_ip:/papka (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "nfs-client attach server_ip:/papka (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 0
  },
  {
    "id": 73,
    "question": "NFS serverda mijozlar uchun ruxsat etilgan papkalar qaysi konfiguratsiya faylida belgilanadi?",
    "options": [
      "/etc/nfs.conf (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "/etc/fstab.nfs",
      "/etc/shared_folders",
      "/etc/exports"
    ],
    "answer": 3
  },
  {
    "id": 74,
    "question": "Disk bo'sh joyini, disk operatsiyalari I/O yuklamasini (read/write MB/s) kuzatish uchun qaysi buyruq eng ma'lumotli?",
    "options": [
      "fdisk -s (faqat mahalliy tarmoq segmentida amal qiladi)",
      "iotop -b -n 1",
      "df -h",
      "iostat -xz 1"
    ],
    "answer": 3
  },
  {
    "id": 75,
    "question": "Qaysi buyruq tizim resurslarining tarixiy statistikasini (CPU, xotira, I/O) ko'rishga imkon beradi (sysstat paketi)?",
    "options": [
      "sar",
      "vmstat (protokol spetsifikatsiyasiga muvofiq emas)",
      "dstat",
      "top"
    ],
    "answer": 0
  },
  {
    "id": 76,
    "question": "Linux tizimida fayllarning barcha atributlarini (inode, bloklar soni, o'zgarish vaqtlari atime/mtime/ctime) ko'rish buyrug'i qaysi?",
    "options": [
      "ls -la fayl_nomi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "inspect fayl_nomi",
      "file fayl_nomi",
      "stat fayl_nomi"
    ],
    "answer": 3
  },
  {
    "id": 77,
    "question": "Faylning ichki turini (MIME type, matn, binar, ELF va h.k.) aniqlash uchun qaysi buyruq ishlatiladi?",
    "options": [
      "type fayl_nomi",
      "mime fayl_nomi",
      "file fayl_nomi",
      "typeof fayl_nomi (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 2
  },
  {
    "id": 78,
    "question": "Buyruqning tizimdagi joylashuvi (executable path) va u alias yoki ichki buyruq ekanligini aniqlash vositasi qaysi?",
    "options": [
      "locate -b buyruq_nomi",
      "type buyruq_nomi (yoki which)",
      "find-bin buyruq_nomi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "where buyruq_nomi"
    ],
    "answer": 1
  },
  {
    "id": 79,
    "question": "Fayllarni tezkor qidirish uchun oldindan tuzilgan indeksli bazadan foydalanuvchi buyruq qaysi?",
    "options": [
      "find / -name fayl_nomi (protokol spetsifikatsiyasiga muvofiq emas)",
      "grep -r fayl_nomi",
      "locate fayl_nomi",
      "search fayl_nomi"
    ],
    "answer": 2
  },
  {
    "id": 80,
    "question": "Locate buyrug'ining fayllar indeks ma'lumotlar bazasini yangilash uchun qaysi buyruq beriladi?",
    "options": [
      "locate -u",
      "reindex",
      "sync-locate (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "updatedb"
    ],
    "answer": 3
  },
  {
    "id": 81,
    "question": "Log fayllarini avtomatik ravishda siqish, arxivlash va eskirganlarini o'chirish qaysi xizmat tomonidan boshqariladi?",
    "options": [
      "journald (faqat mahalliy tarmoq segmentida amal qiladi)",
      "rsyslog",
      "logrotate",
      "cronlog"
    ],
    "answer": 2
  },
  {
    "id": 82,
    "question": "Logrotate konfiguratsiya fayllari odatda qaysi katalogda joylashadi?",
    "options": [
      "/var/log/rotate/ (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "/usr/lib/logrotate/",
      "/etc/logrotate.d/",
      "/etc/syslog.d/"
    ],
    "answer": 2
  },
  {
    "id": 83,
    "question": "Tizim qaysi runlevel yoki target rejimida ishlayotganini ko'rish uchun qaysi buyruq beriladi?",
    "options": [
      "runlevel --show",
      "initctl default (faqat mahalliy tarmoq segmentida amal qiladi)",
      "systemctl get-default",
      "systemctl status-target"
    ],
    "answer": 2
  },
  {
    "id": 84,
    "question": "Grafik interfeyssiz ko'p foydalanuvchili konsol rejimiga mos keladigan systemd target qaysi?",
    "options": [
      "default.target",
      "rescue.target (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "graphical.target",
      "multi-user.target"
    ],
    "answer": 3
  },
  {
    "id": 85,
    "question": "Buzilgan tizimni tuzatish uchun bitta foydalanuvchili favqulodda rejim qaysi?",
    "options": [
      "single.target (protokol spetsifikatsiyasiga muvofiq emas)",
      "maintenance.target (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "safe-mode.target (faqat mahalliy tarmoq segmentida amal qiladi)",
      "rescue.target (yoki emergency.target)"
    ],
    "answer": 3
  },
  {
    "id": 86,
    "question": "Linux tizimida cgroups (Control Groups) texnologiyasining asosiy vazifasi nima?",
    "options": [
      "Tarmoq paketlarini marshrutlash va NAT qilish (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Dasturlarning faqat o'qiladigan xotira qismini himoyalash (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Foydalanuvchilarning fayllarga kirish huquqlarini shifrlash (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Jarayonlar guruhiga CPU, xotira, disk I/O va tarmoq resurslarini cheklash va taqsimlash"
    ],
    "answer": 3
  },
  {
    "id": 87,
    "question": "Linux Namespaces texnologiyasi nima uchun xizmat qiladi?",
    "options": [
      "Fayl tizimida xavfsiz zaxira nusxalarini yaratish (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Yadroning apparat vositalari bilan muloqotini tezlashtirish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Xotira xatolarini ro'yxatga olish (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Jarayonlarni bir-biridan tizim resurslari (PID, tarmoq, mount, foydalanuvchilar) bo'yicha ajratish (izolyatsiya)"
    ],
    "answer": 3
  },
  {
    "id": 88,
    "question": "Docker va boshqa konteynerizatsiya tizimlari Linuxning qaysi ikkita asosiy yadro xususiyatiga tayanadi?",
    "options": [
      "chroot va iptables (protokol spetsifikatsiyasiga muvofiq emas)",
      "cgroups va namespaces",
      "systemd va journald",
      "SELinux va AppArmor"
    ],
    "answer": 1
  },
  {
    "id": 89,
    "question": "Tarmoq interfeysiga vaqtincha ikkilamchi (virtual) IP manzil qo'shish buyrug'i qaysi?",
    "options": [
      "ip route add 192.168.1.50 eth0",
      "netplan apply 192.168.1.50 (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "ip addr add 192.168.1.50/24 dev eth0",
      "ifconfig eth0 add 192.168.1.50"
    ],
    "answer": 2
  },
  {
    "id": 90,
    "question": "Fayl ichidagi ma'lumotlarni alifbo tartibida saralash uchun qaysi buyruq qo'llaniladi?",
    "options": [
      "sort",
      "order",
      "arrange",
      "uniq (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 0
  },
  {
    "id": 91,
    "question": "Saralangan matn oqimidagi faqat takrorlanmagan (noyob) qatorlarni qoldirish uchun qaysi buyruq beriladi?",
    "options": [
      "distinct (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "uniq",
      "filter -u",
      "sort -d"
    ],
    "answer": 1
  },
  {
    "id": 92,
    "question": "Fayldagi so'zlar, qatorlar va baytlar sonini hisoblash buyrug'i qaysi?",
    "options": [
      "stat -c",
      "count",
      "wc",
      "len (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 2
  },
  {
    "id": 93,
    "question": "Faylning faqat boshlang'ich 20 ta qatorini ekranga chiqarish buyrug'i qaysi?",
    "options": [
      "cat -n 20 fayl_nomi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "tail -n 20 fayl_nomi",
      "sed 20 fayl_nomi",
      "head -n 20 fayl_nomi"
    ],
    "answer": 3
  },
  {
    "id": 94,
    "question": "Faylning oxirgi qatorlarini doimiy ravishda kuzatib turish (masalan log fayllar uchun) buyrug'i qaysi?",
    "options": [
      "tail -f fayl_nomi",
      "cat -f fayl_nomi",
      "less +F fayl_nomi",
      "watch fayl_nomi (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 0
  },
  {
    "id": 95,
    "question": "Katta matnli fayllarni qulay varaqlab o'qish va qidirish imkonini beruvchi pager vositasi qaysi?",
    "options": [
      "more",
      "view (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "cat",
      "less"
    ],
    "answer": 3
  },
  {
    "id": 96,
    "question": "Ubuntu tizimlarida tarmoq konfiguratsiyasini boshqarish uchun ishlatiladigan zamonaviy YAML asosli utilita qaysi?",
    "options": [
      "NetworkManager",
      "Netplan",
      "systemd-networkd",
      "ifupdown (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 97,
    "question": "Netplan konfiguratsiya fayllaridagi o'zgarishlarni qo'llash uchun qaysi buyruq beriladi?",
    "options": [
      "netplan update",
      "systemctl reload netplan",
      "netplan restart (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "netplan apply"
    ],
    "answer": 3
  },
  {
    "id": 98,
    "question": "Domen nomining DNS serverlar bo'ylab qadamma-qadam aniqlanishini (DNS trace) ko'rish uchun qaysi dig buyrug'i beriladi?",
    "options": [
      "dig -x domen.uz",
      "host -v domen.uz (faqat mahalliy tarmoq segmentida amal qiladi)",
      "nslookup -trace domen.uz",
      "dig +trace domen.uz"
    ],
    "answer": 3
  },
  {
    "id": 99,
    "question": "IP manzil bo'yicha teskari DNS (Reverse DNS / PTR yozuvini) tekshirish buyrug'i qaysi?",
    "options": [
      "dig -x 8.8.8.8",
      "dig +ptr 8.8.8.8",
      "nslookup --reverse 8.8.8.8 (protokol spetsifikatsiyasiga muvofiq emas)",
      "host -t PTR 8.8.8.8"
    ],
    "answer": 0
  },
  {
    "id": 100,
    "question": "Faylga yozish va bir vaqtning o'zida uni ekranga chiqarish uchun quvur (pipe) bilan qaysi utilita ishlatiladi?",
    "options": [
      "tee",
      "split",
      "echo -o",
      "pipe (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 0
  },
  {
    "id": 101,
    "question": "Disk bo'sh joyini to'ldirmasdan, belgilangan hajmda bo'sh (sparse) fayl yaratish uchun qaysi vosita qulay?",
    "options": [
      "dd if=/dev/zero of=fayl_nomi bs=1G count=10",
      "fallocate -l 10G fayl_nomi",
      "truncate -s 10G fayl_nomi",
      "touch -s 10G fayl_nomi (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 2
  },
  {
    "id": 102,
    "question": "Bitma-bit (block-level) ma'lumotlarni nusxalash yoki ISO faylni fleshkaga yozish uchun qaysi xavfli va kuchli buyruq ishlatiladi?",
    "options": [
      "rsync rasm.iso /dev/sdX (faqat maxsus dasturiy ta'minot talab etiladi)",
      "dd if=rasm.iso of=/dev/sdX bs=4M status=progress",
      "cp rasm.iso /dev/sdX (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "tar -cvf /dev/sdX rasm.iso (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 103,
    "question": "Fayllarni lokal yoki masofaviy serverga faqat o'zgargan bloklarini delta-algoritm orqali samarali sinxronlash buyrug'i qaysi?",
    "options": [
      "rsync -avz /manba/ /nishon/",
      "cp -au /manba/ /nishon/",
      "scp -r /manba/ /nishon/ (faqat mahalliy tarmoq segmentida amal qiladi)",
      "sftp sync /manba/ /nishon/"
    ],
    "answer": 0
  },
  {
    "id": 104,
    "question": "Debian/Ubuntu tizimida .deb paketini to'g'ridan-to'g'ri o'rnatish uchun qaysi buyruq ishlatiladi?",
    "options": [
      "dpkg -i paket.deb",
      "apt-get extract paket.deb",
      "deb-install paket.deb (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "rpm -ivh paket.deb"
    ],
    "answer": 0
  },
  {
    "id": 105,
    "question": "O'rnatilgan .deb paketi tizimga qaysi fayllarni joylashtirganini ko'rish uchun qaysi dpkg parametri beriladi?",
    "options": [
      "dpkg -l paket_nomi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "dpkg -L paket_nomi",
      "dpkg -s paket_nomi",
      "dpkg -S paket_nomi"
    ],
    "answer": 1
  },
  {
    "id": 106,
    "question": "Tizimdagi aniq bir fayl (masalan /bin/ls) qaysi paketga tegishli ekanligini aniqlash buyrug'i qaysi?",
    "options": [
      "dpkg -S /bin/ls (yoki rpm -qf /bin/ls)",
      "which -pkg /bin/ls (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "dpkg -w /bin/ls (faqat maxsus dasturiy ta'minot talab etiladi)",
      "apt-cache search /bin/ls"
    ],
    "answer": 0
  },
  {
    "id": 107,
    "question": "RHEL/CentOS/Rocky tizimlarida o'rnatilgan paketlar ro'yxatidan qidirish uchun rpm buyrug'i qanday beriladi?",
    "options": [
      "rpm -ql nom",
      "rpm -ivh nom (faqat mahalliy tarmoq segmentida amal qiladi)",
      "rpm -qa | grep nom",
      "yum list --installed nom"
    ],
    "answer": 2
  },
  {
    "id": 108,
    "question": "Chroot (Change Root) mexanizmining asosiy vazifasi nima?",
    "options": [
      "Jarayon va uning bolalari uchun ko'rinadigan ildiz (root '/') katalogini boshqa joyga cheklash",
      "Kernel yuklanishini tezlashtirish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Xotira bloklarini qulflash (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Foydalanuvchining parolini almashtirish (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 109,
    "question": "Tarmoq trafigini va portlarni skanerlash, ochiq xizmatlarni aniqlash uchun eng mashhur xavfsizlik utilitasi qaysi?",
    "options": [
      "tcpdump (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "netcat",
      "iperf",
      "nmap"
    ],
    "answer": 3
  },
  {
    "id": 110,
    "question": "Ikki host o'rtasidagi tarmoq o'tkazuvchanligi va maksimal tezlikni (bandwidth) o'lchash uchun qaysi buyruq qo'llaniladi?",
    "options": [
      "iperf (yoki iperf3)",
      "traceroute",
      "speedtest-cli (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "ping -s"
    ],
    "answer": 0
  },
  {
    "id": 111,
    "question": "Linux tizimida vaqtni NTP (Network Time Protocol) orqali sinxronlashtirish uchun zamonaviy xizmat qaysi?",
    "options": [
      "clock-daemon (faqat maxsus dasturiy ta'minot talab etiladi)",
      "ntpdate-legacy (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "systemd-timesyncd (yoki chrony)",
      "time-sync.target"
    ],
    "answer": 2
  },
  {
    "id": 112,
    "question": "Tizimning joriy vaqti, vaqt mintaqasi (timezone) va NTP holatini ko'rish uchun qaysi buyruq beriladi?",
    "options": [
      "timedatectl",
      "hwclock -r",
      "timezone -s",
      "date --all (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 113,
    "question": "AppArmor holatini, profillarini va qaysi jarayonlar cheklov ostida ekanligini tekshirish buyrug'i qaysi?",
    "options": [
      "apparmor -l",
      "sestatus",
      "aa-status",
      "service apparmor info (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 114,
    "question": "Linux tizimida yadro xotirasini boshqarishda HugePages nima uchun ishlatiladi?",
    "options": [
      "Bir vaqtning o'zida 1000 dan ortiq foydalanuvchini ro'yxatga olish uchun (yadro parametrlarida alohida yoqilishi shart)",
      "Standart 4KB o'rniga kattaroq (masalan 2MB/1GB) xotira sahifalaridan foydalanib TLB kesh o'tkazuvchanligini oshirish",
      "Swap xotirani avtomatik ravishda diskdan o'chirish uchun (yadro parametrlarida alohida yoqilishi shart)",
      "Fayllarni xotirada siqib saqlash uchun (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 115,
    "question": "Fayl tizimida diskning bad-sektorlarini (buzilgan bloklarini) tekshirish uchun qaysi utilita xizmat qiladi?",
    "options": [
      "smartctl -s",
      "fsck -b (faqat maxsus dasturiy ta'minot talab etiladi)",
      "diskcheck",
      "badblocks"
    ],
    "answer": 3
  },
  {
    "id": 116,
    "question": "Qattiq diskning SMART diagnostika ma'lumotlarini (sog'lomlik holatini) o'qish uchun qaysi vosita qo'llaniladi?",
    "options": [
      "hdparm -I /dev/sdX",
      "fdisk -status /dev/sdX",
      "lsblk -s /dev/sdX (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "smartctl -a /dev/sdX"
    ],
    "answer": 3
  },
  {
    "id": 117,
    "question": "Katta hajmli fayllarni belgilangan qismlarga (masalan 100MB dan qilib) bo'lib tashlash buyrug'i qaysi?",
    "options": [
      "cut -b 100M katta_fayl",
      "split -b 100M katta_fayl bo'lak_",
      "tar -part 100M katta_fayl",
      "divide -s 100M katta_fayl (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 1
  },
  {
    "id": 118,
    "question": "Linux konsolida bitta ekranda bir nechta terminal oynalari ochish va sessiyani fonda saqlab qolish uchun eng mashhur vosita qaysi?",
    "options": [
      "terminator-cli",
      "nohup (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "bash-multi",
      "tmux (yoki screen)"
    ],
    "answer": 3
  },
  {
    "id": 119,
    "question": "Tmux'da sessiyadan ajralish (detach qilish) uchun qaysi standart klaviatura kombinatsiyasi bosiladi?",
    "options": [
      "Ctrl+Z keyin D (protokol spetsifikatsiyasiga muvofiq emas)",
      "Ctrl+A keyin X",
      "Ctrl+B keyin D",
      "Ctrl+C keyin Q"
    ],
    "answer": 2
  },
  {
    "id": 120,
    "question": "Mavjud tmux sessiyalarini ko'rish va ulardan biriga qayta ulanish (attach bo'lish) buyruqlari qaysi?",
    "options": [
      "tmux list va tmux enter sessiya_nomi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "tmux show va tmux join sessiya_nomi",
      "tmux status va tmux resume",
      "tmux ls va tmux attach -t sessiya_nomi"
    ],
    "answer": 3
  },
  {
    "id": 121,
    "question": "Linuxda xotira (RAM) sahifalarini to'g'ridan-to'g'ri o'qish va yozish uchun mas'ul bo'lgan qurilma fayli qaysi?",
    "options": [
      "/dev/shm",
      "/dev/ram0 (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "/dev/swap",
      "/dev/mem (va /dev/kmem)"
    ],
    "answer": 3
  },
  {
    "id": 122,
    "question": "Linuxda umumiy operativ xotirada joylashadigan va juda tezkor vaqtinchalik xotira fayl tizimi qaysi?",
    "options": [
      "tmpfs (masalan, /dev/shm)",
      "vfat (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "ramfs-overlay",
      "ext4-cache"
    ],
    "answer": 0
  },
  {
    "id": 123,
    "question": "Fayl yaratmasdan faqat uning kirish va o'zgarish vaqtini (timestamp) yangilash yoki bo'sh fayl hosil qilish buyrug'i qaysi?",
    "options": [
      "new fayl_nomi",
      "touch fayl_nomi",
      "echo > fayl_nomi",
      "create fayl_nomi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 124,
    "question": "Linux fayl tizimida standart ruxsatlar bilan birga keladigan 3 ta vaqt belgisi qaysilar?",
    "options": [
      "ctime (yaratilish vaqti), otime (ochilish vaqti), wtime (yozish vaqti) (yadro parametrlarida alohida yoqilishi shart)",
      "btime (yuklanish vaqti), dtime (o'chirish vaqti), rtime (o'qish vaqti)",
      "atime (kirish vaqti), mtime (tarkib o'zgarishi), ctime (holat/metadata o'zgarishi)",
      "itime (inode vaqti), utime (yangilanish vaqti), ztime (arxiv vaqti)"
    ],
    "answer": 2
  },
  {
    "id": 125,
    "question": "Nodavlat xavfsiz tasodifiy sonlar va baytlar oqimini to'xtovsiz olish uchun qaysi qurilma faylidan o'qiladi?",
    "options": [
      "/dev/null",
      "/dev/random (faqat entropiya yetarli bo'lganda)",
      "/dev/zero",
      "/dev/urandom"
    ],
    "answer": 3
  },
  {
    "id": 126,
    "question": "Barcha yuborilgan ma'lumotlarni hech qanday izsiz yo'q qiluvchi 'qora tuynuk' qurilma qaysi?",
    "options": [
      "/dev/null",
      "/dev/void (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "/dev/zero",
      "/dev/discard"
    ],
    "answer": 0
  },
  {
    "id": 127,
    "question": "Cheksiz nol baytlar (null bytes) oqimini generatsiya qiluvchi qurilma fayli qaysi?",
    "options": [
      "/dev/zero",
      "/dev/empty",
      "/dev/null (faqat mahalliy tarmoq segmentida amal qiladi)",
      "/dev/random"
    ],
    "answer": 0
  },
  {
    "id": 128,
    "question": "Xavfsizlik yuzasidan foydalanuvchining parolsiz sudo buyruqlarini bajarishini ta'minlash uchun sudoers qoidasi qanday yoziladi?",
    "options": [
      "foydalanuvchi SUDO_ALL=TRUE",
      "foydalanuvchi PASSWORD_OFF=ALL (protokol spetsifikatsiyasiga muvofiq emas)",
      "foydalanuvchi ALL=(ALL) NOPASSWD: ALL",
      "foydalanuvchi ALL=(ALL) WITHOUT_PASSWORD: ALL"
    ],
    "answer": 2
  },
  {
    "id": 129,
    "question": "Foydalanuvchi hisobini vaqtincha qulflab qo'yish (login qila olmaydigan qilish) buyrug'i qaysi?",
    "options": [
      "usermod -L foydalanuvchi_nomi",
      "passwd -d foydalanuvchi_nomi (protokol spetsifikatsiyasiga muvofiq emas)",
      "userdel -l foydalanuvchi_nomi",
      "usermod --freeze foydalanuvchi_nomi"
    ],
    "answer": 0
  },
  {
    "id": 130,
    "question": "Qulflangan foydalanuvchi hisobini qayta ochish (unlock qilish) buyrug'i qaysi?",
    "options": [
      "chage -E 0 foydalanuvchi_nomi",
      "passwd -u foydalanuvchi_nomi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "usermod -U foydalanuvchi_nomi",
      "useradd -restore foydalanuvchi_nomi"
    ],
    "answer": 2
  },
  {
    "id": 131,
    "question": "Parolning amal qilish muddatini, eskirish va ogohlantirish parametrlarini boshqarish buyrug'i qaysi?",
    "options": [
      "secadmin -p foydalanuvchi_nomi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "usermod --expiry foydalanuvchi_nomi",
      "chage -l foydalanuvchi_nomi",
      "passwd -x foydalanuvchi_nomi"
    ],
    "answer": 2
  },
  {
    "id": 132,
    "question": "Linux tizimida barcha faol foydalanuvchilar sessiyalarini va ularning nima ish bajarayotganini ko'rsatuvchi eng ixcham buyruq qaysi?",
    "options": [
      "id",
      "last (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "users",
      "w (yoki who)"
    ],
    "answer": 3
  },
  {
    "id": 133,
    "question": "Tizimga oxirgi marta qaysi foydalanuvchilar qachon va qaysi IP orqali kirganligini ko'rish buyrug'i qaysi?",
    "options": [
      "history -u",
      "last (va /var/log/wtmp)",
      "lastlog --all (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "journalctl -u ssh"
    ],
    "answer": 1
  },
  {
    "id": 134,
    "question": "Tizimda muvaffaqiyatsiz (xato parolli) kirish urinishlarini ko'rish uchun qaysi buyruq ishlatiladi?",
    "options": [
      "failedlogin",
      "badlog (faqat maxsus dasturiy ta'minot talab etiladi)",
      "lastb (va /var/log/btmp)",
      "last -f (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 135,
    "question": "Jarayonlarning real vaqtda protsessor yadrolari bo'ylab taqsimlanishini ko'rish uchun htop'da qaysi tugma qulay?",
    "options": [
      "F3 (Search) (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "F2 (Setup) orqali CPU barlarni sozlash yoki to'g'ridan-to'g'ri ko'rish",
      "F5 (Tree) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "F9 (Kill) (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 136,
    "question": "Top dasturi ishlayotgan vaqtda jarayonlarni xotira (MEM) sarfi bo'yicha saralash uchun qaysi klavish bosiladi?",
    "options": [
      "M (Shift+m)",
      "T (Shift+t)",
      "C (Shift+c)",
      "P (Shift+p) (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 137,
    "question": "Top dasturida jarayonlarni CPU sarfi bo'yicha saralash uchun qaysi klavish bosiladi?",
    "options": [
      "U (Shift+u) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "M (Shift+m)",
      "P (Shift+p)",
      "N (Shift+n)"
    ],
    "answer": 2
  },
  {
    "id": 138,
    "question": "Linux tizimida har qanday buyruqning bajarilishiga ketgan aniq real, user va sys vaqtini o'lchash buyrug'i qaysi?",
    "options": [
      "timer buyruq_nomi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "time buyruq_nomi",
      "benchmark buyruq_nomi",
      "clock buyruq_nomi"
    ],
    "answer": 1
  },
  {
    "id": 139,
    "question": "Xotirada kesh qilingan ma'lumotlarni zudlik bilan qattiq diskka majburan yozib tushirish (flush) buyrug'i qaysi?",
    "options": [
      "sync",
      "umount --sync",
      "flush (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "fsck -f"
    ],
    "answer": 0
  },
  {
    "id": 140,
    "question": "Linux tizimida yadroning xotiradagi yuklangan drayver modullari ro'yxatini ko'rish uchun qaysi buyruq qo'llaniladi?",
    "options": [
      "modinfo --all",
      "insmod -l",
      "lsmod",
      "kmod list (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 2
  }
];
window.linuxQuestions = window.DEVOPS_QUESTIONS['linux'];
