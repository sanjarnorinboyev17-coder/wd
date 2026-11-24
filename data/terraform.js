// DevOps Test Platformasi - TERRAFORM bo'limi (140 ta savol)
window.DEVOPS_QUESTIONS = window.DEVOPS_QUESTIONS || {};
window.DEVOPS_QUESTIONS['terraform'] = [
  {
    "id": 1,
    "question": "Terraform'da infratuzilmani tasvirlash uchun qaysi konfiguratsiya tili qo'llaniladi?",
    "options": [
      "Python DSL (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "YAML (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "JSON (standart sifatida)",
      "HCL (HashiCorp Configuration Language)"
    ],
    "answer": 3
  },
  {
    "id": 2,
    "question": "Terraform ishchi katalogini initsializatsiya qilish, kerakli provayderlar va modullarni yuklab olish buyrug'i qaysi?",
    "options": [
      "terraform install",
      "terraform init",
      "terraform setup",
      "terraform start (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 3,
    "question": "Infratuzilmaga qanday o'zgarishlar kiritilishini amalda qo'llamasdan oldin ko'rib chiqish (quruq ijro / dry-run) buyrug'i qaysi?",
    "options": [
      "terraform test",
      "terraform check (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "terraform preview",
      "terraform plan"
    ],
    "answer": 3
  },
  {
    "id": 4,
    "question": "Rejalashtirilgan o'zgarishlarni bulut yoki infratuzilmada haqiqatda yaratish va qo'llash buyrug'i qaysi?",
    "options": [
      "terraform apply",
      "terraform run",
      "terraform execute (yadro parametrlarida alohida yoqilishi shart)",
      "terraform deploy"
    ],
    "answer": 0
  },
  {
    "id": 5,
    "question": "Terraform tomonidan boshqariladigan barcha infratuzilma resurslarini to'liq yo'q qilish (o'chirib tashlash) buyrug'i qaysi?",
    "options": [
      "terraform delete",
      "terraform wipe (faqat mahalliy tarmoq segmentida amal qiladi)",
      "terraform remove --all",
      "terraform destroy"
    ],
    "answer": 3
  },
  {
    "id": 6,
    "question": "Terraform fayllarining formatini standart HCL ko'rinishiga avtomatik keltirish (chiroyli tekislash) buyrug'i qaysi?",
    "options": [
      "terraform fmt",
      "terraform lint (protokol spetsifikatsiyasiga muvofiq emas)",
      "terraform format",
      "terraform style"
    ],
    "answer": 0
  },
  {
    "id": 7,
    "question": "Terraform konfiguratsiya fayllarida sintaktik va mantiqiy xatolar yo'qligini tekshiruvchi buyruq qaysi?",
    "options": [
      "terraform validate",
      "terraform verify",
      "terraform check-syntax (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "terraform test"
    ],
    "answer": 0
  },
  {
    "id": 8,
    "question": "Terraform'da yaratilgan resurslarning joriy holati qaysi faylda saqlanadi?",
    "options": [
      "terraform.config faylida",
      "terraform.lock.hcl faylida",
      ".terraform.log faylida (faqat mahalliy tarmoq segmentida amal qiladi)",
      "terraform.tfstate faylida"
    ],
    "answer": 3
  },
  {
    "id": 9,
    "question": "Jamoaviy ishlashda (multi-user) bir vaqtning o'zida bir nechta dasturchi apply qilmasligi uchun State faylini qulflash (State Locking) AWS'da qaysi xizmat orqali ta'minlanadi?",
    "options": [
      "DynamoDB jadvali (S3 remote backend bilan birga)",
      "AWS RDS Postgres (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "AWS KMS kaliti (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "AWS CloudWatch (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 0
  },
  {
    "id": 10,
    "question": "Mavjud state faylidagi barcha resurslar ro'yxatini terminalda ko'rish buyrug'i qaysi?",
    "options": [
      "terraform show-resources (protokol spetsifikatsiyasiga muvofiq emas)",
      "terraform list --all",
      "terraform state list",
      "terraform resources ls"
    ],
    "answer": 2
  },
  {
    "id": 11,
    "question": "Bitta aniq resursning barcha atributlarini state faylidan ko'rish buyrug'i qaysi?",
    "options": [
      "terraform inspect <resurs_manzili>",
      "terraform describe <resurs_manzili>",
      "terraform state show <resurs_manzili>",
      "terraform get <resurs_manzili> (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 12,
    "question": "Infratuzilmani o'chirmasdan, resursni faqat Terraform boshqaruvidan (state faylidan) chiqarib tashlash buyrug'i qaysi?",
    "options": [
      "terraform untrack <resurs_manzili>",
      "terraform delete <resurs_manzili>",
      "terraform state rm <resurs_manzili>",
      "terraform state delete --keep-cloud (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 2
  },
  {
    "id": 13,
    "question": "Ilgari qo'lda (bulut konsolida) yaratilgan mavjud resursni Terraform boshqaruviga va state fayliga qo'shib olish buyrug'i qaysi?",
    "options": [
      "terraform import <resurs_turi.nomi> <bulut_id>",
      "terraform attach <resurs> <id> (yadro parametrlarida alohida yoqilishi shart)",
      "terraform adopt <resurs> <id> (yadro parametrlarida alohida yoqilishi shart)",
      "terraform pull-resource <id> (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 14,
    "question": "Terraform 1.5+ da resurslarni import qilish uchun qaysi yangi deklarativ blok qo'shilgan?",
    "options": [
      "resource_import { ... } (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "import { to = resurs.nomi; id = \"bulut-id\" }",
      "adopt { resource = resurs.nomi }",
      "include_existing { id = \"...\" }"
    ],
    "answer": 1
  },
  {
    "id": 15,
    "question": "Bulutdagi haqiqiy holatni tekshirib, state faylini yangilash, lekin hech qanday resursni o'zgartirmaslik zamonaviy buyrug'i qaysi?",
    "options": [
      "terraform refresh (eskirgan deb hisoblanadi) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "terraform sync --cloud (yadro parametrlarida alohida yoqilishi shart)",
      "terraform reload-state (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "terraform apply -refresh-only (yoki terraform plan -refresh-only)"
    ],
    "answer": 3
  },
  {
    "id": 16,
    "question": "Terraform'da 'resource' va 'data' bloklari o'rtasidagi asosiy farq nima?",
    "options": [
      "'data' xotirani tejaydi, 'resource' tejaydi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "'resource' faqat AWS da ishlaydi, 'data' GCP da (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "'resource' yangi infratuzilma obyektlarini yaratadi va boshqaradi, 'data' esa mavjud tashqi obyektlar haqida ma'lumot o'qiydi (faqat o'qish)",
      "Ikkalasi aynan bir xil vazifani bajaradi (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 2
  },
  {
    "id": 17,
    "question": "Resurs tasodifan 'terraform destroy' bilan o'chib ketishining oldini olish uchun qaysi lifecycle qoidasi yoqiladi?",
    "options": [
      "protection {\n  no_delete = true\n}",
      "lifecycle {\n  prevent_destroy = true\n}",
      "lifecycle {\n  lock = true\n}",
      "options {\n  safe_mode = true\n} (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 18,
    "question": "Resursni yangilashda eski resursni o'chirishdan oldin yangisini yaratishni ta'minlovchi (Zero-Downtime uchun) lifecycle parametri qaysi?",
    "options": [
      "options {\n  rolling = true\n} (faqat maxsus dasturiy ta'minot talab etiladi)",
      "lifecycle {\n  create_before_destroy = true\n}",
      "lifecycle {\n  new_first = true\n}",
      "lifecycle {\n  zero_downtime = true\n} (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 1
  },
  {
    "id": 19,
    "question": "Tashqaridan (masalan avtomatik teglash yoki boshqa dasturlar tomonidan) qilingan o'zgarishlarni Terraform doimo orqaga qaytarmasligi uchun qaysi lifecycle parametri ishlatiladi?",
    "options": [
      "ignore_drift = [tags] (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "lifecycle {\n  skip_drift = true\n} (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "options {\n  static = true\n} (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "lifecycle {\n  ignore_changes = [tags, ami]\n}"
    ],
    "answer": 3
  },
  {
    "id": 20,
    "question": "Terraform'da bitta resursdan bir nechta bir xil nusxa (masalan 3 ta server) yaratishning oddiy sonli mexanizmi qaysi?",
    "options": [
      "replicas = 3 (faqat mahalliy tarmoq segmentida amal qiladi)",
      "repeat = 3 (yadro parametrlarida alohida yoqilishi shart)",
      "count = 3 (va har birida count.index orqali murojaat qilish)",
      "quantity = 3 (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 2
  },
  {
    "id": 21,
    "question": "Nega ko'p hollarda 'count' o'rniga 'for_each' ishlatish ancha xavfsizroq va tavsiya etiladi?",
    "options": [
      "'count' faqat AWS da ishlaydi, 'for_each' hamma joyda (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "'count' eskirgan va bekor qilingan (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "'count' massiv indeksiga (0, 1, 2) tayanadi; ro'yxat o'rtasidan element o'chirilsa barcha keyingi resurslar qayta yaratiladi; 'for_each' esa xaritadagi noyob kalitlarga tayanadi",
      "'for_each' xotiradan kam joy oladi (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 22,
    "question": "'for_each' ishlatilganda resurs ichida joriy element kaliti va qiymatiga murojaat qilish qanday yoziladi?",
    "options": [
      "each.key va each.value",
      "this.key va this.value (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "item.key va item.val",
      "self.key va self.value"
    ],
    "answer": 0
  },
  {
    "id": 23,
    "question": "Bitta resurs boshqa resurs to'liq yaratilib bo'lgandan keyingina yaratilishi shartligini (aniq bog'liqlikni) ko'rsatish meta-argumenti qaysi?",
    "options": [
      "depends_on = [ aws_iam_role.app_role ]",
      "requires = [ aws_iam_role.app_role ]",
      "after = [ aws_iam_role.app_role ]",
      "wait_for = [ aws_iam_role.app_role ] (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 24,
    "question": "O'zgaruvchining qiymati terminal loglarida va plan natijalarida ochiq ko'rinib qolmasligi uchun qaysi parametr qo'yiladi?",
    "options": [
      "private = true",
      "sensitive = true",
      "hidden = true",
      "secret = true (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 25,
    "question": "Terraform o'zgaruvchilari (variables) uchun qiymatlarni avtomatik yuklaydigan standart fayl nomi qaysi?",
    "options": [
      "terraform.env (yadro parametrlarida alohida yoqilishi shart)",
      "vars.config (faqat maxsus dasturiy ta'minot talab etiladi)",
      "variables.env (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "terraform.tfvars (yoki *.auto.tfvars)"
    ],
    "answer": 3
  },
  {
    "id": 26,
    "question": "Operatsion tizim muhit o'zgaruvchilari (Environment Variables) orqali Terraform o'zgaruvchisiga qiymat uzatish prefiksi qaysi?",
    "options": [
      "VAR_<nomi> (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "TF_VAR_<o'zgaruvchi_nomi> (masalan TF_VAR_region=\"us-east-1\")",
      "TERRAFORM_<nomi> (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "TF_ENV_<nomi> (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 27,
    "question": "Terraform o'zgaruvchilariga berilgan qiymat qoidaga mosligini tekshirish uchun o'zgaruvchi blokida nima yoziladi?",
    "options": [
      "validation {\n  condition = ...\n  error_message = \"...\"\n}",
      "check { valid = ... } (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "rule { test = ... } (faqat maxsus dasturiy ta'minot talab etiladi)",
      "assert { condition = ... } (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 28,
    "question": "Terraform bajarilgandan so'ng ekranga chiqariladigan yoki boshqa modullarga uzatiladigan qiymatlar qaysi blok orqali e'lon qilinadi?",
    "options": [
      "output \"resurs_ip\" {\n  value = ...\n}",
      "print \"resurs_ip\" { ... }",
      "return \"resurs_ip\" { ... }",
      "export \"resurs_ip\" { ... } (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 29,
    "question": "Terraform modullari chaqirilganda ularning manbasi (source) qayerdan olinishi mumkin?",
    "options": [
      "Faqat pullik obuna orqali (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Lokal papka yo'lidan, Git omboridan, Terraform Registry'dan yoki S3/GCS bucket'dan",
      "Faqat mahalliy qattiq diskdan (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Faqat GitHub dan (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 30,
    "question": "Terraform modulining versiyasini qat'iy cheklash qaysi argument orqali yoziladi?",
    "options": [
      "revision = \"2.1.0\" (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "tag = \"v2.1.0\"",
      "version = \"~> 2.1.0\"",
      "release = \">=2.0\""
    ],
    "answer": 2
  },
  {
    "id": 31,
    "question": "Terraform'da bitta konfiguratsiya orqali bir nechta mustaqil muhitlar (masalan dev, stage, prod) holatini alohida ajratib boshqarish mexanizmi qaysi?",
    "options": [
      "Terraform Partitions (yadro parametrlarida alohida yoqilishi shart)",
      "Terraform Branches (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Terraform Environments (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Terraform Workspaces (ishchi hududlar)"
    ],
    "answer": 3
  },
  {
    "id": 32,
    "question": "Yangi workspace yaratish va unga o'tish buyrug'i qaysi?",
    "options": [
      "terraform workspace new dev",
      "terraform env new dev",
      "terraform workspace create dev",
      "terraform init-workspace dev (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 33,
    "question": "Mavjud workspacelar ro'yxatini ko'rish buyrug'i qaysi?",
    "options": [
      "terraform workspace list",
      "terraform list-envs (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "terraform workspace show-all",
      "terraform workspaces"
    ],
    "answer": 0
  },
  {
    "id": 34,
    "question": "Joriy tanlangan workspace nomini kod ichida ishlatish uchun qaysi maxsus o'zgaruvchi mavjud?",
    "options": [
      "workspace.current (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "terraform.workspace",
      "var.workspace_name",
      "env.workspace"
    ],
    "answer": 1
  },
  {
    "id": 35,
    "question": "HCL da matnli andozalar faylini o'qib, uning ichidagi o'zgaruvchilarni almashtirib qaytaruvchi o'rnatilgan funksiya qaysi?",
    "options": [
      "file_template(yo'l) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "parse_template(yo'l) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "templatefile(yo'l, { o'zgaruvchilar })",
      "render(yo'l) (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 2
  },
  {
    "id": 36,
    "question": "HCL da bir nechta xaritalarni (map) bitta umumiy xaritaga birlashtirish funksiyasi qaysi?",
    "options": [
      "combine(map1, map2) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "merge(map1, map2)",
      "join(map1, map2)",
      "concat(map1, map2)"
    ],
    "answer": 1
  },
  {
    "id": 37,
    "question": "HCL da ichma-ich joylashgan massivlarni (nested lists) yassi bitta darajali ro'yxatga aylantirish funksiyasi qaysi?",
    "options": [
      "unwrap(nested_list) (protokol spetsifikatsiyasiga muvofiq emas)",
      "flat(nested_list)",
      "expand(nested_list)",
      "flatten(nested_list)"
    ],
    "answer": 3
  },
  {
    "id": 38,
    "question": "HCL da xatolik berishi mumkin bo'lgan ifodani xavfsiz baholash va agar xato bo'lsa zaxira qiymat qaytarish funksiyasi qaysi?",
    "options": [
      "try(xavfli_ifoda, zaxira_qiymat)",
      "can(xavfli_ifoda)",
      "fallback(xavfli_ifoda) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "catch(xavfli_ifoda)"
    ],
    "answer": 0
  },
  {
    "id": 39,
    "question": "Ifoda xato bermasdan hisoblanishi mumkinligini tekshirib True/False qaytaruvchi funksiya qaysi?",
    "options": [
      "is_valid(ifoda) (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "check(ifoda)",
      "can(ifoda)",
      "try(ifoda)"
    ],
    "answer": 2
  },
  {
    "id": 40,
    "question": "Resurs ichida takrorlanuvchi ichki bloklarni (nested blocks) dinamik generatsiya qilish mexanizmi qaysi?",
    "options": [
      "dynamic \"blok_nomi\" {\n  for_each = ...\n  content { ... }\n}",
      "for_block \"blok_nomi\" { ... } (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "nested_each \"blok_nomi\" { ... } (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "repeat_block \"blok_nomi\" { ... } (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 41,
    "question": "Resurs yaratilgandan so'ng uning ichida yoki lokal kompyuterda skript bajarish mexanizmi nima deb ataladi?",
    "options": [
      "Provisioners (local-exec va remote-exec)",
      "PostScripts (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Hooks (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Runners (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 42,
    "question": "Nega HashiCorp 'provisioners' (local-exec, remote-exec) larni faqat oxirgi chora (last resort) sifatida ishlatishni tavsiya qiladi?",
    "options": [
      "Ular internet tezligini tushirib yuboradi (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Ular faqat Windows da ishlagani uchun (protokol spetsifikatsiyasiga muvofiq emas)",
      "Ular deklarativ modelni buzadi, idempotentsiyani kafolatlamaydi va nosozliklarni bartaraf qilishni murakkablashtiradi",
      "Ular har doim pullik bo'lgani uchun (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 43,
    "question": "Buzilgan yoki to'liq ishlamay qolgan resursni keyingi apply paytida majburan qayta yaratish (recreate qilish) zamonaviy buyrug'i qaysi?",
    "options": [
      "terraform recreate aws_instance.my_server",
      "terraform rebuild aws_instance.my_server",
      "terraform apply -replace=\"aws_instance.my_server\"",
      "terraform taint (eskirgan deb topilgan) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 44,
    "question": "Terraform provayderlarining aniq versiyalari va ularning kriptografik heshlarini qulflab saqlovchi fayl qaysi?",
    "options": [
      "providers.lock.json",
      ".terraform.lock.hcl fayli",
      ".terraform/lock (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "terraform.lock"
    ],
    "answer": 1
  },
  {
    "id": 45,
    "question": "Terraform kodlaridagi xavfsizlik zaifliklarini (masalan 0.0.0.0/0 ga ochiq SSH, shifrlanmagan S3) statik tekshiruvchi vositalar qaysilar?",
    "options": [
      "Terraform Validator",
      "tfsec va Checkov (yoki Trivy)",
      "Prometheus (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Ansible Lint (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 46,
    "question": "Terraform kodlarida eng yaxshi amaliyotlar (best practices) va xatoliklarni tekshiruvchi linter qaysi?",
    "options": [
      "TFLint",
      "Flake8",
      "HCLint",
      "ESLint (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 47,
    "question": "HashiCorp 2023-yilda Terraform litsenziyasini MPL v2 dan BSL (Business Source License) ga o'zgartirgandan so'ng, uning ochiq kodli davomchisi sifatida yaratilgan fork qaysi?",
    "options": [
      "LibreIaC (faqat maxsus dasturiy ta'minot talab etiladi)",
      "OpenTofu (Linux Foundation homiyligida)",
      "FreeTerraform (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "OpenCloudIaC (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 48,
    "question": "Terragrunt vositasi nima uchun ishlatiladi?",
    "options": [
      "Terraform konfiguratsiyalarini DRY qilish, masofaviy backend va parametrlarni bir nechta muhitlar (dev, stage, prod) bo'ylab oson boshqarish uchun o'ram (thin wrapper)",
      "Terraform o'rniga yangi til yaratish uchun (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Tarmoqni monitoring qilish uchun (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Konteynerlarni yurgizish uchun (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 49,
    "question": "Terraform 1.6+ da kiritilgan, infratuzilma kodlarini sinovdan o'tkazish uchun yangi o'rnatilgan sinov freymvorki qaysi?",
    "options": [
      "terraform verify-iac (yadro parametrlarida alohida yoqilishi shart)",
      "terraform test (.tftest.hcl fayllari orqali)",
      "terraform check-all (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "terraform unit-test (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 50,
    "question": "HCL da shartli ifoda (Ternary operator) qanday yoziladi?",
    "options": [
      "shart ? togri_qiymat : notogri_qiymat",
      "shart == true ? x (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "if shart then x else y",
      "switch(shart) { case true: x } (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 0
  },
  {
    "id": 51,
    "question": "Bitta Terraform konfiguratsiyasida bir xil provayderning bir nechta nusxasidan (masalan, AWS ning ikki xil regioni: us-east-1 va eu-west-1) foydalanish mexanizmi qaysi?",
    "options": [
      "Provider Alias (alias = \"west\") va resursda provider = aws.west deb ko'rsatish",
      "Provider Clone (yadro parametrlarida alohida yoqilishi shart)",
      "Dual-Region block (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Multi-Provider block (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 52,
    "question": "Resurs nomini o'zgartirganda (refactoring) Terraform uni o'chirib qayta yaratmasdan, state faylidagi manzilini xavfsiz ko'chirish buyrug'i qaysi?",
    "options": [
      "terraform state rename <eski> <yangi> (faqat mahalliy tarmoq segmentida amal qiladi)",
      "terraform refactor <eski> <yangi> (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "terraform state mv <eski_resurs_nomi> <yangi_resurs_nomi>",
      "terraform rename <eski> <yangi> (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 2
  },
  {
    "id": 53,
    "question": "Terraform 1.1+ da kiritilgan, refactoring paytida resurs nomlari o'zgarganini kod darajasida deklarativ ko'rsatuvchi maxsus blok qaysi?",
    "options": [
      "migrate_resource { ... } (faqat mahalliy tarmoq segmentida amal qiladi)",
      "relocate { from = ... } (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "moved {\n  from = eski_resurs\n  to = yangi_resurs\n}",
      "rename { old = ... } (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 54,
    "question": "Resurs yaratilishidan oldin yoki keyin shartlar to'g'riligini kafolatlovchi deklarativ tekshiruvlar (Terraform 1.2+) qaysilar?",
    "options": [
      "validate_entry va validate_exit (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "precondition va postcondition bloklari (lifecycle ichida)",
      "check_in va check_out (protokol spetsifikatsiyasiga muvofiq emas)",
      "assert_before va assert_after (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 55,
    "question": "Infratuzilmaning uzluksiz sog'lomligini kuzatish uchun Terraform 1.5+ da kiritilgan, lekin apply natijasiga xalaqit bermaydigan yangi blok qaysi?",
    "options": [
      "probe { ... } (faqat maxsus dasturiy ta'minot talab etiladi)",
      "monitor { ... } (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "health { ... } (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "check \"sog'lomlik_tekshiruvi\" {\n  assert { condition = ... }\n}"
    ],
    "answer": 3
  },
  {
    "id": 56,
    "question": "Terraform 1.2+ da ma'lum bir tashqi resurs o'zgarganda (masalan yangi sertifikat chiqarilganda) boshqa resursni ham qayta yaratishga majburlash qaysi lifecycle parametri orqali qilinadi?",
    "options": [
      "trigger_destroy = [ ... ] (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "recreate_on_change = [ ... ] (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "cascade_replace = [ ... ] (yadro parametrlarida alohida yoqilishi shart)",
      "replace_triggered_by = [ aws_acm_certificate.cert.arn ]"
    ],
    "answer": 3
  },
  {
    "id": 57,
    "question": "Tarmoq CIDR bloklarini (masalan 10.0.0.0/16) kichik subnetlarga (/24) matematik hisoblab bo'lib beruvchi HCL funksiyasi qaysi?",
    "options": [
      "split_cidr(prefiks, 24) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "cidrsubnet(prefiks, yangi_bitlar, tarmoq_raqami)",
      "subnet_calc(prefiks, maska) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "calc_network(prefiks) (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 58,
    "question": "Subnet ichidagi aniq bir tartib raqamidagi IP manzilni olish funksiyasi qaysi?",
    "options": [
      "get_ip(prefiks, xost) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "host_ip(prefiks, xost)",
      "cidrhost(prefiks, xost_raqami)",
      "cidr_ip(prefiks, xost)"
    ],
    "answer": 2
  },
  {
    "id": 59,
    "question": "Ro'yxat ichidan birinchi bo'sh bo'lmagan (null bo'lmagan) qiymatni qaytaruvchi HCL funksiyasi qaysi?",
    "options": [
      "find_valid(qiymat1, qiymat2)",
      "first_not_null(qiymat1, qiymat2)",
      "choose_first(qiymat1, qiymat2) (protokol spetsifikatsiyasiga muvofiq emas)",
      "coalesce(qiymat1, qiymat2, ...)"
    ],
    "answer": 3
  },
  {
    "id": 60,
    "question": "Ro'yxat ichidan barcha bo'sh (null yoki bo'sh matn) elementlarni olib tashlovchi funksiya qaysi?",
    "options": [
      "filter_empty(ro'yxat) (yadro parametrlarida alohida yoqilishi shart)",
      "compact(ro'yxat)",
      "strip_nulls(ro'yxat)",
      "clean(ro'yxat)"
    ],
    "answer": 1
  },
  {
    "id": 61,
    "question": "Ro'yxatdan barcha takrorlanuvchi elementlarni olib tashlab noyob to'plam qaytaruvchi funksiya qaysi?",
    "options": [
      "unique(ro'yxat) (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "distinct(ro'yxat)",
      "to_unique(ro'yxat)",
      "dedup(ro'yxat)"
    ],
    "answer": 1
  },
  {
    "id": 62,
    "question": "Faylning binar tarkibini Base64 formatida o'qib beruvchi funksiya qaysi (masalan EC2 user_data uchun)?",
    "options": [
      "encode_file_b64(yo'l)",
      "filebase64(yo'l)",
      "read_b64(yo'l) (protokol spetsifikatsiyasiga muvofiq emas)",
      "base64(file(yo'l))"
    ],
    "answer": 1
  },
  {
    "id": 63,
    "question": "HCL obyektini JSON formatidagi matnga aylantiruvchi funksiya qaysi (masalan IAM Policy lar uchun)?",
    "options": [
      "json_format(obyekt) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "encode_json(obyekt)",
      "jsonencode(obyekt)",
      "to_json(obyekt)"
    ],
    "answer": 2
  },
  {
    "id": 64,
    "question": "JSON matnini HCL ob'ektiga aylantiruvchi teskari funksiya qaysi?",
    "options": [
      "parse_json(json_matn)",
      "jsondecode(json_matn)",
      "decode_json(json_matn)",
      "from_json(json_matn) (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 65,
    "question": "Xarita (map) ichidan kalit bo'yicha qiymatni qidirish va topilmasa standart qiymat qaytarish funksiyasi qaysi?",
    "options": [
      "find(xarita, kalit) (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "search_map(xarita, kalit) (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "get(xarita, kalit, standart)",
      "lookup(xarita, kalit, standart_qiymat)"
    ],
    "answer": 3
  },
  {
    "id": 66,
    "question": "Ro'yxatdan indeks bo'yicha elementni xavfsiz (aylanma tarzda) olish funksiyasi qaysi?",
    "options": [
      "element(ro'yxat, indeks)",
      "item(ro'yxat, indeks)",
      "index_of(ro'yxat, indeks) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "get_at(ro'yxat, indeks)"
    ],
    "answer": 0
  },
  {
    "id": 67,
    "question": "Terraform'da batafsil disk raskadrovka loglarini (debug logs) faollashtirish uchun qaysi muhit o'zgaruvchisi sozlanadi?",
    "options": [
      "export TF_VERBOSE=1",
      "export TF_LOG=DEBUG",
      "export TF_LOGGING=on",
      "export TERRAFORM_DEBUG=true (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 68,
    "question": "Terraform loglarini terminalga emas, maxsus faylga yozish muhit o'zgaruvchisi qaysi?",
    "options": [
      "export TF_LOG_PATH=\"terraform-debug.log\"",
      "export LOG_OUTPUT=\"terraform.log\"",
      "export TF_DEBUG_FILE=\"...\" (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "export TF_LOG_FILE=\"terraform.log\""
    ],
    "answer": 0
  },
  {
    "id": 69,
    "question": "Resurslar o'rtasidagi bog'liqliklar grafigini vizual DOT formatida generatsiya qilish buyrug'i qaysi?",
    "options": [
      "terraform diagram",
      "terraform visualize (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "terraform tree",
      "terraform graph"
    ],
    "answer": 3
  },
  {
    "id": 70,
    "question": "Terraform'da ma'lum bir fayl yoki reestr xavfsizligida Policy as Code (siyosat kodi) tekshiruvini amalga oshiruvchi HashiCorp vositasi qaysi?",
    "options": [
      "Falco",
      "Sentinel",
      "OPA Gatekeeper (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Kyverno"
    ],
    "answer": 1
  },
  {
    "id": 71,
    "question": "Cloud-native dunyoda Terraform kodlari uchun siyosatlar yozishda eng ommabop ochiq kodli mexanizm qaysi?",
    "options": [
      "Python Rule Engine (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "JSONSchema (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "OPA (Open Policy Agent) va Rego tili",
      "Bash Assertions (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 72,
    "question": "Bitta apply jarayonida faqat ma'lum bir aniq resursni va unga bog'liq narsalarni maqsadli qo'llash bayrog'i qaysi?",
    "options": [
      "terraform apply -r \"aws_s3_bucket\"",
      "terraform apply --resource=\"aws_s3_bucket\" (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "terraform apply -target=\"aws_s3_bucket.my_bucket\"",
      "terraform apply --only=\"aws_s3_bucket\""
    ],
    "answer": 2
  },
  {
    "id": 73,
    "question": "Nega CI/CD quvurlarida '-target' bayrog'idan doimiy foydalanish qat'iyan tavsiya etilmaydi?",
    "options": [
      "U barcha parollarni o'chiradi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "U faqat bitta kompyuterda ishlaydi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "U AWS xarajatlarini oshiradi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "U state fayli va butun infratuzilma yaxlitligini buzadi va resurslar o'rtasidagi to'g'ri bog'liqliklarni uzib qo'yishi mumkin"
    ],
    "answer": 3
  },
  {
    "id": 74,
    "question": "State faylida qulflash (lock) boshqa jarayon tomonidan ushlab qolingan bo'lsa, kutish vaqtini belgilash bayrog'i qaysi?",
    "options": [
      "--wait-lock=300",
      "--lock-wait=5m",
      "-timeout-lock=5 (faqat mahalliy tarmoq segmentida amal qiladi)",
      "-lock-timeout=5m"
    ],
    "answer": 3
  },
  {
    "id": 75,
    "question": "Favqulodda vaziyatda (masalan tarmoq uzilib qulflanib qolgan state'ni) majburiy qulfdan chiqarish buyrug'i qaysi?",
    "options": [
      "terraform break-lock <LOCK_ID> (protokol spetsifikatsiyasiga muvofiq emas)",
      "terraform unlock --force <LOCK_ID>",
      "terraform release-lock <LOCK_ID>",
      "terraform force-unlock <LOCK_ID>"
    ],
    "answer": 3
  },
  {
    "id": 76,
    "question": "Terraform'da 'terraform.tfstate' faylini Git omboriga commit qilish nega o'ta xavfli (bad practice)?",
    "options": [
      "Git fayl hajmini ko'tara olmaydi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "State fayli barcha yaratilgan resurslarning maxfiy kalitlari, ma'lumotlar bazasi parollari va tokenlarini shifrsiz ochiq matn (plain-text) ko'rinishida saqlaydi",
      "Git commitlar sonini cheklaydi (yadro parametrlarida alohida yoqilishi shart)",
      "Terraform faylni o'qiy olmay qoladi (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 1
  },
  {
    "id": 77,
    "question": "Masofaviy S3 backend sozlamasida xavfsizlik uchun qaysi parametr state faylini diskda shifrlab saqlashni yoqadi?",
    "options": [
      "encrypt = true",
      "kms_protect = true",
      "cipher = on (faqat maxsus dasturiy ta'minot talab etiladi)",
      "secure_storage = true"
    ],
    "answer": 0
  },
  {
    "id": 78,
    "question": "Terraform provayderlari blokida kerakli versiya va manbani belgilash qaysi bo'limda yoziladi?",
    "options": [
      "terraform {\n  required_providers {\n    aws = {\n      source  = \"hashicorp/aws\"\n      version = \"~> 5.0\"\n    }\n  }\n}",
      "dependencies { ... } (faqat mahalliy tarmoq segmentida amal qiladi)",
      "modules_config { ... } (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "providers_list { ... } (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 0
  },
  {
    "id": 79,
    "question": "Terraform'da minimal talab qilinadigan Terraform CLI versiyasini cheklash qanday yoziladi?",
    "options": [
      "min_version = \"1.5.0\" (protokol spetsifikatsiyasiga muvofiq emas)",
      "assert_version \"1.5.0\" (faqat mahalliy tarmoq segmentida amal qiladi)",
      "terraform {\n  required_version = \">= 1.5.0\"\n}",
      "cli_version = \">= 1.5.0\" (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 2
  },
  {
    "id": 80,
    "question": "HCL da for sikli orqali ro'yxatdan yangi ro'yxat (List Comprehension) hosil qilish sintaksisi qaysi?",
    "options": [
      "[for s in var.serverlar : upper(s)]",
      "{for s in var.serverlar : s}",
      "map(var.serverlar, upper) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "(for s in var.serverlar : s.upper())"
    ],
    "answer": 0
  },
  {
    "id": 81,
    "question": "HCL da for sikli orqali yangi xarita (Map Comprehension) hosil qilish sintaksisi qaysi?",
    "options": [
      "[for s in var.serverlar : s.id = s.ip]",
      "{for s in var.serverlar : s.id => s.ip}",
      "map(s.id, s.ip for s in serverlar) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "<for s in serverlar : s.id, s.ip>"
    ],
    "answer": 1
  },
  {
    "id": 82,
    "question": "For ifodasi ichida ma'lum elementlarni filtrlash qaysi shart kalit so'zi orqali qo'shiladi?",
    "options": [
      "[for s in var.serverlar where s.active == true] (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "[for s in var.serverlar : s if s.active == true]",
      "[for s in var.serverlar : s ? s.active]",
      "[for s in var.serverlar filter s.active]"
    ],
    "answer": 1
  },
  {
    "id": 83,
    "question": "HCL da 'splat' operatori (*) nimani anglatadi?",
    "options": [
      "Ko'paytirish amalini bajarish (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Barcha resurslarni o'chirish (protokol spetsifikatsiyasiga muvofiq emas)",
      "Hesh hisoblash (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Resurslar ro'yxatidagi barcha elementlarning ma'lum bir atributini tezkor ro'yxat qilib yig'ish (masalan: aws_instance.web[*].id)"
    ],
    "answer": 3
  },
  {
    "id": 84,
    "question": "Splat operatori faqat qanday resurslar bilan ishlaydi?",
    "options": [
      "Faqat AWS resurslari bilan (yadro parametrlarida alohida yoqilishi shart)",
      "Faqat raqamlar bilan (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "'count' orqali yoki ro'yxat ko'rinishida yaratilgan resurslar bilan ('for_each' xaritalari bilan to'g'ridan-to'g'ri ishlamaydi)",
      "Faqat bitta resurs bilan (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 2
  },
  {
    "id": 85,
    "question": "Terraform'da 'nullable = false' (Terraform 1.1+) argumenti o'zgaruvchida nimani kafolatlaydi?",
    "options": [
      "O'zgaruvchi faqat 0 ga teng bo'lishini (protokol spetsifikatsiyasiga muvofiq emas)",
      "O'zgaruvchi matn bo'lishini (faqat mahalliy tarmoq segmentida amal qiladi)",
      "O'zgaruvchi xotirada saqlanmasligini (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "O'zgaruvchiga hech qachon 'null' qiymati berilishi mumkin emasligini va agar berilsa xatolik chiqarishni"
    ],
    "answer": 3
  },
  {
    "id": 86,
    "question": "Infratuzilma o'zgarishlarini GitHub Actions yoki GitLab CI da Pull Request ostiga avtomatik sharh (comment) sifatida chiroyli joylovchi vosita qaysi?",
    "options": [
      "Infracost (narxlar uchun) va Atlantis (yoki Terraform Cloud PR bot)",
      "Docker Scout (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Nginx Bot (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Prometheus (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 0
  },
  {
    "id": 87,
    "question": "Infracost vositasi nima vazifani bajaradi?",
    "options": [
      "Terraform plan faylini tahlil qilib, kiritilayotgan o'zgarishlar oylik bulut to'lovlariga qancha qo'shilishi yoki tejalishini (dollar hisobida) ko'rsatish",
      "Konteynerlarni yangilash (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Server xavfsizligini tekshirish (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Kodni formatlash (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 88,
    "question": "Atlantis vositasi nima?",
    "options": [
      "Bulutli ma'lumotlar bazasi (protokol spetsifikatsiyasiga muvofiq emas)",
      "DNS serveri (yadro parametrlarida alohida yoqilishi shart)",
      "Git omboridagi Pull Request sharhlari orqali (masalan 'atlantis plan', 'atlantis apply') Terraform ishlarini avtomatlashtiruvchi ochiq kodli GitOps serveri",
      "Grafik chizuvchi dastur (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 2
  },
  {
    "id": 89,
    "question": "Terraform'da 'terraform console' buyrug'i nima beradi?",
    "options": [
      "HCL ifodalari, funksiyalar va resurs qiymatlarini interaktiv buyruqlar satrida sinab ko'rish muhiti",
      "SSH konsolini ochish (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Bulut konsoliga kirish (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Server ekranini ko'rish (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 90,
    "question": "Terraform'da 'local' qiymatlar bloki (locals { ... }) nima uchun ishlatiladi?",
    "options": [
      "Xavfsizlik parollarini saqlash (protokol spetsifikatsiyasiga muvofiq emas)",
      "Faqat lokal fayllarni ochish (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Konfiguratsiya ichida qayta-qayta takrorlanadigan murakkab ifodalar yoki doimiy hisoblashlarni bitta qisqa nomga biriktirib qayta ishlatish (DRY)",
      "Foydalanuvchidan klaviatura orqali qiymat olish (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 91,
    "question": "Terraform 'variable' va 'local' o'rtasidagi asosiy farq nima?",
    "options": [
      "Hech qanday farqi yo'q (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Variable faqat son bo'ladi, local matn (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Local har doim o'zgaradi, variable o'zgarmaydi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Variable foydalanuvchi yoki tashqi muhit tomonidan kiritiladigan kirish parametrlaridir, local esa modul ichida ichki hisoblanadigan oraliq o'zgarmaslardir"
    ],
    "answer": 3
  },
  {
    "id": 92,
    "question": "HCL da ikkita massivni bitta massivga birlashtirish funksiyasi qaysi?",
    "options": [
      "merge(list1, list2)",
      "append(list1, list2)",
      "concat(list1, list2)",
      "combine(list1, list2) (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 2
  },
  {
    "id": 93,
    "question": "HCL da ro'yxat uzunligini (elementlar sonini) hisoblovchi funksiya qaysi?",
    "options": [
      "len(ro'yxat)",
      "length(ro'yxat)",
      "size(ro'yxat) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "count(ro'yxat)"
    ],
    "answer": 1
  },
  {
    "id": 94,
    "question": "HCL da matn ichidagi so'zni boshqasiga almashtirish funksiyasi qaysi?",
    "options": [
      "swap(matn, eski, yangi)",
      "str_replace(matn, eski, yangi)",
      "replace(matn, eski, yangi)",
      "substitute(matn, eski, yangi) (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 2
  },
  {
    "id": 95,
    "question": "HCL da matnni kichik harflarga o'tkazish funksiyasi qaysi?",
    "options": [
      "downcase(matn)",
      "case_lower(matn) (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "lower(matn)",
      "to_lower(matn)"
    ],
    "answer": 2
  },
  {
    "id": 96,
    "question": "HCL da matnni katta harflarga o'tkazish funksiyasi qaysi?",
    "options": [
      "upper(matn)",
      "to_upper(matn)",
      "upcase(matn) (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "case_upper(matn)"
    ],
    "answer": 0
  },
  {
    "id": 97,
    "question": "HCL da matnni qismlarga (massivga) ajratish funksiyasi qaysi?",
    "options": [
      "split(ajratuvchi, matn)",
      "explode(ajratuvchi, matn) (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "str_split(matn)",
      "tokenize(matn)"
    ],
    "answer": 0
  },
  {
    "id": 98,
    "question": "HCL da massiv elementlarini ma'lum bir belgi bilan yagona matnga ulash funksiyasi qaysi?",
    "options": [
      "join(ajratuvchi, ro'yxat)",
      "implode(ajratuvchi, ro'yxat)",
      "to_string(ro'yxat) (faqat mahalliy tarmoq segmentida amal qiladi)",
      "concat_str(ro'yxat)"
    ],
    "answer": 0
  },
  {
    "id": 99,
    "question": "HCL da MD5 heshini hisoblash funksiyasi qaysi?",
    "options": [
      "calc_md5(matn)",
      "crypto_md5(matn)",
      "hash_md5(matn) (protokol spetsifikatsiyasiga muvofiq emas)",
      "md5(matn)"
    ],
    "answer": 3
  },
  {
    "id": 100,
    "question": "HCL da SHA-256 heshini hisoblash funksiyasi qaysi?",
    "options": [
      "calc_sha256(matn) (yadro parametrlarida alohida yoqilishi shart)",
      "digest_sha256(matn)",
      "hash_sha256(matn)",
      "sha256(matn)"
    ],
    "answer": 3
  },
  {
    "id": 101,
    "question": "Fayl mavjudligini tekshirish uchun qaysi funksiya va 'fileexists()' ishlatiladi?",
    "options": [
      "check_file(yo'l)",
      "has_file(yo'l) (yadro parametrlarida alohida yoqilishi shart)",
      "fileexists(yo'l)",
      "is_file(yo'l)"
    ],
    "answer": 2
  },
  {
    "id": 102,
    "question": "Terraform'da bitta resursning boshqa hududdagi providerga ulanishi qanday belgilanadi?",
    "options": [
      "use_provider = aws.region_nomi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "provider = aws.region_nomi",
      "region = aws.region_nomi",
      "connect_to = aws.region_nomi"
    ],
    "answer": 1
  },
  {
    "id": 103,
    "question": "Terraform'da butun state faylini terminalga JSON ko'rinishida chiqarish buyrug'i qaysi?",
    "options": [
      "terraform export-state (faqat mahalliy tarmoq segmentida amal qiladi)",
      "terraform show -json",
      "terraform state get-json",
      "terraform dump-state"
    ],
    "answer": 1
  },
  {
    "id": 104,
    "question": "Terraform plan faylini binary formatdan JSON formatiga o'tkazish buyrug'i (CI tahlili uchun) qaysi?",
    "options": [
      "terraform export-plan tfplan (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "terraform parse-plan tfplan (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "terraform convert tfplan.binary (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "terraform show -json tfplan.binary > tfplan.json"
    ],
    "answer": 3
  },
  {
    "id": 105,
    "question": "Terraform plan yaratganda uni keyin aynan o'sha holatda apply qilish uchun faylga saqlab olish buyrug'i qaysi?",
    "options": [
      "terraform plan --save=tfplan",
      "terraform plan > tfplan (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "terraform plan -out=tfplan",
      "terraform plan -export=tfplan"
    ],
    "answer": 2
  },
  {
    "id": 106,
    "question": "Saqlangan plan faylini tasdiqlash so'rovisiz darhol qo'llash buyrug'i qaysi?",
    "options": [
      "terraform apply -f tfplan",
      "terraform apply tfplan",
      "terraform apply --file=tfplan (faqat maxsus dasturiy ta'minot talab etiladi)",
      "terraform execute tfplan"
    ],
    "answer": 1
  },
  {
    "id": 107,
    "question": "Interaktiv tasdiqlash so'rovini (yes/no) chetlab o'tib to'g'ridan-to'g'ri apply qilish bayrog'i (faqat CI/CD uchun) qaysi?",
    "options": [
      "terraform apply --yes",
      "terraform apply -auto-approve",
      "terraform apply -y",
      "terraform apply --force (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 108,
    "question": "Infratuzilmani destroy qilayotganda ham tasdiqlash so'rovini avtomatik qabul qilish bayrog'i qaysi?",
    "options": [
      "terraform destroy -f",
      "terraform destroy -y (faqat mahalliy tarmoq segmentida amal qiladi)",
      "terraform destroy -auto-approve",
      "terraform destroy --force"
    ],
    "answer": 2
  },
  {
    "id": 109,
    "question": "Terraform'da 'data.terraform_remote_state' maqsadi nima?",
    "options": [
      "Barcha loyihalarni bitta faylga birlashtirish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "State faylini zaxiralash (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Boshqa mutlaqo mustaqil Terraform loyihasining remote state faylidagi 'output' qiymatlarini o'qib foydalanish",
      "Provayderlarni sinxronlash (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 2
  },
  {
    "id": 110,
    "question": "Terraform'da 'terraform output' buyrug'i orqali faqat bitta aniq o'zgaruvchining xom (raw) qiymatini olish qanday yoziladi?",
    "options": [
      "terraform get-output o'zgaruvchi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "terraform output --text o'zgaruvchi",
      "terraform output -raw o'zgaruvchi_nomi",
      "terraform output -s o'zgaruvchi"
    ],
    "answer": 2
  },
  {
    "id": 111,
    "question": "HCL da YAML matnini obyektga aylantiruvchi funksiya qaysi?",
    "options": [
      "yamldecode(yaml_matn)",
      "read_yaml(yaml_matn)",
      "from_yaml(yaml_matn)",
      "parse_yaml(yaml_matn) (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 112,
    "question": "HCL da obyektni YAML matniga aylantiruvchi funksiya qaysi?",
    "options": [
      "to_yaml(obyekt) (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "yamlencode(obyekt)",
      "dump_yaml(obyekt)",
      "format_yaml(obyekt)"
    ],
    "answer": 1
  },
  {
    "id": 113,
    "question": "Ro'yxat ichidan eng katta sonni topuvchi HCL funksiyasi qaysi?",
    "options": [
      "maximum(sonlar)",
      "highest(sonlar)",
      "max(son1, son2, ...)",
      "greatest(sonlar) (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 114,
    "question": "Ro'yxat ichidan eng kichik sonni topuvchi HCL funksiyasi qaysi?",
    "options": [
      "least(sonlar)",
      "lowest(sonlar)",
      "minimum(sonlar) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "min(son1, son2, ...)"
    ],
    "answer": 3
  },
  {
    "id": 115,
    "question": "HCL da ro'yxatni berilgan o'lchamdagi kichik bo'laklarga (chunks) ajratuvchi funksiya qaysi?",
    "options": [
      "slice_list(ro'yxat, hajm)",
      "partition(ro'yxat, hajm)",
      "split_list(ro'yxat, hajm) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "chunklist(ro'yxat, bo'lak_hajmi)"
    ],
    "answer": 3
  },
  {
    "id": 116,
    "question": "HCL da ro'yxatning ma'lum bir qismini kesib olish funksiyasi qaysi?",
    "options": [
      "slice(ro'yxat, boshlangich_indeks, oxirgi_indeks)",
      "cut_list(ro'yxat, start, end) (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "part(ro'yxat, start, end) (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "sublist(ro'yxat, start, end) (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 117,
    "question": "HCL xaritasining (map) faqat barcha kalitlarini ro'yxat qilib olish funksiyasi qaysi?",
    "options": [
      "get_keys(xarita)",
      "map_keys(xarita) (yadro parametrlarida alohida yoqilishi shart)",
      "list_keys(xarita)",
      "keys(xarita)"
    ],
    "answer": 3
  },
  {
    "id": 118,
    "question": "HCL xaritasining faqat barcha qiymatlarini ro'yxat qilib olish funksiyasi qaysi?",
    "options": [
      "get_values(xarita) (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "map_values(xarita)",
      "values(xarita)",
      "list_values(xarita)"
    ],
    "answer": 2
  },
  {
    "id": 119,
    "question": "HCL da to'plamni (set) ro'yxatga (list) o'tkazish funksiyasi qaysi?",
    "options": [
      "cast_list(toplam)",
      "tolist(toplam)",
      "to_array(toplam)",
      "as_list(toplam) (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 1
  },
  {
    "id": 120,
    "question": "HCL da ro'yxatni takrorlanmas to'plamga (set) o'tkazish funksiyasi qaysi?",
    "options": [
      "toset(ro'yxat)",
      "to_set(ro'yxat)",
      "unique_set(ro'yxat)",
      "as_set(ro'yxat) (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 0
  },
  {
    "id": 121,
    "question": "Terraform provayderlari keshini lokal saqlab internetdan har safar qayta yuklamaslik uchun qaysi sozlama beriladi?",
    "options": [
      "plugin_cache_dir = \"$HOME/.terraform.d/plugin-cache\"",
      "download_dir = \"...\" (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "enable_cache = true (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "cache_providers = on (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 122,
    "question": "Terraform Cloud'da 'VCS-driven workflow' nimani anglatadi?",
    "options": [
      "Parollarni tekshirish (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Faqat kodni zaxiralash (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Faqat linter tekshiruvi (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Git omboriga PR ochilganda avtomatik plan bajarilishi, merge qilinganda esa avtomatik apply qilinishi"
    ],
    "answer": 3
  },
  {
    "id": 123,
    "question": "Terraform Cloud'da 'Speculative Plan' nima?",
    "options": [
      "Fayllarni shifrlash (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Pull Request ochilganda infratuzilma holatini o'zgartirmasdan faqat rejalashtirilgan o'zgarishlarni va xatoliklarni tekshiruvchi test plani",
      "Faqat narxni hisoblash (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Konteynerlarni to'xtatish (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 124,
    "question": "Terraform'da 'terraform login' buyrug'i nima uchun ishlatiladi?",
    "options": [
      "Terraform Cloud yoki xususiy Terraform Registry bilan autentifikatsiya qilish uchun API tokenni saqlash",
      "Serverga SSH orqali kirish (yadro parametrlarida alohida yoqilishi shart)",
      "Root parolini kiritish (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "AWS hisobiga kirish (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 0
  },
  {
    "id": 125,
    "question": "Terraform'da ma'lumotlar bazasi yoki server yaratilganda uning parolini avtomatik xavfsiz generatsiya qilish provayderi qaysi?",
    "options": [
      "password_gen provayderi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "hashicorp/security (faqat mahalliy tarmoq segmentida amal qiladi)",
      "random provayderi (random_password, random_string)",
      "crypto provayderi (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 126,
    "question": "random_password resursida parol xavfsizligi uchun maxsus belgilar bo'lmasligini ta'minlash argumenti qaysi?",
    "options": [
      "no_special = true (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "chars_only = true",
      "special = false",
      "symbols = false"
    ],
    "answer": 2
  },
  {
    "id": 127,
    "question": "TLS sertifikatlari va xususiy kalitlarni to'g'ridan-to'g'ri Terraform orqali yaratish provayderi qaysi?",
    "options": [
      "acme_core (protokol spetsifikatsiyasiga muvofiq emas)",
      "ssl provayderi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "crypto_cert provayderi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "tls provayderi (tls_private_key, tls_self_signed_cert)"
    ],
    "answer": 3
  },
  {
    "id": 128,
    "question": "Terraform'da HTTP so'rovlar yuborib javobini ma'lumot (data) sifatida o'qish provayderi qaysi?",
    "options": [
      "web_request provayderi",
      "http provayderi (data \"http\" \"my_ip\")",
      "curl provayderi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "rest_client (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 1
  },
  {
    "id": 129,
    "question": "Lokal kompyuterdagi fayllarni boshqarish va yaratish uchun Terraform provayderi qaysi?",
    "options": [
      "local provayderi (local_file resursi)",
      "fs provayderi (protokol spetsifikatsiyasiga muvofiq emas)",
      "file provayderi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "disk_io (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 130,
    "question": "Tashqi shell skript natijasini JSON ko'rinishida Terraform ma'lumotlariga kiritish data manbasi qaysi?",
    "options": [
      "data \"exec\" \"natija\"",
      "data \"shell\" \"natija\" (faqat maxsus dasturiy ta'minot talab etiladi)",
      "data \"bash\" \"natija\"",
      "data \"external\" \"skript_natijasi\""
    ],
    "answer": 3
  },
  {
    "id": 131,
    "question": "Terraform modullarini loyihalashda 'root module' nima?",
    "options": [
      "Faqat internetdagi ochiq modul (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Faqat bulutda joylashgan modul (faqat maxsus dasturiy ta'minot talab etiladi)",
      "O'chirilgan modul (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Terraform CLI buyruqlari (init, plan, apply) bevosita bajariladigan eng asosiy boshlang'ich ishchi katalog"
    ],
    "answer": 3
  },
  {
    "id": 132,
    "question": "Terraform'da 'child module' nima?",
    "options": [
      "Eskirgan modul (yadro parametrlarida alohida yoqilishi shart)",
      "Boshqa modul yoki root modul ichida 'module' bloki orqali chaqiriladigan yordamchi ichki modul",
      "Kichik hajmli fayl (protokol spetsifikatsiyasiga muvofiq emas)",
      "Xato yozilgan modul (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 133,
    "question": "Terraform'da moduldan resurs atributlarini tashqariga chiqarish uchun nima yaratilishi shart?",
    "options": [
      "public bloki",
      "export bloki",
      "variable bloki (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "output bloki"
    ],
    "answer": 3
  },
  {
    "id": 134,
    "question": "Terraform'da resurs atributi ma'lumotlar bazasi paroli kabi nozik bo'lsa, uni output'da ko'rsatishda nima talab qilinadi?",
    "options": [
      "alohida modul (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "shifrlash kaliti (faqat maxsus dasturiy ta'minot talab etiladi)",
      "parolni yashirish funksiyasi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "sensitive = true parametri berilishi shart (aks holda Terraform xato beradi)"
    ],
    "answer": 3
  },
  {
    "id": 135,
    "question": "Terraform'da 'terraform providers' buyrug'i nimani ko'rsatadi?",
    "options": [
      "API limitlarini (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Litsenziyalarni (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Konfiguratsiyada va barcha ichki modullarda ishlatilgan barcha provayderlar va ularning talab qilingan versiyalari daraxtini",
      "Provayderlar narxini (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 2
  },
  {
    "id": 136,
    "question": "Terraform'da 'terraform providers lock' buyrug'i nima maqsadda ishlatiladi?",
    "options": [
      "Keshni tozalash (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Parollarni qulflash (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Provayderlarni o'chirib qo'yish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Barcha qo'llab-quvvatlanadigan operatsion tizimlar (Linux, Darwin, Windows) uchun provayderlar heshlarini '.terraform.lock.hcl' ga oldindan kiritib qo'yish"
    ],
    "answer": 3
  },
  {
    "id": 137,
    "question": "Terraform'da o'zgaruvchi tavsifida 'type = any' berilsa nima anglatadi?",
    "options": [
      "Faqat son bo'lishini (faqat mahalliy tarmoq segmentida amal qiladi)",
      "O'zgaruvchi bo'sh bo'lishi kerakligini (protokol spetsifikatsiyasiga muvofiq emas)",
      "O'zgaruvchi har qanday turdagi (string, list, map, object) qiymatni qabul qila olishini",
      "Xatolik ro'y berishini (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 138,
    "question": "Terraform'da o'zgaruvchiga 'default' qiymat berilmagan bo'lsa va apply vaqtida ham kiritilmasa nima sodir bo'ladi?",
    "options": [
      "Xatolik bilan darhol to'xtaydi (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Avtomatik null qiymat olinadi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Tasodifiy qiymat olinadi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Terraform terminalda interaktiv tarzda foydalanuvchidan ushbu qiymatni kiritishni so'raydi"
    ],
    "answer": 3
  },
  {
    "id": 139,
    "question": "Terraform'da buyruqlar satrida interaktiv so'rovlarni butunlay taqiqlash (non-interactive rejim) bayrog'i qaysi?",
    "options": [
      "--no-prompt (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "-input=false",
      "-silent",
      "--non-interactive"
    ],
    "answer": 1
  },
  {
    "id": 140,
    "question": "Terraform'da 'terraform get' buyrug'ining asosiy vazifasi nima?",
    "options": [
      "O'zgaruvchilarni ekranga chiqarish (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "State faylini tortib olish (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Provayderlarni o'rnatish (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Konfiguratsiyada e'lon qilingan barcha modullarni yuklab olish yoki ularni yangilash (-update)"
    ],
    "answer": 3
  }
];
window.terraformQuestions = window.DEVOPS_QUESTIONS['terraform'];
