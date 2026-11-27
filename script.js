// ========================================================
// DevOps Test Platformasi - Asosiy Dastur Mantig'i (script.js)
// 12 ta Bo'lim, 1680 ta Savol, 20 talik Aylanma, Anti-Cheat, Resume
// ========================================================

(function () {
    'use strict';

    // 12 ta Bo'lim ma'lumotlari va metadatalari
    const CATEGORIES = {
        linux: {
            id: 'linux',
            title: 'Linux',
            subtitle: 'OS Yadrosi, Jarayonlar, Xotira, Ruxsatlar va Systemd',
            icon: 'fa-brands fa-linux',
            accent: '#f59e0b',
            color: '#f59e0b',
            glow: 'rgba(245, 158, 11, 0.25)',
            gradient: 'linear-gradient(135deg, #f59e0b, #d97706)',
            bg: 'rgba(245, 158, 11, 0.15)'
        },
        tarmoq: {
            id: 'tarmoq',
            title: 'Tarmoq',
            subtitle: 'OSI modeli, TCP/IP, DNS, Routing, TLS/SSL va Firewall',
            icon: 'fa-solid fa-network-wired',
            accent: '#06b6d4',
            color: '#06b6d4',
            glow: 'rgba(6, 182, 212, 0.25)',
            gradient: 'linear-gradient(135deg, #06b6d4, #0891b2)',
            bg: 'rgba(6, 182, 212, 0.15)'
        },
        bash: {
            id: 'bash',
            title: 'Bash Scripting',
            subtitle: 'Shell skriptlar, Avtomatlashtirish, Sed, Awk va Pipes',
            icon: 'fa-solid fa-terminal',
            accent: '#10b981',
            color: '#10b981',
            glow: 'rgba(16, 185, 129, 0.25)',
            gradient: 'linear-gradient(135deg, #10b981, #059669)',
            bg: 'rgba(16, 185, 129, 0.15)'
        },
        git: {
            id: 'git',
            title: 'Git / GitHub / GitLab',
            subtitle: 'Versiyalar nazorati, Rebase, Branching va PR strategiyalari',
            icon: 'fa-brands fa-git-alt',
            accent: '#f97316',
            color: '#f97316',
            glow: 'rgba(249, 115, 22, 0.25)',
            gradient: 'linear-gradient(135deg, #f97316, #ea580c)',
            bg: 'rgba(249, 115, 22, 0.15)'
        },
        python: {
            id: 'python',
            title: 'Python',
            subtitle: 'DevOps uchun Python, Avtomatizatsiya, Skriptlar va API',
            icon: 'fa-brands fa-python',
            accent: '#3b82f6',
            color: '#3b82f6',
            glow: 'rgba(59, 130, 246, 0.25)',
            gradient: 'linear-gradient(135deg, #3b82f6, #eab308)',
            bg: 'rgba(59, 130, 246, 0.15)'
        },
        docker: {
            id: 'docker',
            title: 'Docker',
            subtitle: 'Konteynerlar, Multi-stage build, Tarmoq va Saqlash',
            icon: 'fa-brands fa-docker',
            accent: '#0ea5e9',
            color: '#0ea5e9',
            glow: 'rgba(14, 165, 233, 0.25)',
            gradient: 'linear-gradient(135deg, #0ea5e9, #0284c7)',
            bg: 'rgba(14, 165, 233, 0.15)'
        },
        cicd: {
            id: 'cicd',
            title: 'CI / CD',
            subtitle: 'Jenkins, GitHub Actions, GitLab CI va Avtomatlashtirish',
            icon: 'fa-solid fa-code-merge',
            accent: '#8b5cf6',
            color: '#8b5cf6',
            glow: 'rgba(139, 92, 246, 0.25)',
            gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
            bg: 'rgba(139, 92, 246, 0.15)'
        },
        terraform: {
            id: 'terraform',
            title: 'Terraform',
            subtitle: 'Infratuzilma kod sifatida (IaC), State, Modullar va Provayderlar',
            icon: 'fa-solid fa-cubes',
            accent: '#6366f1',
            color: '#6366f1',
            glow: 'rgba(99, 102, 241, 0.25)',
            gradient: 'linear-gradient(135deg, #6366f1, #4f46e5)',
            bg: 'rgba(99, 102, 241, 0.15)'
        },
        ansible: {
            id: 'ansible',
            title: 'Ansible',
            subtitle: 'Konfiguratsiyani boshqarish, Playbooks, Rollar va Inventar',
            icon: 'fa-solid fa-gears',
            accent: '#ef4444',
            color: '#ef4444',
            glow: 'rgba(239, 68, 68, 0.25)',
            gradient: 'linear-gradient(135deg, #ef4444, #dc2626)',
            bg: 'rgba(239, 68, 68, 0.15)'
        },
        monitoring: {
            id: 'monitoring',
            title: 'Monitoring & Observability',
            subtitle: 'Prometheus, Grafana, Alertmanager, ELK va OpenTelemetry',
            icon: 'fa-solid fa-chart-line',
            accent: '#f59e0b',
            color: '#f59e0b',
            glow: 'rgba(245, 158, 11, 0.25)',
            gradient: 'linear-gradient(135deg, #f59e0b, #b45309)',
            bg: 'rgba(245, 158, 11, 0.15)'
        },
        cloud: {
            id: 'cloud',
            title: 'Cloud (AWS / GCP / Azure)',
            subtitle: 'Bulut hisoblash, IaaS, PaaS, VPC, IAM, S3 va FinOps',
            icon: 'fa-solid fa-cloud',
            accent: '#38bdf8',
            color: '#38bdf8',
            glow: 'rgba(56, 189, 248, 0.25)',
            gradient: 'linear-gradient(135deg, #38bdf8, #0284c7)',
            bg: 'rgba(56, 189, 248, 0.15)'
        },
        kubernetes: {
            id: 'kubernetes',
            title: 'Kubernetes',
            subtitle: 'K8s arxitekturasi, Podlar, Servislar, Ingress, RBAC va Helm',
            icon: 'fa-solid fa-dharmachakra',
            accent: '#2563eb',
            color: '#2563eb',
            glow: 'rgba(37, 99, 235, 0.25)',
            gradient: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
            bg: 'rgba(37, 99, 235, 0.15)'
        }
    };

    // Global Dastur Holati (State)
    const state = {
        currentUser: null,
        userProgress: {}, // { categoryKey: [usedQuestionIds] }
        userHistory: [],
        activeCategory: null,
        currentTest: null, // Faol test obyekti
        timerInterval: null,
        isAntiCheatArmed: false,
        pendingStartCategory: null
    };

    // DOM Elementlari
    const DOM = {
        body: document.body,
        brandBtn: document.getElementById('brandBtn'),
        themeToggleBtn: document.getElementById('themeToggleBtn'),
        historyNavBtn: document.getElementById('historyNavBtn'),
        headerResumeBtn: document.getElementById('headerResumeBtn'),
        headerResumeText: document.getElementById('headerResumeText'),
        telegramAuthBtn: document.getElementById('telegramAuthBtn'),
        userMenu: document.getElementById('userMenu'),
        userAvatar: document.getElementById('userAvatar'),
        userName: document.getElementById('userName'),
        userEmail: document.getElementById('userEmail'),
        logoutBtn: document.getElementById('logoutBtn'),

        // Viewlar
        homeView: document.getElementById('homeView'),
        testView: document.getElementById('testView'),
        resultView: document.getElementById('resultView'),

        // Home View
        categoriesGrid: document.getElementById('categoriesGrid'),
        unfinishedTestBanner: document.getElementById('unfinishedTestBanner'),
        unfinishedTestDetails: document.getElementById('unfinishedTestDetails'),
        resumeUnfinishedBtn: document.getElementById('resumeUnfinishedBtn'),
        cancelUnfinishedBtn: document.getElementById('cancelUnfinishedBtn'),
        statTotalTests: document.getElementById('statTotalTests'),
        statPassed: document.getElementById('statPassed'),
        statAvgScore: document.getElementById('statAvgScore'),
        statCategoriesUsed: document.getElementById('statCategoriesUsed'),

        // Test View
        testCategoryBadge: document.getElementById('testCategoryBadge'),
        testCategoryName: document.getElementById('testCategoryName'),
        testTimer: document.getElementById('testTimer'),
        testTimerBox: document.getElementById('testTimerBox'),
        violationCountBadge: document.getElementById('violationCountBadge'),
        finishTestEarlyBtn: document.getElementById('finishTestEarlyBtn'),
        currentQuestionNum: document.getElementById('currentQuestionNum'),
        answeredCount: document.getElementById('answeredCount'),
        progressBarFill: document.getElementById('progressBarFill'),
        questionNavigator: document.getElementById('questionNavigator'),
        questionBadge: document.getElementById('questionBadge'),
        questionCycleBadge: document.getElementById('questionCycleBadge'),
        questionText: document.getElementById('questionText'),
        optionsList: document.getElementById('optionsList'),
        prevQuestionBtn: document.getElementById('prevQuestionBtn'),
        nextQuestionBtn: document.getElementById('nextQuestionBtn'),
        submitTestBtn: document.getElementById('submitTestBtn'),

        // Result View
        resultCard: document.getElementById('resultCard'),
        resultStatusBadge: document.getElementById('resultStatusBadge'),
        resultStatusText: document.getElementById('resultStatusText'),
        resultCategoryTitle: document.getElementById('resultCategoryTitle'),
        resultMessage: document.getElementById('resultMessage'),
        scoreCircle: document.getElementById('scoreCircle'),
        scorePercentage: document.getElementById('scorePercentage'),
        rstatCorrect: document.getElementById('rstatCorrect'),
        rstatWrong: document.getElementById('rstatWrong'),
        rstatTime: document.getElementById('rstatTime'),
        rstatViolations: document.getElementById('rstatViolations'),
        reviewMistakesBtn: document.getElementById('reviewMistakesBtn'),
        retestCategoryBtn: document.getElementById('retestCategoryBtn'),
        returnHomeBtn: document.getElementById('returnHomeBtn'),

        // Modallar
        rulesModal: document.getElementById('rulesModal'),
        ruleModalCategoryTitle: document.getElementById('ruleModalCategoryTitle'),
        ruleCategoryIcon: document.getElementById('ruleCategoryIcon'),
        rulesCycleNote: document.getElementById('rulesCycleNote'),
        confirmStartTestBtn: document.getElementById('confirmStartTestBtn'),
        cancelRulesBtn: document.getElementById('cancelRulesBtn'),
        closeRulesModalBtn: document.getElementById('closeRulesModalBtn'),

        warningModal: document.getElementById('warningModal'),
        ackWarningBtn: document.getElementById('ackWarningBtn'),

        disqualifiedModal: document.getElementById('disqualifiedModal'),
        disqualifiedResultBtn: document.getElementById('disqualifiedResultBtn'),

        reviewModal: document.getElementById('reviewModal'),
        reviewModalTitle: document.getElementById('reviewModalTitle'),
        reviewModalSub: document.getElementById('reviewModalSub'),
        reviewItemsContainer: document.getElementById('reviewItemsContainer'),
        closeReviewModalBtn: document.getElementById('closeReviewModalBtn'),
        closeReviewFooterBtn: document.getElementById('closeReviewFooterBtn'),

        historyModal: document.getElementById('historyModal'),
        historyTotalCount: document.getElementById('historyTotalCount'),
        historyCategoryFilter: document.getElementById('historyCategoryFilter'),
        historyListContainer: document.getElementById('historyListContainer'),
        closeHistoryModalBtn: document.getElementById('closeHistoryModalBtn'),
        closeHistoryFooterBtn: document.getElementById('closeHistoryFooterBtn'),

        authModal: document.getElementById('authModal'),
        telegramRegisterBtn: document.getElementById('telegramRegisterBtn'),
        telegramName: document.getElementById('telegramName'),
        telegramAuthAlert: document.getElementById('telegramAuthAlert'),
        telegramAuthStatus: document.getElementById('telegramAuthStatus'),
        telegramLoginWidget: document.getElementById('telegramLoginWidget'),
        telegramBotLink: document.getElementById('telegramBotLink'),
        closeAuthModalBtn: document.getElementById('closeAuthModalBtn'),

        // Test topshirish tasdiq modali
        confirmSubmitModal: document.getElementById('confirmSubmitModal'),
        confirmModalTitle: document.getElementById('confirmModalTitle'),
        confirmSubmitText: document.getElementById('confirmSubmitText'),
        acceptConfirmSubmitBtn: document.getElementById('acceptConfirmSubmitBtn'),
        cancelConfirmSubmitBtn: document.getElementById('cancelConfirmSubmitBtn')
    };

    // ========================================================
    // 1. INICIALIZATSIYA VA MAVZU (THEME)
    // ========================================================
    function init() {
        initTheme();
        renderCategoryCards();
        setupEventListeners();
        setupAntiCheatListeners();

        // Autentifikatsiya holatini tekshirish
        window.DevOpsAuth.onAuthStateChanged(async (user) => {
            handleAuthState(user);
        });
    }

    function initTheme() {
        const savedTheme = localStorage.getItem('devops_theme') || 'dark';
        if (savedTheme === 'light') {
            DOM.body.classList.remove('dark-theme');
            DOM.body.classList.add('light-theme');
        } else {
            DOM.body.classList.remove('light-theme');
            DOM.body.classList.add('dark-theme');
        }
    }

    function toggleTheme() {
        if (DOM.body.classList.contains('light-theme')) {
            DOM.body.classList.remove('light-theme');
            DOM.body.classList.add('dark-theme');
            localStorage.setItem('devops_theme', 'dark');
        } else {
            DOM.body.classList.remove('dark-theme');
            DOM.body.classList.add('light-theme');
            localStorage.setItem('devops_theme', 'light');
        }
    }

    // ========================================================
    // 2. AUTENTIFIKATSIYA VA FOYDALANUVCHI MA'LUMOTLARI
    // ========================================================
    async function handleAuthState(user) {
        state.currentUser = user;

        if (user) {
            // Profil elementlarini yangilash
            DOM.telegramAuthBtn.classList.add('hidden');
            DOM.userMenu.classList.remove('hidden');
            DOM.userAvatar.src = user.photoURL || `https://api.dicebear.com/7.x/bottts/svg?seed=${user.uid}`;
            DOM.userName.textContent = user.displayName || "DevOps Muhandisi";
            DOM.userEmail.textContent = user.email || "";

            // Ma'lumotlarni Firestore / LocalStorage dan yuklash
            try {
                state.userProgress = await window.DevOpsDB.getUsedQuestions(user.uid);
                state.userHistory = await window.DevOpsDB.getTestHistory(user.uid);
            } catch (e) {
                console.warn("User data loading issue:", e);
            }

            updateStatsStrip();
            renderCategoryCards(); // Progress barlari bilan qayta chizish
            checkForUnfinishedTest();
        } else {
            DOM.telegramAuthBtn.classList.remove('hidden');
            DOM.userMenu.classList.add('hidden');
            state.userProgress = {};
            state.userHistory = [];
            updateStatsStrip();
            renderCategoryCards();
            hideUnfinishedTestBanner();
        }
    }

    async function loginWithTelegramWidget(user) {
        try {
            if (user) {
                closeModal(DOM.authModal);
                await handleAuthState(user);
                if (state.pendingStartCategory) {
                    const cat = state.pendingStartCategory;
                    state.pendingStartCategory = null;
                    showRulesModal(cat);
                }
            }
        } catch (err) {
            console.error("Login xatosi:", err);
            showTelegramAuthMessage(err.message || 'Telegram orqali kirishda xatolik yuz berdi.', true);
        }
    }

    function showTelegramAuthMessage(message, isError = false) {
        DOM.telegramAuthAlert.textContent = message;
        DOM.telegramAuthAlert.classList.toggle('hidden', !message);
        DOM.telegramAuthAlert.classList.toggle('error', isError);
    }

    async function beginTelegramRegistration() {
        const name = DOM.telegramName.value.trim();
        if (!name) return showTelegramAuthMessage('Ismingizni kiriting.', true);
        const popup = window.open('about:blank', '_blank');
        DOM.telegramRegisterBtn.disabled = true;
        DOM.telegramAuthStatus.textContent = 'Telegram botga o‘tish havolasi tayyorlanmoqda…';
        try {
            const request = await window.DevOpsAuth.startTelegramRegistration(name);
            if (popup) {
                popup.opener = null;
                popup.location = request.link;
                DOM.telegramBotLink.classList.add('hidden');
            } else {
                DOM.telegramBotLink.href = request.link;
                DOM.telegramBotLink.classList.remove('hidden');
            }
            DOM.telegramAuthStatus.textContent = 'Telegram botda Start tugmasini bosing. Tasdiq kutilmoqda…';
            const deadline = Math.min(request.expiresAt, Date.now() + 10 * 60 * 1000);
            while (Date.now() < deadline) {
                await new Promise(resolve => setTimeout(resolve, 2000));
                const user = await window.DevOpsAuth.completeTelegramRegistration(request.nonce);
                if (user && !user.pending) {
                    DOM.telegramRegisterBtn.disabled = false;
                    return loginWithTelegramWidget(user);
                }
            }
            showTelegramAuthMessage('Tasdiqlash muddati tugadi. Qayta urinib ko‘ring.', true);
            DOM.telegramAuthStatus.textContent = '';
        } catch (error) {
            showTelegramAuthMessage(error.message, true);
        } finally { DOM.telegramRegisterBtn.disabled = false; }
    }

    async function initTelegramWidget() {
        try {
            const { botUsername } = await window.DevOpsAuth.getTelegramConfig();
            const script = document.createElement('script');
            script.async = true;
            script.src = 'https://telegram.org/js/telegram-widget.js?22';
            script.dataset.telegramLogin = botUsername;
            script.dataset.size = 'large';
            script.dataset.onauth = 'onTelegramAuth(user)';
            script.dataset.requestAccess = 'write';
            DOM.telegramLoginWidget.replaceChildren(script);
            window.onTelegramAuth = async (data) => {
                try { await loginWithTelegramWidget(await window.DevOpsAuth.loginWithTelegramWidget(data)); }
                catch (error) { showTelegramAuthMessage(error.message, true); }
            };
        } catch (error) { showTelegramAuthMessage(error.message, true); }
    }

    window.addEventListener('telegram-auth-success', (event) => loginWithTelegramWidget(event.detail));
    window.addEventListener('telegram-auth-error', (event) => showTelegramAuthMessage(event.detail, true));

    async function logout() {
        if (state.currentTest) {
            const confirmLeave = confirm("Hozirda faol testingiz mavjud! Chiqib ketsangiz testingiz saqlanib qoladi. Haqiqatan ham chiqmoqchimisiz?");
            if (!confirmLeave) return;
        }
        await window.DevOpsAuth.signOut();
        await handleAuthState(null);
        switchView('home');
    }

    // ========================================================
    // 3. STATISTIKA VA BO'LIMLAR GRIDI (HOME VIEW)
    // ========================================================
    function updateStatsStrip() {
        const history = state.userHistory || [];
        const total = history.length;
        const passed = history.filter(h => h.status === 'passed').length;
        const avg = total > 0 ? Math.round(history.reduce((acc, h) => acc + (h.percentage || 0), 0) / total) : 0;
        
        const usedCategories = Object.keys(state.userProgress || {}).filter(k => (state.userProgress[k] || []).length > 0).length;

        DOM.statTotalTests.textContent = total;
        DOM.statPassed.textContent = passed;
        DOM.statAvgScore.textContent = avg + '%';
        DOM.statCategoriesUsed.textContent = `${usedCategories} / 12`;
    }

    function renderCategoryCards() {
        DOM.categoriesGrid.innerHTML = '';

        Object.values(CATEGORIES).forEach((cat) => {
            const usedList = (state.userProgress && state.userProgress[cat.id]) || [];
            const usedCount = usedList.length;
            const cycleNumber = Math.floor(usedCount / 140) + 1;
            const currentCycleUsed = usedCount % 140;
            const progressPercent = Math.min(100, Math.round((currentCycleUsed / 140) * 100));

            const card = document.createElement('div');
            card.className = 'category-card';
            card.style.setProperty('--card-accent', cat.accent);
            card.style.setProperty('--card-glow', cat.glow);
            card.style.setProperty('--card-gradient', cat.gradient);
            card.style.setProperty('--cat-bg', cat.bg);
            card.style.setProperty('--cat-color', cat.color);

            card.innerHTML = `
                <div class="card-top">
                    <div class="cat-icon-wrap">
                        <i class="${cat.icon}"></i>
                    </div>
                    <span class="cat-badge">140 ta savol</span>
                </div>
                <h4 class="cat-name">${cat.title}</h4>
                <p class="cat-desc">${cat.subtitle}</p>
                <div class="cat-progress-wrap">
                    <div class="cat-progress-labels">
                        <span>Aylanma: ${cycleNumber}-bosqich</span>
                        <span>${currentCycleUsed} / 140 yechildi</span>
                    </div>
                    <div class="cat-mini-bar">
                        <div class="cat-mini-bar-fill" style="width: ${progressPercent}%;"></div>
                    </div>
                </div>
                <button class="btn-start-test" data-cat="${cat.id}">
                    <i class="fa-solid fa-play"></i> Testni boshlash
                </button>
            `;

            const btn = card.querySelector('.btn-start-test');
            btn.addEventListener('click', () => handleCategorySelect(cat.id));

            DOM.categoriesGrid.appendChild(card);
        });
    }

    function handleCategorySelect(categoryId) {
        if (!state.currentUser) {
            state.pendingStartCategory = categoryId;
            openModal(DOM.authModal);
            return;
        }

        // Agar faol test bo'lsa
        if (state.currentTest) {
            const currentCat = CATEGORIES[state.currentTest.categoryKey] || { title: state.currentTest.categoryKey };
            if (state.currentTest.categoryKey === categoryId) {
                const continueExisting = confirm(`Sizda ${currentCat.title} bo'limida tugallanmagan test mavjud!\n\nOK — Ushbu testni davom ettirish\nCancel — Yangi test boshlash (oldingisi bekor bo'ladi)`);
                if (continueExisting) {
                    resumeUnfinishedTest();
                    return;
                } else {
                    window.DevOpsDB.clearActiveTest(state.currentUser.uid);
                    state.currentTest = null;
                    hideUnfinishedTestBanner();
                }
            } else {
                const confirmChange = confirm(`Sizda ${currentCat.title} bo'limida tugallanmagan test mavjud!\nYangi ${CATEGORIES[categoryId].title} testini boshlasangiz, oldingi test bekor qilinadi. Davom etasizmi?`);
                if (!confirmChange) return;
                window.DevOpsDB.clearActiveTest(state.currentUser.uid);
                state.currentTest = null;
                hideUnfinishedTestBanner();
            }
        }

        showRulesModal(categoryId);
    }

    // ========================================================
    // 4. TESTNING QOIDALARI MODALI
    // ========================================================
    function showRulesModal(categoryId) {
        const cat = CATEGORIES[categoryId];
        if (!cat) return;

        state.activeCategory = cat;
        DOM.ruleModalCategoryTitle.textContent = `${cat.title} bo'yicha DevOps Test`;
        DOM.ruleCategoryIcon.innerHTML = `<i class="${cat.icon}"></i>`;
        DOM.ruleCategoryIcon.style.background = cat.gradient;

        const usedList = (state.userProgress && state.userProgress[categoryId]) || [];
        const usedCount = usedList.length % 140;
        const cycleNumber = Math.floor(usedList.length / 140) + 1;
        const remainingInCycle = 140 - usedCount;

        if (usedCount === 0 && usedList.length > 0) {
            DOM.rulesCycleNote.innerHTML = `
                <i class="fa-solid fa-arrows-rotate"></i>
                <span>Siz 140 talik savollar aylanmasini to'liq yakunladingiz! <strong>${cycleNumber}-bosqich</strong> yangi savollar bilan boshlanadi.</span>
            `;
        } else {
            DOM.rulesCycleNote.innerHTML = `
                <i class="fa-solid fa-arrows-rotate"></i>
                <span>Aylanma: <strong>${cycleNumber}-bosqich</strong>. Ushbu bo'limdan avval <strong>${usedCount} ta</strong> savol yechgansiz. Sizga aylanmadagi <strong>yangi 20 ta</strong> savol beriladi (${remainingInCycle} ta qolgan).</span>
            `;
        }

        openModal(DOM.rulesModal);
    }

    // ========================================================
    // 5. TESTNI YARATISH VA 20 TALIK YANGI SAVOLLAR MANTIG'I
    // ========================================================
    function startNewTest(categoryId) {
        closeModal(DOM.rulesModal);
        const cat = CATEGORIES[categoryId];
        const allQuestions = (window.DEVOPS_QUESTIONS && window.DEVOPS_QUESTIONS[categoryId]) || [];

        if (!allQuestions || allQuestions.length < 140) {
            alert(`Xatolik: ${cat.title} bo'limi savollari to'liq yuklanmadi!`);
            return;
        }

        // 140 ta savol aylanmasi tekshiruvi
        let usedIds = (state.userProgress && state.userProgress[categoryId]) ? [...state.userProgress[categoryId]] : [];
        
        // Ishlatilmagan yangi savollarni ajratib olish
        let availableQuestions = allQuestions.filter(q => !usedIds.includes(q.id));
        let isNewCycle = false;

        // Agar qolgan savollar 20 tadan kam bo'lsa (aylanma tugasa), siklni yangidan boshlaymiz!
        if (availableQuestions.length < 20) {
            usedIds = [];
            availableQuestions = [...allQuestions];
            isNewCycle = true;
        }

        // Tasodifiy 20 ta savol tanlash (Fisher-Yates shuffle)
        const shuffledPool = shuffleArray([...availableQuestions]);
        const selectedQuestions = shuffledPool.slice(0, 20);

        // Har bir savolning variantlarini tasodifiy aralashtirish
        const testQuestions = selectedQuestions.map(q => {
            const correctAnswerText = q.options[q.answer];
            const shuffledOptions = shuffleArray([...q.options]);
            const newAnswerIndex = shuffledOptions.indexOf(correctAnswerText);

            return {
                id: q.id,
                question: q.question,
                options: shuffledOptions,
                answer: newAnswerIndex
            };
        });

        // Yangi test holatini shakllantirish
        state.currentTest = {
            categoryKey: categoryId,
            questions: testQuestions,
            userAnswers: new Array(20).fill(null),
            currentIndex: 0,
            timeLeft: 20 * 60, // 20 daqiqa (1200 soniya)
            violationsCount: 0,
            startTime: Date.now(),
            isNewCycle: isNewCycle
        };

        saveActiveTestState();
        launchTestView();
    }

    function launchTestView() {
        const test = state.currentTest;
        const cat = CATEGORIES[test.categoryKey];

        // Topbar
        DOM.testCategoryName.textContent = cat.title;
        DOM.testCategoryBadge.style.color = cat.accent;
        DOM.testCategoryBadge.style.background = cat.bg;
        DOM.testCategoryBadge.querySelector('i').className = cat.icon;

        updateViolationBadge();
        renderQuestionNavigator();
        renderCurrentQuestion();
        startTimer();

        switchView('test');
        state.isAntiCheatArmed = true;
    }

    // ========================================================
    // 6. DAVOM ETTIRISH (RESUME UNFINISHED TEST)
    // ========================================================
    function checkForUnfinishedTest() {
        if (!state.currentUser) return;

        const activeTest = window.DevOpsDB.getActiveTest(state.currentUser.uid);
        if (activeTest && activeTest.questions && activeTest.questions.length === 20 && activeTest.timeLeft > 0) {
            state.currentTest = activeTest;
            const cat = CATEGORIES[activeTest.categoryKey] || { title: activeTest.categoryKey };
            const answeredCount = activeTest.userAnswers.filter(a => a !== null).length;
            const minutes = Math.floor(activeTest.timeLeft / 60);
            const seconds = activeTest.timeLeft % 60;
            const timeStr = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

            DOM.unfinishedTestDetails.textContent = `Bo'lim: ${cat.title} | Qolgan vaqt: ${timeStr} | Yechilgan: ${answeredCount} / 20`;
            DOM.unfinishedTestBanner.classList.remove('hidden');

            // Header pill
            DOM.headerResumeText.textContent = `${cat.title} (${timeStr})`;
            DOM.headerResumeBtn.classList.remove('hidden');
        } else {
            hideUnfinishedTestBanner();
        }
    }

    function hideUnfinishedTestBanner() {
        DOM.unfinishedTestBanner.classList.add('hidden');
        DOM.headerResumeBtn.classList.add('hidden');
    }

    function resumeUnfinishedTest() {
        if (!state.currentTest) return;
        launchTestView();
    }

    function cancelUnfinishedTest() {
        if (!confirm("Haqiqatan ham tugallanmagan testni bekor qilmoqchimisiz?")) return;
        if (state.currentUser) {
            window.DevOpsDB.clearActiveTest(state.currentUser.uid);
        }
        state.currentTest = null;
        hideUnfinishedTestBanner();
    }

    function saveActiveTestState() {
        if (state.currentUser && state.currentTest) {
            window.DevOpsDB.saveActiveTest(state.currentUser.uid, state.currentTest);
        }
    }

    // ========================================================
    // 7. TEST INTERFEYSI VA SAVOLLAR ALMASHISHI
    // ========================================================
    function renderQuestionNavigator() {
        const test = state.currentTest;
        DOM.questionNavigator.innerHTML = '';

        for (let i = 0; i < 20; i++) {
            const dot = document.createElement('div');
            dot.className = 'q-dot';
            dot.textContent = i + 1;

            if (i === test.currentIndex) dot.classList.add('active');
            if (test.userAnswers[i] !== null) dot.classList.add('answered');

            dot.addEventListener('click', () => {
                test.currentIndex = i;
                renderCurrentQuestion();
                saveActiveTestState();
            });

            DOM.questionNavigator.appendChild(dot);
        }
    }

    function renderCurrentQuestion() {
        const test = state.currentTest;
        const q = test.questions[test.currentIndex];
        const currentNum = test.currentIndex + 1;

        // Progress ko'rsatkichlari
        DOM.currentQuestionNum.textContent = currentNum;
        const answeredCount = test.userAnswers.filter(a => a !== null).length;
        DOM.answeredCount.textContent = answeredCount;
        DOM.progressBarFill.style.width = `${(currentNum / 20) * 100}%`;

        DOM.questionBadge.textContent = `SAVOL #${currentNum}`;
        DOM.questionText.textContent = q.question;

        // Variantlar kartochkalari
        DOM.optionsList.innerHTML = '';
        const letters = ['A', 'B', 'C', 'D'];

        q.options.forEach((optText, optIdx) => {
            const optItem = document.createElement('div');
            optItem.className = 'option-item';
            if (test.userAnswers[test.currentIndex] === optIdx) {
                optItem.classList.add('selected');
            }

            optItem.innerHTML = `
                <div class="option-letter">${letters[optIdx]}</div>
                <div class="option-text">${escapeHtml(optText)}</div>
            `;

            optItem.addEventListener('click', () => {
                selectOption(optIdx);
            });

            DOM.optionsList.appendChild(optItem);
        });

        // Prev / Next tugmalari
        DOM.prevQuestionBtn.disabled = test.currentIndex === 0;

        if (test.currentIndex === 19) {
            DOM.nextQuestionBtn.classList.add('hidden');
            DOM.submitTestBtn.classList.remove('hidden');
        } else {
            DOM.nextQuestionBtn.classList.remove('hidden');
            DOM.submitTestBtn.classList.add('hidden');
        }

        // Navigator tugmalarini yangilash
        const dots = DOM.questionNavigator.querySelectorAll('.q-dot');
        dots.forEach((dot, idx) => {
            dot.classList.toggle('active', idx === test.currentIndex);
            dot.classList.toggle('answered', test.userAnswers[idx] !== null);
        });
    }

    function selectOption(optionIndex) {
        const test = state.currentTest;
        test.userAnswers[test.currentIndex] = optionIndex;

        // Visual update
        const optionItems = DOM.optionsList.querySelectorAll('.option-item');
        optionItems.forEach((item, idx) => {
            item.classList.toggle('selected', idx === optionIndex);
        });

        const dots = DOM.questionNavigator.querySelectorAll('.q-dot');
        if (dots[test.currentIndex]) {
            dots[test.currentIndex].classList.add('answered');
        }

        const answeredCount = test.userAnswers.filter(a => a !== null).length;
        DOM.answeredCount.textContent = answeredCount;

        saveActiveTestState();
    }

    function prevQuestion() {
        if (!state.currentTest || state.currentTest.currentIndex <= 0) return;
        state.currentTest.currentIndex--;
        renderCurrentQuestion();
        saveActiveTestState();
    }

    function nextQuestion() {
        if (!state.currentTest || state.currentTest.currentIndex >= 19) return;
        state.currentTest.currentIndex++;
        renderCurrentQuestion();
        saveActiveTestState();
    }

    // ========================================================
    // 8. TAYMER MANTIG'I
    // ========================================================
    function startTimer() {
        clearInterval(state.timerInterval);
        updateTimerDisplay();

        state.timerInterval = setInterval(() => {
            if (!state.currentTest) {
                clearInterval(state.timerInterval);
                return;
            }

            state.currentTest.timeLeft--;
            updateTimerDisplay();

            // Har 10 soniyada active test holatini saqlash
            if (state.currentTest.timeLeft % 10 === 0) {
                saveActiveTestState();
            }

            // Vaqt tugaganda avtomatik topshirish
            if (state.currentTest.timeLeft <= 0) {
                clearInterval(state.timerInterval);
                closeModal(DOM.confirmSubmitModal);
                submitTest(false);
            }
        }, 1000);
    }

    function updateTimerDisplay() {
        if (!state.currentTest) return;
        const t = Math.max(0, state.currentTest.timeLeft);
        const mins = Math.floor(t / 60);
        const secs = t % 60;
        DOM.testTimer.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

        // So'nggi 2 daqiqada qizil ogohlantirish
        if (t <= 120) {
            DOM.testTimerBox.classList.add('timer-warning');
        } else {
            DOM.testTimerBox.classList.remove('timer-warning');
        }
    }

    // ========================================================
    // 9. ANTI-CHEAT (TAB/OYNA NAZORATI - 2 STRIKE SYSTEM)
    // ========================================================
    function setupAntiCheatListeners() {
        let isTabHidden = false;

        function handleVisibilityViolation() {
            if (!state.isAntiCheatArmed || !state.currentTest) return;

            // Agar ogohlantirish modali allaqachon ochiq bo'lsa yoki test yakunlangan bo'lsa
            if (!DOM.warningModal.classList.contains('hidden') || !DOM.disqualifiedModal.classList.contains('hidden')) {
                return;
            }

            state.currentTest.violationsCount++;
            updateViolationBadge();
            saveActiveTestState();

            if (state.currentTest.violationsCount === 1) {
                // 1-ogohlantirish
                openModal(DOM.warningModal);
            } else if (state.currentTest.violationsCount >= 2) {
                // 2-marta o'tildi -> Test bekor qilinadi va "YIQILDI" hisoblanadi!
                state.isAntiCheatArmed = false;
                clearInterval(state.timerInterval);
                closeModal(DOM.warningModal);
                openModal(DOM.disqualifiedModal);
            }
        }

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                isTabHidden = true;
                handleVisibilityViolation();
            } else {
                isTabHidden = false;
            }
        });

        window.addEventListener('blur', () => {
            if (state.isAntiCheatArmed && !isTabHidden) {
                handleVisibilityViolation();
            }
        });
    }

    function updateViolationBadge() {
        if (!state.currentTest) return;
        DOM.violationCountBadge.textContent = `${state.currentTest.violationsCount} / 2`;
    }

    // ========================================================
    // 10. TESTNI TOPSHIRISH VA NATIJANI HISOBLASH
    // ========================================================
    async function submitTest(isDisqualified = false) {
        clearInterval(state.timerInterval);
        state.isAntiCheatArmed = false;

        const test = state.currentTest;
        if (!test) return;

        let correctCount = 0;
        const reviewDetails = test.questions.map((q, idx) => {
            const userChoice = test.userAnswers[idx];
            const isCorrect = userChoice === q.answer;
            if (isCorrect) correctCount++;

            return {
                questionId: q.id,
                question: q.question,
                options: q.options,
                userChoice: userChoice,
                correctAnswer: q.answer,
                isCorrect: isCorrect
            };
        });

        const totalQuestions = 20;
        const wrongCount = totalQuestions - correctCount;
        let percentage = Math.round((correctCount / totalQuestions) * 100);

        // Agar qoidabuzarlik sababli diskvalifikatsiya bo'lsa:
        let status = 'failed';
        if (isDisqualified) {
            status = 'disqualified';
        } else if (percentage >= 70) {
            status = 'passed';
        }

        const cat = CATEGORIES[test.categoryKey];
        const timeSpentSeconds = (20 * 60) - test.timeLeft;
        const spentMins = Math.floor(timeSpentSeconds / 60);
        const spentSecs = timeSpentSeconds % 60;
        const timeSpentStr = `${spentMins} daq ${spentSecs} son`;

        const testRecord = {
            id: 'test_' + Date.now(),
            date: new Date().toISOString(),
            formattedDate: new Date().toLocaleDateString('uz-UZ') + ' ' + new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
            categoryKey: test.categoryKey,
            categoryTitle: cat.title,
            score: correctCount,
            total: totalQuestions,
            percentage: percentage,
            status: status,
            timeSpent: timeSpentStr,
            violations: test.violationsCount,
            answers: reviewDetails
        };

        // 140 ta savol aylanmasi uchun ishlatilgan savollar ro'yxatini yangilash
        if (state.currentUser) {
            let currentUsed = (test.isNewCycle || !state.userProgress[test.categoryKey])
                ? []
                : [...state.userProgress[test.categoryKey]];

            test.questions.forEach(q => {
                if (!currentUsed.includes(q.id)) {
                    currentUsed.push(q.id);
                }
            });
            state.userProgress[test.categoryKey] = currentUsed;
            await window.DevOpsDB.saveUsedQuestions(state.currentUser.uid, test.categoryKey, currentUsed);
            await window.DevOpsDB.saveTestResult(state.currentUser.uid, testRecord);
            window.DevOpsDB.clearActiveTest(state.currentUser.uid);
            state.userHistory = await window.DevOpsDB.getTestHistory(state.currentUser.uid);
        }

        // Testni tozalash va natija sahifasini ko'rsatish
        state.lastTestRecord = testRecord;
        state.currentTest = null;
        hideUnfinishedTestBanner();
        updateStatsStrip();

        showResultView(testRecord);
    }

    // ========================================================
    // 11. NATIJA EKRANI (RESULT VIEW)
    // ========================================================
    function showResultView(record) {
        DOM.resultCategoryTitle.textContent = `${record.categoryTitle} Bo'limi Natijasi`;
        DOM.scorePercentage.textContent = `${record.percentage}%`;
        DOM.rstatCorrect.textContent = `${record.score} / 20`;
        DOM.rstatWrong.textContent = `${record.total - record.score} / 20`;
        DOM.rstatTime.textContent = record.timeSpent;
        DOM.rstatViolations.textContent = `${record.violations} ta`;

        DOM.scoreCircle.classList.remove('score-pass', 'score-fail');
        DOM.resultStatusBadge.classList.remove('status-passed', 'status-failed');

        if (record.status === 'passed') {
            DOM.scoreCircle.classList.add('score-pass');
            DOM.resultStatusBadge.classList.add('status-passed');
            DOM.resultStatusBadge.innerHTML = `<i class="fa-solid fa-trophy"></i> <span>Muvaffaqiyatli topshirildi!</span>`;
            DOM.resultMessage.textContent = "Ajoyib natija! Siz DevOps standartlari bo'yicha yuqori bilim va ko'nikmalarni namoyish etdingiz.";
            triggerConfetti();
        } else if (record.status === 'disqualified') {
            DOM.scoreCircle.classList.add('score-fail');
            DOM.resultStatusBadge.classList.add('status-failed');
            DOM.resultStatusBadge.innerHTML = `<i class="fa-solid fa-ban"></i> <span>Qoidabuzarlik tufayli bekor qilindi (Yiqildi)</span>`;
            DOM.resultMessage.textContent = "Test paytida 2-marta boshqa oynaga o'tganingiz sababli test avtomatik to'xtatildi.";
        } else {
            DOM.scoreCircle.classList.add('score-fail');
            DOM.resultStatusBadge.classList.add('status-failed');
            DOM.resultStatusBadge.innerHTML = `<i class="fa-solid fa-circle-xmark"></i> <span>Sinovdan o'ta olmadingiz</span>`;
            DOM.resultMessage.textContent = "Minimal 70% (14 ta to'g'ri javob) chegarasiga yetmadi. Savollarni tahlil qilib qaytadan urinib ko'ring!";
        }

        switchView('result');
    }

    function triggerConfetti() {
        if (typeof confetti === 'function') {
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 }
            });
            setTimeout(() => {
                confetti({
                    particleCount: 50,
                    angle: 60,
                    spread: 55,
                    origin: { x: 0 }
                });
                confetti({
                    particleCount: 50,
                    angle: 120,
                    spread: 55,
                    origin: { x: 1 }
                });
            }, 300);
        }
    }

    // ========================================================
    // 12. BATAFSIL TAHLIL (REVIEW MODAL)
    // ========================================================
    function openReviewModal(record) {
        if (!record || !record.answers) return;

        DOM.reviewModalTitle.textContent = `${record.categoryTitle} - Natija Tahlili`;
        DOM.reviewModalSub.textContent = `To'plangan ball: ${record.score} / 20 (${record.percentage}%)`;
        DOM.reviewItemsContainer.innerHTML = '';

        const letters = ['A', 'B', 'C', 'D'];

        record.answers.forEach((item, idx) => {
            const reviewCard = document.createElement('div');
            reviewCard.className = 'review-item';

            const isCorrect = item.isCorrect;
            const tagClass = isCorrect ? 'tag-correct' : 'tag-wrong';
            const tagText = isCorrect ? 'To\'g\'ri' : 'Noto\'g\'ri';

            let optionsHtml = '';
            item.options.forEach((optText, optIdx) => {
                let optClass = 'opt-normal';
                let icon = '';

                if (optIdx === item.correctAnswer) {
                    optClass = 'opt-correct';
                    icon = '<i class="fa-solid fa-check"></i> ';
                } else if (optIdx === item.userChoice && !isCorrect) {
                    optClass = 'opt-user-wrong';
                    icon = '<i class="fa-solid fa-xmark"></i> ';
                }

                optionsHtml += `
                    <div class="review-opt ${optClass}">
                        <strong>${letters[optIdx]}.</strong> ${icon}${escapeHtml(optText)}
                    </div>
                `;
            });

            reviewCard.innerHTML = `
                <div class="review-item-header">
                    <span class="review-item-title">Savol #${idx + 1}</span>
                    <span class="review-result-tag ${tagClass}">${tagText}</span>
                </div>
                <p class="question-text" style="font-size: 15px; margin-bottom: 12px;">${escapeHtml(item.question)}</p>
                <div class="review-options">
                    ${optionsHtml}
                </div>
            `;

            DOM.reviewItemsContainer.appendChild(reviewCard);
        });

        openModal(DOM.reviewModal);
    }

    // ========================================================
    // 13. TESTLAR TARIXI (HISTORY MODAL)
    // ========================================================
    function openHistoryModal() {
        renderHistoryList('all');
        openModal(DOM.historyModal);
    }

    function renderHistoryList(filterCategory) {
        const history = state.userHistory || [];
        DOM.historyTotalCount.textContent = `Jami testlar: ${history.length} ta`;
        DOM.historyListContainer.innerHTML = '';

        const filtered = filterCategory === 'all'
            ? history
            : history.filter(h => h.categoryKey === filterCategory);

        if (filtered.length === 0) {
            DOM.historyListContainer.innerHTML = `
                <div style="text-align: center; padding: 40px; color: var(--text-muted);">
                    <i class="fa-solid fa-folder-open" style="font-size: 36px; margin-bottom: 12px; opacity: 0.5;"></i>
                    <p>Ushbu bo'lim bo'yicha hali testlar topshirilmagan.</p>
                </div>
            `;
            return;
        }

        filtered.forEach((h) => {
            const cat = CATEGORIES[h.categoryKey] || { icon: 'fa-solid fa-server', gradient: 'var(--accent-gradient)' };
            const card = document.createElement('div');
            card.className = 'history-card';

            const statusClass = h.status === 'passed' ? 'text-green' : 'text-red';
            const statusLabel = h.status === 'passed' ? "O'tdi" : (h.status === 'disqualified' ? "Qoidabuzarlik" : "Yiqildi");

            card.innerHTML = `
                <div class="hcard-left">
                    <div class="hcard-icon" style="background: ${cat.gradient}; color: #fff;">
                        <i class="${cat.icon}"></i>
                    </div>
                    <div class="hcard-info">
                        <h4>${h.categoryTitle}</h4>
                        <p>${h.formattedDate} | Sarflangan vaqt: ${h.timeSpent || 'N/A'}</p>
                    </div>
                </div>
                <div class="hcard-right">
                    <div class="hcard-score">
                        <div class="h-pct ${statusClass}">${h.percentage}% (${statusLabel})</div>
                        <div class="h-counts">${h.score} / ${h.total} to'g'ri</div>
                    </div>
                    <button class="btn btn-outline btn-sm btn-view-history" title="Batafsil tahlil">
                        <i class="fa-solid fa-eye"></i> Tahlil
                    </button>
                </div>
            `;

            card.querySelector('.btn-view-history').addEventListener('click', () => {
                closeModal(DOM.historyModal);
                openReviewModal(h);
            });

            DOM.historyListContainer.appendChild(card);
        });
    }

    // ========================================================
    // 14. EVENT LISTENERS
    // ========================================================
    function setupEventListeners() {
        // Navigatsiya
        DOM.brandBtn.addEventListener('click', () => switchView('home'));
        DOM.themeToggleBtn.addEventListener('click', toggleTheme);
        DOM.historyNavBtn.addEventListener('click', openHistoryModal);
        DOM.telegramAuthBtn.addEventListener('click', () => {
            showTelegramAuthMessage('');
            DOM.telegramAuthStatus.textContent = 'Ro‘yxatdan o‘tish uchun botda Start tugmasini bosing.';
            openModal(DOM.authModal);
            initTelegramWidget();
        });
        DOM.telegramRegisterBtn.addEventListener('click', beginTelegramRegistration);
        DOM.closeAuthModalBtn.addEventListener('click', () => closeModal(DOM.authModal));
        DOM.logoutBtn.addEventListener('click', logout);

        // Header Resume tugmasi
        DOM.headerResumeBtn.addEventListener('click', resumeUnfinishedTest);

        // Unfinished test banneri
        DOM.resumeUnfinishedBtn.addEventListener('click', resumeUnfinishedTest);
        DOM.cancelUnfinishedBtn.addEventListener('click', cancelUnfinishedTest);

        // Qoidalar modali
        DOM.confirmStartTestBtn.addEventListener('click', () => {
            if (state.activeCategory) {
                startNewTest(state.activeCategory.id);
            }
        });
        DOM.cancelRulesBtn.addEventListener('click', () => closeModal(DOM.rulesModal));
        DOM.closeRulesModalBtn.addEventListener('click', () => closeModal(DOM.rulesModal));

        // Test navigatsiyasi
        DOM.prevQuestionBtn.addEventListener('click', prevQuestion);
        DOM.nextQuestionBtn.addEventListener('click', nextQuestion);
        DOM.submitTestBtn.addEventListener('click', () => {
            promptSubmitConfirmation(false);
        });

        DOM.finishTestEarlyBtn.addEventListener('click', () => {
            promptSubmitConfirmation(true);
        });

        // Submit tasdiqlash modali tugmalari
        DOM.cancelConfirmSubmitBtn.addEventListener('click', () => {
            closeModal(DOM.confirmSubmitModal);
        });

        DOM.acceptConfirmSubmitBtn.addEventListener('click', () => {
            closeModal(DOM.confirmSubmitModal);
            submitTest(false);
        });

        // Klaviatura navigatsiyasi
        document.addEventListener('keydown', handleKeyDown);

        // Ogohlantirish modallari
        DOM.ackWarningBtn.addEventListener('click', () => {
            closeModal(DOM.warningModal);
        });

        DOM.disqualifiedResultBtn.addEventListener('click', () => {
            closeModal(DOM.disqualifiedModal);
            submitTest(true);
        });

        // Natija ekrani tugmalari
        DOM.reviewMistakesBtn.addEventListener('click', () => {
            if (state.lastTestRecord) {
                openReviewModal(state.lastTestRecord);
            }
        });

        DOM.retestCategoryBtn.addEventListener('click', () => {
            if (state.lastTestRecord) {
                startNewTest(state.lastTestRecord.categoryKey);
            }
        });

        DOM.returnHomeBtn.addEventListener('click', () => switchView('home'));

        // Review modal yopish
        DOM.closeReviewModalBtn.addEventListener('click', () => closeModal(DOM.reviewModal));
        DOM.closeReviewFooterBtn.addEventListener('click', () => closeModal(DOM.reviewModal));

        // Tarix modali
        DOM.closeHistoryModalBtn.addEventListener('click', () => closeModal(DOM.historyModal));
        DOM.closeHistoryFooterBtn.addEventListener('click', () => closeModal(DOM.historyModal));
        DOM.historyCategoryFilter.addEventListener('change', (e) => {
            renderHistoryList(e.target.value);
        });

        // Auth modal yopish
        DOM.closeAuthModalBtn.addEventListener('click', () => closeModal(DOM.authModal));
    }

    function promptSubmitConfirmation(isEarlyFinish = false) {
        if (!state.currentTest) return;

        const answered = state.currentTest.userAnswers.filter(a => a !== null).length;
        const unanswered = 20 - answered;

        if (isEarlyFinish) {
            DOM.confirmModalTitle.textContent = "Testni muddatidan oldin yakunlash";
            DOM.confirmSubmitText.innerHTML = `Siz testni muddatidan oldin tugatmoqchisiz.<br>Hozirgacha <strong>${answered} ta</strong> savolga javob berildi, <strong>${unanswered} ta</strong> savol javobsiz qoladi.<br><br>Haqiqatan ham testni topshirishni tasdiqlaysizmi?`;
        } else {
            DOM.confirmModalTitle.textContent = "Testni topshirish";
            if (unanswered > 0) {
                DOM.confirmSubmitText.innerHTML = `Diqqat! Siz hali <strong>${unanswered} ta</strong> savolga javob bermadingiz.<br>Javob berilgan: <strong>${answered} / 20</strong>.<br><br>Testingizni baribir topshirishni tasdiqlaysizmi?`;
            } else {
                DOM.confirmSubmitText.innerHTML = `Barcha <strong>20 ta</strong> savolga javob berildi.<br><br>Testingizni topshirishni va natijalarni hisoblashni tasdiqlaysizmi?`;
            }
        }

        openModal(DOM.confirmSubmitModal);
    }

    function handleKeyDown(e) {
        if (!state.currentTest || !DOM.testView.classList.contains('active')) return;
        // Agar biror modal ochiq bo'lsa klaviatura buyruqlarini cheklash
        if (!DOM.warningModal.classList.contains('hidden') || 
            !DOM.disqualifiedModal.classList.contains('hidden') ||
            !DOM.confirmSubmitModal.classList.contains('hidden')) {
            return;
        }

        const key = e.key.toLowerCase();
        if (key === 'arrowleft') {
            e.preventDefault();
            prevQuestion();
        } else if (key === 'arrowright') {
            e.preventDefault();
            nextQuestion();
        } else if (key === 'a' || key === '1') {
            e.preventDefault();
            selectOption(0);
        } else if (key === 'b' || key === '2') {
            e.preventDefault();
            selectOption(1);
        } else if (key === 'c' || key === '3') {
            e.preventDefault();
            selectOption(2);
        } else if (key === 'd' || key === '4') {
            e.preventDefault();
            selectOption(3);
        } else if (key === 'enter') {
            if (state.currentTest.currentIndex === 19) {
                promptSubmitConfirmation(false);
            }
        }
    }

    // ========================================================
    // 15. YORDAMCHI FUNKSIYALAR
    // ========================================================
    function switchView(viewName) {
        DOM.homeView.classList.remove('active');
        DOM.testView.classList.remove('active');
        DOM.resultView.classList.remove('active');

        DOM.homeView.classList.add('hidden');
        DOM.testView.classList.add('hidden');
        DOM.resultView.classList.add('hidden');

        if (viewName === 'home') {
            DOM.homeView.classList.remove('hidden');
            DOM.homeView.classList.add('active');
            renderCategoryCards();
            updateStatsStrip();
            checkForUnfinishedTest();
        } else if (viewName === 'test') {
            DOM.testView.classList.remove('hidden');
            DOM.testView.classList.add('active');
        } else if (viewName === 'result') {
            DOM.resultView.classList.remove('hidden');
            DOM.resultView.classList.add('active');
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function openModal(modalEl) {
        if (modalEl) modalEl.classList.remove('hidden');
    }

    function closeModal(modalEl) {
        if (modalEl) modalEl.classList.add('hidden');
    }

    function shuffleArray(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    function escapeHtml(text) {
        if (!text) return '';
        return text
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    // Dasturni ishga tushirish
    window.addEventListener('DOMContentLoaded', init);
})();
