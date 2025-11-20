// cart.js
document.addEventListener("DOMContentLoaded", () => {
    const cartCountEl = document.getElementById("cartCount");
    const addButtons = document.querySelectorAll(".btn-add-cart");
    const cartButton = document.getElementById("cartButton");

    const CART_KEY = "snapnseal_cart";

    function loadCart() {
        try {
            return JSON.parse(localStorage.getItem(CART_KEY)) || [];
        } catch {
            return [];
        }
    }

    function saveCart(cart) {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
    }

    function getTotalQuantity(cart) {
        return cart.reduce((sum, item) => sum + item.quantity, 0);
    }

    function updateCartCount() {
        const cart = loadCart();
        const total = getTotalQuantity(cart);
        if (cartCountEl) {
            cartCountEl.textContent = total.toString();
        }
    }

    function addToCart(productName) {
        const cart = loadCart();
        const existing = cart.find((item) => item.name === productName);

        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ name: productName, quantity: 1 });
        }

        saveCart(cart);
        updateCartCount();

        window.showToast
            ? showToast(`Đã thêm "${productName}" vào giỏ.`, "success")
            : alert(`Đã thêm "${productName}" vào giỏ.`);
    }

    // Gắn event cho nút "Thêm vào giỏ" (ở index.html)
    addButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const productName = btn.dataset.product || "Sản phẩm";
            addToCart(productName);
        });
    });

    // Bấm icon giỏ hàng -> sang trang cart.html
    if (cartButton) {
        cartButton.addEventListener("click", () => {
            window.location.href = "cart.html";
        });
    }

    // ========== PHẦN DÀNH CHO TRANG cart.html ==========
    const cartItemsContainer = document.getElementById("cartItems");
    const cartEmpty = document.getElementById("cartEmpty");
    const cartSummary = document.getElementById("cartSummary");
    const cartTotalItems = document.getElementById("cartTotalItems");

    function renderCartPage() {
        if (!cartItemsContainer || !cartEmpty || !cartSummary || !cartTotalItems) return;

        const cart = loadCart();

        if (!cart.length) {
            cartEmpty.classList.remove("hidden");
            cartSummary.classList.add("hidden");
            cartTotalItems.textContent = "0";
            return;
        }

        cartEmpty.classList.add("hidden");
        cartSummary.classList.remove("hidden");

        cartItemsContainer.innerHTML = "";

        cart.forEach((item, index) => {
            const tr = document.createElement("tr");

            const tdName = document.createElement("td");
            tdName.textContent = item.name;

            const tdQty = document.createElement("td");
            tdQty.textContent = item.quantity;

            const tdActions = document.createElement("td");
            const removeBtn = document.createElement("button");
            removeBtn.textContent = "Xóa";
            removeBtn.className = "btn-text cart-remove";
            removeBtn.addEventListener("click", () => {
                removeItem(index);
            });
            tdActions.appendChild(removeBtn);

            tr.appendChild(tdName);
            tr.appendChild(tdQty);
            tr.appendChild(tdActions);
            cartItemsContainer.appendChild(tr);
        });

        cartTotalItems.textContent = getTotalQuantity(cart).toString();
    }

    function removeItem(index) {
        const cart = loadCart();
        cart.splice(index, 1);
        saveCart(cart);
        updateCartCount();
        renderCartPage();

        window.showToast
            ? showToast("Đã xóa sản phẩm khỏi giỏ hàng.", "info")
            : alert("Đã xóa sản phẩm khỏi giỏ hàng.");
    }

    // Khi load bất kỳ trang nào, cập nhật số lượng icon
    updateCartCount();

    // Nếu đang ở trang cart.html thì render giỏ hàng
    if (cartItemsContainer) {
        renderCartPage();
    }

    console.log("cart.js loaded");
});
