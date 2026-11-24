// DevOps Test Platformasi - GIT bo'limi (140 ta savol)
window.DEVOPS_QUESTIONS = window.DEVOPS_QUESTIONS || {};
window.DEVOPS_QUESTIONS['git'] = [
  {
    "id": 1,
    "question": "Git arxitekturasida fayl o'zgartirilgandan so'ng 'git add' buyrug'i bajarilganda u qaysi hududga (area) o'tadi?",
    "options": [
      "Remote Repository (Masofaviy ombor)",
      "Working Directory (Ishchi katalog) (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Staging Area (Index yoki tayyorgarlik hududi)",
      "Local Repository (Lokal ombor)"
    ],
    "answer": 2
  },
  {
    "id": 2,
    "question": "Git omboridagi oxirgi commit'ning xabarini (commit message) o'zgartirish yoki unga unutib qoldirilgan faylni qo'shish uchun qaysi buyruq ishlatiladi?",
    "options": [
      "git commit --fix",
      "git commit --update (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "git commit --reword",
      "git commit --amend"
    ],
    "answer": 3
  },
  {
    "id": 3,
    "question": "Staging areada turgan (git add qilingan) faylni o'zgarishlarini yo'qotmasdan qayta Working Directory'ga tushirish zamonaviy buyrug'i qaysi?",
    "options": [
      "git restore --staged fayl_nomi",
      "git reset --hard fayl_nomi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "git checkout --staged fayl_nomi",
      "git unstage --force fayl_nomi"
    ],
    "answer": 0
  },
  {
    "id": 4,
    "question": "Working directory'dagi saqlanmagan (track qilinmagan) barcha o'zgarishlarni bekor qilib, faylni oxirgi commit holatiga qaytarish zamonaviy buyrug'i qaysi?",
    "options": [
      "git restore fayl_nomi",
      "git clean -f fayl_nomi",
      "git revert fayl_nomi (yadro parametrlarida alohida yoqilishi shart)",
      "git discard fayl_nomi"
    ],
    "answer": 0
  },
  {
    "id": 5,
    "question": "Git'da kuzatilmayotgan (untracked) ortiqcha fayllar va yangi yaratilgan vaqtinchalik papkalarni tozalash buyrug'i qaysi?",
    "options": [
      "git prune --all",
      "git rm --cached -r",
      "git clear -f (faqat mahalliy tarmoq segmentida amal qiladi)",
      "git clean -fd"
    ],
    "answer": 3
  },
  {
    "id": 6,
    "question": "Git'da 'git reset --soft HEAD~1' buyrug'i bajarilganda nima sodir bo'ladi?",
    "options": [
      "Barcha o'zgarishlar butunlay o'chib ketadi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Oxirgi commit bekor qilinadi, lekin undagi barcha o'zgarishlar Staging Area (Index) da saqlanib qoladi",
      "O'zgarishlar faqat working directory'ga tushadi (protokol spetsifikatsiyasiga muvofiq emas)",
      "Yangi teskari commit yaratiladi (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 1
  },
  {
    "id": 7,
    "question": "Git'da 'git reset --hard HEAD~1' buyrug'ining xavfi nimada?",
    "options": [
      "Masofaviy ombordagi barcha branchlar o'chib ketadi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Git tarixi shifrlanib qoladi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Oxirgi commit va unga tegishli barcha o'zgarishlar working directory va index dan butunlay o'chirib yuboriladi",
      "Faqat commit xabari o'chadi (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 2
  },
  {
    "id": 8,
    "question": "Ommaviy (shared) branchda qilingan xato commit'ni tarixni buzmasdan, yangi teskari commit yaratish orqali bekor qilish buyrug'i qaysi?",
    "options": [
      "git reset --hard <commit_hash>",
      "git rebase -d <commit_hash>",
      "git checkout <commit_hash> --delete (faqat mahalliy tarmoq segmentida amal qiladi)",
      "git revert <commit_hash>"
    ],
    "answer": 3
  },
  {
    "id": 9,
    "question": "Git'da adashib o'chirilgan yoki 'reset --hard' bilan yo'qotilgan commit'larni topish va tiklash uchun qaysi jurnaldan foydalaniladi?",
    "options": [
      "git reflog",
      "git history --deleted",
      "git log --all",
      "git fsck --lost (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 0
  },
  {
    "id": 10,
    "question": "Boshqa branchdagi faqat bitta aniq commit'ni joriy branchga ko'chirib olib kelish buyrug'i qaysi?",
    "options": [
      "git patch <commit_hash>",
      "git merge --single <commit_hash> (protokol spetsifikatsiyasiga muvofiq emas)",
      "git rebase --pick <commit_hash>",
      "git cherry-pick <commit_hash>"
    ],
    "answer": 3
  },
  {
    "id": 11,
    "question": "Tugallanmagan o'zgarishlarni vaqtincha xavfsiz joyga yashirib (cho'ntakka solib) turish uchun qaysi buyruq ishlatiladi?",
    "options": [
      "git stash",
      "git savepoint (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "git pause",
      "git hide"
    ],
    "answer": 0
  },
  {
    "id": 12,
    "question": "Yashirilgan o'zgarishlarni (stash) qayta tiklash va uni stash ro'yxatidan o'chirib tashlash buyrug'i qaysi?",
    "options": [
      "git stash apply",
      "git stash pop",
      "git stash drop",
      "git stash restore (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 1
  },
  {
    "id": 13,
    "question": "Git'da 'git stash apply' va 'git stash pop' o'rtasidagi asosiy farq nima?",
    "options": [
      "Ikkalasi aynan bir xil ishlaydi (yadro parametrlarida alohida yoqilishi shart)",
      "'pop' barcha stashlarni birdaniga qo'llaydi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "'apply' o'zgarishlarni qo'llaydi lekin uni stash ro'yxatida qoldiradi, 'pop' esa qo'llab bo'lgach ro'yxatdan o'chiradi",
      "'apply' yangi branch ochadi, 'pop' esa joriy branchda qo'llaydi (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 2
  },
  {
    "id": 14,
    "question": "Kuzatilmayotgan (untracked) yangi fayllarni ham stash qilish uchun qaysi parametr beriladi?",
    "options": [
      "git stash -f (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "git stash -u (yoki --include-untracked)",
      "git stash -a (yadro parametrlarida alohida yoqilishi shart)",
      "git stash --force (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 15,
    "question": "Git'da 'rebase' va 'merge' amallari o'rtasidagi asosiy tarixiy farq nima?",
    "options": [
      "'merge' faqat bitta faylni birlashtiradi, 'rebase' barchasini (faqat mahalliy tarmoq segmentida amal qiladi)",
      "'rebase' o'zgarishlarni master uchi ustiga qayta yozib chiziqli (linear) tarix yaratadi, 'merge' esa maxsus merge-commit orqali birlashtiradi",
      "Ikkalasi ombor tarixini bir xil saqlaydi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "'rebase' hech qachon konflikt keltirib chiqarmaydi (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 1
  },
  {
    "id": 16,
    "question": "So'nggi 4 ta commit'ni interaktiv tarzda tahrirlash, birlashtirish yoki o'chirish uchun qaysi buyruq beriladi?",
    "options": [
      "git commit --squash 4",
      "git merge -i HEAD~4",
      "git rebase -i HEAD~4",
      "git rebase -m HEAD~4 (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 2
  },
  {
    "id": 17,
    "question": "Git interactive rebase paytida ikkita yoki undan ortiq commit'ni bitta commit'ga birlashtirish buyrug'i qaysi?",
    "options": [
      "merge",
      "squash (yoki fixup)",
      "join",
      "combine (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 18,
    "question": "Interactive rebase paytida 'squash' va 'fixup' buyruqlari o'rtasidagi farq nima?",
    "options": [
      "Hech qanday farqi yo'q (faqat maxsus dasturiy ta'minot talab etiladi)",
      "'squash' commit xabarlarini birlashtirib tahrirlashga beradi, 'fixup' esa yangi commit xabarini tashlab yuborib oldingisini saqlaydi",
      "'squash' faqat oxirgi commit uchun ishlaydi (yadro parametrlarida alohida yoqilishi shart)",
      "'fixup' fayllarni o'chiradi, 'squash' saqlaydi (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 19,
    "question": "Masofaviy omborga o'zgartirilgan rebase tarixini yuklashda boshqa dasturchilar ishini bexosdan yo'q qilib yubormaslik uchun qaysi xavfsizroq bayroq ishlatiladi?",
    "options": [
      "git push -f (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "git push --force-with-lease",
      "git push --overwrite",
      "git push --force (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 20,
    "question": "Koddagi xatolik (bag) qaysi commit'da paydo bo'lganini ikkilik qidiruv (binary search) orqali avtomatlashtirilgan holda topuvchi Git vositasi qaysi?",
    "options": [
      "git blame",
      "git search",
      "git trace (faqat maxsus dasturiy ta'minot talab etiladi)",
      "git bisect"
    ],
    "answer": 3
  },
  {
    "id": 21,
    "question": "Faylning har bir qatori kim tomonidan, qachon va qaysi commit'da yozilganini ko'rsatuvchi buyruq qaysi?",
    "options": [
      "git blame fayl_nomi",
      "git log -p fayl_nomi",
      "git who fayl_nomi",
      "git show --author fayl_nomi (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 22,
    "question": "Git omborida yangi 'feature' nomli branch yaratish va darhol unga o'tishning zamonaviy buyrug'i qaysi?",
    "options": [
      "git branch -m feature (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "git checkout feature (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "git branch --move feature (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "git switch -c feature (yoki git checkout -b feature)"
    ],
    "answer": 3
  },
  {
    "id": 23,
    "question": "Mahalliy branchni o'chirish uchun xavfsiz (faqat merge bo'lgan bo'lsa o'chiruvchi) bayroq qaysi?",
    "options": [
      "git branch -D branch_nomi",
      "git branch -r branch_nomi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "git branch -d branch_nomi",
      "git branch --force-delete branch_nomi"
    ],
    "answer": 2
  },
  {
    "id": 24,
    "question": "Merge qilinmagan branchni ham majburan o'chirish bayrog'i qaysi?",
    "options": [
      "git branch -x branch_nomi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "git branch -f branch_nomi",
      "git branch -D branch_nomi",
      "git branch -d branch_nomi"
    ],
    "answer": 2
  },
  {
    "id": 25,
    "question": "Masofaviy ombordagi (remote) branchni o'chirish buyrug'i qaysi?",
    "options": [
      "git push origin :delete",
      "git push origin --delete branch_nomi",
      "git branch -rd origin/branch_nomi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "git remote rm branch_nomi"
    ],
    "answer": 1
  },
  {
    "id": 26,
    "question": "Masofaviy serverdan yangi o'zgarishlarni yuklab olish, lekin ularni joriy branchga birlashtirmaslik buyrug'i qaysi?",
    "options": [
      "git fetch",
      "git sync",
      "git pull --no-merge",
      "git clone --update (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 0
  },
  {
    "id": 27,
    "question": "'git pull' buyrug'i o'z ichida qaysi ikkita amalni ketma-ket bajaradi?",
    "options": [
      "git clone va git checkout (protokol spetsifikatsiyasiga muvofiq emas)",
      "git stash va git pop (faqat maxsus dasturiy ta'minot talab etiladi)",
      "git fetch va git merge (yoki pull --rebase bo'lsa git rebase)",
      "git add va git commit (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 2
  },
  {
    "id": 28,
    "question": "Masofaviy ombordan o'chirib yuborilgan branchlarning mahalliy keshdagi eski nusxalarini tozalash buyrug'i qaysi?",
    "options": [
      "git fetch --prune (yoki git remote prune origin)",
      "git clean -f (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "git prune --all (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "git branch --gc (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 29,
    "question": "Git omborining umumiy tarixini chiroyli konsol grafigi (ASCII graph) ko'rinishida bir qatorda ko'rish buyrug'i qaysi?",
    "options": [
      "git status --graph (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "git log --oneline --graph --decorate --all",
      "git show --graph-all (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "git log -v --tree (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 1
  },
  {
    "id": 30,
    "question": "Versiya chiqarishda (release) ma'lum bir commit'ga izohli teg (annotated tag) qo'yish buyrug'i qaysi?",
    "options": [
      "git tag -a v1.0.0 -m \"Birinchi barqaror reliz\"",
      "git tag v1.0.0 (yadro parametrlarida alohida yoqilishi shart)",
      "git tag --set v1.0.0 (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "git release create v1.0.0 (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 31,
    "question": "Mahalliy yaratilgan barcha teglarni masofaviy omborga (origin) jo'natish buyrug'i qaysi?",
    "options": [
      "git push origin --tags",
      "git sync --tags",
      "git push --all-tags (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "git tag --push origin"
    ],
    "answer": 0
  },
  {
    "id": 32,
    "question": "Git'da bir vaqtning o'zida bir nechta turli branchlarda bir nechta alohida ishchi papkalarda ishlash imkonini beruvchi kuchli vosita qaysi?",
    "options": [
      "git multi-branch",
      "git workspace (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "git worktree",
      "git submodule"
    ],
    "answer": 2
  },
  {
    "id": 33,
    "question": "Yangi worktree qo'shish buyrug'i qanday yoziladi?",
    "options": [
      "git worktree create ../yangi-papka",
      "git clone --worktree branch (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "git branch --worktree ../yangi-papka (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "git worktree add ../yangi-papka branch_nomi"
    ],
    "answer": 3
  },
  {
    "id": 34,
    "question": "Bir Git ombori ichida boshqa mustaqil Git omborini biriktirib ishlatish uchun qaysi mexanizm qo'llaniladi?",
    "options": [
      "git subfolder (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "git submodule",
      "git include",
      "git worktree"
    ],
    "answer": 1
  },
  {
    "id": 35,
    "question": "Submodule'lari bo'lgan omborni barcha ichki modullari bilan birga to'liq klonlash buyrug'i qaysi?",
    "options": [
      "git clone --with-submodules <repo_url>",
      "git clone --recurse-submodules <repo_url>",
      "git clone --all-deps <repo_url>",
      "git clone -s <repo_url> (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 36,
    "question": "Mavjud klonlangan ombordagi barcha submodule'larni ishga tushirish va yangilash buyrug'i qaysi?",
    "options": [
      "git submodule pull (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "git submodule update --init --recursive",
      "git submodule fetch --all",
      "git submodule sync --force (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 37,
    "question": "Katta hajmli fayllarni (videolar, og'ir datasetlar, modellar) Git ombori hajmini shishirmasdan samarali boshqarish uchun qaysi kengaytma ishlatiladi?",
    "options": [
      "Git BigFiles (protokol spetsifikatsiyasiga muvofiq emas)",
      "Git S3-Plugin",
      "Git LFS (Large File Storage)",
      "Git Blob (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 38,
    "question": "Git LFS yordamida barcha '.psd' va '.zip' fayllarni kuzatishga qo'shish buyrug'i qaysi?",
    "options": [
      "git lfs track \"*.psd\" \"*.zip\"",
      "git add --lfs \"*.psd\"",
      "git lfs watch \"*.psd\" (faqat mahalliy tarmoq segmentida amal qiladi)",
      "git config lfs.track \"*.psd\""
    ],
    "answer": 0
  },
  {
    "id": 39,
    "question": "Katta monorepo'da butun omborni emas, faqat kerakli ma'lum bir papkani yuklab olib ishlash imkonini beruvchi Git xususiyati qaysi?",
    "options": [
      "Git Shallow Clone",
      "Git LFS",
      "Git Sparse Checkout",
      "Git Partial Push (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 40,
    "question": "Git omborini butun tarixi bilan emas, faqat oxirgi 1 ta commit chuqurligi bilan tezkor klonlash buyrug'i (CI/CD uchun juda muhim) qaysi?",
    "options": [
      "git clone --shallow <repo_url>",
      "git clone --depth 1 <repo_url>",
      "git clone --quick <repo_url> (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "git clone --latest <repo_url>"
    ],
    "answer": 1
  },
  {
    "id": 41,
    "question": ".gitignore fayli nimaga xizmat qiladi?",
    "options": [
      "Fayllarni serverdan o'chirish uchun (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Omborga tasodifan qo'shilishi kerak bo'lmagan fayllarni (node_modules, .env, *.log) Git kuzatuvidan chetlatish",
      "Git buyruqlarini bloklash uchun (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Fayllarni shifrlash uchun (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 42,
    "question": "Agar fayl avval commit qilinib omborga tushib bo'lgan bo'lsa, uni .gitignore ga qo'shgandan so'ng Git uni e'tiborsiz qoldirishi uchun nima qilish kerak?",
    "options": [
      "Faylni 'git rm --cached fayl' orqali indeksdan chiqarib, so'ng commit qilish kerak",
      ".gitignore faylini push qilishning o'zi kifoya (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "git ignore --reload buyrug'ini berish kerak (protokol spetsifikatsiyasiga muvofiq emas)",
      "Faylni jismoniy o'chirib qayta yaratish kerak (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 43,
    "question": "Git hook'lari (pre-commit, commit-msg, pre-push) omborning qaysi katalogida saqlanadi?",
    "options": [
      ".git/hooks/",
      ".git/scripts/",
      "/etc/git/hooks/",
      ".github/hooks/ (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 44,
    "question": "Commit qilishdan oldin kod uslubi (linting) va formatlashni tekshirish uchun qaysi Git hook ishlatiladi?",
    "options": [
      "commit-msg",
      "post-commit",
      "pre-commit",
      "pre-receive (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 45,
    "question": "Commit xabari formati qoidaga mosligini (masalan Conventional Commits: feat:, fix:) tekshirish uchun qaysi hook ishlatiladi?",
    "options": [
      "prepare-commit-msg (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "pre-commit",
      "post-rewrite",
      "commit-msg"
    ],
    "answer": 3
  },
  {
    "id": 46,
    "question": "Git hook'larini loyiha jamoasi bo'ylab oson sinxronlashtirish va sozlash uchun qaysi mashhur freymvork ishlatiladi?",
    "options": [
      "Husky / lint-staged (JS dunyosida) va pre-commit (Python/DevOps)",
      "GitHooksRunner (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "AutomatedGit (faqat maxsus dasturiy ta'minot talab etiladi)",
      "pre-commit framework (pre-commit.com)"
    ],
    "answer": 3
  },
  {
    "id": 47,
    "question": "Fayllardagi qator oxirlarini (CRLF vs LF) turli operatsion tizimlarda (Windows va Linux) to'g'ri boshqarish uchun qaysi fayl sozlanadi?",
    "options": [
      ".gitconfig",
      ".gitignore",
      ".gitattributes",
      ".editorconfig (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 2
  },
  {
    "id": 48,
    "question": "Windows foydalanuvchisi kod push qilganda CRLF belgilarini avtomatik LF ga aylantirish uchun qaysi sozlama beriladi?",
    "options": [
      "git config --global core.autocrlf true (yoki input)",
      "git config --global text.crlf off (faqat mahalliy tarmoq segmentida amal qiladi)",
      "git config --global core.eol unix (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "git set line-endings lf (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 49,
    "question": "GitHub/GitLab da 'Squash and Merge' strategiyasining mohiyati nimada?",
    "options": [
      "Tarixdagi barcha eski commit'larni o'chirish (yadro parametrlarida alohida yoqilishi shart)",
      "Fayllarni ZIP arxiv qilib birlashtirish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Pull Request'dagi barcha oraliq mayda commit'larni bitta toza commit'ga jamlab asosiy branchga qo'shish",
      "Branchni butunlay o'chirib tashlash (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 2
  },
  {
    "id": 50,
    "question": "GitHub da 'Protected Branch' (himoyalangan branch) qoidalarida qaysi talablarni qo'yish mumkin?",
    "options": [
      "Faqat Windows kompyuterlardan kirishga ruxsat berish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "To'g'ridan-to'g'ri push qilishni taqiqlash, PR orqali kamida 1 kishining tasdig'ini (review) va CI testlaridan muvaffaqiyatli o'tishni talab qilish",
      "Commitlar sonini 10 tagacha cheklash (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Branchga faqat dam olish kunlari push qilishni belgilash (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 51,
    "question": "GitHub da repozitoriyning ma'lum kataloglariga qaysi jamoa yoki shaxslar javobgarligini belgilovchi maxsus fayl qaysi?",
    "options": [
      "CONTRIBUTORS.json (yadro parametrlarida alohida yoqilishi shart)",
      "MAINTAINERS.txt (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "OWNERS.md (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "CODEOWNERS fayli (.github/ yoki ildizda)"
    ],
    "answer": 3
  },
  {
    "id": 52,
    "question": "Commit'larning aynan siz tomondan qilinganini kriptografik jihatdan tasdiqlash uchun qaysi kalit bilan imzolash (signed commits) qo'llaniladi?",
    "options": [
      "Faqat MD5 summasi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "GPG (GNU Privacy Guard) yoki SSH kaliti",
      "Parol heshi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Faqat SSL veb-sertifikati (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 1
  },
  {
    "id": 53,
    "question": "Git'da barcha commit'larni avtomatik GPG bilan imzolashni global yoqish buyrug'i qaysi?",
    "options": [
      "git config --global commit.gpgsign true",
      "git config --global sign.all 1",
      "git sign --enable-all (faqat mahalliy tarmoq segmentida amal qiladi)",
      "git gpg --auto-sign (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 54,
    "question": "GitHub Actions workflow fayllari repozitoriyning qaysi aniq katalogida saqlanishi shart?",
    "options": [
      ".github/actions/",
      ".ci/workflows/ (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      ".actions/",
      ".github/workflows/"
    ],
    "answer": 3
  },
  {
    "id": 55,
    "question": "GitLab CI/CD quvurining asosiy konfiguratsiya fayli qaysi nom bilan omborning ildizida joylashadi?",
    "options": [
      ".gitlab/ci.yaml",
      ".gitlab-ci.yml",
      "ci-config.gitlab",
      "gitlab-pipeline.yml (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 56,
    "question": "Git'da ikkita commit yoki branch o'rtasidagi faqat o'zgargan fayllar nomlari ro'yxatini ko'rish buyrug'i qaysi?",
    "options": [
      "git diff --name-only branch1..branch2",
      "git log --files branch1 branch2 (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "git list-changes branch1 branch2",
      "git diff --summary branch1 branch2"
    ],
    "answer": 0
  },
  {
    "id": 57,
    "question": "Git'da fayl ichidagi ma'lum bir matn so'nggi bor qaysi commit'da o'chirilgan yoki qo'shilganini qidirish (pickaxe qidiruvi) bayrog'i qaysi?",
    "options": [
      "git log -G \"qidirilayotgan_matn\"",
      "git log --search \"qidirilayotgan_matn\" (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "git log -S \"qidirilayotgan_matn\"",
      "git grep -l \"qidirilayotgan_matn\""
    ],
    "answer": 2
  },
  {
    "id": 58,
    "question": "Git'da butun ombor tarixidagi barcha commit xabarlaridan kalit so'z bo'yicha qidirish buyrug'i qaysi?",
    "options": [
      "git log --grep=\"kalit_so'z\"",
      "git log -m \"kalit_so'z\"",
      "git find \"kalit_so'z\"",
      "git search-msg \"kalit_so'z\" (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 0
  },
  {
    "id": 59,
    "question": "Git'da buzilgan yoki osilib qolgan (dangling/unreachable) ob'ektlarni tekshirish va tozalash buyrug'i qaysi?",
    "options": [
      "git fsck va git gc --prune=now",
      "git doctor (protokol spetsifikatsiyasiga muvofiq emas)",
      "git clean -xdf (yadro parametrlarida alohida yoqilishi shart)",
      "git repair --all"
    ],
    "answer": 0
  },
  {
    "id": 60,
    "question": "Git ma'lumotlar bazasida (DAG) ob'ektlarning qaysi 4 ta asosiy turi mavjud?",
    "options": [
      "byte, string, hash, pointer (yadro parametrlarida alohida yoqilishi shart)",
      "blob (fayl tarkibi), tree (katalog strukturasi), commit (tarix nuqtasi) va tag (teg)",
      "code, meta, log, snapshot (faqat mahalliy tarmoq segmentida amal qiladi)",
      "file, directory, branch, tag (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 61,
    "question": "Git ob'ektining identifikatori (SHA-1 yoki SHA-256 heshi) qanday hisoblanadi?",
    "options": [
      "Foydalanuvchi kompyuterining MAC manzili bo'yicha (protokol spetsifikatsiyasiga muvofiq emas)",
      "Tasodifiy generatsiya qilingan UUID orqali (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Ob'ekt turi, hajmi va uning to'liq tarkibiy baytlari ustida heshlash funksiyasi orqali",
      "Faqat fayl nomi va yaratilgan sanasi bo'yicha (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 2
  },
  {
    "id": 62,
    "question": "Masofaviy omborning URL manzilini yangilash (masalan HTTPS dan SSH ga o'tkazish) buyrug'i qaysi?",
    "options": [
      "git remote change-origin ... (yadro parametrlarida alohida yoqilishi shart)",
      "git remote set-url origin git@github.com:user/repo.git",
      "git remote update origin --url ... (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "git config origin.url ... (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 1
  },
  {
    "id": 63,
    "question": "Git'da mavjud bo'lgan barcha masofaviy omborlar (remotes) va ularning URL larini ko'rish buyrug'i qaysi?",
    "options": [
      "git remote -v",
      "git remote list",
      "git show remotes (faqat maxsus dasturiy ta'minot talab etiladi)",
      "git remote --status"
    ],
    "answer": 0
  },
  {
    "id": 64,
    "question": "Boshqa birovning ommaviy repozitoriyasini o'zingizning hisobingizga nusxalash amali nima deb ataladi?",
    "options": [
      "Clone qilish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Branching",
      "Cherry-pick",
      "Fork qilish"
    ],
    "answer": 3
  },
  {
    "id": 65,
    "question": "Fork qilingan repozitoriyga asl ombordagi yangiliklarni tortib kelish uchun masofaviy ombor qanday nom bilan qo'shiladi?",
    "options": [
      "master_remote (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "parent (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "origin2 (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "upstream (masalan: git remote add upstream <original_repo_url>)"
    ],
    "answer": 3
  },
  {
    "id": 66,
    "question": "GitHub da Pull Request ochilganda 'Draft Pull Request' nimani bildiradi?",
    "options": [
      "Faqat muallif ko'ra olishini (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "CI testlari ishlamasligini (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "PR avtomatik rad etilganini (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Kod ustida hali ish davom etayotgani va uni merge qilishga hali ruxsat yo'qligini ko'rsatish"
    ],
    "answer": 3
  },
  {
    "id": 67,
    "question": "Git'da bitta faylning commit qilinmagan o'zgarishlarini ko'rish buyrug'i qaysi?",
    "options": [
      "git log fayl_nomi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "git show fayl_nomi",
      "git diff fayl_nomi",
      "git status fayl_nomi"
    ],
    "answer": 2
  },
  {
    "id": 68,
    "question": "Staging area'dagi o'zgarishlarni oxirgi commit bilan solishtirish (staged diff) buyrug'i qaysi?",
    "options": [
      "git diff --all (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "git diff --working",
      "git diff --index (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "git diff --staged (yoki --cached)"
    ],
    "answer": 3
  },
  {
    "id": 69,
    "question": "Git omboridagi eng so'nggi commit tafsilotlarini va uning o'zgarishlarini ko'rish buyrug'i qaysi?",
    "options": [
      "git status -v",
      "git last",
      "git show",
      "git commit --show (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 2
  },
  {
    "id": 70,
    "question": "Git'da 'detached HEAD' holati nima degani?",
    "options": [
      "Git ombori fayllari o'chib ketgan holat (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Commit qilib bo'lmaydigan qulflangan holat (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Internet tarmog'i uzilgan holat (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "HEAD ko'rsatkichi biror branchni emas, bevosita aniq bir commit'ni ko'rsatib turgan holati"
    ],
    "answer": 3
  },
  {
    "id": 71,
    "question": "Faylning faqat ma'lum bir qismini (hunk) bosqichma-bosqich staging areaga qo'shish uchun qaysi interaktiv rejim ishlatiladi?",
    "options": [
      "git add -i --files",
      "git add --hunk (faqat mahalliy tarmoq segmentida amal qiladi)",
      "git add -p (yoki --patch)",
      "git add --part"
    ],
    "answer": 2
  },
  {
    "id": 72,
    "question": "Git'da Fast-Forward merge nima?",
    "options": [
      "Rebase bilan birlashtirish (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Barcha commit'larni o'chirib yuborish (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Har doim yangi merge-commit yaratish (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Tarix ajralmagan bo'lsa, asosiy branch ko'rsatkichini shunchaki yangi commit'lar uchiga to'g'ridan-to'g'ri surib qo'yish"
    ],
    "answer": 3
  },
  {
    "id": 73,
    "question": "Tarixda doimo birlashtirish commit'i (merge commit) qolishi uchun fast-forward'ni majburan o'chiruvchi bayroq qaysi?",
    "options": [
      "git merge --no-ff",
      "git merge --commit-only",
      "git merge --strict",
      "git merge --force-commit (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 74,
    "question": "Git'da konflikt yuzaga kelganda, konflikt faylida '<<<<<<< HEAD' va '=======' orasidagi qism nimani bildiradi?",
    "options": [
      "Joriy branchdagi (siz turgan joydagi) mavjud kodni",
      "Git tomonidan avtomatik yozilgan yechimni",
      "Ilgari o'chirilgan kodni (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Birlashtirilayotgan boshqa branchdagi yangi kodni"
    ],
    "answer": 0
  },
  {
    "id": 75,
    "question": "Git'da '=======' va '>>>>>>> branch' orasidagi qism nimani bildiradi?",
    "options": [
      "Joriy branchdagi kodni (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Eski commit kodini (protokol spetsifikatsiyasiga muvofiq emas)",
      "Birlashtirilayotgan (kelayotgan) branchdagi kodni",
      "Fayl muallifi ismini (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 2
  },
  {
    "id": 76,
    "question": "Barcha konfliktlarni hal qilgandan so'ng rebase'ni davom ettirish buyrug'i qaysi?",
    "options": [
      "git rebase --finish",
      "git rebase --next",
      "git rebase --resume (faqat maxsus dasturiy ta'minot talab etiladi)",
      "git rebase --continue"
    ],
    "answer": 3
  },
  {
    "id": 77,
    "question": "Rebase jarayonida yuzaga kelgan murakkab konflikt sababli butun rebase'ni bekor qilib dastlabki holatga qaytish buyrug'i qaysi?",
    "options": [
      "git rebase --stop (faqat maxsus dasturiy ta'minot talab etiladi)",
      "git rebase --abort",
      "git rebase --undo",
      "git rebase --cancel"
    ],
    "answer": 1
  },
  {
    "id": 78,
    "question": "Git omborining barcha konfiguratsiyasi (repo darajasida) qaysi faylda saqlanadi?",
    "options": [
      ".git/settings",
      "/etc/gitconfig (zamonaviy tizimlarda eskirgan hisoblanadi)",
      ".git/config",
      "~/.gitconfig"
    ],
    "answer": 2
  },
  {
    "id": 79,
    "question": "Global foydalanuvchi ismi va elektron pochtasini sozlash buyruqlari qaysi?",
    "options": [
      "git set user \"Ism\" \"email\" (protokol spetsifikatsiyasiga muvofiq emas)",
      "git auth --login \"Ism\" (faqat mahalliy tarmoq segmentida amal qiladi)",
      "git config --global user.name \"Ism\" va git config --global user.email \"email\"",
      "git user --create \"Ism\" (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 2
  },
  {
    "id": 80,
    "question": "Git CLI buyruqlariga qisqartma (alias) o'rnatish sintaksisi qaysi?",
    "options": [
      "git make-alias st status (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "git config --global alias.st status",
      "git alias add st status",
      "git shortcut st=status"
    ],
    "answer": 1
  },
  {
    "id": 81,
    "question": "Git omboridagi barcha branchlarni (mahalliy va masofaviy) ko'rish bayrog'i qaysi?",
    "options": [
      "git branch -a",
      "git branch --all-remotes",
      "git branch -v (faqat mahalliy tarmoq segmentida amal qiladi)",
      "git branch -l"
    ],
    "answer": 0
  },
  {
    "id": 82,
    "question": "Git'da 'rerere' (Reuse Recorded Resolution) xususiyati nima qiladi?",
    "options": [
      "Kodni avtomatik formatlaydi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Bir marta qo'lda hal qilingan merge konfliktlarini eslab qolib, kelajakda shunday konflikt chiqqanda avtomatik qo'llaydi",
      "Commit xabarlarini qayta yozadi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "O'chirilgan fayllarni tiklaydi (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 83,
    "question": "Git rerere mexanizmini ombor yoki global miqyosda yoqish sozlamasi qaysi?",
    "options": [
      "git hook --rerere on (faqat mahalliy tarmoq segmentida amal qiladi)",
      "git config rerere 1 (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "git config --global rerere.enabled true",
      "git enable-rerere (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 2
  },
  {
    "id": 84,
    "question": "Git log'da faqat bitta aniq muallifning commit'larini filtrlash bayrog'i qaysi?",
    "options": [
      "git log --user=\"Ism\"",
      "git log --by=\"Ism\"",
      "git log --author=\"Ism\"",
      "git log --committer=\"Ism\" (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 85,
    "question": "Git log'da ma'lum bir sana oralig'idagi commit'larni filtrlash qaysi parametrlar orqali qilinadi?",
    "options": [
      "git log --between=\"date1,date2\" (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "git log --date-range=\"dates\" (faqat mahalliy tarmoq segmentida amal qiladi)",
      "git log --from=\"date\" --to=\"date\" (protokol spetsifikatsiyasiga muvofiq emas)",
      "git log --since=\"2 weeks ago\" --until=\"yesterday\""
    ],
    "answer": 3
  },
  {
    "id": 86,
    "question": "Git'da bo'sh commit yaratish (masalan CI/CD quvurini qayta ishga tushirish uchun) buyrug'i qaysi?",
    "options": [
      "git trigger --ci (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "git commit --blank -m \"Trigger CI\"",
      "git commit --empty (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "git commit --allow-empty -m \"Trigger CI\""
    ],
    "answer": 3
  },
  {
    "id": 87,
    "question": "Git'da mavjud commit'ning ota (parent) commit'ini belgilash uchun HEAD dan keyin qaysi belgi ishlatiladi?",
    "options": [
      "HEAD.1 (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "HEAD@1",
      "HEAD~1 (yoki HEAD^)",
      "HEAD-1"
    ],
    "answer": 2
  },
  {
    "id": 88,
    "question": "Git merge commit'larida ikkinchi ota commit'ga murojaat qilish qaysi belgi bilan yoziladi?",
    "options": [
      "HEAD^^",
      "HEAD^2",
      "HEAD@parent2",
      "HEAD~2 (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 1
  },
  {
    "id": 89,
    "question": "GitHub da Release yaratilganda orqa fonda nima sodir bo'ladi?",
    "options": [
      "Ko'rsatilgan commit'ga Git Tag qo'yiladi va relizga ilova qilingan binar fayllar (assets) yuklanadi",
      "Yangi branch ochiladi (faqat mahalliy tarmoq segmentida amal qiladi)",
      "Barcha kodlar siqilib o'chiriladi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Pull request avtomatik yopiladi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 90,
    "question": "GitLab CI/CD da '.gitlab-ci.yml' dagi har bir bosqich nima deb ataladi?",
    "options": [
      "steps (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "phases (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "stages (masalan: build, test, deploy)",
      "flows (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 2
  },
  {
    "id": 91,
    "question": "GitLab Runner nima?",
    "options": [
      "Git omborini zaxiralovchi dastur (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "GitLab veb-interfeysi (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Foydalanuvchi parolini tekshiruvchi xizmat (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "GitLab CI/CD quvurlaridagi vazifalarni (jobs) operatsion tizim yoki konteynerda bajaruvchi agent dastur"
    ],
    "answer": 3
  },
  {
    "id": 92,
    "question": "GitHub Actions'da 'jobs'lar odatda qanday tartibda bajariladi?",
    "options": [
      "Alifbo tartibida (yadro parametrlarida alohida yoqilishi shart)",
      "Faqat bittasi tasodifiy tanlanadi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Har doim qat'iy ketma-ketlikda (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Standart holatda bir vaqtda parallel ravishda (agar 'needs' orqali ketma-ketlik belgilanmagan bo'lsa)"
    ],
    "answer": 3
  },
  {
    "id": 93,
    "question": "GitHub Actions'da bir job boshqasidan keyin ishlashi kerakligini ko'rsatuvchi kalit so'z qaysi?",
    "options": [
      "needs: job_nomi",
      "require: job_nomi",
      "depends_on: job_nomi",
      "after: job_nomi (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 94,
    "question": "Git omborida barcha o'zgarishlar tarixi va commit'lar qayerda jismonan saqlanadi?",
    "options": [
      ".git/refs/ (yadro parametrlarida alohida yoqilishi shart)",
      ".git/history/",
      ".git/objects/ papkasida",
      ".git/logs/"
    ],
    "answer": 2
  },
  {
    "id": 95,
    "question": "Branch ko'rsatkichlari (masalan master, main) Git'da nima aslida?",
    "options": [
      "Muayyan commit heshini saqlovchi 41 baytli oddiy matnli fayl (.git/refs/heads/)",
      "Yadro darajasidagi soket (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Murakkab siqilgan ma'lumotlar bazasi (faqat maxsus dasturiy ta'minot talab etiladi)",
      "Fayllarning to'liq nusxasi (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 96,
    "question": "Git'da joriy branch qaysi ekanligini bildiruvchi fayl qaysi?",
    "options": [
      ".git/CURRENT",
      ".git/INDEX",
      ".git/BRANCH (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      ".git/HEAD fayli"
    ],
    "answer": 3
  },
  {
    "id": 97,
    "question": "Git'da 'git archive' buyrug'ining vazifasi nima?",
    "options": [
      "Eskirgan branchlarni o'chirish (yadro parametrlarida alohida yoqilishi shart)",
      "Omborni butun tarixi bilan zaxiralash (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Ombordagi fayllarni .git metama'lumotlarisiz toza ZIP yoki TAR arxiv ko'rinishida eksport qilish",
      "Loglarni arxivlash (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 2
  },
  {
    "id": 98,
    "question": "Fayl nomini o'zgartirish yoki uni boshqa papkaga ko'chirish Git buyrug'i qaysi?",
    "options": [
      "git mv eski_nom yangi_nom",
      "git move eski_nom yangi_nom",
      "mv eski_nom yangi_nom (faqat mahalliy tarmoq segmentida amal qiladi)",
      "git rename eski_nom yangi_nom"
    ],
    "answer": 0
  },
  {
    "id": 99,
    "question": "Git'da kuzatuvdan faylni chiqarish lekin uni diskdan o'chirib yubormaslik buyrug'i qaysi?",
    "options": [
      "git untrack fayl_nomi",
      "git rm --cached fayl_nomi",
      "git delete --keep fayl_nomi",
      "git remove fayl_nomi (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 1
  },
  {
    "id": 100,
    "question": "Git'da barcha o'zgartirilgan (tracked) fayllarni 'git add' qilmasdan birdaniga commit qilish bayrog'i qaysi?",
    "options": [
      "git commit -f -m \"Xabar\" (yadro parametrlarida alohida yoqilishi shart)",
      "git commit -u -m \"Xabar\"",
      "git commit --all-staged",
      "git commit -a -m \"Xabar\" (yoki -am)"
    ],
    "answer": 3
  },
  {
    "id": 101,
    "question": "Ushbu 'git commit -am' buyrug'i qanday fayllarni commit qila olmaydi?",
    "options": [
      "Yangi yaratilgan, hali biror marta ham 'git add' qilinmagan (untracked) fayllarni",
      "O'chirilgan fayllarni (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "O'zgartirilgan mavjud fayllarni (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Katta hajmli fayllarni (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 0
  },
  {
    "id": 102,
    "question": "Git'da qaysi protokol orqali kod yuklashda asimmetrik kalitlar (public/private SSH keys) ishlatiladi?",
    "options": [
      "FTP protokoli (faqat maxsus dasturiy ta'minot talab etiladi)",
      "SSH protokoli (git@github.com:...)",
      "Git native protokoli (git://) (faqat maxsus dasturiy ta'minot talab etiladi)",
      "HTTPS protokoli (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 103,
    "question": "HTTPS orqali GitHub'ga push qilganda parol o'rniga nima ishlatish majburiy qilingan?",
    "options": [
      "Foydalanuvchi paroli (faqat mahalliy tarmoq segmentida amal qiladi)",
      "SMS kod (yadro parametrlarida alohida yoqilishi shart)",
      "Email tasdiqlash (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Personal Access Token (PAT) yoki SSH kaliti"
    ],
    "answer": 3
  },
  {
    "id": 104,
    "question": "Git'da parollar va tokenlarni operatsion tizimning xavfsiz xotirasida (Keychain / Credential Manager) saqlash sozlamasi qaysi?",
    "options": [
      "git config --global credential.helper manager (yoki cache / store)",
      "git credentials enable (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "git secure-login on (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "git config --global auth.save true (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 105,
    "question": "Ikki branch o'rtasidagi uch nuqtali solishtirish 'git diff branch1...branch2' nimani ko'rsatadi?",
    "options": [
      "Faqat bir xil fayllarni (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Ikkala branchning so'nggi holatlari o'rtasidagi farqni (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "Ularning umumiy ajdodidan (ancestor) boshlab branch2 da qilingan o'zgarishlarni",
      "Faqat konfliktli joylarni (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 2
  },
  {
    "id": 106,
    "question": "Git omborining umumiy statistikasi, fayllar soni va diskdagi siqilgan hajmini ko'rish buyrug'i qaysi?",
    "options": [
      "git count-objects -vH",
      "git stat -all",
      "git status --size (faqat maxsus dasturiy ta'minot talab etiladi)",
      "git repo-info"
    ],
    "answer": 0
  },
  {
    "id": 107,
    "question": "Branch nomini qayta nomlash (masalan 'master' ni 'main' ga o'zgartirish) buyrug'i qaysi?",
    "options": [
      "git branch -r master main",
      "git branch --change master main (faqat mahalliy tarmoq segmentida amal qiladi)",
      "git branch -m master main",
      "git rename master main"
    ],
    "answer": 2
  },
  {
    "id": 108,
    "question": "Mavjud commit'ga tegishli fayllarni o'zgartirmasdan faqat uning sana (timestamp) ma'lumotini joriy vaqtga yangilash amali qanday qilinadi?",
    "options": [
      "git commit --amend --date=now --no-edit",
      "git commit --refresh-date (faqat mahalliy tarmoq segmentida amal qiladi)",
      "git update-time (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "git touch HEAD (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 109,
    "question": "GitHub da 'Rebase and Merge' tanlanganda nima yuz beradi?",
    "options": [
      "Asosiy branchdagi barcha o'zgarishlar o'chib ketadi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Yangi branch ochiladi (protokol spetsifikatsiyasiga muvofiq emas)",
      "Barcha commitlar bittaga jamlanadi (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "PR dagi commit'lar asosiy branch ustiga chiziqli ko'chiriladi va merge-commit hosil qilinmaydi"
    ],
    "answer": 3
  },
  {
    "id": 110,
    "question": "Git omboridagi barcha mahalliy o'zgarishlarni bekor qilib masofaviy 'origin/main' holatiga qat'iy tenglashtirish buyruqlari qaysi?",
    "options": [
      "git checkout -f origin/main (faqat maxsus dasturiy ta'minot talab etiladi)",
      "git fetch origin && git reset --hard origin/main",
      "git sync --force origin/main (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "git pull --overwrite (ushbu mezon bo'yicha to'g'ri kelmaydi)"
    ],
    "answer": 1
  },
  {
    "id": 111,
    "question": "Git omborida qidirilayotgan faylni tezkor topish uchun qaysi o'rnatilgan buyruq mavjud?",
    "options": [
      "git find-file nomi",
      "git ls-files '*nomi*'",
      "git locate nomi",
      "git search nomi (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 112,
    "question": "Git omborida tracked bo'lgan barcha fayllar ichidan matn qidirish buyrug'i qaysi?",
    "options": [
      "git grep \"matn\"",
      "git find \"matn\"",
      "git search \"matn\" (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "git scan \"matn\""
    ],
    "answer": 0
  },
  {
    "id": 113,
    "question": "Git grep buyrug'ida qidiruv natijalarida qator raqamlarini ham ko'rsatish bayrog'i qaysi?",
    "options": [
      "git grep -c \"matn\"",
      "git grep -n \"matn\"",
      "git grep -r \"matn\" (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "git grep -l \"matn\""
    ],
    "answer": 1
  },
  {
    "id": 114,
    "question": "Git grep'da faqat moslik topilgan fayllar nomlarini chiqarish bayrog'i qaysi?",
    "options": [
      "git grep -o \"matn\"",
      "git grep -f \"matn\" (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "git grep -n \"matn\"",
      "git grep -l \"matn\""
    ],
    "answer": 3
  },
  {
    "id": 115,
    "question": "Git'da 'bundle' yaratish (internet bo'lmagan sharoitda butun ombor yoki branchni bitta faylga eksport qilish) buyrug'i qaysi?",
    "options": [
      "git export --file ombor.bundle",
      "git zip --repo ombor.bundle",
      "git pack --all ombor.bundle (faqat maxsus dasturiy ta'minot talab etiladi)",
      "git bundle create ombor.bundle --all"
    ],
    "answer": 3
  },
  {
    "id": 116,
    "question": "Bundle faylidan yangi omborni klonlab olish buyrug'i qaysi?",
    "options": [
      "git unbundle ombor.bundle",
      "git clone ombor.bundle yangi_ombor",
      "git extract ombor.bundle",
      "git import ombor.bundle (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 117,
    "question": "Bitta faylning commit'lar bo'ylab qanday o'zgargani tarixini (patch ko'rinishida) ko'rish buyrug'i qaysi?",
    "options": [
      "git diff-all fayl_nomi",
      "git show-all fayl_nomi (yadro parametrlarida alohida yoqilishi shart)",
      "git log -p fayl_nomi",
      "git history -v fayl_nomi"
    ],
    "answer": 2
  },
  {
    "id": 118,
    "question": "Git'da 'git cherry' buyrug'i nima maqsadda qo'llaniladi?",
    "options": [
      "Commitlarni o'chirish uchun (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Teglarni tekshirish uchun (yadro parametrlarida alohida yoqilishi shart)",
      "Ikki branch o'rtasida qaysi commit'lar hali narigi branchga cherry-pick qilinmagan yoki kiritilmaganini ko'rsatish (+ va - belgilari bilan)",
      "Fayllarni saralash uchun (zamonaviy tizimlarda eskirgan hisoblanadi)"
    ],
    "answer": 2
  },
  {
    "id": 119,
    "question": "Git'da 'git describe' buyrug'i nimani chiqaradi?",
    "options": [
      "Joriy commit'ga eng yaqin bo'lgan teg nomi, undan keyingi commit'lar soni va qisqa heshini (masalan v1.0.4-14-g2414721)",
      "Branch yaratilgan sanani (protokol spetsifikatsiyasiga muvofiq emas)",
      "Foydalanuvchi ma'lumotlarini (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Ombor hajmini (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 0
  },
  {
    "id": 120,
    "question": "Git bisect ishlatayotganda qidiruv jarayonini boshlash buyrug'i qaysi?",
    "options": [
      "git bisect start",
      "git bisect run (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "git bisect begin",
      "git bisect init"
    ],
    "answer": 0
  },
  {
    "id": 121,
    "question": "Git bisect'da joriy holatda xato borligini belgilash buyrug'i qaysi?",
    "options": [
      "git bisect error (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "git bisect fail",
      "git bisect bad",
      "git bisect bug"
    ],
    "answer": 2
  },
  {
    "id": 122,
    "question": "Git bisect'da xato hali yo'q bo'lgan yaxshi commit'ni belgilash buyrug'i qaysi?",
    "options": [
      "git bisect valid <commit_hash>",
      "git bisect good <commit_hash>",
      "git bisect ok <commit_hash>",
      "git bisect pass <commit_hash> (tizim resurslarini ortiqcha sarflashga olib keladi)"
    ],
    "answer": 1
  },
  {
    "id": 123,
    "question": "Git bisect qidiruvini avtomatlashtirilgan test skripti orqali to'liq avtomatik topishga qo'yish buyrug'i qaysi?",
    "options": [
      "git bisect run ./test_skripti.sh",
      "git bisect exec ./test_skripti.sh",
      "git bisect test ./test_skripti.sh (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "git bisect auto ./test_skripti.sh"
    ],
    "answer": 0
  },
  {
    "id": 124,
    "question": "Bisect qidiruvi tugagach dastlabki branch holatiga qaytish buyrug'i qaysi?",
    "options": [
      "git bisect stop",
      "git bisect reset",
      "git bisect quit",
      "git bisect end (yadro parametrlarida alohida yoqilishi shart)"
    ],
    "answer": 1
  },
  {
    "id": 125,
    "question": "Git commit xabarida 'Co-authored-by:' direktivasining vazifasi nima?",
    "options": [
      "Kodni avtomatik tekshiruvga yuborish (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "Bitta commit'ga bir nechta dasturchilarni hammuallif sifatida GitHub/GitLab'da aks ettirish",
      "Commitni faqat o'sha shaxs tasdiqlashini talab qilish (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "Email xabarnoma jo'natish (faqat mahalliy tarmoq segmentida amal qiladi)"
    ],
    "answer": 1
  },
  {
    "id": 126,
    "question": "Git omborida barcha o'zgarishlar faqat bitta branchda qilinib, release branchlar vaqtinchalik ochiladigan sodda va mashhur ish oqimi qaysi?",
    "options": [
      "GitHub Flow (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "GitFlow (murakkab ko'p branchli)",
      "GitLab Flow",
      "Trunk-Based Development"
    ],
    "answer": 3
  },
  {
    "id": 127,
    "question": "Klassik GitFlow ish oqimida uzoq muddat yashovchi ikkita asosiy branch qaysilar?",
    "options": [
      "main va staging (faqat mahalliy tarmoq segmentida amal qiladi)",
      "master va release",
      "production va testing",
      "master (yoki main) va develop"
    ],
    "answer": 3
  },
  {
    "id": 128,
    "question": "GitFlow metodologiyasida ishlab chiqarishdagi (production) zudlik bilan tuzatilishi shart bo'lgan kritik xatoliklar qaysi branchda tuzatiladi?",
    "options": [
      "hotfix branchida (master'dan ochilib, master va develop'ga qayta merge qilinadi)",
      "bugfix branchida (faqat maxsus dasturiy ta'minot talab etiladi)",
      "feature branchida (ushbu rejimda avtomatik ravishda bekor qilinadi)",
      "release branchida (protokol spetsifikatsiyasiga muvofiq emas)"
    ],
    "answer": 0
  },
  {
    "id": 129,
    "question": "GitHub Flow ish oqimining asosiy tamoyili nima?",
    "options": [
      "Deploy faqat har 6 oyda bir marta amalga oshiriladi (protokol spetsifikatsiyasiga muvofiq emas)",
      "Pull request'lardan butunlay voz kechiladi (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "Faqat bitta 'main' asosiy branch bo'ladi, barcha yangi funksiyalar qisqa muddatli branchlarda ochilib PR orqali to'g'ridan-to'g'ri main'ga qo'shiladi va deploy qilinadi",
      "Har bir dasturchi uchun alohida master branch ochiladi (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 2
  },
  {
    "id": 130,
    "question": "Git'da commit qilingan faylni o'chirmasdan uning fayl nomidagi katta-kichik harflarini (case-sensitivity) o'zgartirish buyrug'i qaysi?",
    "options": [
      "git update --case Fayl.txt",
      "git mv -f fayl.txt Fayl.txt",
      "git rename -case fayl.txt Fayl.txt",
      "mv fayl.txt Fayl.txt (faqat maxsus dasturiy ta'minot talab etiladi)"
    ],
    "answer": 1
  },
  {
    "id": 131,
    "question": "Masofaviy ombordan branch nomini o'zgartirgandan so'ng yangi nomni upstream qilib belgilash buyrug'i qaysi?",
    "options": [
      "git branch --upstream origin/main (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "git remote link origin main",
      "git push -u origin main",
      "git push --set-main origin"
    ],
    "answer": 2
  },
  {
    "id": 132,
    "question": "Git'da bitta commit'ni boshqa bir commit bilan solishtirish (commitlararo diff) sintaksisi qaysi?",
    "options": [
      "git show <commit1>..<commit2>",
      "git compare <commit1> <commit2>",
      "git diff <commit1> <commit2>",
      "git log --diff <commit1> <commit2> (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)"
    ],
    "answer": 2
  },
  {
    "id": 133,
    "question": "Git'da '.git/info/exclude' fayli '.gitignore' dan nimasi bilan farq qiladi?",
    "options": [
      "Faqat root huquqida ishlaydi (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "Hech qanday farqi yo'q (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "Fayllarni avtomatik o'chiradi (yadro parametrlarida alohida yoqilishi shart)",
      "Bu fayl omborga commit qilinmaydi va faqat o'zingizning shaxsiy mahalliy muhitingiz uchun fayllarni e'tiborsiz qoldirishga xizmat qiladi"
    ],
    "answer": 3
  },
  {
    "id": 134,
    "question": "Ombordagi eng oxirgi commit'ning faqat to'liq SHA-1 heshini terminalga chiqarish buyrug'i qaysi?",
    "options": [
      "git hash HEAD",
      "git log -1 --hash (standart konfiguratsiyada qo'llab-quvvatlanmaydi)",
      "git get-hash",
      "git rev-parse HEAD"
    ],
    "answer": 3
  },
  {
    "id": 135,
    "question": "Qisqa commit heshini (masalan 7 ta belgili) olish uchun qaysi parametr qo'llaniladi?",
    "options": [
      "git short-hash HEAD (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "git hash -7 HEAD",
      "git rev-parse -s HEAD",
      "git rev-parse --short HEAD"
    ],
    "answer": 3
  },
  {
    "id": 136,
    "question": "Git omboridagi barcha o'zgarishlar tarixi va commit'larning yaxlitligini tekshiruvchi buyruq qaysi?",
    "options": [
      "git integrity",
      "git fsck",
      "git check --all (ushbu mezon bo'yicha to'g'ri kelmaydi)",
      "git verify"
    ],
    "answer": 1
  },
  {
    "id": 137,
    "question": "Git stash ro'yxatini to'liq tozalash (barcha yashirilgan o'zgarishlarni o'chirish) buyrug'i qaysi?",
    "options": [
      "git stash clear",
      "git stash drop --all",
      "git stash reset",
      "git stash purge (standart konfiguratsiyada qo'llab-quvvatlanmaydi)"
    ],
    "answer": 0
  },
  {
    "id": 138,
    "question": "Git stash ro'yxatidan faqat bitta aniq stash'ni (masalan stash@{2}) o'chirish buyrug'i qaysi?",
    "options": [
      "git stash remove stash@{2}",
      "git stash delete stash@{2} (zamonaviy tizimlarda eskirgan hisoblanadi)",
      "git stash rm stash@{2}",
      "git stash drop stash@{2}"
    ],
    "answer": 3
  },
  {
    "id": 139,
    "question": "Faylning ma'lum bir satrlar oralig'idagi o'zgarishlar tarixini (line-level history) ko'rish buyrug'i qaysi?",
    "options": [
      "git show 15..30 fayl_nomi",
      "git log -L 15,30:fayl_nomi",
      "git diff -L 15-30 fayl_nomi",
      "git blame -L 15,30 fayl_nomi (ushbu rejimda avtomatik ravishda bekor qilinadi)"
    ],
    "answer": 1
  },
  {
    "id": 140,
    "question": "Git omborining ildiz katalogi (root directory) qayerdaligini ko'rsatuvchi buyruq qaysi?",
    "options": [
      "git root (faqat mahalliy tarmoq segmentida amal qiladi)",
      "git pwd (tizim resurslarini ortiqcha sarflashga olib keladi)",
      "git get-dir (xavfsizlik nuqtai nazaridan tavsiya etilmaydi)",
      "git rev-parse --show-toplevel"
    ],
    "answer": 3
  }
];
window.gitQuestions = window.DEVOPS_QUESTIONS['git'];
