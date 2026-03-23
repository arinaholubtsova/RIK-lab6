// Дані меню
const menuItems = [
    { id: 1, name: "Піца Маргарита", price: 250, desc: "Томати, моцарела, базилік" },
    { id: 2, name: "Бургер Класик", price: 180, desc: "Яловичина, сир чедер, соус" },
    { id: 3, name: "Салат Цезар", price: 210, desc: "Курка гриль, пармезан, грінки" },
    { id: 4, name: "Паста Карбонара", price: 230, desc: "Бекон, вершки, жовток" }
];

// Стан додатка
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentCategory = 'all';

window.filterMenu = (category) => {
    currentCategory = category;
    render(); // Перемальовуємо сторінку з новим фільтром
};
// Функція оновлення лічильника кошика
const updateCartBadge = () => {
    document.getElementById('cart-count').innerText = cart.length;
};

// Компоненти сторінок
const routes = {
    '/': () => `
        <section class="hero">
            <h1>GastroNom</h1>
            <p>Справжня італійська душа в кожній страві</p>
            <button onclick="navigate('/menu')" style="font-size: 1.2rem; padding: 15px 40px;">Замовити зараз</button>
        </section>

        <section class="features">
            <div class="feature-item">
                <span>🚀</span>
                <h3>Швидка доставка</h3>
                <p>Доставимо гарячу їжу до вашого порогу за 30 хвилин.</p>
            </div>
            <div class="feature-item">
                <span>🌿</span>
                <h3>Свіжі продукти</h3>
                <p>Використовуємо тільки добірні інгредієнти від фермерів.</p>
            </div>
            <div class="feature-item">
                <span>👨‍🍳</span>
                <h3>Шеф-кухарі</h3>
                <p>Наші майстри навчалися у кращих школах Неаполя.</p>
            </div>
        </section>

        <section style="background: white; padding: 40px; border-radius: 15px; margin-bottom: 40px;">
            <h2>Про нас</h2>
            <p style="max-width: 800px; margin: 0 auto; line-height: 1.6;">
                Ми відкрили GastroNom у 2024 році з однією метою: показати, що справжня піца — це не просто їжа, 
                це мистецтво. Наш додаток працює як Single Page Application, щоб ви не витрачали жодної 
                зайвої секунди на очікування завантаження сторінок.
            </p>
        </section>

        <footer>
            <p>© 2026 GastroNom Ресторан. Всі права захищені.</p>
            <p>Вул. Смачна, 10, Київ | Тел: +380 99 000 00 00</p>
        </footer>
    `,
    '/menu': () => {
        const categories = [
            { id: 'all', name: 'Все' }
            
        ];

        // Фільтруємо товари
        const filteredItems = currentCategory === 'all' 
            ? menuItems 
            : menuItems.filter(item => item.category === currentCategory);

        return `
            <h1>Наше Меню</h1>
            <div class="filter-container">
                ${categories.map(cat => `
                    <button class="filter-btn ${currentCategory === cat.id ? 'active' : ''}" 
                            onclick="filterMenu('${cat.id}')">
                        ${cat.name}
                    </button>
                `).join('')}
            </div>
            <div class="menu-grid">
                ${filteredItems.length > 0 ? filteredItems.map(item => `
                    <div class="card">
                        <h3>${item.name}</h3>
                        <p>${item.desc}</p>
                        <p><strong>${item.price} грн</strong></p>
                        <button onclick="addToCart(${item.id})">Додати в кошик</button>
                    </div>
                `).join('') : '<p>У цій категорії поки порожньо.</p>'}
            </div>
        `;
    },
    '/cart': () => {
        if (cart.length === 0) return `<h1>Кошик порожній</h1><button onclick="navigate('/menu')">До меню</button>`;
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        return `
            <h1>Ваше замовлення</h1>
            <div style="max-width: 500px; margin: 0 auto;">
                <ul style="list-style: none; padding: 0;">
                    ${cart.map((item, index) => `
                        <li style="background: white; margin: 10px 0; padding: 15px; border-radius: 8px; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 2px 5px rgba(0,0,0,0.05);">
                            <span>${item.name} — <b>${item.price} грн</b></span>
                            <button onclick="removeFromCart(${index})" style="background: #ff4757; padding: 5px 10px;">Видалити</button>
                        </li>
                    `).join('')}
                </ul>
                <div style="margin-top: 20px; border-top: 2px solid #ddd; padding-top: 20px;">
                    <h3>Загальна сума: ${total} грн</h3>
                    <button onclick="placeOrder()" style="width: 100%; padding: 15px; font-size: 1.1rem; background: #27ae60; color: white;">ОФОРМИТИ ЗАМОВЛЕННЯ</button>
                </div>
            </div>
        `;
    }
};

function showToast(message, type = "success") {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    if (type === "order") toast.style.background = "#2980b9"; 
    
    toast.innerHTML = `<span>✅</span> ${message}`;
    container.appendChild(toast);
    // Видаляємо елемент з DOM після завершення анімації
    setTimeout(() => {
        toast.remove();
    }, 3000);
}
// Функції управління кошиком
window.addToCart = (id) => {
    const item = menuItems.find(i => i.id === id);
    cart.push(item);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
    showToast(`"${item.name}" додано до кошика!`);
};

window.placeOrder = () => {
    // Очищуємо кошик
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
    // Показуємо повідомлення
    showToast("Дякуємо! Ваше замовлення успішно оформлено та готується!", "order");
    // Через 2 секунди повертаємо користувача на головну
    setTimeout(() => {
        navigate('/');
    }, 2000);
};


// Роутинг
const navigate = (path) => {
    window.history.pushState({}, path, window.location.origin + path);
    render();
};

const render = () => {
    const path = window.location.pathname;
    const app = document.getElementById('app');
    app.innerHTML = (routes[path] || routes['/'])();
};

// Слухаємо кліки по посиланнях
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('nav-link')) {
        e.preventDefault();
        navigate(e.target.getAttribute('href'));
    }
});

// Глобальний доступ для кнопок
window.navigate = navigate;

// Ініціалізація
window.onpopstate = render;
render();
updateCartBadge();