// =========================================
// NILO — script.js
// The cart is saved in the browser (localStorage),
// so it stays when you go to another page.
// =========================================


// ----- 1. Read and save the cart -----

// Get the cart from the browser (an empty list if there is none yet)
function getCart() {
  return JSON.parse(localStorage.getItem("niloCart")) || [];
}

// Save the cart in the browser (as JSON text)
function saveCart(cart) {
  localStorage.setItem("niloCart", JSON.stringify(cart));
}


// ----- 2. Add a product -----

function addToCart(button, name, price) {
  let cart = getCart();

  // Is this product already in the cart?
  let item = cart.find(function (p) { return p.name === name; });

  if (item) {
    item.qty = item.qty + 1;                       // yes: add one more
  } else {
    cart.push({ name: name, price: price, qty: 1 }); // no: add it
  }

  saveCart(cart);
  updateCount();
  showCart();

  // Small feedback on the button
  button.textContent = "Added ✓";
  setTimeout(function () { button.textContent = "Add to cart"; }, 1000);
}


// ----- 3. Remove a product -----

function removeFromCart(name) {
  let cart = getCart().filter(function (p) { return p.name !== name; });
  saveCart(cart);
  updateCount();
  showCart();
}


// ----- 4. The number in the navbar: 🛒 Cart (3) -----

function updateCount() {
  let total = 0;
  for (let item of getCart()) {
    total = total + item.qty;
  }
  for (let el of document.querySelectorAll(".cart-count")) {
    el.textContent = total;
  }
}


// ----- 5. Show the cart list (only on the Shop page) -----

function showCart() {
  let box = document.getElementById("cart-items");
  if (!box) return;            // not on the Shop page: do nothing

  let cart = getCart();
  let total = 0;
  let html = "";

  if (cart.length === 0) {
    html = "<p>Your cart is empty.</p>";
  }

  for (let item of cart) {
    let lineTotal = item.price * item.qty;
    total = total + lineTotal;
    html += '<div class="cart-row">' +
              '<span>' + item.name + ' × ' + item.qty + '</span>' +
              '<span>' + lineTotal + ' EGP ' +
                '<button class="remove-btn" onclick="removeFromCart(\'' + item.name + '\')">✕</button>' +
              '</span>' +
            '</div>';
  }

  box.innerHTML = html;
  document.getElementById("cart-total").textContent = total;
}


// ----- 6. Checkout (demo only: no real payment) -----

function checkout() {
  let message = document.getElementById("cart-message");
  if (getCart().length === 0) {
    message.textContent = "Add something to your cart first!";
    return;
  }
  saveCart([]);                // empty the cart
  updateCount();
  showCart();
  message.textContent = "Thank you! Your order is placed (demo).";
}


// ----- 7. Contact form (demo: nothing is really sent) -----

function sendMessage(event) {
  event.preventDefault();      // stop the page from reloading
  event.target.reset();        // clear the form
  document.getElementById("form-message").textContent = "Thanks! We'll reply soon.";
}


// ----- Run when any page opens -----
updateCount();
showCart();
