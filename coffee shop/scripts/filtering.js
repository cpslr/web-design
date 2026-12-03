// Filtering Module
const tabs = document.querySelectorAll('.tab');
const menuContainer = document.getElementById('menu-container');
const allItemsEl = document.getElementById('all-items');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Remove active class from all tabs
        tabs.forEach(t => t.classList.remove('active'));
        // Add active class to clicked tab
        tab.classList.add('active');
        
        const filter = tab.dataset.filter;
        
        if (filter === 'all') {
            menuContainer.innerHTML = `<div id="all-items"></div>`;
            document.getElementById('all-items').innerHTML = allItemsEl ? allItemsEl.innerHTML : '';
        } else {
            // Hide non-matching items
            const items = document.querySelectorAll('.menu-item');
            items.forEach(item => {
                if (item.dataset.category !== filter) {
                    item.style.display = 'none';
                } else {
                    item.style.display = 'block';
                }
            });
        }
    });
});

document.getElementById('scroll-menu').addEventListener('click', () => {
    document.querySelector('#menu').scrollIntoView({ behavior: 'smooth' });
});
