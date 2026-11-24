// DevOps Test Platformasi - MONITORING bo'limi (140 ta savol)
window.DEVOPS_QUESTIONS = window.DEVOPS_QUESTIONS || {};
window.DEVOPS_QUESTIONS['monitoring'] = [
  {
    "id": 1,
    "question": "Observability (Kuzatiluvchanlik) tushunchasining uchta asosiy ustuni (Three Pillars) qaysilar?",
    "options": [
      "Fayrvol, Antivirus va VPN (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Backup, Restore va Snapshot (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "CPU, Xotira va Qattiq disk (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Metrikalar (Metrics), Loglar (Logs) va Trassalar (Traces)"
    ],
    "answer": 3
  },
  {
    "id": 2,
    "question": "Prometheus monitoring tizimi ma'lumotlarni yig'ishda qaysi asosiy modeldan foydalanadi?",
    "options": [
      "Pull modeli (Prometheus o'zi belgilangan oraliqda nishonlarning /metrics endpointiga HTTP GET so'rov yuborib oladi)",
      "Faqat fayl o'qish modeli (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Push modeli (barcha serverlar ma'lumotni Prometheusga jo'natadi) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "SNMP Trap modeli (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 3,
    "question": "Prometheus arxitekturasida Pushgateway nima maqsadda qo'llaniladi?",
    "options": [
      "Prometheusning scrape qilishini kutmasdan tezda tugaydigan qisqa muddatli vazifalar (masalan batch job, cron job) metrikalarini vaqtincha saqlab turish",
      "Barcha veb-saytlar trafigini tezlashtirish (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Prometheus parollarini saqlash (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Loglarni arxivlash (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 4,
    "question": "Prometheus'da faqat o'sib boruvchi (faqat qayta yoqilgandagina nolga tushuvchi) metrika turi qaysi (masalan so'rovlar soni)?",
    "options": [
      "Counter",
      "Summary",
      "Histogram",
      "Gauge (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 0
  },
  {
    "id": 5,
    "question": "Qiymati erkin ko'tarilishi va tushishi mumkin bo'lgan metrika turi qaysi (masalan xotira sarfi, CPU yuklanishi, onlayn foydalanuvchilar soni)?",
    "options": [
      "Counter",
      "Gauge",
      "Summary (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Histogram"
    ],
    "answer": 1
  },
  {
    "id": 6,
    "question": "So'rovlarning kechikish vaqti (latency) yoki so'rovlar hajmini chegaralangan savatlar (buckets, le) bo'yicha taqsimlovchi va persentillarni server tomonida hisoblovchi metrika turi qaysi?",
    "options": [
      "Histogram",
      "Counter",
      "Gauge (protokol spetsifikatsiyasiga muvofiq emas)",
      "Summary (mijoz tomonida hisoblaydi)"
    ],
    "answer": 0
  },
  {
    "id": 7,
    "question": "Linux operatsion tizimi apparat resurslarini (CPU, disk, tarmoq, xotira) Prometheus uchun eksport qiluvchi standart agent qaysi?",
    "options": [
      "Blackbox Exporter",
      "Systemd Exporter",
      "cAdvisor (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Node Exporter"
    ],
    "answer": 3
  },
  {
    "id": 8,
    "question": "Docker konteynerlarining resurs sarfini (CPU, xotira, I/O) yadro cgroups orqali yig'uvchi Google agenti qaysi?",
    "options": [
      "Node Exporter",
      "Kubelet Stats (faqat mahalliy tarmoq segmentida amal qiladi)",
      "cAdvisor",
      "Containerd Shipper"
    ],
    "answer": 2
  },
  {
    "id": 9,
    "question": "Tashqaridan turib xizmatlarning HTTP, HTTPS, DNS, TCP va ICMP (ping) orqali mavjudligini (blackbox probing) tekshiruvchi Prometheus agenti qaysi?",
    "options": [
      "Ping Exporter (yadro parametrlarida alohida yoqilishi shart)",
      "Node Exporter",
      "Blackbox Exporter",
      "External Checker"
    ],
    "answer": 2
  },
  {
    "id": 10,
    "question": "PromQL tilida Counter metrikasining so'nggi 5 daqiqadagi soniyalik o'rtacha o'sish tezligini hisoblovchi asosiy funksiya qaysi?",
    "options": [
      "irate(http_requests_total[5m]) (faqat oxirgi 2 nuqtani oladi)",
      "speed(http_requests_total[5m])",
      "rate(http_requests_total[5m])",
      "increase(http_requests_total[5m])"
    ],
    "answer": 2
  },
  {
    "id": 11,
    "question": "PromQL'da 'rate()' va 'irate()' o'rtasidagi asosiy farq nima?",
    "options": [
      "Hech qanday farqi yo'q (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "'irate()' so'rovlarni sekinlashtiradi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "'rate()' faqat sonlar bilan ishlaydi, 'irate()' faqat foizlar bilan (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "'rate()' butun oraliq bo'yicha tekislangan o'rtacha tezlikni hisoblaydi, 'irate()' esa oraliqdagi faqat oxirgi ikkita nuqtaga qarab juda tezkor va o'tkir sakrashlarni ko'rsatadi"
    ],
    "answer": 3
  },
  {
    "id": 12,
    "question": "Histogram metrikasi asosida 95-persentil (P95) kechikish vaqtini hisoblovchi to'g'ri PromQL so'rovi qaysi?",
    "options": [
      "percentile_95(http_requests) (protokol spetsifikatsiyasiga muvofiq emas)",
      "histogram_quantile(0.95, sum(rate(http_request_duration_seconds_bucket[5m])) by (le))",
      "avg_over_time(http_request_duration_seconds[5m]) (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "quantile(0.95, http_request_duration_seconds) (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 1
  },
  {
    "id": 13,
    "question": "PromQL'da bir xil yorliqlarga (labels) ega metrikalarni birlashtirib umumiy yig'indisini olish operatori qaysi?",
    "options": [
      "aggregate by (job) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "sum by (job, status) (rate(http_requests_total[5m]))",
      "total_by (job) (yadro parametrlarida alohida yoqilishi shart)",
      "group by (job, status) (rate(...)) (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 1
  },
  {
    "id": 14,
    "question": "Prometheus'da ogohlantirishlarni (alerts) qabul qilib, ularni guruhlash, filtrlash, vaqtincha ovozini o'chirish (silence) va Slack/Telegram/PagerDuty'ga yetkazuvchi komponent qaysi?",
    "options": [
      "Grafana Alerting",
      "Pushgateway (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Prometheus Server",
      "Alertmanager"
    ],
    "answer": 3
  },
  {
    "id": 15,
    "question": "Alertmanager'da 'Inhibition' (bostirish) qoidasining vazifasi nima?",
    "options": [
      "Serverni avtomatik yoqish (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Xabarlarni shifrlash (yadro parametrlarida alohida yoqilishi shart)",
      "Barcha ogohlantirishlarni butunlay o'chirish (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Agar yirik asosiy nosozlik haqida ogohlantirish yonganda (masalan butun datacenter o'chganda), unga bog'liq yuzlab mayda xabarnomalar (serverlar javob bermayapti) kelishini to'xtatish"
    ],
    "answer": 3
  },
  {
    "id": 16,
    "question": "Alertmanager'da 'Silencing' (ovozsizlantirish) nima uchun kerak?",
    "options": [
      "Alertmanager'ni o'chirish (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Rejalashtirilgan texnik profilaktika paytida ma'lum vaqt oralig'ida belgilangan ogohlantirishlar bo'yicha xabarlar yuborilishini vaqtincha to'xtatib turish",
      "Xatoliklarni yashirish (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Foydalanuvchilarni bloklash (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 17,
    "question": "Prometheus'da og'ir va sekin hisoblanadigan PromQL so'rovlarini oldindan davriy hisoblab yangi vaqt seriyasiga saqlab qo'yish qoidasi nima deb ataladi?",
    "options": [
      "Fast Queries (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Alerting Rules",
      "Recording Rules",
      "Pre-computed Metrics"
    ],
    "answer": 2
  },
  {
    "id": 18,
    "question": "Google SRE kitobiga ko'ra monitoringning to'rtta oltin signali (The Four Golden Signals) qaysilar?",
    "options": [
      "Uptime, Downtime, SLA va SLO (yadro parametrlarida alohida yoqilishi shart)",
      "Kechikish (Latency), Trafik (Traffic), Xatolar (Errors) va To'yinganlik (Saturation)",
      "CPU, Xotira, Disk va Tarmoq (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Ping, Packet Loss, Jitter va MTU (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 19,
    "question": "Brendan Gregg tomonidan infratuzilma resurslarini tahlil qilish uchun taklif etilgan USE metodi qaysi uchta parametrga tayanadi?",
    "options": [
      "User, Service, Endpoint (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Usage, Space, Energy (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Uptime, Speed, Efficiency (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Utilization (Bandlik foizi), Saturation (Navbatlar/to'yinganlik) va Errors (Xatoliklar soni)"
    ],
    "answer": 3
  },
  {
    "id": 20,
    "question": "Tom Wilkie tomonidan mikroxizmatlar va API so'rovlarini tahlil qilish uchun taklif etilgan RED metodi nimani bildiradi?",
    "options": [
      "Read, Execute, Delete (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Request, Endpoint, Delay (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Rate (so'rovlar tezligi), Errors (xatolar soni) va Duration (so'rov davomiyligi/kechikishi)",
      "Redundancy, Efficiency, Durability (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 2
  },
  {
    "id": 21,
    "question": "SRE da SLA, SLO va SLI o'rtasidagi to'g'ri munosabat qaysi?",
    "options": [
      "SLI bu shartnoma, SLA o'lchanadigan qiymat (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Uchalasi aynan bir xil tushuncha (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "SLI (o'lchanadigan ko'rsatkich) -> SLO (jamoaning ichki maqsadi, masalan 99.9%) -> SLA (mijoz bilan shartnoma, buzilsa jarima bor)",
      "SLA ichki maqsad, SLO esa tashqi shartnoma (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 22,
    "question": "SRE da 'Error Budget' (xatolik byudjeti) qanday hisoblanadi?",
    "options": [
      "Error Budget = 100% - SLA (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Error Budget = 100% - SLO (masalan SLO 99.9% bo'lsa, xatolik byudjeti 0.1% ni tashkil etadi)",
      "Kompaniyaning ta'mirlash xarajatlari (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Server xotirasining bo'sh qismi (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 23,
    "question": "Error Budget to'liq tugab qolsa (0% ga tushsa), SRE qoidalariga ko'ra dasturlash jamoasi nima qilishi shart?",
    "options": [
      "Yangi funksiyalar (features) chiqarishni vaqtincha to'xtatib, bor e'tiborni tizim barqarorligi va ishonchliligini oshirishga qaratish",
      "Xodimlarni ishdan bo'shatish (protokol spetsifikatsiyasiga muvofiq emas)",
      "SLO ni pasaytirib qo'yish (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Barcha serverlarni almashtirish (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 24,
    "question": "Grafana platformasining asosiy vazifasi nima?",
    "options": [
      "Konteynerlarni yurgizish (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Har xil manbalardan (Prometheus, Loki, Elasticsearch, InfluxDB, Postgres) ma'lumotlarni yig'ib, interaktiv va chiroyli vizual boshqaruv panellari (Dashboards) yaratish",
      "Serverlarga avtomatik dastur o'rnatish (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Ma'lumotlar bazasini zaxiralash (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 1
  },
  {
    "id": 25,
    "question": "Grafana panelida boshqaruv panelini dinamik qilish va serverlar bo'yicha ochiluvchi ro'yxat (dropdown) hosil qilish uchun nima ishlatiladi?",
    "options": [
      "Grafana Variables (andoza o'zgaruvchilari)",
      "Grafana Constants (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Grafana Parameters (yadro parametrlarida alohida yoqilishi shart)",
      "Grafana Filters (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 26,
    "question": "Klassik ELK stekining uchta asosiy komponenti qaysilar?",
    "options": [
      "Envoy, Linux, Kubernetes (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "EKS, Lambda, Kinesis (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Elasticsearch (qidiruv va saqlash), Logstash (yig'ish va tahlil qilish), Kibana (vizualizatsiya)",
      "Etcd, Loki, Kafka (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 27,
    "question": "Elasticsearch qanday qidiruv mexanizmiga asoslangan?",
    "options": [
      "Chiziqli qidiruv (faqat maxsus dasturiy ta'minot talab etiladi)",
      "R-Tree indeksi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "B-Tree indeksi (protokol spetsifikatsiyasiga muvofiq emas)",
      "Apache Lucene va Inverted Index (teskari indeks)"
    ],
    "answer": 3
  },
  {
    "id": 28,
    "question": "Logstash quvuri (pipeline) qaysi uchta ketma-ket bo'limdan iborat bo'ladi?",
    "options": [
      "in { ... } -> process { ... } -> out { ... }",
      "source { ... } -> parse { ... } -> sink { ... } (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "input { ... } -> filter { ... } -> output { ... }",
      "read { ... } -> transform { ... } -> write { ... }"
    ],
    "answer": 2
  },
  {
    "id": 29,
    "question": "Logstash'da tuzilmagan xom log matnlarini (masalan Nginx/Apache loglarini) maydonlarga ajratib olish (parse qilish) uchun eng mashhur filtr plagini qaysi?",
    "options": [
      "json filtri (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "mutate filtri (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "split filtri (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "grok filtri (muntazam ifodalar qoliplari bilan)"
    ],
    "answer": 3
  },
  {
    "id": 30,
    "question": "Logstash og'ir va ko'p resurs (JVM) talab qilgani sababli, chekka serverlardan loglarni yig'ib uzatuvchi juda yengil agentlar oilasi nima deb ataladi?",
    "options": [
      "Shippers (yadro parametrlarida alohida yoqilishi shart)",
      "LogCollectors (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Beats (Filebeat, Metricbeat, Packetbeat, Heartbeat)",
      "Fluents (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 31,
    "question": "Grafana Loki tizimining Elasticsearch'dan tub farqi va asosiy afzalligi nima?",
    "options": [
      "Loki loglarni saqlamaydi (yadro parametrlarida alohida yoqilishi shart)",
      "Loki faqat Windows da ishlaydi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Loki loglarning butun matnini indekslamaydi, faqat metama'lumot yorliqlarini (labels) indekslaydi; bu esa xotira va disk sarfini keskin kamaytiradi",
      "Loki faqat grafik chizadi (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 2
  },
  {
    "id": 32,
    "question": "Loki uchun loglarni yig'ib jo'natuvchi standart agent qaysi?",
    "options": [
      "Node Exporter (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Logstash (yadro parametrlarida alohida yoqilishi shart)",
      "Promtail (yoki Fluent Bit)",
      "Filebeat (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 2
  },
  {
    "id": 33,
    "question": "Grafana Loki'da loglarni qidirish va filtrlash uchun qaysi so'rov tili ishlatiladi?",
    "options": [
      "LogQL (masalan: {app=\"nginx\"} |= \"error\" | json)",
      "PromQL (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "SQL (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Lucene (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 0
  },
  {
    "id": 34,
    "question": "Fluentd va Fluent Bit o'rtasidagi asosiy farq nima?",
    "options": [
      "Fluent Bit faqat pullik (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Fluentd Ruby/C da yozilgan va boy plaginlar ekotizimiga ega, Fluent Bit esa sof C tilida yozilgan, juda yengil (~600KB xotira) va Kubernetes podlarida DaemonSet sifatida ideal",
      "Hech qanday farqi yo'q (protokol spetsifikatsiyasiga muvofiq emas)",
      "Fluentd faqat Windows da ishlaydi (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 35,
    "question": "Taqsimlangan trassalashda (Distributed Tracing) bitta so'rovning tizimdagi butun hayot yo'li nima deb ataladi?",
    "options": [
      "Segment",
      "Trace (Trassa)",
      "Span",
      "Hop (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 36,
    "question": "Trace tarkibidagi alohida bitta xizmat yoki operatsiyada (masalan bitta SQL so'rov yoki HTTP chaqiruv) sarflangan vaqt birligi nima deb ataladi?",
    "options": [
      "Event (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Metric",
      "Span",
      "Trace"
    ],
    "answer": 2
  },
  {
    "id": 37,
    "question": "So'rov bir mikroxizmatdan boshqasiga o'tganda trassalash kontekstini (TraceID va SpanID) uzatish mexanizmi nima deb ataladi?",
    "options": [
      "Context Propagation (W3C TraceContext sarlavhalari: traceparent)",
      "Span Passing (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Header Forwarding (protokol spetsifikatsiyasiga muvofiq emas)",
      "ID Routing (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 0
  },
  {
    "id": 38,
    "question": "CNCF homiyligidagi eng mashhur ochiq kodli taqsimlangan trassalash tizimi qaysi?",
    "options": [
      "Loki (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Prometheus",
      "Elasticsearch (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Jaeger (yoki Zipkin)"
    ],
    "answer": 3
  },
  {
    "id": 39,
    "question": "Metrikalar, loglar va trassalarni barcha dasturlash tillari bo'ylab yagona vendorga bog'lanmagan standartda yig'ish loyihasi qaysi?",
    "options": [
      "OpenTelemetry (OTel)",
      "Prometheus Core",
      "OpenMetrics (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "OpenTracing (OTel ga birlashgan)"
    ],
    "answer": 0
  },
  {
    "id": 40,
    "question": "OpenTelemetry Collector qaysi uchta asosiy quvur komponentlaridan tashkil topadi?",
    "options": [
      "Inputs -> Filters -> Outputs (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Receivers (qabul qiluvchilar) -> Processors (qayta ishlovchilar) -> Exporters (eksport qiluvchilar)",
      "Sources -> Channels -> Sinks (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Listeners -> Workers -> Senders (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 41,
    "question": "APM (Application Performance Monitoring) tizimlarining asosiy vazifasi nima?",
    "options": [
      "Faqat veb-sayt dizaynini chizish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Ilova kodi darajasidagi funksiyalar tezligi, xotira sizib chiqishi (memory leaks) va sekin ishlayotgan ma'lumotlar bazasi so'rovlarini tahlil qilish",
      "Faqat operatsion tizimni yangilash (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Antivirus tekshiruvini o'tkazish (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 42,
    "question": "Prometheus TSDB (Time Series Database) da ma'lumotlar diskda qanday bloklarda saqlanadi?",
    "options": [
      "Har 24 soatda alohida diskda (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Har 1 daqiqada bitta fayl (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Faqat bitta katta SQL faylda (protokol spetsifikatsiyasiga muvofiq emas)",
      "Standart 2 soatlik vaqt bloklarida (chunks va indekslar bilan)"
    ],
    "answer": 3
  },
  {
    "id": 43,
    "question": "Prometheus ma'lumotlarini uzoq muddat (bir necha yil) saqlash va ko'p klasterli gorizontal masshtablash uchun mashhur ochiq kodli yechimlar qaysilar?",
    "options": [
      "SQLite (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "MySQL va PostgreSQL (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Thanos, Cortex va VictoriaMetrics",
      "Redis va Memcached"
    ],
    "answer": 2
  },
  {
    "id": 44,
    "question": "Thanos arxitekturasida Prometheus ma'lumotlarini S3/GCS kabi arzon ob'ektlar xotirasiga yuklab turuvchi komponent qaysi?",
    "options": [
      "Thanos Store",
      "Thanos Compact (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Thanos Sidecar",
      "Thanos Query"
    ],
    "answer": 2
  },
  {
    "id": 45,
    "question": "Thanos Store Gateway nima vazifani bajaradi?",
    "options": [
      "Alertlarni yuborish (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Grafana dashboardlarini saqlash (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Prometheusni qayta yuklash (faqat maxsus dasturiy ta'minot talab etiladi)",
      "S3 yoki boshqa bulutli ob'ektlar omboridagi tarixiy metrikalar ustida tezkor qidiruv so'rovlarini amalga oshirish"
    ],
    "answer": 3
  },
  {
    "id": 46,
    "question": "Elasticsearch klasterida ma'lumotlarning yo'qolmasligi va parallel o'qilishini ta'minlovchi mexanizm nima?",
    "options": [
      "Log aylanishi",
      "Kesh buferlari",
      "Primary va Replica shardlar",
      "Master va Slave drayverlar (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 47,
    "question": "Elasticsearch'da indekslarning eskirishini (Hot -> Warm -> Cold -> Delete) avtomatik boshqaruvchi tizim qaysi?",
    "options": [
      "Index Lifecycle Management (ILM)",
      "Logrotate (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Cluster Pruner (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Shard Balancer (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 48,
    "question": "Prometheus konfiguratsiyasida metrikalarni qanchalik tez-tez yig'ishni belgilovchi parametr qaysi?",
    "options": [
      "fetch_frequency (faqat mahalliy tarmoq segmentida amal qiladi)",
      "query_period (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "scrape_interval (masalan 15s)",
      "poll_rate (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 49,
    "question": "Prometheus da nishon serverdan javob kutishning maksimal vaqti qaysi parametr orqali cheklanadi?",
    "options": [
      "timeout_limit (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "connection_deadline",
      "max_wait (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "scrape_timeout (masalan 10s)"
    ],
    "answer": 3
  },
  {
    "id": 50,
    "question": "Prometheus'da 'relabel_configs' va 'metric_relabel_configs' o'rtasidagi asosiy farq nima?",
    "options": [
      "'relabel_configs' nishonni scrape qilishdan OLDIN (maqsadlarni filtrlash uchun), 'metric_relabel_configs' esa scrape qilib bo'lingandan so'ng TSDB ga yozishdan oldin metrikalarni filtrlash uchun ishlatiladi",
      "Ikkalasi aynan bir xil vaqtda ishlaydi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "'relabel_configs' faqat Grafanada ishlaydi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "'metric_relabel_configs' metrikalarni o'chiradi (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 51,
    "question": "Prometheus'da disk to'lib qolishini oldindan bashorat qilish uchun qaysi PromQL funksiyasi qo'llaniladi?",
    "options": [
      "forecast_disk(node_filesystem_free_bytes, 24h)",
      "estimate_future(node_filesystem_free_bytes) (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "will_fill(node_filesystem_free_bytes) (yadro parametrlarida alohida yoqilishi shart)",
      "predict_linear(node_filesystem_free_bytes[4h], 86400) < 0"
    ],
    "answer": 3
  },
  {
    "id": 52,
    "question": "Agar ma'lum bir metrika ma'lumotlar bazasida umuman yo'q bo'lib qolsa (masalan xizmat o'chib qolib hech narsa chiqarmayotgan bo'lsa), buni aniqlovchi PromQL funksiyasi qaysi?",
    "options": [
      "empty(up{job=\"my_service\"})",
      "absent(up{job=\"my_service\"} == 1)",
      "missing(up{job=\"my_service\"}) (yadro parametrlarida alohida yoqilishi shart)",
      "is_null(up{job=\"my_service\"})"
    ],
    "answer": 1
  },
  {
    "id": 53,
    "question": "PromQL'da eng ko'p CPU sarflayotgan 5 ta podni topish so'rovi qaysi?",
    "options": [
      "max_5(container_cpu) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "highest(5, rate(container_cpu_usage_seconds_total[5m]))",
      "topk(5, rate(container_cpu_usage_seconds_total[5m]))",
      "limit(5, order_by(cpu)) (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 54,
    "question": "PromQL'da ikki xil metrika seriyasini taqqoslashda natijani 0 yoki 1 ko'rinishidagi boolean qiymatda olish uchun qaysi modifikator qo'shiladi?",
    "options": [
      "return_boolean (protokol spetsifikatsiyasiga muvofiq emas)",
      "bool modifikatori (masalan: node_memory_MemAvailable_bytes < 100000000 bool)",
      "as_bool (faqat maxsus dasturiy ta'minot talab etiladi)",
      "boolean = true (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 55,
    "question": "Prometheus'da nishon (target) server o'chib qolganini yoki ishlayotganini bildiruvchi avtomatik o'rnatilgan metrika qaysi?",
    "options": [
      "status metrikasi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "health metrikasi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "alive metrikasi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "up metrikasi (1 = ishlayapti, 0 = javob bermayapti)"
    ],
    "answer": 3
  },
  {
    "id": 56,
    "question": "PromQL da yangi yorliq (label) hosil qilish yoki mavjud yorliq qiymatini regex orqali o'zgartirish funksiyasi qaysi?",
    "options": [
      "label_replace()",
      "set_tag()",
      "label_modify() (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "add_label()"
    ],
    "answer": 0
  },
  {
    "id": 57,
    "question": "Bir nechta yorliqlar qiymatini bitta yangi yorliqqa birlashtirish funksiyasi qaysi?",
    "options": [
      "label_concat()",
      "merge_tags()",
      "label_join()",
      "combine_labels() (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 58,
    "question": "Counter metrikasi necha marta qayta yoqilganini (reset bo'lganini) hisoblovchi PromQL funksiyasi qaysi?",
    "options": [
      "reboots(http_requests_total)",
      "restarts(http_requests_total[1h]) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "resets(http_requests_total[1h])",
      "zero_counts(http_requests_total)"
    ],
    "answer": 2
  },
  {
    "id": 59,
    "question": "Prometheus WAL (Write-Ahead Log) ning asosiy vazifasi nima?",
    "options": [
      "Server kutilmaganda o'chib qolsa yoki halokatga uchrasa, hali diskka to'liq yozilmagan xotiradagi so'nggi metrikalarni qayta tiklash",
      "Grafana bilan aloqa o'rnatish (protokol spetsifikatsiyasiga muvofiq emas)",
      "Loglarni arxivlash (yadro parametrlarida alohida yoqilishi shart)",
      "Prometheus parollarini saqlash (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 60,
    "question": "Prometheus'da metrikalarning saqlanish muddatini (retention) 30 kunga belgilash buyruqlar satri bayrog'i qaysi?",
    "options": [
      "--keep-metrics=30d (yadro parametrlarida alohida yoqilishi shart)",
      "--retention-days=30",
      "--storage.tsdb.retention.time=30d",
      "--max-history=30d (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 61,
    "question": "Prometheus'da disk to'lib ketmasligi uchun metrikalar egallashi mumkin bo'lgan maksimal hajm chegarasini belgilash bayrog'i qaysi?",
    "options": [
      "--limit-storage=50GB",
      "--storage.tsdb.retention.size=50GB",
      "--tsdb-max-bytes=50GB",
      "--max-disk-size=50GB (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 1
  },
  {
    "id": 62,
    "question": "Alertmanager konfiguratsiyasida yangi ogohlantirish kelganda boshqa o'xshash ogohlantirishlar ham yig'ilishi uchun dastlabki kutish vaqti nima deb ataladi?",
    "options": [
      "group_wait (standart 30s)",
      "group_delay",
      "initial_pause",
      "batch_wait (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 63,
    "question": "Bitta guruhga yangi ogohlantirish qo'shilganda yangilangan xabarnomani jo'natish oraliq vaqti qaysi parametr bilan sozlanadi?",
    "options": [
      "update_period (faqat maxsus dasturiy ta'minot talab etiladi)",
      "group_interval (standart 5m)",
      "notification_interval",
      "repeat_time (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 1
  },
  {
    "id": 64,
    "question": "Nosozlik tuzatilmagan bo'lsa, ayni bir xil ogohlantirishni takroran qayta yuborish davriyligi qaysi parametr orqali cheklanadi?",
    "options": [
      "re_alert_time (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "resend_interval (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "loop_period (faqat maxsus dasturiy ta'minot talab etiladi)",
      "repeat_interval (masalan 4h yoki 12h)"
    ],
    "answer": 3
  },
  {
    "id": 65,
    "question": "SRE da 'Alert Fatigue' (ogohlantirishlardan toliqish / charchoq) deb nimaga aytiladi?",
    "options": [
      "Serverlarning qizib ketishi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Grafananing sekin ishlashi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Prometheus xotirasining to'lishi (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Juda ko'p foydasiz, yolg'on (false-positive) yoki hech qanday amaliy harakat talab qilmaydigan bildirishnomalar sababli muhandislarning ogohlantirishlarga beparvo bo'lib qolishi"
    ],
    "answer": 3
  },
  {
    "id": 66,
    "question": "Alert Fatigue'ning oldini olish uchun SRE eng yaxshi amaliyotlariga ko'ra ogohlantirish qanday bo'lishi shart?",
    "options": [
      "Har 1 daqiqada barcha xodimlarga sms yuborish (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Barcha alertlarni o'chirib qo'yish (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Har bir ogohlantirish aniq harakatga undovchi (Actionable) bo'lishi va unga muammoni bartaraf etish yo'riqnomasi (Runbook URL) biriktirilishi shart",
      "Faqat email orqali yuborish (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 67,
    "question": "Symptom-based (alomatga asoslangan) va Cause-based (sababga asoslangan) ogohlantirishlar o'rtasidagi farq nima?",
    "options": [
      "Symptom-based foydalanuvchiga ta'sir qiluvchi real muammoni (masalan sayt 500 xato beryapti) bildiradi, Cause-based esa ichki sababni (masalan CPU 90% bo'ldi) bildiradi; SRE birinchisini afzal biladi",
      "Hech qanday farqi yo'q (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Symptom-based faqat pullik tizimlarda ishlaydi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Cause-based har doim yaxshiroq (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 68,
    "question": "MTTD (Mean Time to Detect) ko'rsatkichi nimani o'lchaydi?",
    "options": [
      "Tizimda nosozlik paydo bo'lgan paytdan boshlab monitoring tizimi yoki muhandislar uni aniqlagungacha bo'lgan o'rtacha vaqt",
      "Nosozlikni tuzatishga ketgan vaqt (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Foydalanuvchilar soni (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Serverning umumiy ishlash muddati (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 0
  },
  {
    "id": 69,
    "question": "MTTR (Mean Time to Resolve / Recover) ko'rsatkichi nimani bildiradi?",
    "options": [
      "Nosozlik paydo bo'lish oralig'i (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Nosozlik aniqlangandan boshlab xizmat to'liq qayta tiklanguncha ketgan o'rtacha vaqt",
      "Yangi serverni o'rnatish vaqti (yadro parametrlarida alohida yoqilishi shart)",
      "Xatoliklar foizi (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 1
  },
  {
    "id": 70,
    "question": "MTBF (Mean Time Between Failures) nimani ifodalaydi?",
    "options": [
      "Ikki nosozlik o'rtasida tizimning bexato va barqaror ishlagan o'rtacha vaqti (ishonchlilik darajasi)",
      "Deploy vaqti (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Zaxira nusxa olish vaqti (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Tarmoq ping kechikishi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 71,
    "question": "Grafana Tempo loyihasining asosiy vazifasi nima?",
    "options": [
      "Faqat metrikalarni yig'ish (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Juda katta hajmdagi taqsimlangan trassalarni (traces) arzon ob'ektlar omborida (S3/GCS) samarali saqlash va qidirish",
      "Faqat xabarnomalar jo'natish (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Kubernetes podlarini boshqarish (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 1
  },
  {
    "id": 72,
    "question": "Grafana Mimir nima?",
    "options": [
      "Log yig'uvchi agent (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Grafik chizuvchi til (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Grafana Labs tomonidan yaratilgan, milliardlab Prometheus metrikalarini gorizontal masshtabda saqlovchi va yuqori tezlikda tahlil qiluvchi TSDB tizimi",
      "Ma'lumotlar bazasi (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 73,
    "question": "Rust tilida yozilgan, Logstash va Fluentd'dan 10 barobar tezroq va xotirani kam sarflovchi zamonaviy log/metrika quvuri qaysi?",
    "options": [
      "Vector (Datadog tomonidan rivojlantiriladi)",
      "Rsyslog (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Promtail (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Filebeat (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 74,
    "question": "OpenSearch nima?",
    "options": [
      "Grafik dizayn vositasi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Yangi dasturlash tili (faqat mahalliy tarmoq segmentida amal qiladi)",
      "AWS tomonidan Elasticsearch va Kibana'ning 7.10 versiyasidan fork qilingan to'liq ochiq kodli (Apache 2.0) qidiruv va tahlil platformasi",
      "Google qidiruv tizimi (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 2
  },
  {
    "id": 75,
    "question": "OpenSearch da Kibana o'rnini bosuvchi vizualizatsiya komponenti nima deb ataladi?",
    "options": [
      "OpenSearch UI",
      "OpenSearch Dashboards",
      "CloudKibana",
      "SearchStudio (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 1
  },
  {
    "id": 76,
    "question": "Taqsimlangan trassalashda (Distributed Tracing) 'Sampling' (tanlab olish) nima uchun kerak?",
    "options": [
      "Har bir kelgan millionlab so'rovlarning 100% barchasini saqlamasdan (xarajat va xotirani tejash uchun), faqat ma'lum bir foizini (masalan 1% yoki faqat xatoliklarni) yozib olish",
      "Parollarni tekshirish uchun (yadro parametrlarida alohida yoqilishi shart)",
      "Tarmoqni sekinlashtirish uchun (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Foydalanuvchilarni aldash uchun (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 0
  },
  {
    "id": 77,
    "question": "Head-based Sampling va Tail-based Sampling o'rtasidagi asosiy farq nima?",
    "options": [
      "Tail-based faqat GET so'rovlarda ishlaydi (protokol spetsifikatsiyasiga muvofiq emas)",
      "Hech qanday farqi yo'q (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Head-based faqat oxirida hal qiladi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Head-based qarorni so'rov boshlanishida (tasodifiy) qabul qiladi, Tail-based esa so'rov to'liq yakunlangach uning sekinligi yoki xatoligiga qarab saqlab qolishni hal qiladi"
    ],
    "answer": 3
  },
  {
    "id": 78,
    "question": "Synthetic Monitoring (Sintetik monitoring) nima?",
    "options": [
      "Haqiqiy foydalanuvchilar harakatini kuzatish (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Server haroratini o'lchash (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Robotlar va avtomatlashtirilgan brauzer skriptlari orqali tizimga sun'iy foydalanuvchi so'rovlarini muntazam yuborib mavjudlik va tezlikni o'lchash",
      "Konteynerlarni yangilash (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 79,
    "question": "Real User Monitoring (RUM) nimani anglatadi?",
    "options": [
      "Haqiqiy tashrif buyuruvchilarning brauzeri yoki mobil ilovasi ichiga o'rnatilgan JavaScript agenti orqali real sahifa yuklanish tezligi va xatolarini yig'ish",
      "Faqat ping yuborish (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Robot so'rovlarini filtrlash (protokol spetsifikatsiyasiga muvofiq emas)",
      "Faqat server loglarini tahlil qilish (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 80,
    "question": "Kubernetes klasterida barcha tugunlar (nodes) bo'ylab podlarni avtomatik aniqlab (scrape) Prometheusga ulash qaysi service discovery orqali qilinadi?",
    "options": [
      "kube_fetcher (protokol spetsifikatsiyasiga muvofiq emas)",
      "cluster_discovery (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "kubernetes_sd_configs (role: pod, endpoints yoki node)",
      "k8s_scanner (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 2
  },
  {
    "id": 81,
    "question": "AWS bulutida EC2 instanslarini teglari bo'yicha avtomatik aniqlab Prometheusga qo'shish xizmati qaysi?",
    "options": [
      "amazon_fetcher",
      "cloudwatch_sd (faqat mahalliy tarmoq segmentida amal qiladi)",
      "aws_discovery",
      "ec2_sd_configs"
    ],
    "answer": 3
  },
  {
    "id": 82,
    "question": "Fayldagi JSON yoki YAML ro'yxati o'zgarganda Prometheusni qayta yuklamasdan nishonlarni dinamik yangilovchi xizmat qaysi?",
    "options": [
      "disk_watcher",
      "file_sd_configs",
      "static_configs (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "local_sd"
    ],
    "answer": 1
  },
  {
    "id": 83,
    "question": "Prometheus konfiguratsiyasini serverni o'chirmasdan (zero-downtime) qayta yuklashning ikkita usuli qaysilar?",
    "options": [
      "Faqat yangi versiyani o'rnatish (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "SIGHUP signali yuborish (kill -HUP <PID>) yoki HTTP POST orqali /-/reload endpointiga so'rov yuborish",
      "Faqat tizimni qayta yoqish (protokol spetsifikatsiyasiga muvofiq emas)",
      "Buni qilib bo'lmaydi (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 84,
    "question": "Prometheusda /-/reload endpointi ishlashi uchun qaysi bayroq bilan ishga tushirilishi shart?",
    "options": [
      "--api-reload",
      "--web.enable-lifecycle",
      "--allow-post (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "--enable-reload"
    ],
    "answer": 1
  },
  {
    "id": 85,
    "question": "Kubernetes uchun Prometheus, Alertmanager, Grafana va kerakli exporterlarni to'liq bitta paketda o'rnatuvchi mashhur Helm chart qaysi?",
    "options": [
      "kube-prometheus-stack (Prometheus Operator)",
      "cluster-observer (faqat mahalliy tarmoq segmentida amal qiladi)",
      "k8s-monitoring-all (protokol spetsifikatsiyasiga muvofiq emas)",
      "prometheus-bundle (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 0
  },
  {
    "id": 86,
    "question": "Prometheus Operator'da yangi xizmatni avtomatik monitoringga qo'shish uchun qaysi Kubernetes CRD yaratiladi?",
    "options": [
      "MetricsSource (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "ScrapeJob (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "PrometheusTarget (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "ServiceMonitor (yoki PodMonitor)"
    ],
    "answer": 3
  },
  {
    "id": 87,
    "question": "Prometheus Operator'da yangi ogohlantirish qoidalarini (alerts) deklarativ kiritish uchun qaysi CRD ishlatiladi?",
    "options": [
      "KubeAlertRule (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "PrometheusRule",
      "AlertmanagerConfigRule",
      "AlertDefinition"
    ],
    "answer": 1
  },
  {
    "id": 88,
    "question": "Linux tizimida 'systemd-journald' loglarini markaziy log tizimiga uzatish uchun qaysi mexanizm qulay?",
    "options": [
      "Buni iloji yo'q (yadro parametrlarida alohida yoqilishi shart)",
      "Faqat email jo'natish (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Faqat screenshot olish (protokol spetsifikatsiyasiga muvofiq emas)",
      "Promtail/Vector orqali /var/log/journal o'qish yoki journalctl export"
    ],
    "answer": 3
  },
  {
    "id": 89,
    "question": "Loglarni yig'ishda Structured Logging (tuzilmaviy loglash, masalan JSON formatida) nima uchun juda muhim?",
    "options": [
      "Kodni chiroyli qiladi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Fayl hajmini qisqartiradi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Loglarni murakkab regex grok qoidalarisiz to'g'ridan-to'g'ri oson tahlil qilish, kalitlar bo'yicha indekslash va tezkor qidirish imkonini beradi",
      "Fayllarni shifrlaydi (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 2
  },
  {
    "id": 90,
    "question": "Log darajalaridan (Log levels) qaysi biri faqat ishlab chiqish (development) va nosozliklarni chuqur tahlil qilish paytida yoqiladi?",
    "options": [
      "DEBUG (yoki TRACE)",
      "INFO",
      "FATAL",
      "WARN (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 0
  },
  {
    "id": 91,
    "question": "Kutilmagan xatolik yuz bergan, lekin tizim hali to'liq to'xtab qolmagan holatni bildiruvchi log darajasi qaysi?",
    "options": [
      "ERROR",
      "INFO",
      "NOTICE",
      "DEBUG (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 0
  },
  {
    "id": 92,
    "question": "Tizim butunlay ishdan chiqqan va zudlik bilan aralashuv talab etiladigan kritik log darajasi qaysi?",
    "options": [
      "INFO (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "DEBUG (yadro parametrlarida alohida yoqilishi shart)",
      "FATAL (yoki CRITICAL / EMERGENCY)",
      "WARN (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 93,
    "question": "Prometheusda ikkita nishon (target) bir xil instans nomiga ega bo'lsa, ziddiyatni hal qilish parametri qaysi?",
    "options": [
      "merge_targets",
      "override_tags (faqat maxsus dasturiy ta'minot talab etiladi)",
      "duplicate_resolve",
      "honor_labels parametri"
    ],
    "answer": 3
  },
  {
    "id": 94,
    "question": "Prometheusda uzoq vaqt saqlash uchun Remote Write qaysi ma'lumotlar formatiga asoslanadi?",
    "options": [
      "JSON va WebSockets (yadro parametrlarida alohida yoqilishi shart)",
      "Snappy bilan siqilgan Protocol Buffers (Protobuf) va HTTP POST",
      "XML va SOAP (yadro parametrlarida alohida yoqilishi shart)",
      "Gzip va CSV (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 1
  },
  {
    "id": 95,
    "question": "Grafana panellarida so'rovlar natijalarini ranglar bilan ajratish (masalan 80% dan oshsa qizil) mexanizmi nima deb ataladi?",
    "options": [
      "AlertStyles (faqat maxsus dasturiy ta'minot talab etiladi)",
      "HighlightFilters (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "ColorRules (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Thresholds (chegaraviy qiymatlar)"
    ],
    "answer": 3
  },
  {
    "id": 96,
    "question": "Grafana panelida metrikalarning vaqt bo'yicha taqsimlanish zichligini (density) ko'rish uchun eng yaxshi panel turi qaysi?",
    "options": [
      "Pie Chart (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Heatmap (issiqlik xaritasi)",
      "Gauge panel (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Stat panel (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 1
  },
  {
    "id": 97,
    "question": "Grafana panelida faqat bitta yirik ko'rsatkich sonini va uning kichik trend grafigini chiqarish uchun qaysi panel qulay?",
    "options": [
      "Logs paneli",
      "Stat paneli",
      "Table paneli (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "News paneli"
    ],
    "answer": 1
  },
  {
    "id": 98,
    "question": "Grafana'da tashqi tizimlar (masalan Slack yoki webhook) ga xabarnoma jo'natuvchi kanal nima deb ataladi?",
    "options": [
      "Output Hook (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Receiver Target (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Alert Endpoint (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Contact Point (avval Notification Channel)"
    ],
    "answer": 3
  },
  {
    "id": 99,
    "question": "Grafana'da ogohlantirish qoidalarini aniq bir Contact Point'ga yo'naltirish mexanizmi nima deb ataladi?",
    "options": [
      "Channel Switcher (protokol spetsifikatsiyasiga muvofiq emas)",
      "Alert Route (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Target Selector (yadro parametrlarida alohida yoqilishi shart)",
      "Notification Policy (yo'naltirish daraxti)"
    ],
    "answer": 3
  },
  {
    "id": 100,
    "question": "Prometheus TSDB da bitta metrika seriyasining (Time Series) o'rtacha bir nuqtasi xotirada taxminan qancha joy egallaydi?",
    "options": [
      "Taxminan 16 bayt (protokol spetsifikatsiyasiga muvofiq emas)",
      "Taxminan 1-2 bayt (Gorilla siqish algoritmi yordamida)",
      "Taxminan 1 kilobayt (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Taxminan 64 bayt (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 1
  },
  {
    "id": 101,
    "question": "Prometheusda 'Cardinality' (kardinallik) portlashi deb nimaga aytiladi?",
    "options": [
      "CPU harorati ko'tarilishi (yadro parametrlarida alohida yoqilishi shart)",
      "Kabel uzilishi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Metrika yorliqlariga (labels) juda ko'p noyob qiymatlarni (masalan foydalanuvchi ID yoki email) qo'yish natijasida millionlab seriyalar hosil bo'lib xotira to'lib ketishi",
      "Server diski sinishi (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 2
  },
  {
    "id": 102,
    "question": "Prometheus metrikalarida qaysi qiymatlarni yorliq (label) sifatida qo'llash qat'iyan taqiqlanadi?",
    "options": [
      "Muhit nomi (prod, stage) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Cheksiz va har doim o'zgaruvchi qiymatlar: User ID, IP manzil, Timestamp, Sessiya tokenlari",
      "HTTP metodlari (GET, POST) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "HTTP status kodlari (200, 404) (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 103,
    "question": "LogQL so'rovida log satridan JSON maydonlarini avtomatik ajratib olish filtri qaysi?",
    "options": [
      "| json",
      "| parse_json (faqat mahalliy tarmoq segmentida amal qiladi)",
      "| json_decode",
      "| to_json"
    ],
    "answer": 0
  },
  {
    "id": 104,
    "question": "LogQL so'rovida qidirilayotgan so'z qatnashgan satrlarni filtrlash operatori qaysi?",
    "options": [
      "like \"xatolik\" (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "== \"xatolik\"",
      "contains \"xatolik\"",
      "|= \"xatolik\""
    ],
    "answer": 3
  },
  {
    "id": 105,
    "question": "LogQL so'rovida berilgan so'z qatnashmagan satrlarni qoldirish operatori qaysi?",
    "options": [
      "!~ \"istisno\" (yoki != \"so'z\")",
      "without \"so'z\" (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "not \"so'z\" (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "<> \"so'z\" (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 106,
    "question": "LogQL da loglar sonining vaqt bo'yicha tezligini metrikaga aylantiruvchi funksiya qaysi?",
    "options": [
      "rate({app=\"api\"}[5m])",
      "log_rate({app=\"api\"})",
      "count_logs({app=\"api\"}) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "speed_over_time({app=\"api\"})"
    ],
    "answer": 0
  },
  {
    "id": 107,
    "question": "LogQL da log ichidagi sonli maydon (masalan response_time) asosida 99-persentilni hisoblash qanday yoziladi?",
    "options": [
      "calc_p99(response_time) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "p99({app=\"api\"}) (yadro parametrlarida alohida yoqilishi shart)",
      "quantile_over_time(0.99, {app=\"api\"} | json | unwrap response_time [5m])",
      "percentile(0.99, response_time) (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 2
  },
  {
    "id": 108,
    "question": "Elasticsearch da bitta indeks nechta asosiy (primary) sharddan iborat bo'lishini indeks yaratilishidan keyin o'zgartirish mumkinmi?",
    "options": [
      "Yo'q, primary shardlar sonini to'g'ridan-to'g'ri o'zgartirib bo'lmaydi (reindex talab etiladi, replica shardlarni esa erkin o'zgartirish mumkin)",
      "Faqat kamaytirish mumkin (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Ha, istalgan vaqtda bitta buyruq bilan o'zgaradi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Faqat server o'chiqligida mumkin (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 109,
    "question": "Elasticsearch da 'Mapping' tushunchasi nimani anglatadi?",
    "options": [
      "Indeksdagi hujjatlarning maydonlari (fields) va ularning ma'lumotlar turlari (text, keyword, integer, date) sxemasi",
      "Klasterdagi serverlar xaritasi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Parollar bazasi (protokol spetsifikatsiyasiga muvofiq emas)",
      "Tarmoq marshrutlari (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 110,
    "question": "Elasticsearch da 'text' va 'keyword' turlari o'rtasidagi asosiy farq nima?",
    "options": [
      "Ikkalasi aynan bir xil (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "'keyword' faqat sonlar uchun (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "'text' to'liq matnli tahlildan (analyzer) o'tadi va qidiruv uchun qismlarga bo'linadi, 'keyword' esa tahlil qilinmasdan to'liq aniq moslik bo'yicha filtrlanadi",
      "'text' faqat sanalar uchun (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 2
  },
  {
    "id": 111,
    "question": "Kibana da loglar bo'yicha erkin qidiruv va real vaqtda saralash amalga oshiriladigan asosiy bo'lim qaysi?",
    "options": [
      "Canvas bo'limi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Discover bo'limi",
      "Dashboard bo'limi",
      "Visualize bo'limi"
    ],
    "answer": 1
  },
  {
    "id": 112,
    "question": "Jaeger da 'Probabilistic Sampling' (ehtimolli tanlab olish) nimani bildiradi?",
    "options": [
      "Har 10 daqiqada bitta so'rov olish (protokol spetsifikatsiyasiga muvofiq emas)",
      "Belgilangan ehtimollik bo'yicha (masalan 0.05 = 5% barcha so'rovlar) tasodifiy trassalarni yozib olish",
      "Barcha so'rovlarni 100% saqlash (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Faqat xato bergan so'rovlarni olish (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 113,
    "question": "Jaeger da 'Rate Limiting Sampling' nimani cheklaydi?",
    "options": [
      "Bitta xizmatdan soniyasiga saqlanadigan trassalar maksimal sonini (masalan sekundiga maksimal 10 ta trace)",
      "CPU yuklanishini (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Tarmoq tezligini (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Foydalanuvchi parollarini (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 0
  },
  {
    "id": 114,
    "question": "Prometheus da o'lchov birliklari uchun qaysi standart qo'llaniladi?",
    "options": [
      "Millisoniyalar (milliseconds) va megabaytlar (yadro parametrlarida alohida yoqilishi shart)",
      "Foizlar (0..100) (yadro parametrlarida alohida yoqilishi shart)",
      "Daqiqalar va gigabaytlar (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Asosiy SI birliklari: soniyalar (seconds), baytlar (bytes), nisbatlar (ratios 0..1)"
    ],
    "answer": 3
  },
  {
    "id": 115,
    "question": "Prometheus nomlash konventsiyasida (Naming Conventions) Counter metrikalari qanday qo'shimcha bilan tugashi tavsiya etiladi?",
    "options": [
      "_counter bilan (faqat mahalliy tarmoq segmentida amal qiladi)",
      "_total qo'shimchasi bilan (masalan http_requests_total)",
      "_sum bilan (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "_count bilan (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 116,
    "question": "Prometheusda vaqt oralig'i (duration) birliklarida soatlar va kunlar qanday belgilanadi?",
    "options": [
      "hr va day (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "H va D (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "hours va days (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "h (soat) va d (kun) - masalan 1h, 7d"
    ],
    "answer": 3
  },
  {
    "id": 117,
    "question": "PromQL da massiv ko'rinishidagi oraliq vektor (Range Vector) qanday belgilar ichida vaqt ko'rsatilib yoziladi?",
    "options": [
      "Burchakli qavslar: <5m> (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "To'rtburchak qavslar ichida: [5m] yoki [1h]",
      "Jingalak qavslar: {5m} (yadro parametrlarida alohida yoqilishi shart)",
      "Oddiy qavslar ichida: (5m) (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 118,
    "question": "PromQL da faqat joriy bitta nuqta qiymatini qaytaruvchi vektor nima deb ataladi?",
    "options": [
      "Range Vector (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Instant Vector (lahzali vektor)",
      "Scalar (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "String (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 1
  },
  {
    "id": 119,
    "question": "Grafana Graph panelida bir nechta so'rovlar natijasini bitta umumiy grafikda ko'rsatish mumkinmi?",
    "options": [
      "Yo'q, har bir panelda faqat bitta so'rov bo'lishi shart (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Faqat bitta server uchun mumkin (protokol spetsifikatsiyasiga muvofiq emas)",
      "Faqat pullik versiyada mumkin (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Ha, bitta panel ichida A, B, C kabi bir nechta turli so'rovlarni kiritish mumkin"
    ],
    "answer": 3
  },
  {
    "id": 120,
    "question": "Syslog protokoli standart holda qaysi port orqali ma'lumotlarni jo'natadi?",
    "options": [
      "TCP 443-porti (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "UDP 53-porti (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "TCP 80-porti (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "UDP 514-porti (yoki xavfsiz TLS orqali TCP 6514)"
    ],
    "answer": 3
  },
  {
    "id": 121,
    "question": "Syslog xabarlarining darajalari (severities) 0 dan 7 gacha raqamlanadi. 0 raqami qaysi darajaga mos keladi?",
    "options": [
      "Emergency (tizim mutlaqo yaroqsiz holatda)",
      "Warning (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Debug (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Info (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 122,
    "question": "Syslog darajalarida 7 raqami nimani anglatadi?",
    "options": [
      "Alert (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Debug (disk raskadrovka xabari)",
      "Emergency (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Critical (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 1
  },
  {
    "id": 123,
    "question": "Tizim resurslarini kuzatishda 'Load Average' soni CPU yadrolari sonidan oshib ketishi nimani bildiradi?",
    "options": [
      "Internet tezligi oshganini (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Xotira tozalanganligini (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Protsessorni kutib navbatda turgan jarayonlar mavjudligini va tizim ortiqcha yuklanayotganini (Saturation)",
      "Hech qanday muammo yo'qligini (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 124,
    "question": "CPU 'iowait' ko'rsatkichining yuqori bo'lishi qanday muammodan darak beradi?",
    "options": [
      "Fayllar shifrlanganini (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Tarmoq kabeli uzilganini (yadro parametrlarida alohida yoqilishi shart)",
      "Protsessor diskdagi o'qish-yozish operatsiyalari sekinligi tufayli kutib turganini (disk I/O tiqilishi)",
      "CPU fanati buzilganini (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 2
  },
  {
    "id": 125,
    "question": "Linuxda xotira yetishmovchiligida Swap maydoniga faol ravishda yozish/o'qish boshlanishi qaysi ko'rsatkich orqali fosh bo'ladi?",
    "options": [
      "uptime ko'rsatkichi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "vmstat dagi 'si' (swap in) va 'so' (swap out) ustunlarining noldan katta bo'lishi",
      "df -h ko'rsatkichi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "hostname ko'rsatkichi (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 126,
    "question": "Prometheusda 'histogram_quantile' funksiyasi ishlashi uchun qaysi yorliq majburiy bo'lishi shart?",
    "options": [
      "le (less than or equal) yorlig'i",
      "step yorlig'i (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "bucket yorlig'i (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "quantile yorlig'i"
    ],
    "answer": 0
  },
  {
    "id": 127,
    "question": "PromQL da barcha seriyalarning qiymatini 100 ga ko'paytirish qanday yoziladi?",
    "options": [
      "multiply(rate(...), 100) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "rate(...) .scale(100) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "rate(...) ^ 100 (protokol spetsifikatsiyasiga muvofiq emas)",
      "rate(node_cpu_seconds_total[5m]) * 100"
    ],
    "answer": 3
  },
  {
    "id": 128,
    "question": "PromQL da ikki metrika o'rtasida bo'lish amalini bajarishda agar nolga bo'linish yuz bersa nima qaytadi?",
    "options": [
      "+Inf yoki NaN (Not a Number)",
      "Har doim 0 qaytadi",
      "Xatolik bilan butun so'rov to'xtaydi",
      "Null qaytadi (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 129,
    "question": "Grafana da 'Annotations' (izohlar) nimani ko'rsatadi?",
    "options": [
      "Server haroratini (protokol spetsifikatsiyasiga muvofiq emas)",
      "Grafik ustida vertikal chiziqlar bilan maxsus hodisalarni (masalan yangi deploy, reliz yoki avariya vaqti) belgilab ko'rsatish",
      "Kesh hajmini (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Foydalanuvchi parolini (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 130,
    "question": "Grafana da dashboard JSON modelini eksport qilish va Git omborida saqlash mumkinmi?",
    "options": [
      "Ha, har bir dashboard to'liq JSON formatida eksport qilinishi va Dashboard as Code sifatida boshqarilishi mumkin",
      "Faqat pullik versiyada mumkin (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Faqat SQLite da saqlanadi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Yo'q, faqat rasm qilib saqlash mumkin (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 131,
    "question": "Grafana dashboardlarini avtomatik kod orqali generatsiya qilish uchun mashhur Python vositasi qaysi?",
    "options": [
      "Grafanalib",
      "DashboardPy",
      "GrafanaMaker",
      "PlotGrafana (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 132,
    "question": "Monitoringda 'Alert Throttling' mexanizmi nima?",
    "options": [
      "Faqat SMS orqali jo'natish (yadro parametrlarida alohida yoqilishi shart)",
      "Parollarni cheklash (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Qisqa vaqt ichida yuzlab bir xil xabarlar yuborilishini to'xtatib, belgilangan oraliqda faqat bitta jamlangan xabarnoma jo'natish",
      "Alertlarni butunlay o'chirish (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 2
  },
  {
    "id": 133,
    "question": "Qaysi protokol orqali dasturlar o'zlarining ichki xotira, ulanishlar va metrikalarini UDP orqali juda tezkor StatsD serveriga jo'natishadi?",
    "options": [
      "SSH protokoli",
      "NTP protokoli",
      "SNMP protokoli (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "StatsD protokoli"
    ],
    "answer": 3
  },
  {
    "id": 134,
    "question": "Prometheus da StatsD formatidagi metrikalarni qabul qilib Prometheus metrikalariga aylantiruvchi vosita qaysi?",
    "options": [
      "Bridge Exporter",
      "UDP Converter (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Metrics Translator",
      "StatsD Exporter"
    ],
    "answer": 3
  },
  {
    "id": 135,
    "question": "Kubernetes'da klaster miqyosidagi hodisalarni (events: OOMKilled, FailedScheduling, Evicted) yig'ib metrikaga aylantiruvchi agent qaysi?",
    "options": [
      "cAdvisor",
      "Kubelet Logger",
      "kube-state-metrics",
      "Node Exporter (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 136,
    "question": "kube-state-metrics va cAdvisor o'rtasidagi asosiy farq nima?",
    "options": [
      "cAdvisor konteynerlarning apparat resurslarini (CPU, RAM) o'lchaydi, kube-state-metrics esa Kubernetes obyektlarining (Deploymentlar, Podlar soni, CronJoblar holati) holatini ko'rsatadi",
      "Hech qanday farqi yo'q (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "kube-state-metrics loglarni saqlaydi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "cAdvisor faqat Windows da ishlaydi (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 137,
    "question": "OpenTelemetry da 'TracerProvider' nima?",
    "options": [
      "Tarmoq provayderi (protokol spetsifikatsiyasiga muvofiq emas)",
      "Fayl tizimi drayveri (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Bulutli hisob (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Tracer obyektlarini yaratuvchi va ularning konfiguratsiyasi hamda sampling qoidalarini boshqaruvchi markaziy zavod (factory)"
    ],
    "answer": 3
  },
  {
    "id": 138,
    "question": "Grafana k6 da yuklama sinovlari natijalarini real vaqtda to'g'ridan-to'g'ri Prometheusga eksport qilish mumkinmi?",
    "options": [
      "Faqat pullik versiyada (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Yo'q, faqat CSV formatida saqlaydi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Ha, k6 Prometheus remote write orqali natijalarni to'g'ridan-to'g'ri yuborishi mumkin",
      "Faqat sinov tugagach mumkin (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 2
  },
  {
    "id": 139,
    "question": "Monitoring tizimida 'High Availability' (HA) Prometheus qanday tashkil etiladi?",
    "options": [
      "Bitta Prometheus o'chiq turadi, ikkinchisi kutiladi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Prometheus master-slave rejimida ishlaydi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Buni qilib bo'lmaydi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Ikkita aynan bir xil Prometheus serverlari bir xil nishonlarni mustaqil scrape qiladi va bitta Alertmanager klasteriga ulanadi (Alertmanager takroriy alertlarni o'zi dedup qiladi)"
    ],
    "answer": 3
  },
  {
    "id": 140,
    "question": "Prometheus da scrape qilinayotgan nishonning javob berish vaqtini o'lchovchi standart avtomatik metrika qaysi?",
    "options": [
      "scrape_response_time",
      "target_latency_seconds",
      "probe_duration_seconds (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "scrape_duration_seconds"
    ],
    "answer": 3
  }
];
window.monitoringQuestions = window.DEVOPS_QUESTIONS['monitoring'];
