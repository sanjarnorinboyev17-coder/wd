// DevOps Test Platformasi - TARMOQ bo'limi (140 ta savol)
window.DEVOPS_QUESTIONS = window.DEVOPS_QUESTIONS || {};
window.DEVOPS_QUESTIONS['tarmoq'] = [
  {
    "id": 1,
    "question": "OSI modelining qaysi qatlamida IP manzillash va marshrutlash (routing) amalga oshiriladi?",
    "options": [
      "5-qatlam: Seans (Session layer)",
      "4-qatlam: Transport (Transport layer)",
      "3-qatlam: Tarmoq (Network layer)",
      "2-qatlam: Kanal (Data Link layer) (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 2
  },
  {
    "id": 2,
    "question": "TCP protokolida ulanishni o'rnatish uchun qanday mexanizm qo'llaniladi?",
    "options": [
      "Xavfsiz kalit almashinuvi (ClientHello -> ServerHello) (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Ikki tomonlama tekshiruv (SYN -> ACK) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Uch bosqichli qo'l siqish (3-way handshake: SYN -> SYN-ACK -> ACK)",
      "To'rt bosqichli yakunlash (FIN -> ACK -> FIN -> ACK)"
    ],
    "answer": 2
  },
  {
    "id": 3,
    "question": "RFC 1918 bo'yicha quyidagilardan qaysi biri xususiy (private) IPv4 manzillar oralig'iga kirmaydi?",
    "options": [
      "10.0.0.0/8",
      "172.32.0.0/16",
      "192.168.0.0/16",
      "172.16.0.0/12 (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 4,
    "question": "IPv4 tarmog'ida /28 prefiksli kichik tarmoqda (subnet) foydalanuvchilar (hostlar) uchun nechta yaroqli IP manzil mavjud bo'ladi?",
    "options": [
      "30 ta (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "6 ta (faqat mahalliy tarmoq segmentida amal qiladi)",
      "16 ta (yadro parametrlarida alohida yoqilishi shart)",
      "14 ta (jami 16 ta: 1 ta tarmoq va 1 ta broadcast ayiriladi)"
    ],
    "answer": 3
  },
  {
    "id": 5,
    "question": "DNS tizimida bitta domen nomini boshqa bir kanonik domen nomiga yo'naltirish (alias) uchun qaysi yozuv turi qo'llaniladi?",
    "options": [
      "PTR yozuvi",
      "CNAME yozuvi",
      "MX yozuvi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "A yozuvi"
    ],
    "answer": 1
  },
  {
    "id": 6,
    "question": "Elektron pochta xabarlarini qabul qiluvchi serverlarni ko'rsatish uchun qaysi DNS yozuvi ishlatiladi?",
    "options": [
      "MX (Mail Exchanger) yozuvi",
      "SRV yozuvi (protokol spetsifikatsiyasiga muvofiq emas)",
      "TXT yozuvi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "SOA yozuvi (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 0
  },
  {
    "id": 7,
    "question": "IPv6 manzilini domenga bog'lash uchun qaysi DNS yozuv turidan foydalaniladi?",
    "options": [
      "IP6 yozuvi",
      "PTR yozuvi",
      "AAAA yozuvi",
      "A yozuvi (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 2
  },
  {
    "id": 8,
    "question": "HTTP/2 protokolining HTTP/1.1 ga nisbatan eng katta afzalliklaridan biri nima?",
    "options": [
      "Faqat UDP protokoli orqali ishlashi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Shifrlashni (TLS) butunlay o'chirib qo'yishi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Bitta TCP ulanish orqali ko'plab so'rovlarni bir vaqtda parallel yuborish (Multiplexing)",
      "Matnli sarlavhalarni butunlay bekor qilib faqat JSON ishlatishi (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 2
  },
  {
    "id": 9,
    "question": "HTTP/3 protokoli transport qatlamida qaysi yangi protokolga tayanadi?",
    "options": [
      "WebRTC DataChannel (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "TCP Fast Open (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "QUIC protokoli (UDP asosida ishlaydi)",
      "SCTP protokoli (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 2
  },
  {
    "id": 10,
    "question": "TLS (Transport Layer Security) ulanishida simmetrik va asimmetrik shifrlash qanday birgalikda ishlatiladi?",
    "options": [
      "Asimmetrik kalit seans kalitini xavfsiz almashish uchun, simmetrik kalit esa ma'lumotlarni tezkor shifrlash uchun ishlatiladi",
      "Simmetrik kalit sertifikatni tekshirish uchun, asimmetrik esa ma'lumot uzatish uchun (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Ma'lumotlar shifrlanmaydi, faqat raqamli imzo qo'yiladi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Faqat asimmetrik kalit barcha trafigini shifrlash uchun qo'llaniladi (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 11,
    "question": "SNI (Server Name Indication) kengaytmasi TLS ulanishida nima uchun kerak?",
    "options": [
      "Foydalanuvchi parolini shifrlash uchun (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "TCP port raqamini yashirish uchun (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "DNS so'rovlarini avtomatik keshlab olish uchun (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Bitta IP manzilda joylashgan bir nechta SSL sertifikatli domenlar uchun mijoz qaysi saytga murojaat qilayotganini TLS handshake'da bildirish"
    ],
    "answer": 3
  },
  {
    "id": 12,
    "question": "HSTS (HTTP Strict Transport Security) sarlavhasining asosiy vazifasi nima?",
    "options": [
      "DDoS hujumlaridan serverni avtomatik himoya qilish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Saytning keshini butunlay o'chirib qo'yish (protokol spetsifikatsiyasiga muvofiq emas)",
      "Cookie fayllarini JavaScript o'qishidan himoyalash (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Brauzerni ushbu saytga faqat xavfsiz HTTPS orqali kirishga majburlash va HTTP ga tushishni taqiqlash"
    ],
    "answer": 3
  },
  {
    "id": 13,
    "question": "MTU (Maximum Transmission Unit) nima va standart Ethernet tarmog'ida uning qiymati necha bayt?",
    "options": [
      "Bitta tarmoq freymida uzatilishi mumkin bo'lgan maksimal paket hajmi, standarti 1500 bayt",
      "Marshrutizatorning maksimal xotira hajmi, standarti 1024 bayt (yadro parametrlarida alohida yoqilishi shart)",
      "Kabelning maksimal uzunligi, standarti 100 metr (yadro parametrlarida alohida yoqilishi shart)",
      "TCP oyna hajmi, standarti 65535 bayt (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 14,
    "question": "MSS (Maximum Segment Size) qaysi formula orqali hisoblanadi (standart IPv4 va TCP sarlavhalari bilan)?",
    "options": [
      "MSS = MTU - (IP sarlavhasi 20 bayt + TCP sarlavhasi 20 bayt) = 1460 bayt",
      "MSS = TCP Window / 4 (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "MSS = MTU + 40 bayt = 1540 bayt (yadro parametrlarida alohida yoqilishi shart)",
      "MSS = MTU / 2 = 750 bayt (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 15,
    "question": "Reverse Proxy (masalan, Nginx yoki HAProxy) va Forward Proxy o'rtasidagi asosiy farq nima?",
    "options": [
      "Forward proxy faqat keshlaydi, reverse proxy esa hech qachon keshlamaydi (yadro parametrlarida alohida yoqilishi shart)",
      "Reverse proxy mijoz kompyuteriga o'rnatiladi, forward proxy esa serverga (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Reverse proxy serverlar oldida turib tashqi mijozlar so'rovini taqsimlaydi, forward proxy esa ichki mijozlar nomidan internetga chiqadi",
      "Reverse proxy faqat UDP trafigini o'tkazadi, forward proxy esa faqat TCP (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 16,
    "question": "NAT (Network Address Translation) turlaridan qaysi biri bitta umumiy ommaviy IP orqali ko'plab ichki qurilmalarni portlar orqali internetga chiqaradi?",
    "options": [
      "Anycast routing (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Statik 1:1 NAT (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Teskari DNAT (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "PAT (Port Address Translation / NAPT / Masquerading)"
    ],
    "answer": 3
  },
  {
    "id": 17,
    "question": "Traceroute utilitasi tarmoq bo'ylab paket qaysi marshrutizatorlardan o'tganini aniqlash uchun IP paketining qaysi maydonidan foydalanadi?",
    "options": [
      "DNS PTR so'rovlarini ketma-ket yuborish orqali (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "IP Checksum xatolarini qo'zg'atish orqali (yadro parametrlarida alohida yoqilishi shart)",
      "TCP Sequence Number maydonini o'zgartirish orqali (faqat mahalliy tarmoq segmentida amal qiladi)",
      "TTL (Time to Live) maydonini ketma-ket 1 dan oshirib borish orqali"
    ],
    "answer": 3
  },
  {
    "id": 18,
    "question": "Internet tarmog'ida mustaqil avtonom tizimlar (Autonomous Systems - AS) o'rtasida global marshrutlarni almashish uchun qaysi protokol ishlatiladi?",
    "options": [
      "BGP (Border Gateway Protocol)",
      "OSPF (Open Shortest Path First)",
      "EIGRP (faqat maxsus dasturiy ta'minot talab etiladi)",
      "RIP (Routing Information Protocol) (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 0
  },
  {
    "id": 19,
    "question": "Katta korporativ ichki tarmoqlarda marshrutlarni eng qisqa yo'l bo'yicha (Dijkstra algoritmi) tarqatuvchi ichki protokol qaysi?",
    "options": [
      "BGP (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "OSPF",
      "IS-IS",
      "STP"
    ],
    "answer": 1
  },
  {
    "id": 20,
    "question": "ARP (Address Resolution Protocol) protokoli qanday vazifani bajaradi?",
    "options": [
      "Ma'lum bo'lgan IP manzilga mos keluvchi jismoniy apparat (MAC) manzilini aniqlaydi",
      "MAC manzil bo'yicha IP manzil beradi (DHCP kabi) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Tarmoq xatolari haqida ICMP xabar yuboradi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Domen nomini IP manzilga o'zgartiradi (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 0
  },
  {
    "id": 21,
    "question": "VLAN (Virtual Local Area Network) texnologiyasi qaysi IEEE standarti bo'yicha ishlaydi va freymga nechta baytli tag qo'shadi?",
    "options": [
      "IEEE 802.11 standarti bo'yicha 8 baytli tag (faqat mahalliy tarmoq segmentida amal qiladi)",
      "IEEE 802.1X standarti bo'yicha hech qanday tag qo'shmaydi",
      "IEEE 802.1Q standarti bo'yicha 4 baytli tag qo'shadi",
      "IEEE 802.3 standarti bo'yicha 2 baytli tag"
    ],
    "answer": 2
  },
  {
    "id": 22,
    "question": "DHCP (Dynamic Host Configuration Protocol) mijozi IP manzil olish jarayonida qaysi ketma-ketlikdan o'tadi?",
    "options": [
      "BIND ketma-ketligi: Broadcast -> Identify -> Network -> Done",
      "DORA ketma-ketligi: Discover -> Offer -> Request -> Acknowledge",
      "RODA ketma-ketligi: Request -> Offer -> Discover -> Accept (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "SYNC ketma-ketligi: Start -> Yield -> Notify -> Confirm"
    ],
    "answer": 1
  },
  {
    "id": 23,
    "question": "TCP ulanishida 'TIME_WAIT' holati (state) nima uchun kerak?",
    "options": [
      "Server xotirasini tozalash uchun kutish (protokol spetsifikatsiyasiga muvofiq emas)",
      "DNS keshining yangilanishini kutish (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Mijozning parolini tekshirish uchun (protokol spetsifikatsiyasiga muvofiq emas)",
      "Oxirgi ACK paketi yo'lda yo'qolgan bo'lsa uni qayta yuborish va kechikkan eski paketlar yangi ulanishga xalal bermasligini ta'minlash"
    ],
    "answer": 3
  },
  {
    "id": 24,
    "question": "TCP 'SYN Flood' hujumining mohiyati nimada va unga qarshi qaysi yadro mexanizmi yordam beradi?",
    "options": [
      "Juda ko'p chala ochiq (SYN_RECV) ulanishlar yaratib navbatni to'ldirish; himoya: SYN Cookies (tcp_syncookies)",
      "DNS so'rovlarini soxtalashtirish; himoya: DNSSEC (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "MAC manzillarni o'g'irlash; himoya: Port Security (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "UDP portlarini to'ldirish; himoya: ICMP Redirect (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 25,
    "question": "Load balancerlarda 'Least Connections' algoritmi so'rovlarni qanday taqsimlaydi?",
    "options": [
      "Mijozning IP manzilining heshiga qarab faqat bitta serverga qotirib qo'yadi",
      "Ayni paytda eng kam faol ulanishga ega bo'lgan serverga yangi so'rovni yo'naltiradi",
      "Eng tezkor javob qaytargan serverga barcha so'rovlarni jo'natadi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Serverlarga navbatma-navbat ketma-ket yuboradi (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 26,
    "question": "WebSocket protokoli odatiy HTTP so'rovlaridan nimasi bilan farq qiladi?",
    "options": [
      "Faqat bir tomonlama ma'lumot uzatadi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Har bir xabar uchun yangi TCP ulanish ochadi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Bitta ulanish orqali ikki tomonlama to'liq dupleks (full-duplex) doimiy aloqa kanalini ta'minlaydi",
      "Shifrlashni qo'llab-quvvatlamaydi (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 27,
    "question": "gRPC texnologiyasi ma'lumotlarni seriyalashtirish (serialization) va uzatish uchun qaysi standartlarga tayanadi?",
    "options": [
      "XML va SOAP protokoli (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "JSON va HTTP/1.1 protokoli (protokol spetsifikatsiyasiga muvofiq emas)",
      "YAML va WebSockets (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Protocol Buffers (Protobuf) va HTTP/2 protokoli"
    ],
    "answer": 3
  },
  {
    "id": 28,
    "question": "Anycast routing texnologiyasi nima?",
    "options": [
      "Faqat bitta serverga qat'iy yo'naltirilgan marshrut (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "IP manzilni har 5 soniyada dinamik o'zgartirib turish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Bitta IP manzil bir vaqtning o'zida dunyoning turli nuqtalaridagi bir nechta serverlarga beriladi va foydalanuvchi eng yaqiniga tushadi",
      "Barcha tarmoq qurilmalariga bir vaqtda paket nusxasini yuborish (broadcast) (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 29,
    "question": "CDN (Content Delivery Network) tarmoqlarining asosiy maqsadi nima?",
    "options": [
      "Ma'lumotlar bazasini markazlashtirib saqlash (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Statik va dinamik kontentni foydalanuvchiga geografik jihatdan eng yaqin 'edge' serverlardan yetkazib, kechikishni (latency) kamaytirish",
      "Dastur kodini kompilyatsiya qilish (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Mijozlarning internet tezligini sun'iy oshirish (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 30,
    "question": "CORS (Cross-Origin Resource Sharing) mexanizmi qaysi darajada boshqariladi va nima uchun kerak?",
    "options": [
      "Brauzer darajasida; bir domendan turib boshqa domendagi API resurslariga ruxsatsiz murojaat qilishni cheklash uchun",
      "Ma'lumotlar bazasida SQL inyeksiyasini to'sish uchun (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "DNS serverida soxta yozuvlarni bloklash uchun (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Marshrutizator darajasida IP paketlarni filtrlash uchun (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 0
  },
  {
    "id": 31,
    "question": "CORS preflight (dastlabki tekshiruv) so'rovi qaysi HTTP metodi orqali yuboriladi?",
    "options": [
      "TRACE metodi",
      "HEAD metodi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "OPTIONS metodi",
      "GET metodi"
    ],
    "answer": 2
  },
  {
    "id": 32,
    "question": "WireGuard VPN texnologiyasining OpenVPN yoki IPsec ga nisbatan afzalligi nima?",
    "options": [
      "O'zining shaxsiy DNS serveriga ega bo'lishi (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Ruxsatnomalarni faqat login-parol orqali tekshirishi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Faqat TCP orqali ishlashi va portlarni yashirishi (yadro parametrlarida alohida yoqilishi shart)",
      "Linux yadrosida juda ixcham kod, zamonaviy kriptografiya (ChaCha20, Curve25519) va yuqori tezlik/kam kechikish"
    ],
    "answer": 3
  },
  {
    "id": 33,
    "question": "Tarmoqda 'Loop' (aylanma halqa) paydo bo'lishining oldini oluvchi L2 kalit (switch) protokoli qaysi?",
    "options": [
      "STP (Spanning Tree Protocol, IEEE 802.1D / RSTP 802.1w)",
      "LLDP protokoli (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "LACP protokoli (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "RIP protokoli (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 34,
    "question": "LACP (Link Aggregation Control Protocol, 802.3ad) nima uchun xizmat qiladi?",
    "options": [
      "Simsiz Wi-Fi ulanishlarni boshqarish (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Bir nechta jismoniy tarmoq portlarini bitta mantiqiy yuqori o'tkazuvchanlikka ega kanalga (bonding/teaming) birlashtirish",
      "VLAN raqamlarini avtomatik tarqatish (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "IP manzillarni shifrlash (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 1
  },
  {
    "id": 35,
    "question": "VXLAN (Virtual Extensible LAN) texnologiyasi qanday muammoni hal qiladi?",
    "options": [
      "Kabel uzilishlarini avtomatik tuzatadi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "DNS keshlarini xavfsiz qiladi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "IPv6 manzillarni IPv4 ga o'zgartiradi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "L2 tarmoq freymlarini L3 UDP paketlariga o'rab (encapsulation), 16 milliongacha virtual tarmoqlar yaratish imkonini beradi"
    ],
    "answer": 3
  },
  {
    "id": 36,
    "question": "Keepalived dasturi serverlar o'rtasida yuqori ishonchlilikni (High Availability) ta'minlash uchun qaysi tarmoq protokoliga tayanadi?",
    "options": [
      "VRRP (Virtual Router Redundancy Protocol)",
      "OSPF protokoli (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "HSRP protokoli (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "CARP protokoli (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 37,
    "question": "SSL/TLS ulanishlarida sertifikat muddati bekor qilinganini (revoked) zudlik bilan tekshirishning zamonaviy usuli qaysi?",
    "options": [
      "Whois bazasini so'rash (yadro parametrlarida alohida yoqilishi shart)",
      "CRL (Certificate Revocation List) to'liq faylini yuklab olish (protokol spetsifikatsiyasiga muvofiq emas)",
      "DNS TXT yozuvini tekshirish (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "OCSP (Online Certificate Status Protocol) va OCSP Stapling"
    ],
    "answer": 3
  },
  {
    "id": 38,
    "question": "ICMP (Internet Control Message Protocol) qaysi transport portida ishlaydi?",
    "options": [
      "UDP 53-portida (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "ICMP transport portlariga ega emas, u to'g'ridan-to'g'ri IP paketi ichida (protokol raqami 1) uzatiladi",
      "TCP 1-portida (faqat mahalliy tarmoq segmentida amal qiladi)",
      "TCP 0-portida (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 39,
    "question": "BGP da Autonomous System (AS) raqami nima?",
    "options": [
      "Yagona marshrutlash siyosatiga ega bo'lgan global tarmoq operatorini ifodalovchi noyob identifikator",
      "Foydalanuvchining shaxsiy MAC manzilining identifikatori (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Serverdagi tarmoq interfeysining tartib raqami (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "DNS zonasining xavfsizlik kaliti (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 40,
    "question": "Qaysi HTTP holat kodi (status code) server so'rovni tushunganini, lekin mijozning huquqi yetarli emasligini bildiradi?",
    "options": [
      "404 Not Found",
      "401 Unauthorized (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "405 Method Not Allowed",
      "403 Forbidden"
    ],
    "answer": 3
  },
  {
    "id": 41,
    "question": "401 Unauthorized va 403 Forbidden o'rtasidagi asosiy farq nima?",
    "options": [
      "Ikkalasi mutlaqo bir xil ma'noni bildiradi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "401 faqat POST so'rovlarda chiqadi, 403 esa faqat GET so'rovlarda (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "401 server xatosi, 403 esa mijoz xatosi (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "401 foydalanuvchidan autentifikatsiyadan o'tishni talab qiladi, 403 da esa foydalanuvchi ma'lum bo'lsa ham unga resursga ruxsat berilmagan"
    ],
    "answer": 3
  },
  {
    "id": 42,
    "question": "301 Moved Permanently va 302 Found (Moved Temporarily) yo'naltirishlari o'rtasidagi asosiy farq nima?",
    "options": [
      "301 da yangi URL ko'rsatilmaydi, 302 da ko'rsatiladi (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "301 qidiruv tizimlari va brauzerlar tomonidan doimiy keshlanadi, 302 esa har safar qayta so'raladi",
      "301 faqat HTTPS saytlarda ishlaydi, 302 esa HTTP da (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "301 da POST metodi GET ga o'zgarmaydi, 302 da esa doim o'zgaradi (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 1
  },
  {
    "id": 43,
    "question": "BGP ning iBGP (Internal BGP) va eBGP (External BGP) turlari qayerda ishlatiladi?",
    "options": [
      "iBGP faqat IPv4 uchun, eBGP faqat IPv6 uchun (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "iBGP mijozlar bilan aloqa uchun, eBGP faqat provayderlar uchun (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "iBGP bitta AS ichidagi routerlar o'rtasida, eBGP esa turli AS lar o'rtasida marshrut almashish uchun",
      "iBGP shifrlangan, eBGP shifrlanmagan (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 2
  },
  {
    "id": 44,
    "question": "Nginx'da 'proxy_pass' direktivasidan keyin oxirida '/' belgisi qo'yilishi va qo'yilmasligi o'rtasidagi farq nima?",
    "options": [
      "'/' qo'yilmasa so'rov rad etiladi (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "'/' qo'yilsa URI manzili nishon serverga uzatilganda location prefiksi olib tashlanadi (strip qilinadi)",
      "'/' qo'yilsa SSL shifrlash yoqiladi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "'/' qo'yilsa faqat GET so'rovlar o'tadi (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 1
  },
  {
    "id": 45,
    "question": "Wireshark dasturida faqat 443-portdagi TCP trafigini filtrlash sintaksisi qaysi?",
    "options": [
      "port 443",
      "tcp:443",
      "tcp.port == 443",
      "ip.port == 443 (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 46,
    "question": "TCP SYN paketi yuborilganda nishon port yopiq bo'lsa, server qanday javob paketi qaytaradi?",
    "options": [
      "TCP RST-ACK (Reset) paketi",
      "TCP FIN paketi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Paket shunchaki e'tiborsiz tashlab yuboriladi",
      "ICMP Echo Reply"
    ],
    "answer": 0
  },
  {
    "id": 47,
    "question": "UDP portiga so'rov yuborilganda port yopiq bo'lsa, tarmoq darajasida qanday ICMP xabari qaytadi?",
    "options": [
      "ICMP Time Exceeded (Type 11)",
      "TCP RST paketi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "ICMP Destination Network Unreachable (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "ICMP Port Unreachable (Type 3, Code 3)"
    ],
    "answer": 3
  },
  {
    "id": 48,
    "question": "TCP oyna hajmi (Window Size) nima uchun xizmat qiladi?",
    "options": [
      "Maksimal paket o'lchamini belgilash (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Tarmoq xavfsizligini ta'minlash (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Qabul qiluvchi tomon tasdiqlash (ACK) kutmasdan bir vaqtda qancha bayt ma'lumot qabul qila olishini boshqarish (Flow control)",
      "Paketlarni ketma-ketlik bo'yicha saralash (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 49,
    "question": "Jumbo Frames deb nimaga aytiladi va uning standart MTU hajmi qancha bo'ladi?",
    "options": [
      "Faqat optik tolalarda uzatiladigan 64KB freymlar (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Standart 1500 baytdan katta bo'lgan (odatda 9000 bayt) Ethernet freymlari",
      "WiFi 6 tarmog'ida ishlatiladigan 512 baytli freymlar (yadro parametrlarida alohida yoqilishi shart)",
      "Bir vaqtda bir nechta paketni birlashtiruvchi virtual tunnel"
    ],
    "answer": 1
  },
  {
    "id": 50,
    "question": "Tarmoq xavfsizligida 'Man-in-the-Middle' (MitM) hujumining oldini olish uchun qaysi texnologiya eng samarali?",
    "options": [
      "Faqat statik IP manzillardan foydalanish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "NAT xizmatini yoqish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "DNS kesh hajmini oshirish (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Kriptografik o'zaro autentifikatsiya va TLS (mTLS) shifrlash"
    ],
    "answer": 3
  },
  {
    "id": 51,
    "question": "mTLS (mutual TLS) odatiy TLS dan qanday farq qiladi?",
    "options": [
      "mTLS da shifrlash ikki barobar kuchliroq bo'ladi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "mTLS da sertifikat talab qilinmaydi (yadro parametrlarida alohida yoqilishi shart)",
      "mTLS faqat mobil qurilmalarda qo'llaniladi (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Faqat server emas, balki mijoz ham o'zining shaxsiy sertifikati bilan o'zini tasdiqlaydi (ikki tomonlama autentifikatsiya)"
    ],
    "answer": 3
  },
  {
    "id": 52,
    "question": "DNS amplification DDoS hujumi qanday ishlaydi?",
    "options": [
      "Kichik DNS so'rov yuborib, qurbon IP manzili nomidan ochiq rekursiv DNS serverlardan juda katta javob qaytishiga erishish",
      "DNS serverining qattiq diskini to'ldirish orqali (yadro parametrlarida alohida yoqilishi shart)",
      "Domen nomini ro'yxatdan o'chirib tashlash orqali (faqat mahalliy tarmoq segmentida amal qiladi)",
      "DNS serverning ma'lumotlar bazasini o'g'irlash orqali (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 53,
    "question": "DNSSEC texnologiyasining asosiy vazifasi nima?",
    "options": [
      "DNS so'rovlarini to'liq shifrlab uzatish (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Kriptografik raqamli imzolar orqali DNS javoblarining haqiqiyligini tasdiqlash va DNS keshini zaharlashdan himoyalash",
      "Domen nomlari narxini arzonlashtirish (faqat mahalliy tarmoq segmentida amal qiladi)",
      "DNS javoblarini tezlashtirish (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 54,
    "question": "DoH (DNS over HTTPS) va DoT (DNS over TLS) nima uchun kerak?",
    "options": [
      "Saytlarni avtomatik VPN orqali ochish uchun (faqat maxsus dasturiy ta'minot talab etiladi)",
      "DNS server yuklanishini kamaytirish uchun (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Buzilgan IP manzillarni tozalash uchun (protokol spetsifikatsiyasiga muvofiq emas)",
      "Foydalanuvchining DNS so'rovlarini shifrlab, provayder yoki tajovuzkorlar qaysi saytlarga kirilayotganini ko'ra olmasligini ta'minlash"
    ],
    "answer": 3
  },
  {
    "id": 55,
    "question": "IPv6 manzilining uzunligi necha bitdan iborat?",
    "options": [
      "256 bit",
      "32 bit (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "128 bit (16 bayt)",
      "64 bit"
    ],
    "answer": 2
  },
  {
    "id": 56,
    "question": "IPv6 da broadcast manzillari mavjudmi?",
    "options": [
      "Faqat maxsus routerlarda ishlaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Faqat mahalliy tarmoqda mavjud (yadro parametrlarida alohida yoqilishi shart)",
      "Ha, xuddi IPv4 kabi har bir subnet oxirgi manzili broadcast bo'ladi",
      "Yo'q, broadcast o'rniga multicast va anycast mexanizmlari qo'llaniladi"
    ],
    "answer": 3
  },
  {
    "id": 57,
    "question": "IPv6 da 'fe80::/10' prefiksi qanday manzillarni bildiradi?",
    "options": [
      "Link-Local manzillari (faqat bitta jismoniy tarmoq segmentida amal qiladi)",
      "Global Unicast manzillari (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Multicast manzillari (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Loopback manzili (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 58,
    "question": "IPv6 da '::1' manzili nimaga teng?",
    "options": [
      "Standart shlyuz (default gateway) manzili (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Barcha routerlar multicast manzili (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Loopback (localhost) manzili (IPv4 dagi 127.0.0.1 ga teng)",
      "Noma'lum manzil (0.0.0.0) (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 2
  },
  {
    "id": 59,
    "question": "TCP 'Slow Start' algoritmining maqsadi nima?",
    "options": [
      "Ulanishni ataylab sekinlashtirish (yadro parametrlarida alohida yoqilishi shart)",
      "Tarmoq o'tkazuvchanligini bilmagan holda dastlab kichik hajmda paket jo'natib, har bir ACK olganda tirbandlik oynasini (cwnd) eksponensial oshirish",
      "Paketlarni diskka yozishni kutish (protokol spetsifikatsiyasiga muvofiq emas)",
      "Server xotirasini tejash (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 60,
    "question": "TCP da 'Head-of-Line' (HoL) blocking muammosi nima?",
    "options": [
      "Protsessor barcha yadrolari band bo'lib qolishi (yadro parametrlarida alohida yoqilishi shart)",
      "Yo'lda bitta paket yo'qolsa, butun oqimdagi barcha keyingi paketlar uning qayta kelishini kutib to'xtab qolishi",
      "DNS server so'rovlarga javob bermay qolishi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Disk to'lib qolganda ma'lumot yozilmasligi (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 61,
    "question": "HTTP/3 da HoL blocking muammosi qanday hal qilingan?",
    "options": [
      "Faqat TCP ulanishlardan foydalanish orqali (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "QUIC protokoli orqali har bir stream mustaqil uzatiladi; bitta oqimda paket yo'qolsa, boshqa oqimlar to'xtamay ishlayveradi",
      "Tarmoq o'tkazuvchanligini ikki barobar oshirish orqali (protokol spetsifikatsiyasiga muvofiq emas)",
      "Paketlarni yo'qolishiga ruxsat bermaslik orqali (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 1
  },
  {
    "id": 62,
    "question": "Nginx'da 'worker_processes auto;' va 'worker_connections 1024;' sozlamalari nimani anglatadi?",
    "options": [
      "CPU yadrolari soniga teng ishchi jarayonlar ochiladi va har biri 1024 tagacha ulanishga xizmat ko'rsata oladi",
      "Server faqat 1024 bayt ma'lumot qabul qiladi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Xotiradan 1024 MB joy ajratiladi (protokol spetsifikatsiyasiga muvofiq emas)",
      "Jami 1024 ta CPU yadrosi ishlatiladi (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 0
  },
  {
    "id": 63,
    "question": "Nginx konfiguratsiyasida upstream serverlarni sog'lomligini tekshirish uchun passiv tekshiruvda qaysi parametrlar ishlatiladi?",
    "options": [
      "health_check uri",
      "max_fails va fail_timeout",
      "ping_interval va ping_timeout",
      "probe_count va probe_interval (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 64,
    "question": "IP paketida 'Don't Fragment' (DF) biti o'rnatilgan bo'lsa va paket hajmi yo'ldagi router MTU'sidan katta bo'lsa nima sodir bo'ladi?",
    "options": [
      "Router o'zining MTU sini oshiradi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Router paketni tashlab yuboradi va jo'natuvchiga 'ICMP Fragmentation Needed' xabarini qaytaradi",
      "Router paketni baribir ikkiga bo'lib jo'natadi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Paket avtomatik ravishda siqiladi (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 1
  },
  {
    "id": 65,
    "question": "Path MTU Discovery (PMTUD) mexanizmi qanday ishlaydi?",
    "options": [
      "Barcha routerlarga oldindan SNMP so'rov yuboradi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "DF biti yoqilgan holda paket jo'natib, 'ICMP Fragmentation Needed' xabarlari orqali butun yo'ldagi minimal MTU ni aniqlaydi",
      "Har doim minimal 576 bayt bilan ishlaydi (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "DNS orqali MTU ma'lumotini so'raydi (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 1
  },
  {
    "id": 66,
    "question": "Tarmoq xavfsizligida 'Stateful' fayrvol 'Stateless' fayrvoldan nimasi bilan farq qiladi?",
    "options": [
      "Stateful faqat apparat darajasida ishlaydi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Stateful fayrvol qoidalarni saqlamaydi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Stateful fayrvol faol TCP ulanishlar holatini (Connection Tracking) eslab qoladi va javob paketlarini avtomatik o'tkazadi",
      "Stateless fayrvol har doim tezroq ishlaydi va ko'proq xotira talab qiladi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 67,
    "question": "Linuxda iptables orqali NAT jadvaliga kiruvchi 80-portni ichki 8080-portga yo'naltirish (port forwarding) qoidasi qaysi?",
    "options": [
      "iptables -t mangle -A POSTROUTING -p tcp --dport 80 -j PORT 8080",
      "iptables -t nat -A PREROUTING -p tcp --dport 80 -j REDIRECT --to-port 8080",
      "iptables -t filter -A INPUT -p tcp --dport 80 -j FORWARD 8080 (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "iptables -A FORWARD -p tcp --port 80:8080 -j ACCEPT (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 68,
    "question": "Linuxda barcha tashqariga chiquvchi paketlar manba IP sini chiqish interfeysi IP siga o'zgartirish (Masquerade) qoidasi qaysi?",
    "options": [
      "iptables -t nat -A PREROUTING -o eth0 -j SNAT",
      "iptables -A FORWARD -i eth0 -j ACCEPT",
      "iptables -t filter -A OUTPUT -j MASQUERADE (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "iptables -t nat -A POSTROUTING -o eth0 -j MASQUERADE"
    ],
    "answer": 3
  },
  {
    "id": 69,
    "question": "Tarmoqda BGP hijacking hujumi nima?",
    "options": [
      "DNS serverni o'chirib qo'yish (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Tajovuzkor boshqa tashkilotga tegishli IP prefikslarini o'zining AS'i orqali noqonuniy e'lon qilib (announce), trafigini o'ziga burib olishi",
      "Router parolini buzib kirish (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Kabelni jismoniy kesib tashlash (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 1
  },
  {
    "id": 70,
    "question": "BGP hijacking xavfini kamaytirish uchun qaysi zamonaviy kriptografik tasdiqlash tizimi qo'llaniladi?",
    "options": [
      "IPsec ESP (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "RPKI (Resource Public Key Infrastructure) va ROA yozuvlari",
      "DNSSEC va DANE (faqat maxsus dasturiy ta'minot talab etiladi)",
      "TLS 1.3 (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 71,
    "question": "HTTP da 'Keep-Alive' sarlavhasi (yoki HTTP/1.1 dagi doimiy ulanish) nimani ta'minlaydi?",
    "options": [
      "Xotira keshini doimiy tozalash (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Serverni qayta yuklanishdan saqlash (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Foydalanuvchi sessiyasini muddatsiz qilish (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Bir nechta HTTP so'rovlar uchun bitta TCP ulanishini ochiq saqlab qayta ishlatish"
    ],
    "answer": 3
  },
  {
    "id": 72,
    "question": "HTTP 429 Too Many Requests holat kodi nimani bildiradi?",
    "options": [
      "Foydalanuvchi belgilangan vaqt oralig'ida ruxsat etilgan so'rovlar limitidan (Rate Limit) oshib ketganini",
      "Internet tezligi juda sekinligini (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Server xotirasi to'lib qolganini (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Foydalanuvchi hisobi bloklanganini (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 0
  },
  {
    "id": 73,
    "question": "HTTP 502 Bad Gateway xatosi qachon yuz beradi?",
    "options": [
      "Proksi (masalan Nginx) orqa fondagi dastur serveridan (upstream) yaroqsiz yoki bo'sh javob olganda",
      "Nginx konfiguratsiyasida sintaktik xato bo'lganda (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Mijozning internet ulanishi uzilganda (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Foydalanuvchi noto'g'ri URL kiritganda (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 74,
    "question": "HTTP 504 Gateway Timeout xatosi qachon sodir bo'ladi?",
    "options": [
      "Proksi orqa fondagi upstream serverdan belgilangan vaqt (timeout) ichida umuman javob ololmaganda",
      "Foydalanuvchi brauzerni yopib qo'yganda (faqat mahalliy tarmoq segmentida amal qiladi)",
      "DNS server javob bermaganda (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Sertifikat muddati tugaganda (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 75,
    "question": "Nginx'da 'proxy_read_timeout 60s;' direktivasi nimani bildiradi?",
    "options": [
      "Fayl yuklashning umumiy vaqti (protokol spetsifikatsiyasiga muvofiq emas)",
      "Mijoz so'rovining maksimal vaqti (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Orqa fondagi dastur serveridan javob kutishning maksimal vaqti 60 soniya ekanligini",
      "SSL handshake vaqti (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 2
  },
  {
    "id": 76,
    "question": "Tarmoq soketlarida SO_REUSEPORT optsiyasi nima beradi?",
    "options": [
      "Port raqamini avtomatik almashtirish (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Portni tashqi tarmoqdan yashirish (yadro parametrlarida alohida yoqilishi shart)",
      "Bir nechta jarayonlarga bitta portni bir vaqtda tinglash va kiruvchi ulanishlarni yadro darajasida teng taqsimlash imkonini",
      "Port xotirasini ikki barobar oshirish (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 2
  },
  {
    "id": 77,
    "question": "HTTP sarlavhalarida 'X-Forwarded-For' ning vazifasi nima?",
    "options": [
      "Proksi yoki Load Balancer orqasida turgan serverga haqiqiy mijozning IP manzilini yetkazish",
      "So'rov qaysi port orqali kelganini yozish (protokol spetsifikatsiyasiga muvofiq emas)",
      "Serverning ichki IP manzilini ko'rsatish (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Marshrutizator modelini bildirish (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 78,
    "question": "HTTP sarlavhalarida 'X-Forwarded-Proto' nimani bildiradi?",
    "options": [
      "Mijoz proksi serverga qaysi protokol (http yoki https) orqali murojaat qilganini",
      "HTTP versiyasini (1.1 yoki 2) (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Foydalanuvchi operatsion tizimini (faqat mahalliy tarmoq segmentida amal qiladi)",
      "TCP yoki UDP ishlatilganini (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 0
  },
  {
    "id": 79,
    "question": "HAProxy dasturida 'mode http' va 'mode tcp' rejimlarining asosiy farqi nima?",
    "options": [
      "Hech qanday farqi yo'q (faqat mahalliy tarmoq segmentida amal qiladi)",
      "'mode http' shifrlanmagan, 'mode tcp' shifrlangan (protokol spetsifikatsiyasiga muvofiq emas)",
      "'mode http' L7 darajasida sarlavhalarni tahlil qiladi, 'mode tcp' esa L4 darajasida paketlarni shunchaki uzatadi",
      "'mode tcp' faqat ma'lumotlar bazalari uchun ishlaydi (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 2
  },
  {
    "id": 80,
    "question": "BGP da AS-Path atributi nima uchun ishlatiladi?",
    "options": [
      "Paketning parolini saqlash (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Marshrut qaysi avtonom tizimlardan o'tganini ko'rsatish va tarmoqda aylanma halqani (loop) aniqlab rad etish",
      "Router CPU yukini o'lchash (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "IP manzillarni shifrlash (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 1
  },
  {
    "id": 81,
    "question": "IP Multicast trafigi uchun qaysi IPv4 manzillar klassi ajratilgan?",
    "options": [
      "E klassi (240.0.0.0 dan 255.255.255.254 gacha) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "D klassi (224.0.0.0 dan 239.255.255.255 gacha)",
      "A klassi (1.0.0.0 dan 126.0.0.0 gacha)",
      "C klassi (192.0.0.0 dan 223.255.255.255 gacha)"
    ],
    "answer": 1
  },
  {
    "id": 82,
    "question": "Tarmoq diagnostikasida 'mtr' utilitasining 'traceroute' dan ustunligi nima?",
    "options": [
      "Faqat mtr shifrlangan portlarni tekshiradi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "mtr drayver talab qilmaydi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "mtr DNS yozuvlarini tahrirlay oladi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Traceroute va ping imkoniyatlarini birlashtirib, har bir tugunda paket yo'qolishi va kechikishini real vaqtda yangilab ko'rsatadi"
    ],
    "answer": 3
  },
  {
    "id": 83,
    "question": "Qaysi buyruq yordamida domen nomining to'liq ro'yxatdan o'tganlik ma'lumotlari va egasini (Whois) ko'rish mumkin?",
    "options": [
      "nslookup -who domen_nomi",
      "dig info domen_nomi",
      "whois domen_nomi",
      "host -owner domen_nomi (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 84,
    "question": "TCP FIN va RST bayroqlari o'rtasidagi asosiy farq nima?",
    "options": [
      "FIN ulanishni tartibli va muloyim tugatadi, RST esa ulanishni favqulodda va darhol uzib tashlaydi",
      "FIN paketlarni to'xtatadi, RST esa ularni tezlashtiradi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "FIN faqat mijoz tomondan jo'natiladi (yadro parametrlarida alohida yoqilishi shart)",
      "RST faqat xatolik bo'lmaganda yuboriladi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 85,
    "question": "Tarmoqda 'Jitter' (jitterning o'zi) nima?",
    "options": [
      "Umumiy tarmoq o'tkazuvchanligi (protokol spetsifikatsiyasiga muvofiq emas)",
      "Kabeldagi shovqin darajasi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Paketlarning qabul qiluvchiga yetib borish kechikish vaqtidagi tebranish (og'ish) darajasi",
      "Yo'qolgan paketlar foizi (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 86,
    "question": "Tarmoqda 'Bandwidth' va 'Throughput' tushunchalari o'rtasidagi farq nima?",
    "options": [
      "Bandwidth kanalning nazariy maksimal o'tkazuvchanligi, Throughput esa real vaqtda amalda uzatilgan foydali ma'lumot hajmi",
      "Ikkalasi aynan bir xil parametr (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Throughput faqat simsiz tarmoqlarda o'lchanadi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Bandwidth real tezlik, Throughput esa nazariy tezlik (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 87,
    "question": "Qaysi HTTP so'rov metodi 'idempotent' hisoblanadi (ya'ni bir necha bor takrorlanganda ham server holati bir xil qoladi)?",
    "options": [
      "CONNECT metodi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "GET, PUT, DELETE va HEAD metodlari",
      "POST metodi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "PATCH metodi (ko'p hollarda) (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 88,
    "question": "HTTP POST va PUT metodlari o'rtasidagi asosiy arxitekturaviy farq nima?",
    "options": [
      "PUT faqat fayl yuklash uchun ishlatiladi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "POST tezroq ishlaydi, PUT sekinroq (protokol spetsifikatsiyasiga muvofiq emas)",
      "PUT resursni to'liq almashtiradi va idempotent, POST esa yangi resurs yaratadi va idempotent emas",
      "POST da body bo'lmaydi, PUT da bo'ladi (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 2
  },
  {
    "id": 89,
    "question": "PATCH metodi nima uchun qo'llaniladi?",
    "options": [
      "Resursni butunlay o'chirib yangidan yaratish uchun (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Ma'lumotlar bazasini klonlash uchun (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Faqat sarlavhalarni o'qish uchun (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Resursning faqat ma'lum bir qismini (maydonini) qisman yangilash uchun"
    ],
    "answer": 3
  },
  {
    "id": 90,
    "question": "Nginx'da statik fayllarni jo'natishda operatsion tizim yadrosi keshidan to'g'ridan-to'g'ri soketga uzatish (zero-copy) uchun qaysi direktiva yoqiladi?",
    "options": [
      "sendfile on;",
      "tcp_nopush off;",
      "direct_io on; (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "fast_copy on;"
    ],
    "answer": 0
  },
  {
    "id": 91,
    "question": "Nginx'da 'tcp_nodelay on;' direktivasi nimani o'chiradi?",
    "options": [
      "Kesh xotirani o'chiradi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Faqat yirik freymlarni o'tkazadi (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "TCP ulanishlarni to'xtatadi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Nagle algoritmini o'chirib, kichik paketlarni to'planmasdan darhol jo'natilishini ta'minlaydi"
    ],
    "answer": 3
  },
  {
    "id": 92,
    "question": "SSH tunneli (Local Port Forwarding) yaratish uchun to'g'ri ssh buyrug'i qaysi?",
    "options": [
      "ssh -R 8080:localhost:80 user@remote_server",
      "ssh -L 8080:localhost:80 user@remote_server",
      "ssh -D 8080 user@remote_server",
      "ssh -P 8080 user@remote_server (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 1
  },
  {
    "id": 93,
    "question": "SSH orqali dinamik SOCKS5 proksi ochish parametri qaysi?",
    "options": [
      "ssh -L 1080 user@remote_server",
      "ssh -D 1080 user@remote_server",
      "ssh -S 1080 user@remote_server",
      "ssh -X 1080 user@remote_server (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 94,
    "question": "Remote Port Forwarding (masalan, lokal serverni internetga ochish) buyrug'i qaysi?",
    "options": [
      "ssh -F 8080:3000 user@remote_server",
      "ssh -R 8080:localhost:3000 user@remote_server",
      "ssh -T 8080 user@remote_server",
      "ssh -L 3000:localhost:8080 user@remote_server (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 1
  },
  {
    "id": 95,
    "question": "Linux tizimida tarmoq interfeysining MAC manzilini o'zgartirish uchun qaysi buyruqlar ketma-ketligi to'g'ri?",
    "options": [
      "ethtool -E eth0 mac 00:11:22:33:44:55 (faqat maxsus dasturiy ta'minot talab etiladi)",
      "ifconfig eth0 mac 00:11:22:33:44:55 (faqat maxsus dasturiy ta'minot talab etiladi)",
      "ip link set eth0 down && ip link set eth0 address 00:11:22:33:44:55 && ip link set eth0 up",
      "ip route add mac 00:11:22:33:44:55 (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 2
  },
  {
    "id": 96,
    "question": "Tarmoq paketlarini qabul qilishda 'Promiscuous mode' (aralash rejim) nimani anglatadi?",
    "options": [
      "Tarmoq kartasi barcha paketlarni shifrlaydi (protokol spetsifikatsiyasiga muvofiq emas)",
      "Tarmoq kartasi avtomatik ravishda tezlikni oshiradi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Tarmoq kartasi barcha paketlarni bloklaydi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Tarmoq kartasi faqat o'ziga emas, tarmoq simidagi barcha o'tayotgan paketlarni qabul qilib operatsion tizimga uzatadi"
    ],
    "answer": 3
  },
  {
    "id": 97,
    "question": "ARP Poisoning (ARP Spoofing) hujumi qanday amalga oshiriladi?",
    "options": [
      "Router parolini taxmin qilib topish (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Lokal tarmoqdagi qurilmalarga soxta ARP javoblari yuborib, router IP manziliga o'zining MAC manzilini bog'lab qo'yish",
      "Kabel orqali yuqori kuchlanish yuborish (yadro parametrlarida alohida yoqilishi shart)",
      "DNS serverning ma'lumotlar bazasini o'chirish (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 1
  },
  {
    "id": 98,
    "question": "Tarmoq xavfsizligida Dynamic ARP Inspection (DAI) texnologiyasi nima uchun kerak?",
    "options": [
      "IP manzillarni avtomatik tarqatish (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Kabel uzilishlarini xabar qilish (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Switch darajasida ARP paketlarini DHCP snooping jadvali bilan tekshirib, soxta ARP javoblarini to'sish",
      "VLANlarni birlashtirish (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 99,
    "question": "DHCP Snooping texnologiyasining roli nima?",
    "options": [
      "Faqat ishonchli (trusted) portlardan DHCP takliflari kelishiga ruxsat berib, soxta (rogue) DHCP serverlarni bloklash",
      "DHCP so'rovlarini shifrlash (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "DNS keshini tozalash (yadro parametrlarida alohida yoqilishi shart)",
      "Barcha foydalanuvchilarga bitta IP berish (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 100,
    "question": "Tarmoqda IGMP (Internet Group Management Protocol) protokoli nima maqsadda qo'llaniladi?",
    "options": [
      "VLANlararo marshrutlash (protokol spetsifikatsiyasiga muvofiq emas)",
      "Foydalanuvchilarni autentifikatsiya qilish (yadro parametrlarida alohida yoqilishi shart)",
      "Elektron pochtalarni yo'naltirish (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Mijoz qurilmalarning ma'lum bir multicast guruhiga a'zo bo'lishini routerga bildirish"
    ],
    "answer": 3
  },
  {
    "id": 101,
    "question": "ICMP Redirect xabari qachon yuboriladi?",
    "options": [
      "Port yopiq bo'lganda (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Paket yo'lda yo'qolib ketganda (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Router mijozga ma'lum bir manzilga borish uchun boshqa qulayroq router mavjudligini bildirish uchun",
      "Sertifikat muddati tugaganda (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 2
  },
  {
    "id": 102,
    "question": "Tarmoq monitoringida NetFlow va sFlow texnologiyalari nima beradi?",
    "options": [
      "Fayrvol qoidalarini avtomatik yozish (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Internet tezligini cheklash (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Paketlarning to'liq ichki ma'lumotlarini arxivlash (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Router va switchlar orqali o'tayotgan tarmoq oqimlari (kim, qayerga, qancha hajm, qaysi protokol) statistikasini yig'ish"
    ],
    "answer": 3
  },
  {
    "id": 103,
    "question": "Tarmoq orqali yuklanish (PXE - Preboot Execution Environment) qaysi protokollarga asoslanadi?",
    "options": [
      "SNMP va Telnet",
      "DNS va BGP",
      "DHCP va TFTP (yoki HTTP)",
      "FTP va SSH (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 104,
    "question": "TFTP (Trivial File Transfer Protocol) odatiy FTP dan nimasi bilan farq qiladi?",
    "options": [
      "Autentifikatsiyasiz, UDP 69-portida ishlaydigan juda sodda fayl uzatish protokoli",
      "Faqat TCP da ishlaydi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Faqat shifrlangan ma'lumot uzatadi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Katta fayllarni siqib jo'natadi (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 0
  },
  {
    "id": 105,
    "question": "BGP Best Path tanlash algoritmining eng birinchi va asosiy ustuvorlik qoidasi qaysi?",
    "options": [
      "Eng yuqori Weight (Cisco uchun) yoki eng yuqori Local Preference",
      "Eng qisqa AS-Path (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Eng past MED qiymati (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Eng past router ID (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 106,
    "question": "BGP da MED (Multi-Exit Discriminator) atributi nimani ko'rsatadi?",
    "options": [
      "Xavfsizlik darajasini (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Qo'shni avtonom tizimga sizning tarmog'ingizga kirish uchun qaysi kirish nuqtasi ma'qulroq ekanligini bildirish",
      "Maksimal tarmoq tezligini (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Keshlanish vaqtini (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 107,
    "question": "TCP Selective Acknowledgment (SACK) optsiyasi qanday foyda beradi?",
    "options": [
      "DNS so'rovlarini birlashtiradi (yadro parametrlarida alohida yoqilishi shart)",
      "TCP portlarini kengaytiradi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Qabul qiluvchiga faqat yo'qolgan paketlarni qayta so'rash imkonini beradi (barcha keyingi paketlarni qayta yubormasdan)",
      "Ulanishni shifrlashni yoqadi (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 2
  },
  {
    "id": 108,
    "question": "Tarmoq interfeyslarida 'Offloading' (masalan, TSO - TCP Segmentation Offload) nimani anglatadi?",
    "options": [
      "IP manzillarni yashirish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Paketlarni segmentlarga bo'lish yukini markaziy protsessordan tarmoq kartasining (NIC) o'ziga yuklash",
      "Paketlarni diskka yozish (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Tarmoq trafigini siqish (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 109,
    "question": "BGP 'Route Reflector' (RR) nima maqsadda qo'llaniladi?",
    "options": [
      "Faqat IPv6 marshrutlarni aks ettirish (protokol spetsifikatsiyasiga muvofiq emas)",
      "Tashqi provayderlar bilan ulanishni taqiqlash (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Katta tarmoqlarda iBGP to'liq bog'lamali (Full Mesh) talabini bekor qilib, marshrutlarni markaziy router orqali tarqatish",
      "BGP xabarlarini shifrlash (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 110,
    "question": "SNMP (Simple Network Management Protocol) protokoli qaysi port orqali so'rovlar oladi va qaysi port orqali trap xabarlari yuboradi?",
    "options": [
      "UDP 161 (so'rovlar) va UDP 162 (Trap bildirishnomalari)",
      "UDP 53 va UDP 67 (faqat maxsus dasturiy ta'minot talab etiladi)",
      "TCP 161 va TCP 162 (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "TCP 80 va TCP 443 (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 0
  },
  {
    "id": 111,
    "question": "SNMP v3 ning oldingi v1 va v2c versiyalaridan tub afzalligi nimada?",
    "options": [
      "Web interfeysga egaligi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Haqiqiy foydalanuvchi autentifikatsiyasi (USM) va ma'lumotlarni shifrlash (Privacy) imkoniyati mavjudligi",
      "Juda katta fayllarni yubora olishi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Faqat IPv6 bilan ishlashi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 112,
    "question": "MIB (Management Information Base) va OID (Object Identifier) SNMP da nimani anglatadi?",
    "options": [
      "Marshrutlash jadvalining zaxira nusxasi (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Foydalanuvchilarning login va parollari bazasi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Qurilma parametrlari (CPU, harorat, port holati) ierarxik daraxti va ularning aniq raqamli manzili",
      "Tarmoq kabelining spetsifikatsiyasi (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 2
  },
  {
    "id": 113,
    "question": "Linuxda tarmoq soketining qabul qilish va jo'natish buferlari o'lchamini oshirish uchun qaysi sysctl parametrlari o'zgartiriladi?",
    "options": [
      "fs.file-max (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "net.ipv4.tcp_max_syn_backlog",
      "net.ipv4.ip_forward (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "net.core.rmem_max va net.core.wmem_max"
    ],
    "answer": 3
  },
  {
    "id": 114,
    "question": "Linux serverini boshqa tarmoqlar o'rtasida paketlarni yo'naltiruvchi routerga aylantirish uchun qaysi parametr '1' ga tenglanadi?",
    "options": [
      "net.ipv4.ip_forward = 1",
      "net.ipv4.tcp_router = 1 (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "net.ipv4.conf.all.forwarding = 0",
      "net.core.routing = 1"
    ],
    "answer": 0
  },
  {
    "id": 115,
    "question": "GRE (Generic Routing Encapsulation) tunnelining asosiy xususiyati nima?",
    "options": [
      "Avtomatik siqishni ta'minlashi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Faqat brauzer orqali ishlashi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "O'rnatilgan kuchli AES shifrlashga ega bo'lishi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Har qanday L3 protokolni (jumladan multicast va routing ma'lumotlarini) IP orqali shifrlamasdan kapsulalash"
    ],
    "answer": 3
  },
  {
    "id": 116,
    "question": "IPsec VPN ning ikkita asosiy protokoli qaysilar?",
    "options": [
      "TLS va SSL (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "SSH va SFTP (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "PPTP va L2TP (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "AH (Authentication Header) va ESP (Encapsulating Security Payload)"
    ],
    "answer": 3
  },
  {
    "id": 117,
    "question": "IPsec ESP protokoli AH protokoliga nisbatan qanday qo'shimcha xususiyatga ega?",
    "options": [
      "AH paketlarni siqadi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "ESP faqat lokal tarmoqda ishlaydi (yadro parametrlarida alohida yoqilishi shart)",
      "ESP ma'lumotlarni shifrlaydi (maxfiylikni ta'minlaydi), AH esa faqat yaxlitlik va autentifikatsiyani ta'minlaydi",
      "AH shifrlaydi, ESP shifrlamaydi (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 118,
    "question": "IKE (Internet Key Exchange) protokoli IPsec da qaysi UDP portidan foydalanadi?",
    "options": [
      "UDP 1194 (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "TCP 443 (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "UDP 500 (va NAT-Traversal uchun UDP 4500)",
      "TCP 22 (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 2
  },
  {
    "id": 119,
    "question": "Tarmoq xavfsizligida DMZ (Demilitarized Zone) segmenti nima?",
    "options": [
      "Faqat ma'lumotlar bazasi saqlanadigan joy (protokol spetsifikatsiyasiga muvofiq emas)",
      "Barcha portlari ochiq qoldirilgan xavfli zona (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Faqat Wi-Fi mijozlari uchun ajratilgan tarmoq (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Tashqi internetga xizmat ko'rsatuvchi ommaviy serverlar joylashtiriladigan va ichki tarmoqdan ajratilgan xavfsizlik zonasi"
    ],
    "answer": 3
  },
  {
    "id": 120,
    "question": "Tarmoqda BUM (Broadcast, Unknown-unicast, Multicast) trafigi qanday muammoga sabab bo'lishi mumkin?",
    "options": [
      "Switch barcha portlarga paketni nusxalab yuborishi natijasida 'Broadcast Storm' keltirib chiqarishi",
      "DNS serverning o'chib qolishiga (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Kabelning jismoniy erib ketishiga (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Router parollarining oshkor bo'lishiga (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 0
  },
  {
    "id": 121,
    "question": "Storm Control texnologiyasining vazifasi nima?",
    "options": [
      "Switch portida broadcast yoki multicast paketlar oqimi belgilangan chegaradan oshganda trafigini cheklash yoki portni bloklash",
      "Chaqmoq urishidan tarmoqni himoyalash (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "IP manzillarni yangilash (protokol spetsifikatsiyasiga muvofiq emas)",
      "Elektr ta'minotini nazorat qilish (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 0
  },
  {
    "id": 122,
    "question": "NTP protokoli vaqtni qaysi port orqali sinxronlashtiradi?",
    "options": [
      "TCP 123-porti",
      "TCP 37-porti (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "UDP 53-porti",
      "UDP 123-porti"
    ],
    "answer": 3
  },
  {
    "id": 123,
    "question": "NTP da 'Stratum' darajasi nimani anglatadi?",
    "options": [
      "Shifrlash kalitining uzunligini (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Tarmoq kabelining toifasini (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Vaqt manbasining aniqlik ierarxiyasi (Stratum 0 - atom soatlari, Stratum 1 - to'g'ridan-to'g'ri unga ulangan serverlar)",
      "Serverdagi qattiq disklar sonini (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 2
  },
  {
    "id": 124,
    "question": "SCTP (Stream Control Transmission Protocol) protokoli qayerda keng qo'llaniladi?",
    "options": [
      "Faqat veb-saytlarni ochishda (yadro parametrlarida alohida yoqilishi shart)",
      "Fayllarni arxivlashda (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Telekommunikatsiya va mobil tarmoqlarda (masalan, SS7/SIGTRAN, LTE signalizatsiyasi)",
      "Grafik dizayn uzatishda (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 125,
    "question": "Tarmoq marshrutlashda 'Split Horizon' qoidasi nima uchun kerak?",
    "options": [
      "Bitta interfeysdan qabul qilingan marshrut ma'lumotini yana o'sha interfeysga qayta yuborishni taqiqlab, aylanma halqani oldini olish",
      "Tarmoqni ikkita mustaqil qismga ajratish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "DNS keshini ikkiga bo'lish (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Trafikni ikki yo'nalishga teng bo'lish (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 126,
    "question": "Tarmoq marshrutlashda 'Poison Reverse' nima?",
    "options": [
      "Routerga virus yuborish (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Portni majburan o'chirish (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Mavjud bo'lmagan marshrutni 'cheksiz masofa' (masalan RIP da 16 hop) deb e'lon qilib, boshqa routerlarga zudlik bilan bildirish",
      "Parollarni o'zgartirish (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 2
  },
  {
    "id": 127,
    "question": "Tarmoq xavfsizligida Port Security texnologiyasi switch portiga nima asosida cheklov qo'yadi?",
    "options": [
      "Faqat IP manzil prefiksi bo'yicha (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Portga ulanishi mumkin bo'lgan ruxsat etilgan MAC manzillar soni va ro'yxati asosida",
      "Operatsion tizim versiyasi bo'yicha (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Foydalanuvchi ismi bo'yicha (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 1
  },
  {
    "id": 128,
    "question": "Tarmoqda BPDU Guard xususiyati switchda nima qiladi?",
    "options": [
      "Paketlarni tezlashtiradi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Barcha trafigini shifrlaydi (protokol spetsifikatsiyasiga muvofiq emas)",
      "VLANlarni avtomatik ochadi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Edge (PortFast) portiga kutilmagan STP BPDU paketi kelib tushsa, portni avtomatik err-disable holatiga tushirib himoyalaydi"
    ],
    "answer": 3
  },
  {
    "id": 129,
    "question": "Linuxda tarmoq interfeyslarining statistikasini va xatoliklarni (rx_errors, tx_dropped) ko'rish uchun qaysi buyruq ishlatiladi?",
    "options": [
      "ip -s link show interfeys_nomi",
      "ping -c 10 (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "netstat -errors",
      "route -stats (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 130,
    "question": "Linuxda bonding (link aggregation) ning 802.3ad LACP rejimiga mos keladigan rejimi qaysi?",
    "options": [
      "mode=4 (802.3ad)",
      "mode=6 (balance-alb)",
      "mode=0 (balance-rr) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "mode=1 (active-backup)"
    ],
    "answer": 0
  },
  {
    "id": 131,
    "question": "Linux bonding rejimlaridan qaysi biri tashqi switch konfiguratsiyasini talab qilmaydigan faol-zaxira rejimi hisoblanadi?",
    "options": [
      "mode=4 (802.3ad)",
      "mode=1 (active-backup)",
      "mode=0 (round-robin)",
      "mode=2 (balance-xor) (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 132,
    "question": "IPv4 manzilida '255.255.255.255' manzili qanday manzil?",
    "options": [
      "Multicast guruhi (yadro parametrlarida alohida yoqilishi shart)",
      "Cheklangan mahalliy broadcast (Limited Broadcast) manzili",
      "Loopback manzili (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Yo'naltirilgan (Directed) broadcast (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 1
  },
  {
    "id": 133,
    "question": "IPv4 manzilida '0.0.0.0' manzili server soketi tinglayotgan vaqtda nimani bildiradi?",
    "options": [
      "Faqat lokal loopback manzilini (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Internetga ulanmaganlikni (yadro parametrlarida alohida yoqilishi shart)",
      "Xatolik ro'y berganini (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Ushbu serverdagi barcha mavjud tarmoq interfeyslaridagi barcha IPv4 manzillarini tinglash"
    ],
    "answer": 3
  },
  {
    "id": 134,
    "question": "Tarmoq xavfsizligida WAF (Web Application Firewall) ning odatiy tarmoq fayrvolidan farqi nima?",
    "options": [
      "WAF L7 darajasida HTTP/HTTPS trafigini tahlil qilib, SQLi, XSS, CSRF kabi ilova darajasidagi hujumlarni to'sadi",
      "WAF faqat pochta serverlarini himoyalaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "WAF faqat IP manzil va TCP portlarni tekshiradi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "WAF faqat apparat kabelini tekshiradi (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 135,
    "question": "SSL/TLS terminatsiyasi (SSL Termination) tushunchasi nimani anglatadi?",
    "options": [
      "Saytni xavfsizlik sababli o'chirib qo'yish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Mijoz va load balancer o'rtasidagi shifrlangan TLS ulanishini load balancerda yechib, ichki serverlarga shifrsiz uzatish",
      "Sertifikatni muddatidan oldin bekor qilish (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Shifrlash kalitini mijozga yuborish (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 136,
    "question": "SSL Passthrough tushunchasi nima?",
    "options": [
      "Saytga shifrsiz kirishga ruxsat berish (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "DNS orqali sertifikat yuklash (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Barcha SSL sertifikatlarni chetlab o'tish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Load balancer shifrlangan trafigini o'zida yechmasdan (shifrlangan holicha) to'g'ridan-to'g'ri backend serverga uzatishi"
    ],
    "answer": 3
  },
  {
    "id": 137,
    "question": "Tarmoq paketi o'lchami MTU dan katta bo'lib qolishi va DF biti sababli paket yo'qolishi natijasida yuzaga keladigan holat nima deb ataladi?",
    "options": [
      "ARP Flood",
      "SYN Starvation (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "DNS Poisoning",
      "Black Hole MTU muammosi"
    ],
    "answer": 3
  },
  {
    "id": 138,
    "question": "Tarmoqda MSS Clamping (iptables TCPMSS) qaysi muammoni hal qilish uchun ishlatiladi?",
    "options": [
      "DNS so'rovlarini tezlashtirish (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Bandwidth tezligini cheklash (faqat mahalliy tarmoq segmentida amal qiladi)",
      "VPN yoki PPPoE sababli MTU kichrayganda TCP SYN paketlaridagi MSS qiymatini majburan kichraytirib, paket bo'linishini oldini olish",
      "Parollarni xavfsiz qilish (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 2
  },
  {
    "id": 139,
    "question": "Wireshark dasturida DNS xatolarini (masalan, domen topilmagan 'NXDOMAIN') qidirish filtri qaysi?",
    "options": [
      "dns.flags.rcode == 3",
      "dns.notfound",
      "dns.nxdomain == 1",
      "dns.error == true (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 0
  },
  {
    "id": 140,
    "question": "Qaysi HTTP holat kodi doimiy yo'naltirishda mijozdan HTTP metodini (masalan POST) o'zgartirmasdan saqlab qolishni talab qiladi?",
    "options": [
      "307 Temporary Redirect (vaqtinchalik bo'lgani uchun)",
      "301 Moved Permanently",
      "302 Found",
      "308 Permanent Redirect"
    ],
    "answer": 3
  }
];
window.tarmoqQuestions = window.DEVOPS_QUESTIONS['tarmoq'];
