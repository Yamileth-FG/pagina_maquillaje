let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(name, price) {
    cart.push({ name, price });
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert('Producto agregado al carrito!');
    window.location.href = 'cart.html';
}

function updateCartCount() {
    document.getElementById('cart-count').textContent = cart.length;
}

function displayCart() {
    const cartItems = document.getElementById('cart-items');
    const totalEl = document.getElementById('total');
    let total = 0;
    cartItems.innerHTML = '';
    cart.forEach((item, index) => {
        total += item.price;
        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name}</span>
                <span>$${item.price}</span>
                <button onclick="removeFromCart(${index})">Eliminar</button>
            </div>
        `;
    });
    totalEl.textContent = `Total: $${total}`;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
    updateCartCount();
}

document.getElementById('checkout-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    try {
        const response = await fetch('http://localhost:3000/purchase', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: nombre, email, items: cart, total })
        });
        if (response.ok) {
            alert('Compra guardada en MongoDB!');
            cart = [];
            localStorage.setItem('cart', JSON.stringify(cart));
            window.location.href = 'index.html';
        }
    } catch (err) {
        alert('Error al guardar compra: ' + err);
    }
});

document.getElementById('contact-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Mensaje enviado! (Integrar con backend si es necesario)');
});

if (document.getElementById('cart-items')) displayCart();
updateCartCount();


function searchProducts() {
    const query = document.getElementById('search-input').value.toLowerCase();
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        const name = card.querySelector('h3').textContent.toLowerCase();
        card.style.display = name.includes(query) ? 'block' : 'none';
    });
}