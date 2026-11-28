// Cart state management with localStorage — global version
const CART_KEY = 'roktheory_cart';

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  window.updateCartBadge();
}

window.updateCartBadge = function() {
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const badge = document.getElementById('cart-count');
  if (badge) {
    badge.textContent = totalItems;
    badge.classList.toggle('hidden', totalItems === 0);
  }
};

window.addToCart = function(product) {
  const cart = getCart();
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  saveCart(cart);
};

window.removeFromCart = function(productId) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== productId);
  saveCart(cart);
};

window.updateQuantity = function(productId, quantity) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (item) {
    item.quantity = Math.max(1, quantity);
    saveCart(cart);
  }
};

window.getCartItems = function() {
  return getCart();
};

window.getCartTotal = function() {
  return getCart().reduce((sum, item) => sum + item.price * item.quantity, 0);
};

window.clearCart = function() {
  localStorage.removeItem(CART_KEY);
  window.updateCartBadge();
};

// Initialize badge on page load
document.addEventListener('DOMContentLoaded', window.updateCartBadge);
