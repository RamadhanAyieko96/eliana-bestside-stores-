document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('item-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('item-name').value.trim();
            const desc = document.getElementById('item-desc').value.trim();
            const price = parseFloat(document.getElementById('item-price').value);
            const image = document.getElementById('item-image').value.trim();
            
            if (!name || isNaN(price)) {
                alert('Please fill in all required fields correctly.');
                return;
            }
            
            const item = { name, desc, price, image };
            const category = window.location.pathname.split('/').pop().split('.')[0]; // Extracts category from filename (e.g., 'toilets')
            const items = JSON.parse(localStorage.getItem(category) || '[]');
            items.push(item);
            localStorage.setItem(category, JSON.stringify(items));
            
            displayItems(category);
            form.reset();
        });
    }
    
    // Display items on page load
    const category = window.location.pathname.split('/').pop().split('.')[0];
    displayItems(category);
});

function displayItems(category) {
    const items = JSON.parse(localStorage.getItem(category) || '[]');
    const list = document.getElementById('items-list');
    if (!list) return;
    
    list.innerHTML = '';
    if (items.length === 0) {
        list.innerHTML = '<p>No items added yet. Use the form above to add some!</p>';
        return;
    }
    
    items.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'item';
        div.innerHTML = `
            <h3>${item.name}</h3>
            <p>${item.desc || 'No description provided.'}</p>
            <p><strong>Price: $${item.price.toFixed(2)}</strong></p>
            ${item.image ? `<img src="${item.image}" alt="${item.name}">` : '<img src="https://via.placeholder.com/300x200?text=No+Image" alt="No Image">'}
            <button class="delete-btn" data-index="${index}">Remove</button>
        `;
        list.appendChild(div);
    });
    
    // Add delete functionality
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = this.getAttribute('data-index');
            const items = JSON.parse(localStorage.getItem(category) || '[]');
            items.splice(index, 1);
            localStorage.setItem(category, JSON.stringify(items));
            displayItems(category);
        });
    });
}