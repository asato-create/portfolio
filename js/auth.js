/**
 * Webポートフォリオ - 認証 & サイト保護管理 (オプトイン / 利便性重視)
 */
const SITE_PASSWORD = "portfolio2026";
const AUTH_LOCK_KEY = "portfolio_site_is_locked";

// ロック状態確認
function checkAuthStatus() {
    const isLocked = localStorage.getItem(AUTH_LOCK_KEY) === "true";
    const gateOverlay = document.getElementById("auth-gate");
    const lockBtnText = document.getElementById("lock-btn-text");

    if (isLocked) {
        if (gateOverlay) {
            gateOverlay.classList.remove("hidden");
            gateOverlay.setAttribute("aria-hidden", "false");
        }
        document.body.classList.add("lock-scroll");
        if (lockBtnText) lockBtnText.textContent = "解除中";
    } else {
        if (gateOverlay) {
            gateOverlay.classList.add("hidden");
            gateOverlay.setAttribute("aria-hidden", "true");
        }
        document.body.classList.remove("lock-scroll");
        if (lockBtnText) lockBtnText.textContent = "保護";
    }
}

// 認証実行
function handleLogin(e) {
    if (e) e.preventDefault();
    const pwdInput = document.getElementById("gate-password-input");
    const errorMsg = document.getElementById("gate-error-message");
    const inputVal = pwdInput ? pwdInput.value.trim() : "";

    if (inputVal === SITE_PASSWORD) {
        if (errorMsg) errorMsg.classList.add("hidden");
        localStorage.setItem(AUTH_LOCK_KEY, "false");
        checkAuthStatus();
        if (pwdInput) pwdInput.value = "";
    } else {
        if (errorMsg) {
            errorMsg.textContent = "パスワードが正しくありません。再度お試しください。";
            errorMsg.classList.remove("hidden");
        }
        if (pwdInput) {
            pwdInput.focus();
            pwdInput.select();
        }
    }
}

// スキップ閲覧（デモ用）
function skipLogin() {
    localStorage.setItem(AUTH_LOCK_KEY, "false");
    checkAuthStatus();
}

// サイトを手動ロック
function toggleSiteLock() {
    const currentLocked = localStorage.getItem(AUTH_LOCK_KEY) === "true";
    if (currentLocked) {
        // 現在ロック中
        checkAuthStatus();
    } else {
        const confirmLock = confirm("ポートフォリオをパスワード保護状態（ロック）にしますか？\n（初期解除パスワード: portfolio2026）");
        if (confirmLock) {
            localStorage.setItem(AUTH_LOCK_KEY, "true");
            checkAuthStatus();
        }
    }
}

// パスワード表示切り替え
function togglePasswordVisibility() {
    const pwdInput = document.getElementById("gate-password-input");
    if (!pwdInput) return;
    pwdInput.type = pwdInput.type === "password" ? "text" : "password";
}

document.addEventListener("DOMContentLoaded", () => {
    // 初回訪問時はオープン状態（未設定時は false）
    if (localStorage.getItem(AUTH_LOCK_KEY) === null) {
        localStorage.setItem(AUTH_LOCK_KEY, "false");
    }

    const authForm = document.getElementById("auth-gate-form");
    if (authForm) {
        authForm.addEventListener("submit", handleLogin);
    }

    const toggleVisBtn = document.getElementById("toggle-password-visibility");
    if (toggleVisBtn) {
        toggleVisBtn.addEventListener("click", togglePasswordVisibility);
    }

    const lockBtn = document.getElementById("lock-site-btn");
    if (lockBtn) {
        lockBtn.addEventListener("click", toggleSiteLock);
    }

    const skipBtn = document.getElementById("auth-skip-btn");
    if (skipBtn) {
        skipBtn.addEventListener("click", skipLogin);
    }

    checkAuthStatus();
});
