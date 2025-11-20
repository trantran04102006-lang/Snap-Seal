// main.js
document.addEventListener("DOMContentLoaded", () => {
    const navToggle = document.getElementById("navToggle");
    const mobileNav = document.getElementById("mobileNav");

    // Bật / tắt menu mobile
    if (navToggle && mobileNav) {
        navToggle.addEventListener("click", () => {
            mobileNav.classList.toggle("hidden");
        });
    }

    // === TOAST THÔNG BÁO ĐẸP ===
    function createToast(message, type = "info") {
        const container = document.getElementById("toastContainer");
        if (!container) {
            alert(message);
            return;
        }

        const toast = document.createElement("div");
        toast.className = `toast toast-${type}`;
        toast.textContent = message;

        container.appendChild(toast);

        requestAnimationFrame(() => {
            toast.classList.add("show");
        });

        setTimeout(() => {
            toast.classList.remove("show");
            setTimeout(() => {
                toast.remove();
            }, 200);
        }, 3000);
    }

    // cho các file khác dùng
    window.showToast = createToast;

    // === CHAT TƯ VẤN (demo) ===
    const chatToggle = document.getElementById("chatToggle");
    const chatBox = document.getElementById("chatBox");
    const chatClose = document.getElementById("chatClose");
    const chatForm = document.getElementById("chatForm");
    const chatInput = document.getElementById("chatInput");
    const chatMessages = document.getElementById("chatMessages");

    function openChat() {
        if (chatBox) chatBox.classList.remove("hidden");
    }

    function closeChat() {
        if (chatBox) chatBox.classList.add("hidden");
    }

    if (chatToggle) {
        chatToggle.addEventListener("click", () => {
            if (chatBox && chatBox.classList.contains("hidden")) {
                openChat();
            } else {
                closeChat();
            }
        });
    }

    if (chatClose) {
        chatClose.addEventListener("click", closeChat);
    }

    if (chatForm && chatInput && chatMessages) {
        chatForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const text = chatInput.value.trim();
            if (!text) return;

            // message user
            const userMsg = document.createElement("div");
            userMsg.className = "chat-message chat-message-user";
            userMsg.textContent = text;
            chatMessages.appendChild(userMsg);

            chatInput.value = "";
            chatMessages.scrollTop = chatMessages.scrollHeight;

            // bot reply demo
            const botMsg = document.createElement("div");
            botMsg.className = "chat-message chat-message-bot";
            botMsg.textContent = "Cảm ơn bạn, Snap&Seal sẽ trả lời câu hỏi này trong phiên bản thật. Hiện tại đây là bản demo 💗";
            setTimeout(() => {
                chatMessages.appendChild(botMsg);
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }, 600);
        });
    }

    console.log("main.js loaded");
});
