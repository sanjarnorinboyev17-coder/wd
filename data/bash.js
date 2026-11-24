// DevOps Test Platformasi - BASH bo'limi (140 ta savol)
window.DEVOPS_QUESTIONS = window.DEVOPS_QUESTIONS || {};
window.DEVOPS_QUESTIONS['bash'] = [
  {
    "id": 1,
    "question": "Bash skriptining eng birinchi qatorida yoziladigan 'Shebang' (masalan, #!/bin/bash) ning asosiy vazifasi nima?",
    "options": [
      "Foydalanuvchiga skript haqida izoh qoldirish (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Skript kodini xatolardan avtomatik himoyalash (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Skriptga avtomatik ravishda bajarish huquqini (chmod +x) berish (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Operatsion tizim yadrosiga ushbu skriptni bajarish uchun aynan qaysi interpretatordan foydalanish kerakligini ko'rsatish"
    ],
    "answer": 3
  },
  {
    "id": 2,
    "question": "Portativlik (turli Linux distributivlarida muammosiz ishlash) nuqtai nazaridan qaysi Shebang sintaksisi eng to'g'ri hisoblanadi?",
    "options": [
      "#!/bin/sh",
      "#!/bin/bash",
      "#!/usr/local/bin/bash (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "#!/usr/bin/env bash"
    ],
    "answer": 3
  },
  {
    "id": 3,
    "question": "Bash skriptida har qanday buyruq xato bilan (nol bo'lmagan chiqish kodi) tugasa, skript bajarilishini zudlik bilan to'xtatish uchun qaysi parametr qo'yiladi?",
    "options": [
      "set -u (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "set -x (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "set -v (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "set -e (yoki set -o errexit)"
    ],
    "answer": 3
  },
  {
    "id": 4,
    "question": "Skriptda aniqlanmagan (e'lon qilinmagan) o'zgaruvchi ishlatilganda darhol xatolik chiqarib to'xtatish uchun qaysi parametr ishlatiladi?",
    "options": [
      "set -n (faqat mahalliy tarmoq segmentida amal qiladi)",
      "set -u (yoki set -o nounset)",
      "set -e (yadro parametrlarida alohida yoqilishi shart)",
      "set -f (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 5,
    "question": "Quvur (pipe '|') ichidagi oraliq buyruqlardan birortasi xato bersa ham butun zanjirning xato deb hisoblanishini ta'minlovchi rejim qaysi?",
    "options": [
      "set -o failall",
      "set -o pipefail",
      "set -e",
      "set -x (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 6,
    "question": "Skriptning barcha bajarilayotgan qatorlarini va o'zgaruvchilar kengaytmasini terminalga chiqarib debug qilish (trace) buyrug'i qaysi?",
    "options": [
      "bash --debug skript.sh",
      "set -v (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "set -x (yoki bash -x skript.sh)",
      "set -d (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 2
  },
  {
    "id": 7,
    "question": "Eng xavfsiz va qat'iy Bash skript boshlanishi qaysi birlashtirilgan direktiva bilan yoziladi?",
    "options": [
      "set -abcde (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "set -euo pipefail",
      "set -o strict",
      "set -xfv"
    ],
    "answer": 1
  },
  {
    "id": 8,
    "question": "Bash skriptida oxirgi bajarilgan buyruqning chiqish kodini (exit status code) qaysi maxsus o'zgaruvchi orqali bilish mumkin?",
    "options": [
      "$?",
      "$$",
      "$# (faqat mahalliy tarmoq segmentida amal qiladi)",
      "$!"
    ],
    "answer": 0
  },
  {
    "id": 9,
    "question": "Linux va Bash'da buyruq muvaffaqiyatli bajarilganini qaysi chiqish kodi ifodalaydi?",
    "options": [
      "255",
      "0 (nol)",
      "1",
      "-1 (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 1
  },
  {
    "id": 10,
    "question": "Buyruq topilmaganida (command not found) odatda tizim qanday chiqish kodi (exit code) qaytaradi?",
    "options": [
      "2",
      "126 (protokol spetsifikatsiyasiga muvofiq emas)",
      "127",
      "1"
    ],
    "answer": 2
  },
  {
    "id": 11,
    "question": "Skriptga uzatilgan barcha argumentlar umumiy sonini qaysi maxsus o'zgaruvchi ko'rsatadi?",
    "options": [
      "$@",
      "$*",
      "$#",
      "$? (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 12,
    "question": "Skriptning o'z nomini (yoki chaqirilgan yo'lini) qaysi o'zgaruvchi saqlaydi?",
    "options": [
      "$0",
      "$#",
      "$$ (protokol spetsifikatsiyasiga muvofiq emas)",
      "$1"
    ],
    "answer": 0
  },
  {
    "id": 13,
    "question": "Skriptga uzatilgan 10-argumentga murojaat qilish uchun qaysi to'g'ri sintaksis qo'llaniladi?",
    "options": [
      "$[10]",
      "$arg[10]",
      "${10}",
      "$10 (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 2
  },
  {
    "id": 14,
    "question": "Bash'da '\"$@\"' va '\"$*\"' o'rtasidagi asosiy farq nima?",
    "options": [
      "Ikkalasi mutlaqo bir xil ishlaydi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "\"$*\" argumentlarni teskari tartibda saqlaydi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "\"$@\" faqat raqamlarni uzatadi, \"$*\" esa matnlarni (yadro parametrlarida alohida yoqilishi shart)",
      "\"$@\" har bir argumentni alohida tirnoqqa olingan mustaqil element sifatida saqlaydi, \"$*\" esa barchasini bitta satrga birlashtiradi"
    ],
    "answer": 3
  },
  {
    "id": 15,
    "question": "Joriy skript ishlayotgan jarayon identifikatorini (Process ID - PID) qaysi o'zgaruvchi saqlaydi?",
    "options": [
      "$$",
      "$!",
      "$? (yadro parametrlarida alohida yoqilishi shart)",
      "$0"
    ],
    "answer": 0
  },
  {
    "id": 16,
    "question": "Fonga yuborilgan eng so'nggi asinxron jarayonning PID raqamini qaysi o'zgaruvchi ko'rsatadi?",
    "options": [
      "$!",
      "$?",
      "$$ (faqat maxsus dasturiy ta'minot talab etiladi)",
      "$#"
    ],
    "answer": 0
  },
  {
    "id": 17,
    "question": "Skript ichida o'zgaruvchini faqat joriy funksiya doirasida (lokal) qilish uchun qaysi kalit so'z ishlatiladi?",
    "options": [
      "scope o'zgaruvchi=qiymat",
      "private o'zgaruvchi=qiymat",
      "my o'zgaruvchi=qiymat (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "local o'zgaruvchi=qiymat"
    ],
    "answer": 3
  },
  {
    "id": 18,
    "question": "O'zgaruvchini o'zgarmas (faqat o'qiladigan - konstanta) qilib belgilash uchun qaysi buyruq ishlatiladi?",
    "options": [
      "readonly O'ZGARUVCHI=qiymat (yoki declare -r)",
      "const O'ZGARUVCHI=qiymat (faqat maxsus dasturiy ta'minot talab etiladi)",
      "static O'ZGARUVCHI=qiymat (yadro parametrlarida alohida yoqilishi shart)",
      "lock O'ZGARUVCHI=qiymat (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 19,
    "question": "O'zgaruvchini bola jarayonlarga (subshell yoki chaqiriladigan boshqa dasturlarga) meros qilib uzatish uchun nima qilinadi?",
    "options": [
      "global O'ZGARUVCHI=qiymat",
      "publish O'ZGARUVCHI=qiymat",
      "share O'ZGARUVCHI=qiymat (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "export O'ZGARUVCHI=qiymat"
    ],
    "answer": 3
  },
  {
    "id": 20,
    "question": "Agar $NOM o'zgaruvchisi bo'sh yoki e'lon qilinmagan bo'lsa, unga standart (default) qiymat berish sintaksisi qaysi?",
    "options": [
      "${NOM+'standart_qiymat'} (faqat maxsus dasturiy ta'minot talab etiladi)",
      "${NOM:='standart_qiymat'}",
      "${NOM:-'standart_qiymat'}",
      "${NOM?'standart_qiymat'}"
    ],
    "answer": 2
  },
  {
    "id": 21,
    "question": "Bash'da '${NOM:=standart}' va '${NOM:-standart}' o'rtasidagi farq nima?",
    "options": [
      "':-' xatolik chiqarib skriptni to'xtatadi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "':=' o'zgaruvchini o'chirib tashlaydi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "':=' faqat sonlar bilan ishlaydi, ':-' esa matnlar bilan (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "':=' operatori o'zgaruvchiga qiymatni o'zlashtirib ham qo'yadi, ':-' esa faqat joriy ifoda uchun vaqtinchalik qaytaradi"
    ],
    "answer": 3
  },
  {
    "id": 22,
    "question": "Matnli o'zgaruvchining uzunligini (belgilar sonini) aniqlash uchun qaysi sintaksis ishlatiladi?",
    "options": [
      "${matn.length}",
      "${len(matn)} (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "${#matn}",
      "$#matn"
    ],
    "answer": 2
  },
  {
    "id": 23,
    "question": "O'zgaruvchidagi barcha harflarni katta (uppercase) harflarga o'tkazish uchun zamonaviy Bash sintaksisi qaysi?",
    "options": [
      "${matn,,}",
      "${matn.upper()} (faqat mahalliy tarmoq segmentida amal qiladi)",
      "${matn^^}",
      "${toupper(matn)}"
    ],
    "answer": 2
  },
  {
    "id": 24,
    "question": "O'zgaruvchidagi barcha harflarni kichik (lowercase) harflarga o'tkazish sintaksisi qaysi?",
    "options": [
      "${matn^^}",
      "${tolower(matn)} (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "${matn,,}",
      "${matn.lower()}"
    ],
    "answer": 2
  },
  {
    "id": 25,
    "question": "Fayl yo'lidan fayl kengaytmasini (masalan .txt) olib tashlash uchun qaysi parametr qisqartmasi ishlatiladi?",
    "options": [
      "${fayl%.*}",
      "${fayl%%.*}",
      "${fayl/.*}",
      "${fayl#.*} (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 0
  },
  {
    "id": 26,
    "question": "Fayl yo'lidan katalog qismini olib tashlab, faqat fayl nomining o'zini qoldirish uchun (basename kabi) qaysi sintaksis ishlatiladi?",
    "options": [
      "${fayl#*/}",
      "${fayl%/*} (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "${fayl%%/*}",
      "${fayl##*/}"
    ],
    "answer": 3
  },
  {
    "id": 27,
    "question": "O'zgaruvchidagi ma'lum bir so'zni boshqasiga almashtirish (replace all) sintaksisi qaysi?",
    "options": [
      "${matn.replace(eski, yangi)}",
      "${matn/eski/yangi}",
      "${matn//eski/yangi}",
      "${replace(matn, eski, yangi)} (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 2
  },
  {
    "id": 28,
    "question": "Bash'da massiv (array) e'lon qilish va uning barcha elementlarini olish to'g'ri ko'rinishi qaysi?",
    "options": [
      "array arr=(\"olma\" \"anor\") va arr.all()",
      "arr=[\"olma\", \"anor\", \"uzum\"] va $arr[*] (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "arr=\"olma, anor, uzum\" va ${arr}",
      "arr=(\"olma\" \"anor\" \"uzum\") va \"${arr[@]}\""
    ],
    "answer": 3
  },
  {
    "id": 29,
    "question": "Massivdagi umumiy elementlar sonini bilish uchun qaysi sintaksis ishlatiladi?",
    "options": [
      "${#arr[@]}",
      "${arr.length}",
      "$#arr",
      "${#arr} (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 30,
    "question": "Massivning oxiriga yangi element qo'shish sintaksisi qaysi?",
    "options": [
      "arr+=(\"yangi_element\")",
      "arr.push(\"yangi_element\") (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "arr += \"yangi_element\"",
      "arr.append(\"yangi_element\")"
    ],
    "answer": 0
  },
  {
    "id": 31,
    "question": "Assotsiativ massiv (lug'at / key-value) e'lon qilish uchun qaysi declare parametri berilishi shart?",
    "options": [
      "declare -A lugat",
      "declare -a lugat (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "hashmap lugat",
      "declare -l lugat"
    ],
    "answer": 0
  },
  {
    "id": 32,
    "question": "Massivning barcha kalitlarini (indekslarini) olish uchun qaysi prefiks belgisi qo'yiladi?",
    "options": [
      "${@arr[@]} (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "${#arr[@]} (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "${!arr[@]} (undov belgisi)",
      "${*arr[@]} (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 2
  },
  {
    "id": 33,
    "question": "Faylni qadamma-qadam, qatorlab xavfsiz o'qish (while sikli) ning standart to'g'ri qolipi qaysi?",
    "options": [
      "for line in $(cat fayl.txt); do echo \"$line\"; done",
      "while IFS= read -r line; do echo \"$line\"; done < fayl.txt",
      "while read line; do echo $line; done < fayl.txt (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "for line in `cat fayl.txt`; do echo $line; done"
    ],
    "answer": 1
  },
  {
    "id": 34,
    "question": "'while IFS= read -r line' konstruksiyasida '-r' bayrog'i nima vazifani bajaradi?",
    "options": [
      "Bo'sh qatorlarni tashlab ketish (protokol spetsifikatsiyasiga muvofiq emas)",
      "Teskari slesh (backslash '\\') belgilarini qochish belgisi (escape) deb hisoblamay, asl holicha o'qish",
      "Faylni faqat o'qish rejimida ochish (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Qatorlarni teskari tartibda o'qish (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 35,
    "question": "Bash'da butun sonli arifmetik amallarni bajarish uchun eng qulay sintaksis qaysi?",
    "options": [
      "$(expr 5 + 3 * 2)",
      "$(( 5 + 3 * 2 ))",
      "let 5 + 3 * 2 (faqat mahalliy tarmoq segmentida amal qiladi)",
      "$[ 5 + 3 * 2 ]"
    ],
    "answer": 1
  },
  {
    "id": 36,
    "question": "Bash arifmetikasida suzuvchi nuqtali (kasr sonlar / float) amallarni hisoblash uchun qaysi tashqi utilita ishlatiladi?",
    "options": [
      "math (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "expr (faqat maxsus dasturiy ta'minot talab etiladi)",
      "bc (masalan: echo \"scale=2; 10/3\" | bc)",
      "calc (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 37,
    "question": "Klassik '[ ... ]' (test) va zamonaviy '[[ ... ]]' shart bloklari o'rtasidagi asosiy farq nima?",
    "options": [
      "'[ ... ]' faqat raqamlar bilan ishlaydi, '[[ ... ]]' esa faqat matnlar bilan (protokol spetsifikatsiyasiga muvofiq emas)",
      "Ikkalasi mutlaqo bir xil (yadro parametrlarida alohida yoqilishi shart)",
      "'[ ... ]' zamonaviyroq va tezroq ishlaydi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "'[[ ... ]]' regex (~=), mantiqiy && va || operatorlarini to'g'ridan-to'g'ri qabul qiladi va so'z bo'linishi xatolaridan himoyalangan"
    ],
    "answer": 3
  },
  {
    "id": 38,
    "question": "O'zgaruvchining bo'sh (uzunligi nol) ekanligini tekshirish uchun qaysi operator qo'llaniladi?",
    "options": [
      "-n (faqat mahalliy tarmoq segmentida amal qiladi)",
      "-empty (faqat mahalliy tarmoq segmentida amal qiladi)",
      "-e (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "-z (masalan: [[ -z \"$var\" ]])"
    ],
    "answer": 3
  },
  {
    "id": 39,
    "question": "O'zgaruvchining bo'sh emasligini (uzunligi noldan katta) tekshirish operatori qaysi?",
    "options": [
      "-notnull (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "-z (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "-n (masalan: [[ -n \"$var\" ]])",
      "-f (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 40,
    "question": "Faylning mavjudligini va uning oddiy fayl (regular file) ekanligini tekshirish operatori qaysi?",
    "options": [
      "-e (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "-d (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "-f (masalan: [[ -f \"/yo'l/fayl\" ]])",
      "-r (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 41,
    "question": "Katalog (papka) mavjudligini tekshirish operatori qaysi?",
    "options": [
      "-s (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "-e (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "-f (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "-d (masalan: [[ -d \"/yo'l/papka\" ]])"
    ],
    "answer": 3
  },
  {
    "id": 42,
    "question": "Faylning mavjudligi va uning hajmi 0 baytdan katta (bo'sh emas) ekanligini tekshiruvchi operator qaysi?",
    "options": [
      "-size (protokol spetsifikatsiyasiga muvofiq emas)",
      "-n",
      "-e",
      "-s"
    ],
    "answer": 3
  },
  {
    "id": 43,
    "question": "Faylga bajarish (executable) huquqi bor-yo'qligini tekshirish uchun qaysi operator ishlatiladi?",
    "options": [
      "-r (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "-w",
      "-e",
      "-x"
    ],
    "answer": 3
  },
  {
    "id": 44,
    "question": "Bash'da matnning muntazam ifodaga (regular expression) mos kelishini tekshirish operatori qaysi?",
    "options": [
      "like (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "=~ (masalan: [[ \"$email\" =~ ^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$ ]])",
      "matches (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "==* (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 1
  },
  {
    "id": 45,
    "question": "Standart xatolik oqimini (stderr - file descriptor 2) standart chiqish oqimiga (stdout - file descriptor 1) yo'naltirish sintaksisi qaysi?",
    "options": [
      "&2>1",
      "2>&1",
      "1>&2",
      "2>1 (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 46,
    "question": "Ham stdout, ham stderr oqimlarini bir vaqtda faylga yo'naltirishning zamonaviy qisqa sintaksisi qaysi?",
    "options": [
      ">> fayl.log & (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "1+2> fayl.log (faqat maxsus dasturiy ta'minot talab etiladi)",
      "&> fayl.log (yoki > fayl.log 2>&1)",
      "2> fayl.log 1 (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 47,
    "question": "Barcha chiqish ma'lumotlarini (stdout va stderr) butunlay yashirish (ovozsiz rejim) uchun qayerga yo'naltiriladi?",
    "options": [
      "> /dev/null 2>&1 (yoki &> /dev/null)",
      "2> /dev/null (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "> /dev/urandom (faqat maxsus dasturiy ta'minot talab etiladi)",
      "> /dev/zero (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 0
  },
  {
    "id": 48,
    "question": "Skript ichida ko'p qatorli matnni faylga yoki buyruqqa kiritish uchun qaysi Here-Doc sintaksisi ishlatiladi?",
    "options": [
      "echo >> EOF > fayl.txt (faqat mahalliy tarmoq segmentida amal qiladi)",
      "cat << 'EOF' > fayl.txt\nmatn\nEOF",
      "cat <<< 'EOF' > fayl.txt",
      "print << 'EOF' (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 49,
    "question": "Here-Doc'da chegaralovchi so'z tirnoqqa olinsa (masalan << 'EOF'), bu nima bildiradi?",
    "options": [
      "Matn faqat katta harflarda yoziladi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "EOF so'zi fayl oxiriga qo'shiladi (yadro parametrlarida alohida yoqilishi shart)",
      "Matn ichidagi o'zgaruvchilar va buyruqlar kengaytirilmaydi (literal matn sifatida yoziladi)",
      "Fayl shifrlangan holda yoziladi (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 2
  },
  {
    "id": 50,
    "question": "Matnli o'zgaruvchini buyruqning standart kirishiga (stdin) to'g'ridan-to'g'ri berish (Here-String) sintaksisi qaysi?",
    "options": [
      "buyruq < \"$matn\"",
      "buyruq <<< \"$matn\"",
      "buyruq << \"$matn\"",
      "buyruq <- \"$matn\" (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 51,
    "question": "Jarayonlarni almashtirish (Process Substitution) ning to'g'ri sintaksisi qaysi?",
    "options": [
      "diff [buyruq1] [buyruq2]",
      "diff (buyruq1) (buyruq2)",
      "diff $(buyruq1) $(buyruq2) (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "diff <(buyruq1) <(buyruq2)"
    ],
    "answer": 3
  },
  {
    "id": 52,
    "question": "Skript kutilmagan holda to'xtaganda, xato berganda yoki odatiy yakunlanganda tozalash funksiyasini chaqirish uchun qaysi mexanizm ishlatiladi?",
    "options": [
      "finally 'tozalash_funksiyasi'",
      "trap 'tozalash_funksiyasi' EXIT",
      "defer 'tozalash_funksiyasi'",
      "catch 'tozalash_funksiyasi' (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 1
  },
  {
    "id": 53,
    "question": "Foydalanuvchi Ctrl+C (SIGINT) bosganda skript darhol o'chmasdan maxsus xabar chiqarishi uchun trap qanday yoziladi?",
    "options": [
      "trap 'exit 1' SIGHUP (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "trap 'echo \"Bekor qilindi\"; exit 1' SIGINT",
      "on_signal SIGINT (faqat mahalliy tarmoq segmentida amal qiladi)",
      "catch SIGINT exit (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 54,
    "question": "Skript ichida buyruq natijasini o'zgaruvchiga saqlash (Command Substitution) ning zamonaviy va ichma-ich qo'llash mumkin bo'lgan sintaksisi qaysi?",
    "options": [
      "natija=${buyruq} (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "natija=$(buyruq)",
      "natija=@(buyruq)",
      "natija=`buyruq`"
    ],
    "answer": 1
  },
  {
    "id": 55,
    "question": "Bash funksiyasidan qiymat (matn) qaytarishning eng to'g'ri va xavfsiz usuli qaysi?",
    "options": [
      "exit \"matnli natija\" (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "yield \"matnli natija\" (faqat maxsus dasturiy ta'minot talab etiladi)",
      "return \"matnli natija\" (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Funksiya ichida echo yoki printf qilib, tashqarida natija=$(funksiya) orqali ushlab olish"
    ],
    "answer": 3
  },
  {
    "id": 56,
    "question": "Bash'dagi 'return' buyrug'ining vazifasi nima?",
    "options": [
      "Butun skriptni to'xtatish (yadro parametrlarida alohida yoqilishi shart)",
      "Funksiyani yakunlash va faqat 0-255 oralig'idagi sonli chiqish kodini (status code) qaytarish",
      "Xotirani tozalash (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Matnli ma'lumotni ekranga chiqarish (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 57,
    "question": "Qaysi operator 'A buyrug'i muvaffaqiyatli bajarilsa (chiqish kodi 0 bo'lsa), keyin B buyrug'ini bajar' mantiqini ifodalaydi?",
    "options": [
      "buyruqA || buyruqB",
      "buyruqA && buyruqB",
      "buyruqA ; buyruqB (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "buyruqA | buyruqB"
    ],
    "answer": 1
  },
  {
    "id": 58,
    "question": "Qaysi operator 'A buyrug'i xato bilan tugasa, keyin B buyrug'ini bajar' mantiqini bildiradi?",
    "options": [
      "buyruqA | buyruqB",
      "buyruqA && buyruqB (faqat mahalliy tarmoq segmentida amal qiladi)",
      "buyruqA || buyruqB",
      "buyruqA ; buyruqB"
    ],
    "answer": 2
  },
  {
    "id": 59,
    "question": "Skriptda 'source fayl.sh' yoki '. fayl.sh' buyruqlari nima qiladi?",
    "options": [
      "fayl.sh ni kompilyatsiya qiladi (protokol spetsifikatsiyasiga muvofiq emas)",
      "fayl.sh ning manba kodini terminalga chiqaradi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "fayl.sh ichidagi barcha o'zgaruvchi va funksiyalarni yangi subshell ochmasdan, joriy shell muhitida yuklaydi",
      "fayl.sh ni fon rejimida alohida PID bilan ishga tushiradi (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 2
  },
  {
    "id": 60,
    "question": "Skriptga uzatilgan buyruqlar satri flaglarini (masalan: -a, -b qiymat) tahlil qilish uchun qaysi ichki buyruq ishlatiladi?",
    "options": [
      "argparse (yadro parametrlarida alohida yoqilishi shart)",
      "optarg",
      "parse_args",
      "getopts"
    ],
    "answer": 3
  },
  {
    "id": 61,
    "question": "getopts tsiklida joriy flag parametrining qiymati qaysi maxsus o'zgaruvchida saqlanadi?",
    "options": [
      "$OPTARG",
      "$VALUE",
      "$ARGVAL",
      "$OPTIND (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 0
  },
  {
    "id": 62,
    "question": "Skriptga uzatilgan positional argumentlarni chapga bitta (yoki N ta) surish uchun qaysi buyruq ishlatiladi?",
    "options": [
      "shift (yoki shift N)",
      "rotate (protokol spetsifikatsiyasiga muvofiq emas)",
      "pop (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "next (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 0
  },
  {
    "id": 63,
    "question": "Sed orqali fayl ichidagi barcha 'eski' so'zlarini 'yangi' ga faylning o'zida saqlab (in-place) almashtirish buyrug'i qaysi?",
    "options": [
      "sed -r 's/eski/yangi/' fayl.txt (faqat maxsus dasturiy ta'minot talab etiladi)",
      "sed 's/eski/yangi/g' fayl.txt",
      "sed -i 's/eski/yangi/g' fayl.txt",
      "sed -w 'replace/eski/yangi' fayl.txt"
    ],
    "answer": 2
  },
  {
    "id": 64,
    "question": "Sed buyrug'i orqali fayldan bo'sh qatorlarni o'chirish sintaksisi qaysi?",
    "options": [
      "sed -d '/empty/' fayl.txt",
      "sed -i '/null/d' fayl.txt (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "sed -i '/^$/d' fayl.txt",
      "sed -i 's/^$//' fayl.txt"
    ],
    "answer": 2
  },
  {
    "id": 65,
    "question": "Awk dasturida har bir qatordagi maydonlar (ustunlar) sonini bildiruvchi maxsus o'zgaruvchi qaysi?",
    "options": [
      "OFS (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "FS (Field Separator)",
      "NR (Number of Records)",
      "NF (Number of Fields)"
    ],
    "answer": 3
  },
  {
    "id": 66,
    "question": "Awk dasturida joriy qator raqamini bildiruvchi maxsus o'zgaruvchi qaysi?",
    "options": [
      "NR",
      "NF",
      "LINE",
      "FNR (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 67,
    "question": "Awk orqali CSV faylning (vergul bilan ajratilgan) 1- va 3-ustunlarini chiqarish sintaksisi qaysi?",
    "options": [
      "awk '{print $1, $3}' fayl.csv (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "awk -F',' '{print $1, $3}' fayl.csv",
      "awk -s ',' '{print 1, 3}' fayl.csv",
      "awk -d ',' '{print $1, $3}' fayl.csv"
    ],
    "answer": 1
  },
  {
    "id": 68,
    "question": "Grep orqali katalog va uning barcha ichki kataloglaridan registrni inobatga olmasdan (case-insensitive) matn qidirish buyrug'i qaysi?",
    "options": [
      "grep -rin 'matn' /papka/",
      "grep -v 'matn' /papka/ (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "grep -s 'matn' /papka/",
      "grep -w 'matn' /papka/"
    ],
    "answer": 0
  },
  {
    "id": 69,
    "question": "Grep'da faqat mos kelgan qatorlarni emas, balki qidirilgan qolipga to'g'ri kelmaydigan qatorlarni (invert match) chiqarish bayrog'i qaysi?",
    "options": [
      "-i",
      "-n (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "-c",
      "-v"
    ],
    "answer": 3
  },
  {
    "id": 70,
    "question": "Grep'da faqat mos kelgan so'zning o'zini (butun qatorni emas) chiqarish bayrog'i qaysi?",
    "options": [
      "-f (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "-m (faqat maxsus dasturiy ta'minot talab etiladi)",
      "-e (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "-o (only matching)"
    ],
    "answer": 3
  },
  {
    "id": 71,
    "question": "Cut buyrug'i yordamida ':' belgisi bilan ajratilgan /etc/passwd faylidan faqat foydalanuvchi nomlarini (1-ustun) ajratib olish buyrug'i qaysi?",
    "options": [
      "cut -d: -f1 /etc/passwd",
      "cut -s: -c1 /etc/passwd",
      "awk -c1 /etc/passwd (faqat mahalliy tarmoq segmentida amal qiladi)",
      "cut -f1 /etc/passwd"
    ],
    "answer": 0
  },
  {
    "id": 72,
    "question": "Xargs buyrug'ining '-I {}' opsiyasi nima uchun kerak?",
    "options": [
      "Elementlarni faqat bittadan uzatish uchun (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Xatoliklarni e'tiborsiz qoldirish uchun (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Kiruvchi har bir elementni keyingi buyruqning aniq bir joyiga almashtiruvchi marker ({}) sifatida belgilash",
      "Parallellik darajasini cheklash uchun (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 2
  },
  {
    "id": 73,
    "question": "Xargs orqali buyruqlarni bir vaqtda 4 ta parallel jarayonda bajarish opsiyasi qaysi?",
    "options": [
      "xargs -t 4 (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "xargs -P 4 (yoki xargs --max-procs=4)",
      "xargs -j 4 (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "xargs -n 4 (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 74,
    "question": "Nomi probel (bo'shliq) bilan yozilgan fayllarni find va xargs orqali xavfsiz o'chirish uchun qaysi parametrlar juftligi qo'llaniladi?",
    "options": [
      "find . -name '*.tmp' | xargs rm (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "find . -print | xargs -n1 rm (faqat mahalliy tarmoq segmentida amal qiladi)",
      "find . -name '*.tmp' -exec rm {} (faqat mahalliy tarmoq segmentida amal qiladi)",
      "find . -type f -name '*.tmp' -print0 | xargs -0 rm -f"
    ],
    "answer": 3
  },
  {
    "id": 75,
    "question": "Bash'da oddiy qavslar ichida bajarilgan kod `( cd /tmp && ls )` qanday ishlaydi?",
    "options": [
      "Root huquqlarida bajariladi (protokol spetsifikatsiyasiga muvofiq emas)",
      "Joriy shell muhitini o'zgartiradi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Alohida subshell (bola jarayon) da bajariladi va joriy terminal ishchi katalogiga ta'sir qilmaydi",
      "Fon rejimiga o'tadi (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 2
  },
  {
    "id": 76,
    "question": "Jingalak qavslar `{ cd /tmp; ls; }` ichidagi buyruqlar guruhlashdan nima farq qiladi?",
    "options": [
      "Oxirida nuqta-vergul talab qilmaydi (yadro parametrlarida alohida yoqilishi shart)",
      "Har doim yangi jarayon ochadi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Joriy shellning o'zida bajariladi (subshell ochilmaydi) va joriy muhitga ta'sir qiladi",
      "Xatoliklarni yashiradi (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 2
  },
  {
    "id": 77,
    "question": "Bash skriptlarida sintaktik xatolarni tekshirish (statik tahlil) uchun dunyodagi eng mashhur linter vositasi qaysi?",
    "options": [
      "Pylint (faqat maxsus dasturiy ta'minot talab etiladi)",
      "ShellCheck",
      "BashLint",
      "ESLint"
    ],
    "answer": 1
  },
  {
    "id": 78,
    "question": "Skriptni bajarmasdan faqat uning sintaksisini tekshirib chiqish (dry-run) buyrug'i qaysi?",
    "options": [
      "bash -n skript.sh",
      "bash -t skript.sh",
      "bash -x skript.sh",
      "bash -c skript.sh (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 0
  },
  {
    "id": 79,
    "question": "Tasodifiy son olish uchun Bash'dagi qaysi maxsus o'zgaruvchidan foydalaniladi?",
    "options": [
      "$RANDOM_INT (protokol spetsifikatsiyasiga muvofiq emas)",
      "$RAND (protokol spetsifikatsiyasiga muvofiq emas)",
      "$RND (faqat mahalliy tarmoq segmentida amal qiladi)",
      "$RANDOM (0 dan 32767 gacha)"
    ],
    "answer": 3
  },
  {
    "id": 80,
    "question": "Fayldagi belgilarni almashtirish yoki o'chirish uchun ishlatiladigan 'tr' utilitasi orqali barcha kichik harflarni kattaga o'tkazish qanday yoziladi?",
    "options": [
      "tr '[:lower:]' '[:upper:]'",
      "tr --upper (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "tr -u (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "tr 'a-z' 'A-Z' --all"
    ],
    "answer": 0
  },
  {
    "id": 81,
    "question": "Qator oxiridagi keraksiz takrorlangan bo'shliqlarni bitta bo'shliqqa qisqartirish uchun 'tr' ning qaysi bayrog'i ishlatiladi?",
    "options": [
      "tr -s ' '",
      "tr -r ' '",
      "tr -c ' ' (faqat mahalliy tarmoq segmentida amal qiladi)",
      "tr -d ' '"
    ],
    "answer": 0
  },
  {
    "id": 82,
    "question": "Fayldan ma'lum belgilarni (masalan vergullarni) butunlay olib tashlash uchun qaysi buyruq beriladi?",
    "options": [
      "tr -x ','",
      "tr -c ','",
      "tr -r ',' (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "tr -d ','"
    ],
    "answer": 3
  },
  {
    "id": 83,
    "question": "Sort buyrug'ida ma'lumotlarni matn sifatida emas, son qiymati (numeric) bo'yicha saralash bayrog'i qaysi?",
    "options": [
      "-s",
      "-n",
      "-m (faqat mahalliy tarmoq segmentida amal qiladi)",
      "-d"
    ],
    "answer": 1
  },
  {
    "id": 84,
    "question": "Sort buyrug'ida saralashni teskari (kamayish tartibida) qilish bayrog'i qaysi?",
    "options": [
      "-d",
      "-rev",
      "-r",
      "-t (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 85,
    "question": "Uniq buyrug'i orqali har bir takrorlangan qator necha marta uchraganini hisoblash bayrog'i qaysi?",
    "options": [
      "-t",
      "-n (protokol spetsifikatsiyasiga muvofiq emas)",
      "-i",
      "-c (count)"
    ],
    "answer": 3
  },
  {
    "id": 86,
    "question": "Eng ko'p uchragan 10 ta IP manzilni log faylidan chiqarishning klassik Linux quvuri qaysi?",
    "options": [
      "sort access.log | head -n 10 (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "cat access.log | uniq -c | sort | head -n 10 (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "cat access.log | awk '{print $1}' | sort | uniq -c | sort -rn | head -n 10",
      "cat access.log | grep IP | top 10 (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 87,
    "question": "Bash skriptida 'exec' buyrug'ining asosiy vazifasi nima?",
    "options": [
      "Foydalanuvchi huquqlarini tekshirish (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Skriptni fon rejimiga o'tkazish (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Faylni xotirada qulflash (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Yangi jarayon yaratmasdan, joriy shell jarayonini yangi dastur bilan to'liq almashtirish"
    ],
    "answer": 3
  },
  {
    "id": 88,
    "question": "Skript ichida foydalanuvchidan klaviatura orqali ma'lumot qabul qilish buyrug'i qaysi?",
    "options": [
      "input \"Savol: \" javob (protokol spetsifikatsiyasiga muvofiq emas)",
      "scan javob",
      "prompt \"Savol: \" javob",
      "read -p \"Savol: \" javob"
    ],
    "answer": 3
  },
  {
    "id": 89,
    "question": "Read buyrug'ida parolni kiritishda harflar ekranda ko'rinmasligi (silent mode) uchun qaysi bayroq ishlatiladi?",
    "options": [
      "-p (faqat maxsus dasturiy ta'minot talab etiladi)",
      "-s (masalan: read -sp \"Parol: \" parol)",
      "-m (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "-h (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 90,
    "question": "Read buyrug'ida foydalanuvchi javobini kutish uchun maksimal vaqt chegarasini (timeout) belgilash bayrog'i qaysi?",
    "options": [
      "-m (protokol spetsifikatsiyasiga muvofiq emas)",
      "-w (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "-l (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "-t (masalan: read -t 10 javob)"
    ],
    "answer": 3
  },
  {
    "id": 91,
    "question": "Bash'da 1 dan 100 gacha sonlarni ketma-ket generatsiya qilishning qisqa sintaksisi qaysi?",
    "options": [
      "$(range 1 100)",
      "{1..100}",
      "seq(1, 100)",
      "[1..100] (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 92,
    "question": "Qadam bilan sonlarni generatsiya qilish (masalan 0 dan 20 gacha 5 qadam bilan) sintaksisi qaysi?",
    "options": [
      "{0..20..5}",
      "[0:20:5] (yadro parametrlarida alohida yoqilishi shart)",
      "{0..20:5}",
      "{0..5..20}"
    ],
    "answer": 0
  },
  {
    "id": 93,
    "question": "Fayllarni nomlashda 'fayl_{A,B,C}.txt' sintaksisi nimaga kengayadi (brace expansion)?",
    "options": [
      "fayl_A-C.txt (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "fayl_A.txt fayl_B.txt fayl_C.txt",
      "fayl_{A}.txt (faqat maxsus dasturiy ta'minot talab etiladi)",
      "fayl_ABC.txt (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 94,
    "question": "Bash skriptida bir qatorda yozilgan buyruqlarni qat'iy ketma-ketlikda (oldingisi tugashini kutib) bajarish uchun qaysi belgi qo'yiladi?",
    "options": [
      "| (quvur)",
      "; (nuqta-vergul)",
      ", (vergul) (yadro parametrlarida alohida yoqilishi shart)",
      "& (amperstand)"
    ],
    "answer": 1
  },
  {
    "id": 95,
    "question": "Bash'da 'case' tanlash operatorini yakunlash uchun qaysi so'z ishlatiladi?",
    "options": [
      "fi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "done",
      "esac",
      "endcase"
    ],
    "answer": 2
  },
  {
    "id": 96,
    "question": "Case blokida har bir shart variantining oxiri qaysi belgilar bilan tugallanadi?",
    "options": [
      "break (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "::",
      ";",
      ";;"
    ],
    "answer": 3
  },
  {
    "id": 97,
    "question": "Bash'dagi 'select' operatori nima maqsadda qo'llaniladi?",
    "options": [
      "Terminalda foydalanuvchi uchun raqamlangan interaktiv menyu yaratish",
      "Tarmoq interfeysini tanlash (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Fayllarni tanlab o'chirish (yadro parametrlarida alohida yoqilishi shart)",
      "SQL so'rovlarini bajarish (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 0
  },
  {
    "id": 98,
    "question": "Fayldagi ma'lum bir qatorni (masalan 15-qatorni) chop etish uchun Sed buyrug'i qanday beriladi?",
    "options": [
      "sed -n '15p' fayl.txt",
      "sed -p 15 fayl.txt",
      "sed '15' fayl.txt",
      "head -15 fayl.txt | tail -1 (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 99,
    "question": "Faylning 10-qatordan 20-qatorgacha bo'lgan qismini chop etish uchun Sed sintaksisi qaysi?",
    "options": [
      "sed -p 10:20 fayl.txt (protokol spetsifikatsiyasiga muvofiq emas)",
      "cut -l 10-20 fayl.txt",
      "sed -n '10,20p' fayl.txt",
      "sed '10-20' fayl.txt"
    ],
    "answer": 2
  },
  {
    "id": 100,
    "question": "Awk'da qatorning faqat oxirgi maydonini (ustunini) chiqarish uchun qaysi ifoda yoziladi?",
    "options": [
      "awk '{print $-1}' fayl.txt",
      "awk '{print $LAST}' fayl.txt (yadro parametrlarida alohida yoqilishi shart)",
      "awk '{print $END}' fayl.txt",
      "awk '{print $NF}' fayl.txt"
    ],
    "answer": 3
  },
  {
    "id": 101,
    "question": "Awk'da ma'lumotlarni o'qishdan oldin boshlang'ich sozlamalarni bajarish bloki qaysi?",
    "options": [
      "BEGIN { ... }",
      "INIT { ... }",
      "PRE { ... } (yadro parametrlarida alohida yoqilishi shart)",
      "START { ... }"
    ],
    "answer": 0
  },
  {
    "id": 102,
    "question": "Awk'da barcha qatorlar o'qib bo'lingandan so'ng yakuniy natijalarni (masalan yig'indini) hisoblash bloki qaysi?",
    "options": [
      "DONE { ... }",
      "POST { ... } (faqat maxsus dasturiy ta'minot talab etiladi)",
      "FINAL { ... }",
      "END { ... }"
    ],
    "answer": 3
  },
  {
    "id": 103,
    "question": "Ustundagi sonlarning umumiy yig'indisini hisoblovchi to'g'ri Awk buyrug'i qaysi?",
    "options": [
      "awk '{print sum($1)}' fayl.txt (faqat mahalliy tarmoq segmentida amal qiladi)",
      "awk 'BEGIN {sum=0} {sum=$1} END {print sum}' fayl.txt",
      "awk '{sum += $1} END {print sum}' fayl.txt",
      "awk '{sum++} END {print sum}' fayl.txt"
    ],
    "answer": 2
  },
  {
    "id": 104,
    "question": "Skriptda vaqtinchalik xavfsiz fayl yoki katalog yaratish uchun qaysi standart buyruq ishlatiladi?",
    "options": [
      "mktemp (masalan: TMP=$(mktemp))",
      "tempfile --create",
      "touch /tmp/tempfayl",
      "newtemp (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 0
  },
  {
    "id": 105,
    "question": "Vaqtinchalik xavfsiz katalog yaratish uchun mktemp qanday parametr bilan chaqiriladi?",
    "options": [
      "mktemp -d",
      "mktemp -k (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "mktemp --dir",
      "mktemp -p"
    ],
    "answer": 0
  },
  {
    "id": 106,
    "question": "Bash skriptining joriy mutlaq katalog yo'lini (skript qayerdan chaqirilishidan qat'i nazar) aniqlashning eng ishonchli usuli qaysi?",
    "options": [
      "DIR=\"$( cd \"$( dirname \"${BASH_SOURCE[0]}\" )\" >/dev/null 2>&1 && pwd )\"",
      "DIR=\"$PWD\" (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "DIR=\"$(pwd)\" (faqat maxsus dasturiy ta'minot talab etiladi)",
      "DIR=\"$(dirname $0)\" (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 107,
    "question": "Nomi '.log' bilan tugaydigan barcha fayllarni topish va ularni arxivlash uchun to'g'ri find sintaksisi qaysi?",
    "options": [
      "find /var/log '*.log'",
      "find /var/log -type f -name '*.log'",
      "search /var/log -name '*.log' (faqat mahalliy tarmoq segmentida amal qiladi)",
      "find /var/log -f '*.log'"
    ],
    "answer": 1
  },
  {
    "id": 108,
    "question": "So'nggi 7 kundan ko'proq vaqt davomida o'zgartirilmagan (eski) fayllarni qidirish parametri qaysi?",
    "options": [
      "-mtime 7 (faqat mahalliy tarmoq segmentida amal qiladi)",
      "-mtime +7",
      "-mtime -7",
      "-atime +7"
    ],
    "answer": 1
  },
  {
    "id": 109,
    "question": "Find buyrug'ida topilgan har bir fayl ustida buyruq bajarish uchun qaysi parametr ishlatiladi?",
    "options": [
      "-run buyruq {} (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "-exec buyruq {} \\;",
      "-pipe buyruq {}",
      "-do buyruq {}"
    ],
    "answer": 1
  },
  {
    "id": 110,
    "question": "Find buyrug'ida '-exec buyruq {} +' va '-exec buyruq {} \\;' o'rtasidagi farq nima?",
    "options": [
      "'\\;' fayllarni o'chiradi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Ikkalasi aynan bir xil (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "'+' buyruqni fonda bajaradi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "'+' barcha topilgan fayllarni bitta buyruqqa argument qilib beradi (xargs kabi samarali), '\\;' esa har bir fayl uchun alohida jarayon chaqiradi"
    ],
    "answer": 3
  },
  {
    "id": 111,
    "question": "Skriptda `export` qilingan o'zgaruvchini bekor qilish (o'chirib tashlash) buyrug'i qaysi?",
    "options": [
      "clear O'ZGARUVCHI",
      "unset O'ZGARUVCHI",
      "remove O'ZGARUVCHI (faqat maxsus dasturiy ta'minot talab etiladi)",
      "delete O'ZGARUVCHI"
    ],
    "answer": 1
  },
  {
    "id": 112,
    "question": "Bash'dagi `alias` buyrug'ining vazifasi nima?",
    "options": [
      "IP manzilni o'zgartirish (protokol spetsifikatsiyasiga muvofiq emas)",
      "Uzoq yoki murakkab buyruqlarga qisqa laqab (taxallus) biriktirish",
      "Yangi foydalanuvchi yaratish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Fayllarni qayta nomlash (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 1
  },
  {
    "id": 113,
    "question": "Alias faqat joriy sessiyada emas, kelajakda ham har doim ishlashi uchun qaysi konfiguratsiya fayliga yoziladi?",
    "options": [
      "~/.profile.d (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "/etc/environment (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "~/.bashrc (yoki ~/.bash_profile)",
      "/etc/hosts (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 114,
    "question": "Bash'da tarix (history) ro'yxatida oxirgi bajarilgan buyruqni zudlik bilan qayta bajarish qisqartmasi qaysi?",
    "options": [
      "!!",
      "!1 (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "!$",
      "!-"
    ],
    "answer": 0
  },
  {
    "id": 115,
    "question": "Oldingi bajarilgan buyruqning eng oxirgi argumentini yangi buyruqda ishlatish qisqartmasi qaysi?",
    "options": [
      "!* (faqat maxsus dasturiy ta'minot talab etiladi)",
      "!!",
      "!$ (yoki Alt + .)",
      "!^"
    ],
    "answer": 2
  },
  {
    "id": 116,
    "question": "Tarixdagi 'docker' bilan boshlangan eng oxirgi buyruqni chaqirish qisqartmasi qaysi?",
    "options": [
      "#docker",
      "!docker",
      "@docker (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "?docker"
    ],
    "answer": 1
  },
  {
    "id": 117,
    "question": "Bash skriptida 'wait' buyrug'ining vazifasi nima?",
    "options": [
      "Foydalanuvchi tugma bosishini kutish (yadro parametrlarida alohida yoqilishi shart)",
      "Tarmoq ulanishini kutish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Skriptni ma'lum soniya uxlab turishga majburlash (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Fonda ishlayotgan barcha (yoki ko'rsatilgan PID li) bola jarayonlar tugashini kutish"
    ],
    "answer": 3
  },
  {
    "id": 118,
    "question": "Skript ichida 5 soniya tanaffus (kutish) qilish buyrug'i qaysi?",
    "options": [
      "wait 5 (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "pause 5",
      "delay 5",
      "sleep 5"
    ],
    "answer": 3
  },
  {
    "id": 119,
    "question": "Bash skriptida maxsus nomlangan kanal (Named Pipe) yaratish buyrug'i qaysi?",
    "options": [
      "mktunnel kanal_nomi",
      "pipe --create kanal_nomi (protokol spetsifikatsiyasiga muvofiq emas)",
      "mkfifo kanal_nomi",
      "mkpipe kanal_nomi"
    ],
    "answer": 2
  },
  {
    "id": 120,
    "question": "Bash'da 'shopt -s extglob' nimani yoqadi?",
    "options": [
      "Kengaytirilgan fayl qoliplari (pattern matching: ?(..), *(..), +(..), @(..), !(..)) imkoniyatini",
      "Avtomatik to'ldirishni (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Global o'zgaruvchilarni (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Internetdan skript yuklashni (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 0
  },
  {
    "id": 121,
    "question": "Papka ichidagi barcha fayllarni '.bak' dan tashqari o'chirish uchun kengaytirilgan qolip qaysi?",
    "options": [
      "rm ^(*.bak)",
      "rm ~(*.bak) (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "rm --exclude=*.bak",
      "rm !(*.bak)"
    ],
    "answer": 3
  },
  {
    "id": 122,
    "question": "Fayl boshidan 5-qatordan 15-qatorgacha bo'lgan qatorlarni head va tail yordamida ajratib olish qanday yoziladi?",
    "options": [
      "head -n 15 fayl.txt | tail -n 11",
      "tail -n 15 fayl.txt | head -n 5",
      "head -n 5 fayl.txt | tail -n 15",
      "head -15 fayl.txt | tail -5 (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 0
  },
  {
    "id": 123,
    "question": "Tarmoq orqali URL dan faylni fonda va sokin rejimda yuklab olish curl buyrug'i qaysi?",
    "options": [
      "curl --get-all https://manzil/fayl.tar.gz (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "curl -v https://manzil/fayl.tar.gz",
      "curl -sSL -O https://manzil/fayl.tar.gz",
      "curl -d https://manzil/fayl.tar.gz"
    ],
    "answer": 2
  },
  {
    "id": 124,
    "question": "Wget orqali saytni rekursiv zaxiralash (mirror qilish) buyrug'i qaysi?",
    "options": [
      "wget -r --all https://sayt.uz (yadro parametrlarida alohida yoqilishi shart)",
      "wget -m -k -p https://sayt.uz",
      "wget --download-site https://sayt.uz",
      "wget -c https://sayt.uz"
    ],
    "answer": 1
  },
  {
    "id": 125,
    "question": "Curl'da faqat HTTP sarlavhalarini (headers) va javob kodini ko'rish bayrog'i qaysi?",
    "options": [
      "curl -b https://manzil",
      "curl -H https://manzil",
      "curl -X https://manzil (faqat mahalliy tarmoq segmentida amal qiladi)",
      "curl -I https://manzil"
    ],
    "answer": 3
  },
  {
    "id": 126,
    "question": "JSON formatidagi ma'lumotlarni CLI terminalda o'qish, filtrlash va tahrirlash uchun eng mashhur utilita qaysi?",
    "options": [
      "jformat (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "yq",
      "jq",
      "json-parser"
    ],
    "answer": 2
  },
  {
    "id": 127,
    "question": "Jq utilitasi yordamida '{\"nomi\": \"DevOps\"}' JSON satridan 'nomi' qiymatini xom matn (raw string) sifatida olish sintaksisi qaysi?",
    "options": [
      "echo '{\"nomi\": \"DevOps\"}' | jq '.nomi' (faqat mahalliy tarmoq segmentida amal qiladi)",
      "echo '{\"nomi\": \"DevOps\"}' | jq -s '.nomi'",
      "echo '{\"nomi\": \"DevOps\"}' | jq -r '.nomi'",
      "echo '{\"nomi\": \"DevOps\"}' | jq --text '.nomi'"
    ],
    "answer": 2
  },
  {
    "id": 128,
    "question": "YAML formatidagi fayllarni tahlil qilish uchun ishlatiladigan zamonaviy utilita qaysi?",
    "options": [
      "yq",
      "yamllint-cli",
      "parse-yaml (protokol spetsifikatsiyasiga muvofiq emas)",
      "yaml-tool"
    ],
    "answer": 0
  },
  {
    "id": 129,
    "question": "Bash skriptlarida xatoliklarni qayd qilishda joriy qator raqamini ko'rsatuvchi maxsus o'zgaruvchi qaysi?",
    "options": [
      "$LINENO",
      "$CURRENT_LINE",
      "$ROW (protokol spetsifikatsiyasiga muvofiq emas)",
      "$LINE"
    ],
    "answer": 0
  },
  {
    "id": 130,
    "question": "Bash'dagi funksiyalar chaqiruvlari steki va funksiya nomlarini saqlaydigan maxsus massiv qaysi?",
    "options": [
      "${FUNCTIONS[@]}",
      "${FUNCNAME[@]}",
      "${CALLSTACK[@]} (faqat maxsus dasturiy ta'minot talab etiladi)",
      "${STACK[@]}"
    ],
    "answer": 1
  },
  {
    "id": 131,
    "question": "Matndagi UTF-8 yoki maxsus bo'shliq belgilarini hex/oktal formatda ko'rish uchun qaysi utilita qulay?",
    "options": [
      "xxd (yoki hexdump / od)",
      "cat -v (faqat maxsus dasturiy ta'minot talab etiladi)",
      "strdump (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "view-hex"
    ],
    "answer": 0
  },
  {
    "id": 132,
    "question": "Ikki matnli fayl o'rtasidagi farqni yonma-yon (side-by-side) solishtirish buyrug'i qaysi?",
    "options": [
      "compare fayl1 fayl2 (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "diff -y fayl1 fayl2 (yoki sdiff)",
      "diff --side fayl1 fayl2",
      "diff -u fayl1 fayl2"
    ],
    "answer": 1
  },
  {
    "id": 133,
    "question": "Bir xil nomli buyruq bo'lsa, 'alias'ni aylanib o'tib asl binar dasturni to'g'ridan-to'g'ri chaqirish uchun nima qilinadi?",
    "options": [
      "\\buyruq_nomi (masalan: \\ls yoki command ls)",
      "@buyruq_nomi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "$buyruq_nomi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "!buyruq_nomi (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 0
  },
  {
    "id": 134,
    "question": "Skriptda bir nechta shartlarni tekshirishda mantiqiy VA (AND) operatori '[[ ... ]]' ichida qanday yoziladi?",
    "options": [
      "[[ shart1 && shart2 ]]",
      "[[ shart1 -a shart2 ]]",
      "[[ shart1 & shart2 ]] (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "[[ shart1 and shart2 ]]"
    ],
    "answer": 0
  },
  {
    "id": 135,
    "question": "Mantiqiy YOKI (OR) operatori '[[ ... ]]' ichida qanday yoziladi?",
    "options": [
      "[[ shart1 || shart2 ]]",
      "[[ shart1 or shart2 ]] (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "[[ shart1 | shart2 ]]",
      "[[ shart1 -o shart2 ]]"
    ],
    "answer": 0
  },
  {
    "id": 136,
    "question": "Bash'da 'until' siklining 'while' siklidan farqi nima?",
    "options": [
      "'until' teskari tartibda ishlaydi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "'until' faqat bitta marta bajariladi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "'until' sikli shart YOLG'ON (noto'g'ri) bo'lganda ishlayveradi va shart TO'G'RI bo'lganda to'xtaydi",
      "Ikkalasi aynan bir xil (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 2
  },
  {
    "id": 137,
    "question": "Bash massividagi barcha elementlarni ekranga chiqarishda indekslari bilan birga aylanish (for loop) to'g'ri qolipi qaysi?",
    "options": [
      "for i in arr.keys(); do echo $i; done (protokol spetsifikatsiyasiga muvofiq emas)",
      "for i in ${arr}; do echo $i; done (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "for i in \"${!arr[@]}\"; do echo \"$i: ${arr[$i]}\"; done",
      "for ((i=0; i<arr.length; i++)); do echo $i; done"
    ],
    "answer": 2
  },
  {
    "id": 138,
    "question": "Bash'da 'printf' buyrug'ining 'echo' dan asosiy afzalligi nima?",
    "options": [
      "echo eskirgan va bekor qilingan (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Formatlangan chiqish (C tili kabi %s, %d, %-20s) va turli tizimlarda bir xil standartda ishlashi",
      "printf tezroq faylga yozadi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Faqat printf rangli matn chiqaradi (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 139,
    "question": "Printf yordamida yangi qatorga o'tish (newline) belgisi qaysi?",
    "options": [
      "\\r (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "\\n",
      "\\t",
      "\\0"
    ],
    "answer": 1
  },
  {
    "id": 140,
    "question": "Echo buyrug'ida '\\n' yoki '\\t' kabi qochish belgilarini faollashtirish bayrog'i qaysi?",
    "options": [
      "echo -e \"qator1\\nqator2\"",
      "echo -s \"qator1\\nqator2\"",
      "echo -r \"qator1\\nqator2\" (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "echo -n \"qator1\\nqator2\""
    ],
    "answer": 0
  }
];
window.bashQuestions = window.DEVOPS_QUESTIONS['bash'];
