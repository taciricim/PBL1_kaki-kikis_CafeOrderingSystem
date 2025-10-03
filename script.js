let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

if (menuIcon) {
  menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
  };
}

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let discount = 0;

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function renderCart() {
  const tbody = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");

  if (!tbody || !totalEl) return;

  tbody.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    let subtotal = item.price * item.qty;
    total += subtotal;

    tbody.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>RM${item.price}</td>
        <td>
          <input type="number" min="1" value="${item.qty}" 
            onchange="updateQty(${index}, this.value)">
        </td>
        <td>RM${subtotal}</td>
        <td><button onclick="removeItem(${index})">❌</button></td>
      </tr>
    `;
  });

  total = total - discount;
  if (total < 0) total = 0;

  totalEl.textContent = total.toFixed(2);

  updateCartCount();
}

function addToCart(name, price) {
  let existing = cart.find(item => item.name === name);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
    alert(name + " added to cart!");
  }

  saveCart();
  updateCartCount();
}

function updateQty(index, qty) {
  cart[index].qty = parseInt(qty);
  saveCart();
  renderCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

const couponBtn = document.getElementById("apply-coupon");
if (couponBtn) {
  couponBtn.addEventListener("click", () => {
    const code = document.getElementById("coupon-code").value.trim();
    if (code === "NGOPI10") {
      discount = 10;
      alert("Coupon applied! RM10 off.");
    } else {
      discount = 0;
      alert("Invalid coupon.");
    }
    renderCart();
  });
}

const checkoutBtn = document.getElementById("checkout-btn");
if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    alert("Proceeding to checkout...");
  });
}

renderCart();
updateCartCount();
