/**
 * Webポートフォリオ - セッション認証管理
 * ブラウザを閉じるとセッションが破棄され、次回アクセス時に再度ログインが必要になります。
 */
const SITE_PASSWORD = "Qxzd8FD7CV@Yn$h";
const AUTH_SESSION_KEY = "portfolio_authenticated";

// 認証状態の確認・反映
function checkAuthStatus() {
    const isAuthenticated = sessionStorage.getItem(AUTH_SESSION_KEY) === "true";
    const gateOverlay = document.getElementById("auth-gate");

    if (isAuthenticated) {
        if (gateOverlay) {
            gateOverlay.classList.add("hidden");
            gateOverlay.setAttribute("aria-hidden", "true");
        }
        document.body.classList.remove("lock-scroll");
    } else {
        if (gateOverlay) {
            gateOverlay.classList.remove("hidden");
            gateOverlay.setAttribute("aria-hidden", "false");
        }
        document.body.classList.add("lock-scroll");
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
        sessionStorage.setItem(AUTH_SESSION_KEY, "true");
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

// パスワード表示切り替え
function togglePasswordVisibility() {
    const pwdInput = document.getElementById("gate-password-input");
    if (!pwdInput) return;
    pwdInput.type = pwdInput.type === "password" ? "text" : "password";
}

// 初期化
document.addEventListener("DOMContentLoaded", () => {
    // 過去のローカルストレージ設定が残っていれば整理
    if (localStorage.getItem("portfolio_site_is_locked") !== null) {
        localStorage.removeItem("portfolio_site_is_locked");
    }

    const authForm = document.getElementById("auth-gate-form");
    if (authForm) {
        authForm.addEventListener("submit", handleLogin);
    }

    const toggleVisBtn = document.getElementById("toggle-password-visibility");
    if (toggleVisBtn) {
        toggleVisBtn.addEventListener("click", togglePasswordVisibility);
    }

    checkAuthStatus();
});

// スクリプト読み込み時点でも即座に状態反映
checkAuthStatus();
