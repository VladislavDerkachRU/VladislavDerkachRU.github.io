function addToCart(id, name, price, imageSrc) {
    let cart = JSON.parse(localStorage.getItem('pcCart')) || [];
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        alert('Эта сборка уже в корзине!');
    } else {
        cart.push({ id: id, name: name, price: price, image: imageSrc, quantity: 1 });
        alert('"' + name + '" добавлена в корзину!');
    }
    localStorage.setItem('pcCart', JSON.stringify(cart));
}

function loadCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    if (!cartItemsContainer) return; 

    const totalPriceElement = document.getElementById('total-price');
    let cart = JSON.parse(localStorage.getItem('pcCart')) || [];
    let total = 0;

    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="cart-empty">Ваша корзина пуста.</p>';
        totalPriceElement.innerText = '0 руб.';
        return;
    }

    cart.forEach(item => {
        let itemCard = document.createElement('div');
        itemCard.className = 'cart-item-card';
        
        itemCard.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>${item.price.toLocaleString('ru-RU')} руб.</p>
            </div>
            <button class="remove-btn" onclick="removeFromCart('${item.id}')">Удалить</button>
        `;
        cartItemsContainer.appendChild(itemCard);
        total += item.price;
    });

    totalPriceElement.innerText = total.toLocaleString('ru-RU') + ' руб.';
}

function removeFromCart(id) {
    let cart = JSON.parse(localStorage.getItem('pcCart')) || [];
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem('pcCart', JSON.stringify(cart));
    loadCart();
}