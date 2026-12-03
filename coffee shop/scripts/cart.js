// Cart Module
import { getCart, saveCart } from './storage.js';

let cartItems = [];
const cartCountEl = document.getElementById('cart-count');

function updateCartDisplay() {
    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    cartCountEl.textContent = cartItems.reduce((acc, i) => acc + i.quantity, 0);
    
    // Show cart button only if items exist
    if (cartCountEl.textContent > 0) {
        document.getElementById('cart-btn').style.display = 'block';
    } else {
        document.getElementById('cart-btn').style.display = 'none';
    }
}

window.addToCart = function(item) {
    const existing = cartItems.find(i => i.id === item.id);
    if (existing) {
        existing.quantity++;
    } else {
        cartItems.push({ ...item, quantity: 1 });
    }
    saveCart(cartItems);
    updateCartDisplay();
};

window.removeFromCart = function(id) {
    cartItems = cartItems.filter(item => item.id !== id);
    saveCart(cartItems);
    updateCartDisplay();
};

export function initCart() {
    cartItems = getCart();
    updateCartDisplay();
}
