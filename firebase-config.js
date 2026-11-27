// Auth va natijalar API orqali serverda boshqariladi. Telegram bot tokeni browserga berilmaydi.
(function () {
    const USER_KEY = 'devops_current_user';
    const TOKEN_KEY = 'devops_session_token';
    const PROFILE_PREFIX = 'devops_profile_';
    let authCallback = null;

    function getToken() { return localStorage.getItem(TOKEN_KEY); }
    async function api(path, options = {}) {
        const response = await fetch(`/api${path}`, {
            ...options,
            headers: {
                'content-type': 'application/json',
                ...(getToken() ? { authorization: `Bearer ${getToken()}` } : {}),
                ...(options.headers || {})
            }
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(data.error || 'Server bilan bog‘lanishda xatolik');
        return data;
    }

    window.DevOpsAuth = {
        async getTelegramConfig() { return api('/auth/telegram/config'); },
        async startTelegramRegistration(name) { return api('/auth/telegram/start', { method: 'POST', body: JSON.stringify({ name }) }); },
        async completeTelegramRegistration(nonce) {
            const result = await api('/auth/telegram/complete', { method: 'POST', body: JSON.stringify({ nonce }) });
            if (result.pending) return result;
            localStorage.setItem(TOKEN_KEY, result.token);
            localStorage.setItem(USER_KEY, JSON.stringify(result.user));
            if (authCallback) authCallback(result.user);
            return result.user;
        },
        async loginWithTelegramWidget(data) {
            const result = await api('/auth/telegram/widget', { method: 'POST', body: JSON.stringify(data) });
            localStorage.setItem(TOKEN_KEY, result.token);
            localStorage.setItem(USER_KEY, JSON.stringify(result.user));
            if (authCallback) authCallback(result.user);
            return result.user;
        },
        onAuthStateChanged(callback) {
            authCallback = callback;
            try {
                const user = JSON.parse(localStorage.getItem(USER_KEY) || 'null');
                if (user && getToken()) callback(user);
                else { localStorage.removeItem(USER_KEY); localStorage.removeItem(TOKEN_KEY); callback(null); }
            } catch (_) { callback(null); }
        },
        async signOut() {
            const user = this.getCurrentUser();
            if (user) localStorage.removeItem(PROFILE_PREFIX + user.uid);
            localStorage.removeItem(USER_KEY);
            localStorage.removeItem(TOKEN_KEY);
            localStorage.removeItem('devops_active_test_' + (user && user.uid));
            if (authCallback) authCallback(null);
            return true;
        },
        getCurrentUser() {
            try { return JSON.parse(localStorage.getItem(USER_KEY) || 'null'); } catch (_) { return null; }
        }
    };

    window.DevOpsDB = {
        async saveTestResult(userId, testRecord) {
            try {
                const existing = JSON.parse(localStorage.getItem('devops_test_history_' + userId) || '[]');
                existing.unshift(testRecord);
                localStorage.setItem('devops_test_history_' + userId, JSON.stringify(existing));
            } catch (error) { console.error('Local history error:', error); }
            try {
                const total = Number(testRecord.total || 20);
                const score = Number(testRecord.score || 0);
                await api('/attempts', { method: 'POST', body: JSON.stringify({ test_name: testRecord.categoryKey || testRecord.category || 'test', score, total, answers: testRecord }) });
            } catch (error) { console.warn('Server natija saqlash xatosi:', error.message); }
        },
        async getTestHistory(userId) {
            try {
                const remote = await api('/attempts');
                localStorage.setItem('devops_test_history_' + userId, JSON.stringify(remote));
                return remote;
            } catch (error) {
                console.warn('Server tarixini yuklash xatosi:', error.message);
                try { return JSON.parse(localStorage.getItem('devops_test_history_' + userId) || '[]'); } catch (_) { return []; }
            }
        },
        async getUsedQuestions(userId) {
            try { return JSON.parse(localStorage.getItem('devops_used_questions_' + userId) || '{}'); } catch (_) { return {}; }
        },
        async saveUsedQuestions(userId, category, usedIds) {
            const map = await this.getUsedQuestions(userId);
            map[category] = usedIds;
            localStorage.setItem('devops_used_questions_' + userId, JSON.stringify(map));
        },
        saveActiveTest(userId, testState) {
            try { localStorage.setItem('devops_active_test_' + userId, JSON.stringify(testState)); } catch (error) { console.error(error); }
        },
        getActiveTest(userId) {
            try { return JSON.parse(localStorage.getItem('devops_active_test_' + userId) || 'null'); } catch (_) { return null; }
        },
        clearActiveTest(userId) { localStorage.removeItem('devops_active_test_' + userId); }
    };

    window.addEventListener('message', async (event) => {
        if (event.origin !== 'https://oauth.telegram.org' || !event.data || event.data.event !== 'auth') return;
        try {
            const user = await window.DevOpsAuth.loginWithTelegramWidget(event.data.data);
            if (user) window.dispatchEvent(new CustomEvent('telegram-auth-success', { detail: user }));
        } catch (error) {
            window.dispatchEvent(new CustomEvent('telegram-auth-error', { detail: error.message }));
        }
    });
})();
