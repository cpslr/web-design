// Main - Initialization & Menu Items
const menuItems = [
    { id: 1, name: "Espresso", price: 3.50, category: "espresso", description: "Rich and bold single shot" },
    { id: 2, name: "Cappuccino", price: 4.50, category: "espresso", description: "Espresso with steamed milk & foam" },
    { id: 3, name: "Latte", price: 4.75, category: "espresso", description: "Smooth espresso with creamy milk" },
    { id: 4, name: "Croissant", price: 3.25, category: "pastries", description: "Buttery flaky classic" },
    { id: 5, name: "Muffin", price: 3.75, category: "pastries", description: "Freshly baked blueberry" },
    { id: 6, name: "Caramel Macchiato", price: 5.25, category: "espresso", description: "Vanilla + espresso + caramel" },
    { id: 7, name: "Cold Brew", price: 4.50, category: "cold", description: "Smooth chilled concentrate" },
    { id: 8, name: "Iced Latte", price: 4.75, category: "cold", description: "Chilled espresso with milk" }
];

menuItems.forEach(item => {
    const itemEl = document.createElement('div');
    itemEl.className = 'menu-item';
    itemEl.dataset.category = item.category;
    itemEl.innerHTML = `
        <h3>${item.name}</h3>
        <p class="description">${item.description}</p>
        <p class="price">$${item.price.toFixed(2)}</p>
        <button class="add-btn">Add to Cart</button>
    `;
    itemEl.querySelector('.add-btn').addEventListener('click', () => {
        window.addToCart(item);
        // Show bounce animation on cart button
        const cartBtn = document.getElementById('cart-btn');
        cartBtn.classList.add('bouncing');
        setTimeout(() => cartBtn.classList.remove('bouncing'), 600);
    });
    
    menuContainer.querySelector('#all-items')?.appendChild(itemEl);
});

// Initialize cart on load
document.addEventListener('DOMContentLoaded', () => {
    window.initCart();
});
