// DevOps Test Platformasi - PYTHON bo'limi (140 ta savol)
window.DEVOPS_QUESTIONS = window.DEVOPS_QUESTIONS || {};
window.DEVOPS_QUESTIONS['python'] = [
  {
    "id": 1,
    "question": "Python'da tashqi tizim buyruqlarini (shell buyruqlari) xavfsiz ishga tushirish va natijasini olish uchun qaysi standart modul tavsiya etiladi?",
    "options": [
      "subprocess moduli (masalan subprocess.run)",
      "sys.process moduli (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "commands moduli (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "os.system funksiyasi (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 0
  },
  {
    "id": 2,
    "question": "subprocess.run() chaqirilganda buyruq xato bilan (nol bo'lmagan status kod) tugasa avtomatik CalledProcessError istisnosini (exception) keltirib chiqarish parametri qaysi?",
    "options": [
      "raise_error=True",
      "auto_exit=True (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "strict=True",
      "check=True"
    ],
    "answer": 3
  },
  {
    "id": 3,
    "question": "subprocess.run() orqali buyruqning stdout va stderr chiqishlarini matn (string) formatida ushlab olish uchun qaysi parametrlar juftligi beriladi?",
    "options": [
      "pipe=True, encoding='utf-8' (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "get_output=True, string=True (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "stdout=True, stderr=True (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "capture_output=True, text=True (yoki universal_newlines=True)"
    ],
    "answer": 3
  },
  {
    "id": 4,
    "question": "Nega DevOps skriptlarida 'shell=True' parametrini subprocess'da qo'llash xavfli (security risk) hisoblanadi?",
    "options": [
      "Python dasturini avtomatik yopib qo'yadi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Foydalanuvchi kiritgan ma'lumotlar orqali buyruq inyeksiyasi (Command Injection) xavfini keltirib chiqaradi",
      "Protsessor yuklanishini 100% ga oshiradi (yadro parametrlarida alohida yoqilishi shart)",
      "Fayllarni diskdan o'chirib yuboradi (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 5,
    "question": "Buyruqlar satri matnini subprocess uchun xavfsiz argumentlar ro'yxatiga bo'lib beruvchi Python moduli qaysi?",
    "options": [
      "sys.argv.split() (faqat mahalliy tarmoq segmentida amal qiladi)",
      "buyruq_satr.split(' ')",
      "shlex.split(buyruq_satr)",
      "re.split(buyruq_satr)"
    ],
    "answer": 2
  },
  {
    "id": 6,
    "question": "Python'da fayl tizimi yo'llari (paths) bilan zamonaviy, ob'ektga yo'naltirilgan va kross-platforma tarzda ishlash uchun qaysi kutubxona ishlatiladi?",
    "options": [
      "pathlib moduli (Path sinfi)",
      "filepath moduli",
      "os.path moduli",
      "sys.path moduli (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 7,
    "question": "pathlib yordamida 'papka/ichki/fayl.txt' yo'lidagi barcha yetishmayotgan ota kataloglarni xatosiz yaratish kodi qaysi?",
    "options": [
      "Path('papka/ichki').create_dirs() (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Path('papka/ichki').mkdir(parents=True, exist_ok=True)",
      "Path('papka/ichki').touch(all=True) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "os.mkdir('papka/ichki', all=True) (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 8,
    "question": "Python'da faylni ochishda 'with open(...) as f:' konstruksiyasidan (context manager) foydalanishning asosiy afzalligi nima?",
    "options": [
      "Fayl hajmini ikki barobarga siqib beradi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Faylga yozish tezligini oshiradi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Kod blokida xatolik yuz berganda ham fayl avtomatik ravishda xotiradan yopilishini kafolatlaydi",
      "Faylni avtomatik shifrlaydi (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 9,
    "question": "Katta hajmli fayllarni (masalan gigabaytli log fayllarni) xotiraga (RAM) to'liq yuklamasdan o'qishning eng to'g'ri usuli qaysi?",
    "options": [
      "f.read().split('\\n') (yadro parametrlarida alohida yoqilishi shart)",
      "Fayl ob'ektini qatorlab for tsiklida aylanish (for line in f:)",
      "f.read().splitlines() (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "f.readlines() ro'yxatini yuklash (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 1
  },
  {
    "id": 10,
    "question": "Python lug'atini (dict) JSON formatidagi chiroyli (indent=2) matnga aylantirish funksiyasi qaysi?",
    "options": [
      "json.stringify(lugat)",
      "json.dumps(lugat, indent=2)",
      "json.encode(lugat)",
      "json.dump(lugat) (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 1
  },
  {
    "id": 11,
    "question": "JSON matnini (string) Python ob'ektiga (dict/list) parse qilish funksiyasi qaysi?",
    "options": [
      "json.load(json_matn)",
      "json.decode(json_matn) (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "json.loads(json_matn)",
      "json.parse(json_matn)"
    ],
    "answer": 2
  },
  {
    "id": 12,
    "question": "DevOps'da YAML konfiguratsiya fayllarini xavfsiz o'qish uchun PyYAML kutubxonasining qaysi funksiyasi qo'llanilishi shart?",
    "options": [
      "yaml.parse(fayl_oqimi) (protokol spetsifikatsiyasiga muvofiq emas)",
      "yaml.load(fayl_oqimi)",
      "yaml.safe_load(fayl_oqimi)",
      "yaml.read(fayl_oqimi)"
    ],
    "answer": 2
  },
  {
    "id": 13,
    "question": "Nega PyYAML'dagi eskirgan 'yaml.load()' funksiyasi o'rniga 'yaml.safe_load()' ishlatilishi shart?",
    "options": [
      "'yaml.load()' xatolarni ko'rsatmaydi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "'yaml.load()' faqat JSON ni o'qiydi (yadro parametrlarida alohida yoqilishi shart)",
      "'yaml.load()' ruxsatsiz ixtiyoriy Python ob'ektlarini va kodlarini (RCE) bajarib yuborish xavfiga ega",
      "'yaml.load()' sekinroq ishlaydi (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 2
  },
  {
    "id": 14,
    "question": "Tizim muhit o'zgaruvchilarini (Environment Variables) o'qish va agar mavjud bo'lmasa standart qiymat qaytarish qaysi orqali qilinadi?",
    "options": [
      "os.env('PORT', 8080) (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "os.environ.get('PORT', '8080')",
      "os.getenv_strict('PORT')",
      "sys.environ['PORT']"
    ],
    "answer": 1
  },
  {
    "id": 15,
    "question": "Python skriptiga uzatilgan barcha argumentlar ro'yxatini qaysi tizim o'zgaruvchisi saqlaydi?",
    "options": [
      "sys.argv",
      "os.argv",
      "sys.args (yadro parametrlarida alohida yoqilishi shart)",
      "sys.params"
    ],
    "answer": 0
  },
  {
    "id": 16,
    "question": "Skriptni aniq bir chiqish kodi (masalan 1 kodi) bilan to'xtatish funksiyasi qaysi?",
    "options": [
      "sys.exit(1)",
      "exit.code(1)",
      "os.exit(1) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "abort(1)"
    ],
    "answer": 0
  },
  {
    "id": 17,
    "question": "CLI vositalar yaratishda argumentlar, yordam xabarlari (--help) va flaglarni professional tahlil qilish uchun qaysi standart modul ishlatiladi?",
    "options": [
      "cli_parser",
      "getopt",
      "argparse",
      "optparse (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 18,
    "question": "HTTP so'rovlar yuborishda (API integratsiyalari uchun) dunyoda eng mashhur uchinchi tomon Python kutubxonasi qaysi?",
    "options": [
      "pycurl",
      "http.client (yadro parametrlarida alohida yoqilishi shart)",
      "requests (yoki httpx)",
      "urllib3"
    ],
    "answer": 2
  },
  {
    "id": 19,
    "question": "Requests kutubxonasida API'dan JSON javobni to'g'ridan-to'g'ri Python dict sifatida olish qanday qilinadi?",
    "options": [
      "response.to_json()",
      "response.data()",
      "json.loads(response) (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "response.json()"
    ],
    "answer": 3
  },
  {
    "id": 20,
    "question": "Requests orqali so'rov yuborilganda server javob bermay osilib qolishining oldini olish uchun qaysi parametr majburiy berilishi kerak?",
    "options": [
      "limit=10 (yadro parametrlarida alohida yoqilishi shart)",
      "deadline=10 (faqat maxsus dasturiy ta'minot talab etiladi)",
      "wait=10 (faqat mahalliy tarmoq segmentida amal qiladi)",
      "timeout=10 (soniyalarda)"
    ],
    "answer": 3
  },
  {
    "id": 21,
    "question": "Requests'da agar HTTP status kodi xatolik (4xx yoki 5xx) bo'lsa, avtomatik HTTPError istisnosini chiqarish metodi qaysi?",
    "options": [
      "response.check_status()",
      "response.raise_for_status()",
      "response.assert_ok() (faqat mahalliy tarmoq segmentida amal qiladi)",
      "response.throw_if_error()"
    ],
    "answer": 1
  },
  {
    "id": 22,
    "question": "Bir nechta HTTP so'rovlar davomida TCP ulanishini qayta ishlatish (connection pooling) va cookie'larni saqlash uchun Requests'da nima ochiladi?",
    "options": [
      "requests.Session()",
      "requests.KeepAlive()",
      "requests.Client()",
      "requests.Pool() (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 0
  },
  {
    "id": 23,
    "question": "Python'da papka va uning barcha ichki fayllarini rekursiv to'liq o'chirib tashlash (rm -rf kabi) qaysi funksiya orqali qilinadi?",
    "options": [
      "os.rmdir('/papka/yo'li')",
      "os.remove_all('/papka/yo'li')",
      "shutil.rmtree('/papka/yo'li')",
      "pathlib.Path('/papka').delete_all() (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 24,
    "question": "Diskning umumiy va bo'sh joyi hajmini bilish uchun 'shutil' ning qaysi funksiyasi qo'llaniladi?",
    "options": [
      "os.disk_free('/') (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "shutil.df('/')",
      "sys.disk_info('/')",
      "shutil.disk_usage('/')"
    ],
    "answer": 3
  },
  {
    "id": 25,
    "question": "Faylni bir joydan boshqa joyga ko'chirish (move) uchun qaysi funksiya ishlatiladi?",
    "options": [
      "os.move(manba, nishon) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "shutil.move(manba, nishon)",
      "files.relocate(manba, nishon)",
      "shutil.copy_move(manba, nishon)"
    ],
    "answer": 1
  },
  {
    "id": 26,
    "question": "Logging modulida xabarlarni konsolga va faylga bir vaqtda formatlab yozish uchun boshlang'ich sozlash funksiyasi qaysi?",
    "options": [
      "logging.configure(...) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "logging.setup(...)",
      "logging.init(...)",
      "logging.basicConfig(...)"
    ],
    "answer": 3
  },
  {
    "id": 27,
    "question": "Python'da logging darajalari (levels) pastdan yuqoriga to'g'ri ketma-ketligi qaysi?",
    "options": [
      "DEBUG -> INFO -> WARNING -> ERROR -> CRITICAL",
      "INFO -> DEBUG -> WARNING -> ERROR -> CRITICAL",
      "TRACE -> INFO -> ERROR -> FATAL (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "DEBUG -> NOTICE -> WARN -> CRIT"
    ],
    "answer": 0
  },
  {
    "id": 28,
    "question": "Istisno (exception) yuz berganda uning to'liq xatolik izini (traceback) logga yozish uchun qaysi logging metodi ishlatiladi?",
    "options": [
      "logging.trace(\"Xatolik\") (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "logging.dump_error() (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "logging.error_full(\"Xatolik\") (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "logging.exception(\"Xatolik yuz berdi\") (yoki exc_info=True)"
    ],
    "answer": 3
  },
  {
    "id": 29,
    "question": "AWS bulut xizmatlarini (S3, EC2, IAM va h.k.) Python orqali boshqarish uchun rasmiy SDK qaysi?",
    "options": [
      "pyaws",
      "aws-sdk-py",
      "boto_core (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "boto3"
    ],
    "answer": 3
  },
  {
    "id": 30,
    "question": "Boto3 da S3 bucket'ga fayl yuklashning to'g'ri usuli qaysi?",
    "options": [
      "s3.write('lokal.txt') (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "s3_client.send('lokal.txt') (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "s3_client.upload_file('lokal.txt', 'bucket-nomi', 's3.txt')",
      "s3_client.put_file('lokal.txt', 'bucket-nomi')"
    ],
    "answer": 2
  },
  {
    "id": 31,
    "question": "Boto3 da 'client' va 'resource' interfeyslari o'rtasidagi farq nima?",
    "options": [
      "'client' faqat o'qish uchun, 'resource' faqat yozish uchun (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Ikkalasi aynan bir xil (yadro parametrlarida alohida yoqilishi shart)",
      "'resource' eskirgan va o'chirilgan (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "'client' pastki darajadagi 1:1 API chaqiruvlarni taqdim etadi, 'resource' esa ob'ektga yo'naltirilgan yuqori darajadagi qulay abstraksiya"
    ],
    "answer": 3
  },
  {
    "id": 32,
    "question": "Docker konteynerlarini Python skripti orqali yaratish, to'xtatish va boshqarish uchun qaysi rasmiy kutubxona ishlatiladi?",
    "options": [
      "docker-cli-py (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "pydocker (yadro parametrlarida alohida yoqilishi shart)",
      "docker (Docker SDK for Python)",
      "container-sdk (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 33,
    "question": "SSH protokoli orqali masofaviy serverlarga ulanish va buyruqlar bajarish uchun mashhur Python moduli qaysi?",
    "options": [
      "pyssh",
      "remotepy",
      "sshlib (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "paramiko"
    ],
    "answer": 3
  },
  {
    "id": 34,
    "question": "Kubernetes klasteridagi podlar va deploylarni boshqarish uchun rasmiy Python kutubxonasi qaysi?",
    "options": [
      "kube-python (protokol spetsifikatsiyasiga muvofiq emas)",
      "kubernetes (pip install kubernetes)",
      "k8s-client (faqat maxsus dasturiy ta'minot talab etiladi)",
      "pyk8s (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 35,
    "question": "Python virtual muhitini (virtual environment) yaratish uchun standart modul qaysi?",
    "options": [
      "pip venv create (faqat mahalliy tarmoq segmentida amal qiladi)",
      "python -m venv .venv",
      "python create-env .venv",
      "python -m virtualenv"
    ],
    "answer": 1
  },
  {
    "id": 36,
    "question": "Lokal muhitga o'rnatilgan barcha Python paketlari va ularning aniq versiyalarini talablar fayliga (requirements.txt) eksport qilish buyrug'i qaysi?",
    "options": [
      "pip export requirements.txt",
      "pip freeze > requirements.txt",
      "python -m pip dump",
      "pip list --save requirements.txt (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 37,
    "question": "Requirements faylidan barcha paketlarni o'rnatish buyrug'i qaysi?",
    "options": [
      "pip install -r requirements.txt",
      "pip install --file requirements.txt (protokol spetsifikatsiyasiga muvofiq emas)",
      "python -m pip install -f requirements.txt",
      "pip load requirements.txt"
    ],
    "answer": 0
  },
  {
    "id": 38,
    "question": "PyPI omboriga ulanmasdan, faqat lokal saqlangan '.whl' (wheel) paketlardan oflayn o'rnatish buyrug'i qaysi?",
    "options": [
      "pip install --offline paket_nomi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "pip install --no-index --find-links=/papka/ paket_nomi",
      "pip install -l paket_nomi (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "pip load-wheel paket_nomi (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 39,
    "question": "Python kodlaridagi sintaktik xatolar, import tartibi va PEP 8 qoidalarini avtomatik formatlovchi qat'iy formatlovchi vosita qaysi?",
    "options": [
      "pyformat (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "black (yoki ruff)",
      "pep8-tool",
      "clean-code"
    ],
    "answer": 1
  },
  {
    "id": 40,
    "question": "Python kodlarida statik turlar tekshiruvini (Type Checking) amalga oshirish vositasi qaysi?",
    "options": [
      "types-checker",
      "pytypes (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "mypy",
      "strictpy"
    ],
    "answer": 2
  },
  {
    "id": 41,
    "question": "Python testlarini avtomatlashtirish, testlarni oson yozish va mock qilish uchun standart bo'lib qolgan freymvork qaysi?",
    "options": [
      "pytester",
      "unittest-runner",
      "pytest",
      "testcase-cli (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 42,
    "question": "Pytest'da test funksiyasiga umumiy ma'lumotlar, ma'lumotlar bazasi yoki fayllarni tayyorlab beruvchi mexanizm nima deb ataladi?",
    "options": [
      "decorator (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "fixture (masalan @pytest.fixture)",
      "provider (protokol spetsifikatsiyasiga muvofiq emas)",
      "factory (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 1
  },
  {
    "id": 43,
    "question": "Pytest'da bitta test funksiyasini turli xil kirish parametrlari bilan ko'p marotaba ishga tushirish dekoratori qaysi?",
    "options": [
      "@pytest.mark.repeat (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "@pytest.mark.parametrize",
      "@pytest.loop",
      "@pytest.args"
    ],
    "answer": 1
  },
  {
    "id": 44,
    "question": "Python'da asinxron dasturlashni (async/await) ta'minlovchi standart kutubxona qaysi?",
    "options": [
      "threads_aio (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "async_core",
      "pyasync",
      "asyncio"
    ],
    "answer": 3
  },
  {
    "id": 45,
    "question": "Bir nechta asinxron vazifalarni (coroutines) bir vaqtda parallel ishga tushirish va natijalarini to'plash funksiyasi qaysi?",
    "options": [
      "asyncio.run_all(vazifalar)",
      "asyncio.parallel(vazifalar) (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "asyncio.collect(vazifalar)",
      "asyncio.gather(*vazifalar)"
    ],
    "answer": 3
  },
  {
    "id": 46,
    "question": "Python'da GIL (Global Interpreter Lock) mexanizmining mohiyati nimada?",
    "options": [
      "Bitta Python jarayonida bir vaqtning o'zida faqat bitta oqim (thread) Python baytkodini bajarishini cheklovchi mutex",
      "Xotira to'lib ketishini oldini oluvchi mexanizm (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Tarmoq soketlarini himoyalash (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Fayllarni boshqa foydalanuvchilar o'qishidan qulflash (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 47,
    "question": "CPU-intensive (og'ir matematik yoki ma'lumotlarni hisoblash) vazifalarda GIL cheklovini yengib barcha CPU yadrolaridan foydalanish uchun nima ishlatiladi?",
    "options": [
      "multiprocessing moduli (alohida jarayonlar yaratish)",
      "vaqtinchalik xotira (RAM disk) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "threading moduli (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "asyncio moduli (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 48,
    "question": "I/O-bound (tarmoq so'rovlari, fayl o'qish-yozish) vazifalarida parallel ishlash uchun qaysi yondashuvlar eng yaxshi samara beradi?",
    "options": [
      "asyncio yoki concurrent.futures.ThreadPoolExecutor",
      "Faqat ctypes (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Faqat multiprocessing (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Faqat bir oqimli while sikli (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 49,
    "question": "Python'da generator funksiya yaratish va xotirani tejash uchun qaysi kalit so'z ishlatiladi?",
    "options": [
      "produce",
      "emit",
      "return (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "yield"
    ],
    "answer": 3
  },
  {
    "id": 50,
    "question": "Generatorlarning odatiy ro'yxatlarga (list) nisbatan asosiy afzalligi nima?",
    "options": [
      "Barcha elementlarni birdaniga xotiraga yuklamasdan, talab bo'lganda birma-bir hisoblab berishi (Lazy evaluation)",
      "Elementlarni teskari tartibda saqlashi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Fayllarni avtomatik shifrlashi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Kodni tezroq kompilyatsiya qilishi (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 51,
    "question": "Python'da dekorator (decorator) qanday vazifani bajaradi?",
    "options": [
      "Xotiradan o'chirish (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Sinflarni meros qilib olish (yadro parametrlarida alohida yoqilishi shart)",
      "Mavjud funksiya yoki metodning kodini o'zgartirmagan holda uning xatti-harakatini kengaytirish yoki o'rash (wrapper)",
      "O'zgaruvchilarni global qilish (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 52,
    "question": "Funksiyaning bajarilish vaqtini o'lchovchi maxsus dekorator qanday qulay yoziladi?",
    "options": [
      "sys.profile funksiyasi orqali (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Funksiyadan oldin time.time() olib, funksiya tugagach farqini logga chiqaruvchi wrapper orqali",
      "Faqat terminaldagi time buyrug'i orqali (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "time.sleep() qo'yish orqali (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 1
  },
  {
    "id": 53,
    "question": "Muntazam ifodalar (regex) bilan ishlash uchun Python'ning standart moduli qaysi?",
    "options": [
      "pyregex",
      "pattern (faqat mahalliy tarmoq segmentida amal qiladi)",
      "re moduli",
      "regex_core"
    ],
    "answer": 2
  },
  {
    "id": 54,
    "question": "Matndan regex qolipiga mos keluvchi barcha uchragan joylarni ro'yxat ko'rinishida olish funksiyasi qaysi?",
    "options": [
      "re.scan(qolip, matn)",
      "re.search_all(qolip, matn)",
      "re.match_all(qolip, matn) (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "re.findall(qolip, matn)"
    ],
    "answer": 3
  },
  {
    "id": 55,
    "question": "Regex qolipini qayta-qayta ishlatganda tezlikni oshirish uchun nima qilinadi?",
    "options": [
      "re.fast(qolip) (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "re.optimize(qolip) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "re.compile(qolip) qilib qolipni oldindan tayyorlab olish",
      "re.cache(qolip) (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 56,
    "question": "Matndagi IP manzillarni qidirish uchun to'g'ri sodda regex ifodasi qaysi?",
    "options": [
      "r'\\w+\\.\\w+\\.\\w+\\.\\w+' (yadro parametrlarida alohida yoqilishi shart)",
      "r'[0-9]{4}\\.[0-9]{4}' (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "r'ip:[0-9]+' (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "r'\\b\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\b'"
    ],
    "answer": 3
  },
  {
    "id": 57,
    "question": "Python lug'atida ikkita lug'atni birlashtirishning zamonaviy (Python 3.9+) operatori qaysi?",
    "options": [
      "birlashgan = dict1 | dict2",
      "birlashgan = dict1.merge(dict2)",
      "birlashgan = dict1 & dict2 (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "birlashgan = dict1 + dict2"
    ],
    "answer": 0
  },
  {
    "id": 58,
    "question": "Ro'yxat ichidan takrorlanuvchi elementlarni olib tashlashning eng tezkor usuli qaysi?",
    "options": [
      "elementlar.unique() (faqat mahalliy tarmoq segmentida amal qiladi)",
      "elementlar.distinct()",
      "list(set(elementlar))",
      "[x for x in elementlar if elementlar.count(x) == 1]"
    ],
    "answer": 2
  },
  {
    "id": 59,
    "question": "Python'da fayl yoki papka mavjudligini os.path orqali tekshirish funksiyasi qaysi?",
    "options": [
      "os.path.is_file('/yo'l')",
      "sys.path.check('/yo'l') (protokol spetsifikatsiyasiga muvofiq emas)",
      "os.path.exists('/yo'l')",
      "os.exists('/yo'l')"
    ],
    "answer": 2
  },
  {
    "id": 60,
    "question": "Python'da ma'lum bir fayl hajmini baytlarda bilish funksiyasi qaysi?",
    "options": [
      "shutil.size(fayl_yo'li) (yadro parametrlarida alohida yoqilishi shart)",
      "os.file_size(fayl_yo'li)",
      "os.path.getsize(fayl_yo'li)",
      "sys.getsizeof(fayl_yo'li)"
    ],
    "answer": 2
  },
  {
    "id": 61,
    "question": "sys.getsizeof() va os.path.getsize() o'rtasidagi asosiy farq nima?",
    "options": [
      "sys.getsizeof() faylni o'lchaydi, os esa ob'ektni (protokol spetsifikatsiyasiga muvofiq emas)",
      "sys.getsizeof() gigabaytlarda o'lchaydi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "sys.getsizeof() Python ob'ektining xotiradagi hajmini o'lchaydi, os.path.getsize() esa diskdagi fayl hajmini",
      "Ikkalasi aynan bir xil o'lchaydi (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 2
  },
  {
    "id": 62,
    "question": "Python'da 'dataclasses' moduli (Python 3.7+) nima uchun xizmat qiladi?",
    "options": [
      "Tarmoq paketlarini yig'ish uchun (protokol spetsifikatsiyasiga muvofiq emas)",
      "Ma'lumotlar saqlovchi sinflarni avtomatik __init__, __repr__, __eq__ metodlari bilan oson yaratish",
      "Kesh xotirani tozalash uchun (yadro parametrlarida alohida yoqilishi shart)",
      "Ma'lumotlar bazasiga ulanish uchun (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 63,
    "question": "Vaqtinchalik fayllar va kataloglar yaratish uchun standart modul qaysi?",
    "options": [
      "tempfile moduli (NamedTemporaryFile, TemporaryDirectory)",
      "virtualfile (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "file_temp (faqat maxsus dasturiy ta'minot talab etiladi)",
      "tmp_module (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 64,
    "question": "Python ob'ektini binar formatda seriyalashtirish (diskka saqlash) va qayta o'qish moduli qaysi?",
    "options": [
      "pybyte",
      "binary_io (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "marshal_store",
      "pickle moduli"
    ],
    "answer": 3
  },
  {
    "id": 65,
    "question": "Nega ishonchsiz manbalardan olingan 'pickle' fayllarni ochish o'ta xavfli hisoblanadi?",
    "options": [
      "Fayl tizimini formatlab yuboradi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Pickle deserializatsiya paytida ixtiyoriy zararli Python kodlarini ishga tushirishi mumkin (RCE)",
      "Xotirani tozalaydi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Parollarni o'chiradi (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 1
  },
  {
    "id": 66,
    "question": "DevOps avtomatizatsiyasida tarmoq soketlari orqali portning ochiqligini tekshirish kodi qaysi?",
    "options": [
      "socket.ping('127.0.0.1:80') (faqat maxsus dasturiy ta'minot talab etiladi)",
      "socket.check_port(80) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "network.probe('127.0.0.1', 80) (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "s = socket.socket(); s.settimeout(2); result = s.connect_ex(('127.0.0.1', 80))"
    ],
    "answer": 3
  },
  {
    "id": 67,
    "question": "connect_ex() metodi port ochiq va ulanish muvaffaqiyatli bo'lsa qanday qiymat qaytaradi?",
    "options": [
      "-1",
      "True",
      "0 (nol)",
      "1 (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 68,
    "question": "Python'da dasturni ma'lum soniya to'xtatib turish (pause) funksiyasi qaysi?",
    "options": [
      "time.wait(soniya) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "sys.wait(soniya)",
      "os.pause(soniya)",
      "time.sleep(soniya)"
    ],
    "answer": 3
  },
  {
    "id": 69,
    "question": "Joriy UTC vaqtini datetime ob'ekti sifatida olish qanday yoziladi (zamonaviy Python 3.11+)?",
    "options": [
      "datetime.utcnow() (eskirgan deb hisoblanadi)",
      "datetime.now(timezone.utc)",
      "time.now_utc()",
      "datetime.time_utc() (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 1
  },
  {
    "id": 70,
    "question": "Datetime ob'ektini belgilangan formatdagi matnga aylantirish metodi qaysi?",
    "options": [
      "dt.strptime('%Y-%m-%d') (faqat maxsus dasturiy ta'minot talab etiladi)",
      "dt.format_string()",
      "dt.strftime('%Y-%m-%d %H:%M:%S')",
      "dt.to_text() (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 71,
    "question": "Matnli sanani datetime ob'ektiga parse qilish metodi qaysi?",
    "options": [
      "datetime.strftime(sana_matn, format)",
      "datetime.from_string(sana_matn) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "datetime.parse(sana_matn)",
      "datetime.strptime(sana_matn, format)"
    ],
    "answer": 3
  },
  {
    "id": 72,
    "question": "Python'da fayllar heshini (masalan SHA-256) hisoblash uchun qaysi standart modul ishlatiladi?",
    "options": [
      "crypto moduli",
      "hashlib_core",
      "shasum moduli (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "hashlib moduli"
    ],
    "answer": 3
  },
  {
    "id": 73,
    "question": "Katta hajmli faylning SHA-256 heshini xotirani to'ldirmasdan hisoblashning to'g'ri usuli qaysi?",
    "options": [
      "Faylni blokma-blok (masalan 64KB) o'qib, hasher.update(chunk) qilib borish",
      "Faylni satrma-satr string qilib heshlash (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Fayl nomini heshlash (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Butun faylni birdaniga hashlib.sha256(f.read()) ga uzatish (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 74,
    "question": "Python 3.11+ da katta fayllarni heshlash uchun qaysi yangi qulay metod qo'shilgan?",
    "options": [
      "hashlib.file_digest(fayl_ob'ekti, 'sha256')",
      "hashlib.calc_sha256(fayl) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "hashlib.hash_file(yo'l) (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "hashlib.digest_disk(yo'l) (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 75,
    "question": "Python'da ma'lumotlar bazasi (masalan SQLite) bilan ishlash uchun standart modul qaysi?",
    "options": [
      "sql_lite (protokol spetsifikatsiyasiga muvofiq emas)",
      "db_engine",
      "sqlite3",
      "pysql"
    ],
    "answer": 2
  },
  {
    "id": 76,
    "question": "PostgreSQL bazasiga ulanish uchun eng mashhur va ishonchli drayver kutubxona qaysi?",
    "options": [
      "pypostgres (yadro parametrlarida alohida yoqilishi shart)",
      "pg-driver (faqat maxsus dasturiy ta'minot talab etiladi)",
      "postgres-py (yadro parametrlarida alohida yoqilishi shart)",
      "psycopg2 (yoki zamonaviy psycopg3)"
    ],
    "answer": 3
  },
  {
    "id": 77,
    "question": "MySQL bazasiga ulanish uchun mashhur Python kutubxonasi qaysi?",
    "options": [
      "mysql-py (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "mysql-connector-python (yoki pymysql)",
      "sql-mysql (protokol spetsifikatsiyasiga muvofiq emas)",
      "mariapy (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 78,
    "question": "Redis kesh bazasi bilan ishlash uchun rasmiy Python mijozi qaysi?",
    "options": [
      "py-cache-redis",
      "redis (pip install redis)",
      "pyredis-cache",
      "redis-connector (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 1
  },
  {
    "id": 79,
    "question": "Python'da ORM (Object-Relational Mapping) sohasidagi eng qudratli standart kutubxona qaysi?",
    "options": [
      "Peewee (protokol spetsifikatsiyasiga muvofiq emas)",
      "SQLModel",
      "Django-ORM-standalone",
      "SQLAlchemy"
    ],
    "answer": 3
  },
  {
    "id": 80,
    "question": "DevOps uchun zamonaviy, tezkor va avtomatik Swagger/OpenAPI hujjatlariga ega REST API freymvorki qaysi?",
    "options": [
      "FastAPI",
      "Django",
      "Tornado (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Flask"
    ],
    "answer": 0
  },
  {
    "id": 81,
    "question": "FastAPI ma'lumotlarni tekshirish (data validation) va serializatsiya uchun qaysi kutubxonaga tayanadi?",
    "options": [
      "Marshmallow",
      "Pydantic",
      "Schema",
      "Cerberus (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 82,
    "question": "Python dasturini barcha bog'liqliklari bilan bitta mustaqil ishga tushuvchi binar faylga (.exe yoki ELF) aylantiruvchi vosita qaysi?",
    "options": [
      "PyCompile (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "PyInstaller (yoki Nuitka)",
      "FreezeCode",
      "PythonBuilder"
    ],
    "answer": 1
  },
  {
    "id": 83,
    "question": "Python skriptining kod qamrovini (test coverage) o'lchash vositasi qaysi?",
    "options": [
      "test-analytics (faqat mahalliy tarmoq segmentida amal qiladi)",
      "code-tracker (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "pycoverage-test",
      "coverage.py (yoki pytest-cov)"
    ],
    "answer": 3
  },
  {
    "id": 84,
    "question": "Python'da xavfsizlik zaifliklarini (masalan parollarni qattiq kodlanganligi, shell=True) aniqlovchi statik tahlil vositasi qaysi?",
    "options": [
      "bandit",
      "pysec (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "safety",
      "guardpy"
    ],
    "answer": 0
  },
  {
    "id": 85,
    "question": "pip orqali o'rnatilgan paketlardagi ma'lum bo'lgan CVE xavfsizlik zaifliklarini tekshirish vositasi qaysi?",
    "options": [
      "vulncheck",
      "safety (yoki pip-audit)",
      "bandit (protokol spetsifikatsiyasiga muvofiq emas)",
      "pip-security"
    ],
    "answer": 1
  },
  {
    "id": 86,
    "question": "Python'da matnli andozalar (templating) bilan ishlash uchun eng mashhur dvigatel qaysi (Ansible ham shundan foydalanadi)?",
    "options": [
      "Mustache-py (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Mako",
      "Chameleon",
      "Jinja2"
    ],
    "answer": 3
  },
  {
    "id": 87,
    "question": "Jinja2 andozasida o'zgaruvchini chiqarish sintaksisi qaysi?",
    "options": [
      "${o'zgaruvchi} (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "{% o'zgaruvchi %}",
      "{{ o'zgaruvchi }}",
      "#{o'zgaruvchi}"
    ],
    "answer": 2
  },
  {
    "id": 88,
    "question": "Jinja2 andozasida shartlar va sikllar (mantiqiy bloklar) qanday belgilar ichida yoziladi?",
    "options": [
      "<% if shart %> (faqat maxsus dasturiy ta'minot talab etiladi)",
      "{% if shart %} ... {% endif %}",
      "{{ if shart }} ... {{ endif }} (protokol spetsifikatsiyasiga muvofiq emas)",
      "[[ if shart ]] (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 1
  },
  {
    "id": 89,
    "question": "Python'da matnni Base64 formatida kodlash va dekodlash uchun qaysi standart modul xizmat qiladi?",
    "options": [
      "encode64 moduli",
      "base64 moduli",
      "b64_core (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "crypto_base"
    ],
    "answer": 1
  },
  {
    "id": 90,
    "question": "Python'da fayl kengaytmalari va kataloglar bo'yicha qidiruv (wildcard matching) uchun qaysi modul qulay?",
    "options": [
      "pathmatch moduli (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "search_tree moduli (protokol spetsifikatsiyasiga muvofiq emas)",
      "find_files moduli (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "glob moduli (masalan glob.glob('**/*.py', recursive=True))"
    ],
    "answer": 3
  },
  {
    "id": 91,
    "question": "Python'da ikkita ob'ektning aynan bitta xotira manziliga (identity) tegishli ekanligini tekshirish operatori qaysi?",
    "options": [
      "same operatori (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "eq operatori (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "is operatori (masalan: if var is None:)",
      "== operatori (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 92,
    "question": "Nega Python'da 'None' bilan solishtirishda '== None' emas, balki 'is None' ishlatilishi tavsiya etiladi?",
    "options": [
      "'== None' har doim SyntaxError beradi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "'None' yagona singlton (singleton) ob'ekt bo'lib, 'is' operatori xotira manzilini tekshiradi va tezroq hamda xavfsizroq",
      "Hech qanday farqi yo'q (yadro parametrlarida alohida yoqilishi shart)",
      "'is None' o'zgaruvchini avtomatik tozalaydi (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 93,
    "question": "Python'da 'try ... except ... else ... finally' blokida 'else' qachon bajariladi?",
    "options": [
      "Agar 'try' blokida hech qanday istisno (xatolik) yuz bermasa",
      "Har doim bajariladi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Faqat 'finally' bajarilgandan keyin (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Faqat xatolik yuz berganda (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 94,
    "question": "'finally' bloki qachon bajariladi?",
    "options": [
      "Faqat xatolik bo'lmaganda (yadro parametrlarida alohida yoqilishi shart)",
      "Faqat dastur to'xtatilganda (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Xatolik yuz berish yoki bermasligidan qat'i nazar har doim oxirida bajariladi",
      "Faqat return bo'lmaganda (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 2
  },
  {
    "id": 95,
    "question": "Foydalanuvchi tomonidan maxsus xatolik yaratish (otish) uchun qaysi kalit so'z ishlatiladi?",
    "options": [
      "emit (faqat maxsus dasturiy ta'minot talab etiladi)",
      "panic (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "raise (masalan raise ValueError(\"Noto'g'ri qiymat\"))",
      "throw (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 2
  },
  {
    "id": 96,
    "question": "Python'da qat'iy o'zgarmas lug'at (read-only mapping) yaratish uchun qaysi standart sinf qo'llaniladi?",
    "options": [
      "types.ReadOnlyDict",
      "types.MappingProxyType",
      "dict.immutable() (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "collections.FrozenDict"
    ],
    "answer": 1
  },
  {
    "id": 97,
    "question": "Massivdagi har bir element qancha marta uchraganini hisoblovchi qulay standart to'plam qaysi?",
    "options": [
      "collections.Frequency",
      "collections.Counter",
      "collections.OrderedDict",
      "collections.defaultdict (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 1
  },
  {
    "id": 98,
    "question": "Mavjud bo'lmagan kalitga murojaat qilinganda KeyError o'rniga avtomatik boshlang'ich qiymat beruvchi lug'at turi qaysi?",
    "options": [
      "collections.defaultdict",
      "collections.ChainMap (faqat mahalliy tarmoq segmentida amal qiladi)",
      "dict.fallback()",
      "collections.AutoDict"
    ],
    "answer": 0
  },
  {
    "id": 99,
    "question": "Python'da doiraviy bufer (navbat) yaratish uchun ikki tomonlama tezkor ro'yxat qaysi?",
    "options": [
      "collections.deque",
      "collections.fifo",
      "collections.queue",
      "list.buffer() (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 100,
    "question": "Python kodini konsol orqali interaktiv bosqichma-bosqich debug qilish uchun o'rnatilgan debugger qaysi?",
    "options": [
      "debug_cli (protokol spetsifikatsiyasiga muvofiq emas)",
      "pdb (yoki breakpoint() funksiyasi)",
      "gdb (yadro parametrlarida alohida yoqilishi shart)",
      "pytrace (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 101,
    "question": "Python 3.7+ da kodning istalgan joyida to'xtab debuggerni faollashtiruvchi o'rnatilgan funksiya qaysi?",
    "options": [
      "breakpoint()",
      "pdb.break() (yadro parametrlarida alohida yoqilishi shart)",
      "stop()",
      "debugger()"
    ],
    "answer": 0
  },
  {
    "id": 102,
    "question": "Python paketlarini boshqarishda 'pyproject.toml' faylining zamonaviy roli nima?",
    "options": [
      "Paket quruvchi vositalar (build backend), metadata va loyiha sozlamalarini yagona standartda saqlovchi yangi PEP 517/518 standarti",
      "Faqat parollarni saqlash (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Fayllarni shifrlash (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Docker konteynerini tasvirlash (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 103,
    "question": "Python'da 'wheel' (.whl) formati nima?",
    "options": [
      "Siqilgan ZIP arxiv (yadro parametrlarida alohida yoqilishi shart)",
      "Faqat C++ kutubxonalari (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Oldindan yig'ilgan (pre-compiled) binar paket formati bo'lib, manba koddan o'rnatishga nisbatan juda tez o'rnatiladi",
      "Xavfsizlik sertifikati (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 104,
    "question": "Python'da ma'lumotlarni siqish (Gzip) bilan ishlash uchun qaysi standart modul mavjud?",
    "options": [
      "zlib_stream (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "tar_module (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "gzip moduli (masalan gzip.open())",
      "pycompress (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 105,
    "question": "Tar arxivlari yaratish va ochish uchun Python'dagi standart modul qaysi?",
    "options": [
      "pytar",
      "archive_io (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "ziplib",
      "tarfile moduli"
    ],
    "answer": 3
  },
  {
    "id": 106,
    "question": "ZIP arxivlari bilan ishlash uchun standart modul qaysi?",
    "options": [
      "compress_zip (faqat maxsus dasturiy ta'minot talab etiladi)",
      "pyzip",
      "zipfile moduli",
      "unzip_core"
    ],
    "answer": 2
  },
  {
    "id": 107,
    "question": "Tizim signallarini (SIGTERM, SIGINT) Python dasturida ushlab qolish va muloyim to'xtash (graceful shutdown) uchun qaysi modul ishlatiladi?",
    "options": [
      "os.trap (yadro parametrlarida alohida yoqilishi shart)",
      "sys.signal (protokol spetsifikatsiyasiga muvofiq emas)",
      "signal moduli (masalan signal.signal(signal.SIGTERM, handler))",
      "process.catch (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 108,
    "question": "Python'da xotiradagi o'zgaruvchilar va ma'lumotlar oqimini xuddi fayl kabi boshqarish uchun qaysi sinflar ishlatiladi?",
    "options": [
      "memory.Stream",
      "io.StringIO va io.BytesIO",
      "sys.MemoryFile",
      "virtual.FileBuffer (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 109,
    "question": "Python skriptining xotira hajmi va CPU profaylingini o'tkazish uchun standart vosita qaysi?",
    "options": [
      "perf_py (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "pybenchmark (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "cProfile (yoki memory_profiler)",
      "resource_tracker"
    ],
    "answer": 2
  },
  {
    "id": 110,
    "question": "Python'da 'itertools' modulining asosiy vazifasi nima?",
    "options": [
      "Tarmoq so'rovlarini boshqarish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Fayllarni arxivlash (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Xatoliklarni qayd qilish (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Iteratsiya va sikllar uchun xotirani tejovchi yuqori samarali funksiyalar (chain, cycle, islice, groupby)"
    ],
    "answer": 3
  },
  {
    "id": 111,
    "question": "Bir nechta ro'yxatlarni (yoki generatorlarni) bitta uzluksiz oqimga ulash uchun itertools'ning qaysi funksiyasi qo'llaniladi?",
    "options": [
      "itertools.chain(list1, list2)",
      "itertools.merge(list1, list2)",
      "itertools.join(list1, list2)",
      "itertools.concat(list1, list2) (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 112,
    "question": "Ikkita ro'yxatni parallel ravishda juftlab birlashtirib aylanish uchun o'rnatilgan funksiya qaysi?",
    "options": [
      "combine(list1, list2)",
      "pair(list1, list2) (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "merge_iter(list1, list2)",
      "zip(list1, list2)"
    ],
    "answer": 3
  },
  {
    "id": 113,
    "question": "Ro'yxatni saralashda (sort) har bir elementning aniq bir maydoni bo'yicha saralash uchun qaysi parametr ishlatiladi?",
    "options": [
      "key parametri (masalan: sorted(users, key=lambda x: x['age']))",
      "order parametri (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "field parametri (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "by parametri (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 0
  },
  {
    "id": 114,
    "question": "Python'da 'lambda' ifodasi nima?",
    "options": [
      "Bitta qatorda yoziladigan nomsiz (anonim) kichik funksiya",
      "Doimiy o'zgarmas son (yadro parametrlarida alohida yoqilishi shart)",
      "Asinxron kutubxona (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Xatolik turi (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 0
  },
  {
    "id": 115,
    "question": "Matnli satrni faqat boshidagi va oxiridagi bo'shliqlardan (spaces/newlines) tozalash metodi qaysi?",
    "options": [
      "matn.trim() (faqat maxsus dasturiy ta'minot talab etiladi)",
      "matn.strip()",
      "matn.clean()",
      "matn.cut()"
    ],
    "answer": 1
  },
  {
    "id": 116,
    "question": "Satr ma'lum bir prefiks bilan boshlanishini tekshirish metodi qaysi?",
    "options": [
      "matn.startswith('prefiks')",
      "matn.begins('prefiks')",
      "matn.is_start('prefiks') (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "matn.has_prefix('prefiks')"
    ],
    "answer": 0
  },
  {
    "id": 117,
    "question": "Satr ma'lum bir suffiks bilan tugashini tekshirish metodi qaysi?",
    "options": [
      "matn.has_suffix('suffiks')",
      "matn.finishes('suffiks') (yadro parametrlarida alohida yoqilishi shart)",
      "matn.is_end('suffiks')",
      "matn.endswith('suffiks')"
    ],
    "answer": 3
  },
  {
    "id": 118,
    "question": "Ro'yxatdagi matnlarni ma'lum bir belgi (masalan vergul) orqali bitta satrga birlashtirish metodi qaysi?",
    "options": [
      "string.concat(elementlar, ',')",
      "elementlar.join(',') (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "elementlar.to_string(',')",
      "','.join(elementlar)"
    ],
    "answer": 3
  },
  {
    "id": 119,
    "question": "Python'da barcha standart va uchinchi tomon modullari qaysi yo'llardan qidiriladi?",
    "options": [
      "sys.path ro'yxatida ko'rsatilgan kataloglardan",
      "Operatsion tizim $PATH o'zgaruvchisidan (protokol spetsifikatsiyasiga muvofiq emas)",
      "Faqat joriy ishchi papkadan (faqat maxsus dasturiy ta'minot talab etiladi)",
      "/etc/python/ katalogidan (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 0
  },
  {
    "id": 120,
    "question": "Python'da 'pipenv' va 'poetry' kabi vositalarning asosiy maqsadi nima?",
    "options": [
      "Git omborini klonlash (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Docker fayllarini yaratish (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Kodni C tiliga kompilyatsiya qilish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Paket bog'liqliklarini (dependencies) qat'iy qulflash (lock-file) va virtual muhitni integratsiyalashgan boshqarish"
    ],
    "answer": 3
  },
  {
    "id": 121,
    "question": "Python 3.10+ da kiritilgan yangi sintaksis strukturaviy andoza moslashuvi (pattern matching) qaysi kalit so'zlar bilan yoziladi?",
    "options": [
      "match ... case ...",
      "switch ... case ... (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "select ... when ...",
      "choose ... option ..."
    ],
    "answer": 0
  },
  {
    "id": 122,
    "question": "Python'da f-string (formatlangan matn) ichida o'zgaruvchi qiymati va nomini bir vaqtda debug qilish (Python 3.8+) sintaksisi qaysi?",
    "options": [
      "f\"${ozgaruvchi}\" (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "f\"{ozgaruvchi!d}\"",
      "f\"{ozgaruvchi=}\"",
      "f\"{debug:ozgaruvchi}\""
    ],
    "answer": 2
  },
  {
    "id": 123,
    "question": "Python'da 'assert' ifodasi nima maqsadda qo'llaniladi?",
    "options": [
      "Xatoliklarni e'tiborsiz qoldirish (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "O'zgaruvchini chop etish (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Sikldan chiqish (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Berilgan shart to'g'riligini tekshirish va agar u yolg'on bo'lsa AssertionError chiqarish (odatda testlarda ishlatiladi)"
    ],
    "answer": 3
  },
  {
    "id": 124,
    "question": "Python'da 'typing.Optional[str]' nimani anglatadi?",
    "options": [
      "O'zgaruvchi majburiy emasligini (yadro parametrlarida alohida yoqilishi shart)",
      "Faqat bo'sh satr bo'lishini (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "O'zgaruvchi xotirada saqlanmasligini (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "O'zgaruvchi qiymati satr (str) yoki 'None' bo'lishi mumkinligini (Union[str, None] ga teng)"
    ],
    "answer": 3
  },
  {
    "id": 125,
    "question": "Python'da '__name__ == \"__main__\"' tekshiruvi nima uchun yoziladi?",
    "options": [
      "Fayl egasini aniqlash uchun (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Faylni xotirada qulflash uchun (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Python versiyasini tekshirish uchun (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Fayl to'g'ridan-to'g'ri ishga tushirilganda ushbu blok bajarilishi, boshqa modulga import qilinganda esa bajarilmasligini ta'minlash"
    ],
    "answer": 3
  },
  {
    "id": 126,
    "question": "Python'da kataloglar daraxti bo'ylab rekursiv yurib chiqish (papka, pastki papkalar va fayllar uchligi) uchun qaysi funksiya ishlatiladi?",
    "options": [
      "os.walk('/boshlangich/yo\\'l')",
      "shutil.walk('/yo\\'l') (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "os.scandir_all('/yo\\'l')",
      "pathlib.Path.all()"
    ],
    "answer": 0
  },
  {
    "id": 127,
    "question": "Dekorator yozilganda asl funksiyaning nomi (__name__) va docstring (__doc__) saqlanib qolishi uchun qaysi yordamchi dekoratordan foydalaniladi?",
    "options": [
      "@functools.preserve (faqat mahalliy tarmoq segmentida amal qiladi)",
      "@functools.wraps(asl_funksiya)",
      "@functools.copy_meta",
      "@decorator.keep"
    ],
    "answer": 1
  },
  {
    "id": 128,
    "question": "Og'ir hisob-kitobli yoki takrorlanuvchi funksiya natijalarini xotirada avtomatik keshlab olish (memoization) uchun qaysi standart dekorator qulay?",
    "options": [
      "@cache.store (protokol spetsifikatsiyasiga muvofiq emas)",
      "@functools.cache_all",
      "@functools.lru_cache(maxsize=128)",
      "@memoize.fast (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 2
  },
  {
    "id": 129,
    "question": "Maxsus context manager ('with' blokiga mos ob'ekt) yaratishning eng qisqa va qulay usuli qaysi?",
    "options": [
      "__enter__ va __exit__ ni alohida yozish shart emas (protokol spetsifikatsiyasiga muvofiq emas)",
      "@contextlib.with_block dekoratori (faqat maxsus dasturiy ta'minot talab etiladi)",
      "@contextlib.contextmanager dekoratori va 'yield' kalit so'zi",
      "@with_handler funksiyasi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 130,
    "question": "Katta xatolik yuz berganda uning to'liq izini (stack trace) satr (string) sifatida o'zgaruvchiga olish funksiyasi qaysi?",
    "options": [
      "sys.get_traceback()",
      "traceback.format_exc()",
      "traceback.print_exc() (faqat maxsus dasturiy ta'minot talab etiladi)",
      "logging.get_trace()"
    ],
    "answer": 1
  },
  {
    "id": 131,
    "question": "Bir nechta jarayonlar (multiprocessing) o'rtasida ma'lumotlarni xavfsiz almashish uchun qaysi navbat ob'ekti ishlatiladi?",
    "options": [
      "multiprocessing.Queue()",
      "collections.deque()",
      "asyncio.Queue() (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "queue.Queue() (faqat bitta jarayondagi oqimlar uchun)"
    ],
    "answer": 0
  },
  {
    "id": 132,
    "question": "concurrent.futures kutubxonasida vazifalar (futures) tayyor bo'lishi bilan ularning natijasini olish funksiyasi qaysi?",
    "options": [
      "concurrent.futures.as_completed(futures_list)",
      "concurrent.futures.wait_any() (protokol spetsifikatsiyasiga muvofiq emas)",
      "concurrent.futures.gather() (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "concurrent.futures.first_done()"
    ],
    "answer": 0
  },
  {
    "id": 133,
    "question": "Asyncio'da korutinni (coroutine) orqa fonda mustaqil ishga tushirish uchun qaysi funksiya chaqiriladi?",
    "options": [
      "asyncio.create_task(korutin())",
      "asyncio.start_thread(korutin()) (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "asyncio.dispatch(korutin())",
      "asyncio.spawn(korutin())"
    ],
    "answer": 0
  },
  {
    "id": 134,
    "question": "URL manzillarini (masalan, asosiy domen va nisbiy yo'lni) to'g'ri birlashtirish uchun qaysi funksiya xizmat qiladi?",
    "options": [
      "urllib.parse.concat(asosiy_url, nisbiy_yo'l)",
      "urllib.parse.urljoin(asosiy_url, nisbiy_yo'l)",
      "asosiy_url + '/' + nisbiy_yo'l",
      "os.path.join(asosiy_url, nisbiy_yo'l) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 135,
    "question": "URL manzilini tarkibiy qismlarga (scheme, netloc, path, query) bo'lib tashlash funksiyasi qaysi?",
    "options": [
      "urllib.parse.split_url(url_matn)",
      "urllib.parse.urlparse(url_matn)",
      "requests.parse_url(url_matn) (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "http.split(url_matn)"
    ],
    "answer": 1
  },
  {
    "id": 136,
    "question": "Python'da kalitlari va ularning turlari qat'iy belgilangan lug'at sxemasi yaratish uchun qaysi sinf ishlatiladi?",
    "options": [
      "typing.TypedDict",
      "typing.StrictDict (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "collections.TypeDict",
      "typing.DictSchema"
    ],
    "answer": 0
  },
  {
    "id": 137,
    "question": "Pydantic'da model yaratish uchun asosiy ota sinf qaysi?",
    "options": [
      "pydantic.BaseModel",
      "pydantic.Entity (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "pydantic.Schema",
      "pydantic.DataModel"
    ],
    "answer": 0
  },
  {
    "id": 138,
    "question": "Python interpretatori modullarni qidirish ro'yxatiga yangi katalog qo'shish uchun operatsion tizim darajasida qaysi o'zgaruvchi sozlanadi?",
    "options": [
      "PATH o'zgaruvchisining o'zi",
      "PY_MODULES o'zgaruvchisi",
      "PYTHON_LIBS o'zgaruvchisi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "PYTHONPATH muhit o'zgaruvchisi"
    ],
    "answer": 3
  },
  {
    "id": 139,
    "question": "Python kodi ichidan 'sys.path' ga yangi katalog qo'shish sintaksisi qaysi?",
    "options": [
      "sys.path.append('/yangi/katalog')",
      "os.environ['PATH'].append('/katalog') (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "sys.modules.add('/katalog')",
      "importlib.add_path('/katalog')"
    ],
    "answer": 0
  },
  {
    "id": 140,
    "question": "Faylning egasi (UID) va guruhini (GID) Python orqali o'zgartirish funksiyasi qaysi?",
    "options": [
      "shutil.chown(fayl_yo'li, uid, gid)",
      "pathlib.Path.set_owner(uid) (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "os.chown(fayl_yo'li, uid, gid)",
      "os.chmod(fayl_yo'li, uid, gid)"
    ],
    "answer": 2
  }
];
window.pythonQuestions = window.DEVOPS_QUESTIONS['python'];
