// auth.js
document.addEventListener("DOMContentLoaded", () => {
    const loginBtn = document.getElementById("loginBtn");
    const mobileLoginBtn = document.getElementById("mobileLoginBtn");
    const heroLoginBtn = document.getElementById("heroLoginBtn");

    const authModal = document.getElementById("authModal");
    const authBackdrop = document.getElementById("authBackdrop");
    const authCloseBtn = document.getElementById("authCloseBtn");

    const authTabs = document.querySelectorAll(".auth-tab");
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const switchLinks = document.querySelectorAll(".auth-link");

    const loginEmail = document.getElementById("loginEmail");
    const loginPassword = document.getElementById("loginPassword");

    const registerName = document.getElementById("registerName");
    const registerEmail = document.getElementById("registerEmail");
    const registerPassword = document.getElementById("registerPassword");
    const registerPasswordConfirm = document.getElementById("registerPasswordConfirm");

    const USERS_KEY = "snapnseal_users";

    function loadUsers() {
        try {
            return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
        } catch {
            return [];
        }
    }

    function saveUsers(users) {
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }

    function openModal(tab = "login") {
        if (!authModal) return;
        authModal.classList.add("show");
        showTab(tab);
    }

    function closeModal() {
        if (!authModal) return;
        authModal.classList.remove("show");
    }

    function showTab(tabName) {
        if (!loginForm || !registerForm) return;

        authTabs.forEach((tab) => {
            tab.classList.toggle("active", tab.dataset.tab === tabName);
        });

        if (tabName === "login") {
            loginForm.classList.remove("hidden");
            registerForm.classList.add("hidden");
        } else {
            registerForm.classList.remove("hidden");
            loginForm.classList.add("hidden");
        }
    }

    // mở modal
    [loginBtn, mobileLoginBtn, heroLoginBtn].forEach((btn) => {
        if (btn) {
            btn.addEventListener("click", () => openModal("login"));
        }
    });

    // đóng modal
    if (authCloseBtn) authCloseBtn.addEventListener("click", closeModal);
    if (authBackdrop) authBackdrop.addEventListener("click", closeModal);

    // đổi tab
    authTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            showTab(tab.dataset.tab);
        });
    });

    switchLinks.forEach((link) => {
        link.addEventListener("click", () => {
            const t = link.dataset.switch;
            showTab(t);
        });
    });

    // Đăng ký
    if (registerForm) {
        registerForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = registerName.value.trim();
            const email = registerEmail.value.trim().toLowerCase();
            const pass = registerPassword.value;
            const pass2 = registerPasswordConfirm.value;

            if (pass !== pass2) {
                window.showToast
                    ? showToast("Mật khẩu nhập lại không khớp!", "error")
                    : alert("Mật khẩu nhập lại không khớp!");
                return;
            }

            const users = loadUsers();
            if (users.find((u) => u.email === email)) {
                window.showToast
                    ? showToast("Email này đã tồn tại. Vui lòng dùng email khác hoặc đăng nhập.", "error")
                    : alert("Email này đã tồn tại. Vui lòng dùng email khác hoặc đăng nhập.");
                return;
            }

            users.push({ name, email, password: pass });
            saveUsers(users);

            window.showToast
                ? showToast("Đăng ký thành công! Hãy đăng nhập nhé 💗", "success")
                : alert("Đăng ký thành công! Hãy đăng nhập nhé 💗");

            showTab("login");
            registerForm.reset();
        });
    }

    // Đăng nhập
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const email = loginEmail.value.trim().toLowerCase();
            const pass = loginPassword.value;

            const users = loadUsers();
            const user = users.find((u) => u.email === email && u.password === pass);

            if (!user) {
                window.showToast
                    ? showToast("Sai email hoặc mật khẩu, vui lòng thử lại.", "error")
                    : alert("Sai email hoặc mật khẩu, vui lòng thử lại.");
                return;
            }

            window.showToast
                ? showToast(`Xin chào ${user.name}!`, "success")
                : alert(`Xin chào ${user.name}!`);

            closeModal();
            loginForm.reset();
        });
    }

    console.log("auth.js loaded");
});
