// ========================================================
// DevOps Test Platformasi - Firebase Konfiguratsiyasi
// ========================================================

/**
 * Haqiqiy Firebase loyihangiz ma'lumotlarini quyidagi obyektga kiriting.
 * Firebase Console (https://console.firebase.google.com/) da loyiha ochib,
 * Authentication (Google provider) va Cloud Firestore ni yoqing.
 */
window.FIREBASE_CONFIG = {
    apiKey: "YOUR_API_KEY_HERE",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

(function () {
    const isConfigured = window.FIREBASE_CONFIG &&
        window.FIREBASE_CONFIG.apiKey &&
        window.FIREBASE_CONFIG.apiKey !== "YOUR_API_KEY_HERE" &&
        typeof firebase !== "undefined";

    let auth = null;
    let db = null;
    let googleProvider = null;

    if (isConfigured) {
        try {
            firebase.initializeApp(window.FIREBASE_CONFIG);
            auth = firebase.auth();
            db = firebase.firestore();
            googleProvider = new firebase.auth.GoogleAuthProvider();
            googleProvider.setCustomParameters({ prompt: 'select_account' });
            console.log("%c[Firebase] Haqiqiy Firebase muvaffaqiyatli ulandi!", "color: #10b981; font-weight: bold;");
        } catch (e) {
            console.warn("[Firebase] Ulanishda xatolik yuz berdi, demo/local rejimga o'tildi:", e);
        }
    } else {
        console.log("%c[DevOps Platform] Demo/Mahalliy rejim faol (Firebase kalitlari kiritilmagan bo'lsa ham barcha funksiyalar to'liq ishlaydi).", "color: #3b82f6; font-weight: bold;");
    }

    // LocalStorage yordamchi funksiyalari (offline yoki demo uchun)
    const LOCAL_KEYS = {
        USER: 'devops_current_user',
        ACCOUNTS: 'devops_registered_accounts',
        HISTORY: 'devops_test_history',
        PROGRESS: 'devops_used_questions',
        ACTIVE_TEST: 'devops_active_test_state'
    };

    let authCallback = null;

    window.DevOpsAuth = {
        isLiveFirebase: Boolean(auth && db),

        // Telefon orqali ro'yxatdan o'tish (Ism, Familiya, Telefon, Parol)
        async register({ firstName, lastName, phone, password }) {
            const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
            if (!cleanPhone || cleanPhone.length < 9) {
                throw new Error("Telefon raqami noto'g'ri kiritildi (kamida 9 ta raqam bo'lishi kerak)");
            }
            if (!password || password.length < 4) {
                throw new Error("Parol kamida 4 ta belgidan iborat bo'lishi kerak");
            }
            if (!firstName || !firstName.trim() || !lastName || !lastName.trim()) {
                throw new Error("Ism va familiyangizni to'liq kiriting");
            }

            const accounts = JSON.parse(localStorage.getItem(LOCAL_KEYS.ACCOUNTS) || '{}');
            if (accounts[cleanPhone]) {
                throw new Error("Ushbu telefon raqam bilan allaqachon akkaunt ochilgan. Kirish bo'limidan foydalaning!");
            }

            const fName = firstName.trim();
            const lName = lastName.trim();
            const userData = {
                uid: 'user_' + cleanPhone,
                firstName: fName,
                lastName: lName,
                displayName: `${fName} ${lName}`,
                phone: cleanPhone,
                email: cleanPhone, // telefon raqami identifikator sifatida
                password: password, // Foydalanuvchi talabi bo'yicha parollar saqlanadi
                photoURL: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(fName + '_' + lName)}`,
                isDemo: false,
                createdAt: new Date().toISOString()
            };

            accounts[cleanPhone] = userData;
            localStorage.setItem(LOCAL_KEYS.ACCOUNTS, JSON.stringify(accounts));
            localStorage.setItem(LOCAL_KEYS.USER, JSON.stringify(userData));

            // Agar Firestore ulangan bo'lsa
            if (this.isLiveFirebase && db) {
                try {
                    await db.collection("accounts").doc(cleanPhone).set(userData);
                } catch (e) {
                    console.warn("Firestore ga akkaunt saqlashda xatolik:", e);
                }
            }

            if (authCallback) authCallback(userData);
            return userData;
        },

        // Telefon va parol orqali tizimga kirish
        async login({ phone, password }) {
            const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
            if (!cleanPhone) {
                throw new Error("Telefon raqamingizni kiriting");
            }
            if (!password) {
                throw new Error("Parolni kiriting");
            }

            let accounts = JSON.parse(localStorage.getItem(LOCAL_KEYS.ACCOUNTS) || '{}');

            // Agar Firestore ulangan bo'lsa, undan ham tekshiramiz
            if (this.isLiveFirebase && db && !accounts[cleanPhone]) {
                try {
                    const doc = await db.collection("accounts").doc(cleanPhone).get();
                    if (doc.exists) {
                        accounts[cleanPhone] = doc.data();
                        localStorage.setItem(LOCAL_KEYS.ACCOUNTS, JSON.stringify(accounts));
                    }
                } catch (e) {
                    console.warn("Firestore dan akkaunt qidirishda xatolik:", e);
                }
            }

            const user = accounts[cleanPhone];
            if (!user) {
                throw new Error("Bunday telefon raqamga ega akkaunt topilmadi. Avval ro'yxatdan o'ting!");
            }
            if (user.password !== password) {
                throw new Error("Kiritilgan parol noto'g'ri!");
            }

            localStorage.setItem(LOCAL_KEYS.USER, JSON.stringify(user));
            if (authCallback) authCallback(user);
            return user;
        },

        // Autentifikatsiya holatini kuzatish
        onAuthStateChanged(callback) {
            authCallback = callback;
            if (this.isLiveFirebase && auth) {
                auth.onAuthStateChanged((user) => {
                    if (user) {
                        const userData = {
                            uid: user.uid,
                            displayName: user.displayName || "DevOps Muhandisi",
                            email: user.email,
                            photoURL: user.photoURL || "https://api.dicebear.com/7.x/bottts/svg?seed=" + user.uid,
                            isDemo: false
                        };
                        localStorage.setItem(LOCAL_KEYS.USER, JSON.stringify(userData));
                        callback(userData);
                    } else {
                        // Agar Firebase dan chiqsa, local storage ni ham tekshiramiz
                        const localUser = localStorage.getItem(LOCAL_KEYS.USER);
                        if (localUser) {
                            try {
                                const parsed = JSON.parse(localUser);
                                if (parsed && parsed.isDemo) {
                                    callback(parsed);
                                    return;
                                }
                            } catch (_) {}
                        }
                        callback(null);
                    }
                });
            } else {
                // Demo rejimda local saqlangan foydalanuvchini tekshirish
                const raw = localStorage.getItem(LOCAL_KEYS.USER);
                if (raw) {
                    try {
                        callback(JSON.parse(raw));
                        return;
                    } catch (_) {}
                }
                callback(null);
            }
        },

        // Google orqali kirish
        async signInWithGoogle() {
            if (this.isLiveFirebase && auth && googleProvider) {
                try {
                    const result = await auth.signInWithPopup(googleProvider);
                    const user = result.user;
                    const userData = {
                        uid: user.uid,
                        displayName: user.displayName || "DevOps Muhandisi",
                        email: user.email,
                        photoURL: user.photoURL || "https://api.dicebear.com/7.x/bottts/svg?seed=" + user.uid,
                        isDemo: false
                    };
                    localStorage.setItem(LOCAL_KEYS.USER, JSON.stringify(userData));
                    if (authCallback) authCallback(userData);
                    return userData;
                } catch (err) {
                    console.error("Firebase Google SignIn xatosi:", err);
                    throw err;
                }
            } else {
                // Demo Google hisobi bilan kirish (Firebase sozlanmagan bo'lsa)
                const demoUser = {
                    uid: "demo-google-user-devops",
                    displayName: "DevOps Muhandisi (Google)",
                    email: "devops.engineer@gmail.com",
                    photoURL: "https://api.dicebear.com/7.x/avataaars/svg?seed=DevOpsHero",
                    isDemo: true
                };
                localStorage.setItem(LOCAL_KEYS.USER, JSON.stringify(demoUser));
                if (authCallback) authCallback(demoUser);
                return demoUser;
            }
        },

        // Chiqish (Logout)
        async signOut() {
            if (this.isLiveFirebase && auth) {
                try {
                    await auth.signOut();
                } catch (e) {
                    console.warn(e);
                }
            }
            localStorage.removeItem(LOCAL_KEYS.USER);
            localStorage.removeItem(LOCAL_KEYS.ACTIVE_TEST);
            if (authCallback) authCallback(null);
            return true;
        },

        getCurrentUser() {
            try {
                const raw = localStorage.getItem(LOCAL_KEYS.USER);
                return raw ? JSON.parse(raw) : null;
            } catch (_) {
                return null;
            }
        }
    };

    window.DevOpsDB = {
        // Tarixni saqlash
        async saveTestResult(userId, testRecord) {
            // LocalStorage ga darhol saqlash
            try {
                const existing = JSON.parse(localStorage.getItem(LOCAL_KEYS.HISTORY + '_' + userId) || '[]');
                existing.unshift(testRecord);
                localStorage.setItem(LOCAL_KEYS.HISTORY + '_' + userId, JSON.stringify(existing));
            } catch (err) {
                console.error("Local history error:", err);
            }

            // Agar Firestore faol bo'lsa, sinxronizatsiya qilish
            if (window.DevOpsAuth.isLiveFirebase && db) {
                try {
                    await db.collection("users").doc(userId).collection("history").add({
                        ...testRecord,
                        createdAt: firebase.firestore.FieldValue.serverTimestamp()
                    });
                } catch (err) {
                    console.warn("Firestore ga yozishda xatolik:", err);
                }
            }
        },

        // Tarixni yuklash
        async getTestHistory(userId) {
            let records = [];
            // Avval LocalStorage dan tezkor o'qish
            try {
                records = JSON.parse(localStorage.getItem(LOCAL_KEYS.HISTORY + '_' + userId) || '[]');
            } catch (_) {}

            // Agar Firestore ulangan bo'lsa, undan ham tekshirib yangilaymiz
            if (window.DevOpsAuth.isLiveFirebase && db) {
                try {
                    const snap = await db.collection("users").doc(userId).collection("history")
                        .orderBy("createdAt", "desc")
                        .limit(50)
                        .get();
                    if (!snap.empty) {
                        const remoteRecords = [];
                        snap.forEach(doc => {
                            const d = doc.data();
                            remoteRecords.push({ id: doc.id, ...d });
                        });
                        records = remoteRecords;
                        localStorage.setItem(LOCAL_KEYS.HISTORY + '_' + userId, JSON.stringify(records));
                    }
                } catch (e) {
                    console.warn("Firestore dan o'qishda xatolik:", e);
                }
            }
            return records;
        },

        // Ishlatilgan savollar ro'yxatini yuklash (140 ta savol aylanmasi uchun)
        async getUsedQuestions(userId) {
            let map = {};
            try {
                map = JSON.parse(localStorage.getItem(LOCAL_KEYS.PROGRESS + '_' + userId) || '{}');
            } catch (_) {}

            if (window.DevOpsAuth.isLiveFirebase && db) {
                try {
                    const doc = await db.collection("users").doc(userId).collection("meta").doc("progress").get();
                    if (doc.exists) {
                        map = doc.data() || {};
                        localStorage.setItem(LOCAL_KEYS.PROGRESS + '_' + userId, JSON.stringify(map));
                    }
                } catch (e) {
                    console.warn("Firestore progress xatosi:", e);
                }
            }
            return map;
        },

        // Ishlatilgan savollar ro'yxatini yangilash
        async saveUsedQuestions(userId, category, usedIds) {
            let map = {};
            try {
                map = JSON.parse(localStorage.getItem(LOCAL_KEYS.PROGRESS + '_' + userId) || '{}');
            } catch (_) {}
            map[category] = usedIds;
            localStorage.setItem(LOCAL_KEYS.PROGRESS + '_' + userId, JSON.stringify(map));

            if (window.DevOpsAuth.isLiveFirebase && db) {
                try {
                    await db.collection("users").doc(userId).collection("meta").doc("progress").set(
                        { [category]: usedIds },
                        { merge: true }
                    );
                } catch (e) {
                    console.warn("Firestore progress saqlash xatosi:", e);
                }
            }
        },

        // Davom ettirish (Active Test State)
        saveActiveTest(userId, testState) {
            try {
                localStorage.setItem(LOCAL_KEYS.ACTIVE_TEST + '_' + userId, JSON.stringify(testState));
            } catch (e) {
                console.error("Active test save error:", e);
            }
        },

        getActiveTest(userId) {
            try {
                const raw = localStorage.getItem(LOCAL_KEYS.ACTIVE_TEST + '_' + userId);
                return raw ? JSON.parse(raw) : null;
            } catch (_) {
                return null;
            }
        },

        clearActiveTest(userId) {
            try {
                localStorage.removeItem(LOCAL_KEYS.ACTIVE_TEST + '_' + userId);
            } catch (_) {}
        }
    };
})();
