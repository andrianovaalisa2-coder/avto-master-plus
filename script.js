/* ДАННЫЕ КАТАЛОГА АВТОМОБИЛЕЙ
Массив объектов: id, бренд, модель, год, цена (в рублях), путь к картинке */
var DannieCars = [
    { id: 1, brand: 'BMW', model: 'M4', year: 2023, price: 5500000, img: 'red_bmw.jpg' },
    { id: 2, brand: 'Audi', model: 'A7 C8', year: 2018, price: 5100000, img: 'Audi 7.jpg' },
    { id: 3, brand: 'Mercedes-Benz', model: 'E-Class', year: 2023, price: 6800000, img: 'Mers e.jpg' },
    { id: 4, brand: 'Tesla', model: 'Cybertruck', year: 2022, price: 8500000, img: 'Cybertruck.jpg' },
    { id: 5, brand: 'Tesla', model: 'Roadster', year: 2008, price: 7200000, img: 'Tesla roadster.jpg' },
    { id: 6, brand: 'Tesla', model: 'Semi', year: 2013, price: 15000000, img: 'Tesla semi.jpg' },
    { id: 7, brand: 'Audi', model: 'A3 8Y', year: 2020, price: 3500000, img: 'Audi 3.jpg' },
    { id: 8, brand: 'Audi', model: 'A1', year: 2010, price: 730000, img: 'Audi a1.jpg' },
    { id: 9, brand: 'Porsche', model: '911', year: 2023, price: 14500000, img: 'Porsche 911.jpg' },
    { id: 10, brand: 'Mercedes-Benz', model: 'A-Class', year: 2018, price: 1034000, img: 'Mers a.jpg' },
    { id: 11, brand: 'Mercedes-Benz', model: 'C-Class', year: 2022, price: 4500000, img: 'Mers c.jpg' }
];
/* МАССИВ ЗАКАЗОВ (общая «база данных» заказов)
Каждый заказ: id, клиент, автомобиль(и), сумма, статус, дата */
var zakazik = [
    { id: 1001, client: 'Алина Александровна', car: 'BMW M4', price: 5500000, status: 'Новый', date: '2023-10-25' }
];
/* Текущая корзина пользователя (массив выбранных машин) */
var cart = [];
/* Текущая роль пользователя по умолчанию — гость */
var osnovaRole = 'guest';
/* ОТСЛЕЖИВАНИЕ СМЕНЫ РОЛИ
Когда пользователь кликает по «Гость/Клиент/Админ»,
сохраняем выбранную роль в переменной osnovaRole */
document.addEventListener('change', function (e) {
    if (e.target.name === 'role') {
        osnovaRole = e.target.value;
    }
});
/* ОТРИСОВКА КАТАЛОГА
- Фильтрует машины по строке поиска (по бренду и модели)
- Сортирует по цене (если выбрано)
- Генерирует HTML-карточки и вставляет их в #catalog */
function renderCatalog() {
    var search = document.getElementById('searchInput').value.toLowerCase();
    var sort = document.getElementById('sort').value;
/* --- Фильтрация по поиску --- */
    var list = [];
    for (var i = 0; i < DannieCars.length; i++) {
        var car = DannieCars[i];
        var brand = car.brand.toLowerCase();
        var model = car.model.toLowerCase();
        if (brand.indexOf(search) !== -1 || model.indexOf(search) !== -1) {
            list.push(car);
        }
    }
 /* --- Сортировка по цене --- */
    if (sort === 'price/') {
        list.sort(function (a, b) { return a.price - b.price; }); // по возрастанию
    }
    if (sort === 'price\\') {
        list.sort(function (a, b) { return b.price - a.price; }); // по убыванию
    }
 /* --- Формирование HTML для карточек --- */
    var html = '';
    for (var j = 0; j < list.length; j++) {
        var c = list[j];
        html += '<div class="car-card">';
        html += '<img src="' + c.img + '" alt="' + c.brand + ' ' + c.model + '" class="car-image">';
        html += '<div class="car-info">';
        html += '<h3>' + c.brand + ' ' + c.model + '</h3>';
        html += '<div class="car-year">Год выпуска: ' + c.year + '</div>';
        html += '<div class="car-price">' + c.price.toLocaleString('ru-RU') + ' ₽</div>';
        html += '<button class="btn-buy" onclick="addToCart(' + c.id + ')">Добавить в корзину</button>';
        html += '</div></div>';
    }
    document.getElementById('catalog').innerHTML = html;
}
/* ДОБАВЛЕНИЕ МАШИНЫ В КОРЗИНУ
Проверяет дубликат, находит машину по id и добавляет в cart */
function addToCart(id) {
	/* Проверка: уже в корзине? */
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === id) {
            alert('Этот автомобиль уже в корзине!');
            return;
        }
    }
 /* Поиск машины в каталоге */
    var car = null;
    for (var j = 0; j < DannieCars.length; j++) {
        if (DannieCars[j].id === id) { car = DannieCars[j]; break; }
    }

    cart.push(car); // добавляем в корзину
    updateCart();  // обновляем отображение
    alert(car.brand + ' ' + car.model + ' добавлен в корзину!');
}
/*  ОБНОВЛЕНИЕ ОКНА КОРЗИНЫ
- Меняет счётчик товаров в навигации
- Перерисовывает список товаров
- Считает итоговую сумму */
function updateCart() {
    document.getElementById('tovar').innerText = cart.length;  // счётчик

    var itemsEl = document.getElementById('tovariki');
    var totalEl = document.getElementById('summaa');
/* Пустая корзина */
    if (cart.length === 0) {
        itemsEl.innerHTML = '<p>Ваша корзина пуста.</p>';
        totalEl.innerText = '0';
        return;
    }
 /* Список товаров и подсчёт суммы */
    var total = 0;
    var html = '';
    for (var i = 0; i < cart.length; i++) {
        var item = cart[i];
        total += item.price;
        html += '<div class="cart-item">';
        html += '<span>' + item.brand + ' ' + item.model + '</span>';
        html += '<span>' + item.price.toLocaleString('ru-RU') + ' ₽ ';
        html += '<button onclick="removeFromCart(' + i + ')" style="color:red;border:none;background:none;cursor:pointer;">✖</button>';
        html += '</span></div>';
    }
    itemsEl.innerHTML = html;
    totalEl.innerText = total.toLocaleString('ru-RU');
}
/* Удаление товара из корзины по индексу */
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}
/* ОФОРМЛЕНИЕ ЗАКАЗА (checkout)
- Собирает данные из корзины
- Создаёт новый заказ и добавляет его в массив zakazik
- Очищает корзину, закрывает окно, обновляет таблицы */
function checkout() {
    if (cart.length === 0) {
        alert('Корзина пуста!');
        return;
    }
 /* Подсчёт итоговой суммы и списка названий машин */
    var total = 0;
    var carNames = '';
    for (var i = 0; i < cart.length; i++) {
        total += cart[i].price;
        if (i > 0) { carNames += ', '; }
        carNames += cart[i].brand + ' ' + cart[i].model;
    }
/* Имя клиента зависит от роли */
    var clientName = 'Гость';
    if (osnovaRole !== 'guest') { clientName = 'Алина Александровна'; }
/* Формируем объект заказа */
    var newOrder = {
        id: Math.floor(Math.random() * 9000) + 1000,  // случайный 4-значный ID
        client: clientName,
        car: carNames,
        price: total,
        status: 'Новый',
        date: new Date().toLocaleDateString('ru-RU')
    };

    zakazik.unshift(newOrder);  // добавляем в начало массива
    cart = []; // очищаем корзину
    updateCart();

    document.getElementById('corzina').checked = false; // закрываем окно

    alert('Заказ успешно оформлен! Ожидайте звонка менеджера.');
    renderClientOrders(); // обновляем ЛК
    renderAdminOrders();  // обновляем админ-панель
}
/* ОТРИСОВКА ЗАКАЗОВ В ЛИЧНОМ КАБИНЕТЕ КЛИЕНТА
Показывает только заказы «Алина Александровна» и «Гость» */
function renderClientOrders() {
    var tbody = document.getElementById('zakaz-client');
 /* Фильтр заказов «своих» клиентов */
    var list = [];
    for (var i = 0; i < zakazik.length; i++) {
        if (zakazik[i].client === 'Алина Александровна' || zakazik[i].client === 'Гость') {
            list.push(zakazik[i]);
        }
    }
 /* Нет заказов */
    if (list.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5">У вас пока нет заказов.</td></tr>';
        return;
    }
  /* Формирование строк таблицы */
    var html = '';
    for (var j = 0; j < list.length; j++) {
        var o = list[j];
        html += '<tr>';
        html += '<td>' + o.id + '</td>';
        html += '<td>' + o.car + '</td>';
        html += '<td>' + o.price.toLocaleString('ru-RU') + ' ₽</td>';
        html += '<td>' + o.date + '</td>';
        html += '<td><span class="status-badge ' + getStatusClass(o.status) + '">' + o.status + '</span></td>';
        html += '</tr>';
    }
    tbody.innerHTML = html;
}
/* ОТРИСОВКА АДМИН-ПАНЕЛИ
- Показывает общее число заказов
- Показывает выручку (сумма только «Завершен»)
- Показывает таблицу со всеми заказами + выпадающий список смены статуса */
function renderAdminOrders() {
    document.getElementById('admin-total-orders').innerText = zakazik.length;
/* Подсчёт выручки — только завершённые заказы */
    var revenue = 0;
    for (var i = 0; i < zakazik.length; i++) {
        if (zakazik[i].status === 'Завершен') {
            revenue += zakazik[i].price;
        }
    }
    document.getElementById('admin-total-revenue').innerText = revenue.toLocaleString('ru-RU') + ' ₽';

    var tbody = document.getElementById('zakaz-admin');
  /* Нет заказов */
    if (zakazik.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6">Нет активных заказов.</td></tr>';
        return;
    }
/* Формирование строк таблицы */
    var html = '';
    for (var j = 0; j < zakazik.length; j++) {
        var o = zakazik[j];
        html += '<tr>';
        html += '<td>' + o.id + '</td>';
        html += '<td>' + o.client + '</td>';
        html += '<td>' + o.car + '</td>';
        html += '<td>' + o.price.toLocaleString('ru-RU') + ' ₽</td>';
        html += '<td><span class="status-badge ' + getStatusClass(o.status) + '">' + o.status + '</span></td>';
        html += '<td>';
		/* Выпадающий список для смены статуса */
        html += '<select onchange="changeStatus(' + o.id + ', this.value)" style="padding:5px;border-radius:5px;">';
        html += '<option value="Новый"'       + (o.status === 'Новый'       ? ' selected' : '') + '>Новый</option>';
        html += '<option value="В обработке"' + (o.status === 'В обработке' ? ' selected' : '') + '>В обработке</option>';
        html += '<option value="Завершен"'    + (o.status === 'Завершен'    ? ' selected' : '') + '>Завершен</option>';
        html += '<option value="Отменен"'     + (o.status === 'Отменен'     ? ' selected' : '') + '>Отменен</option>';
        html += '</select>';
        html += '</td>';
        html += '</tr>';
    }
    tbody.innerHTML = html;
}
/* Смена статуса заказа (вызывается из select в админ-панели) */
function changeStatus(orderId, newStatus) {
    for (var i = 0; i < zakazik.length; i++) {
        if (zakazik[i].id === orderId) {
            zakazik[i].status = newStatus;
            break;
        }
    }
    renderAdminOrders(); // перерисовка
}
/* ВСПОМОГАТЕЛЬНАЯ ФУНКЦИЯ: получение CSS-класса для статуса
(чтобы покрасить бейдж в нужный цвет) */
function getStatusClass(status) {
    if (status === 'Новый') return 'status-new';
    if (status === 'В обработке') return 'status-processing';
    if (status === 'Завершен') return 'status-completed';
    if (status === 'Отменен') return 'status-cancelled';
    return '';
}
/* ТОЧКА ВХОДА — всё запускается после загрузки страницы */
window.onload = function () {
    renderCatalog(); // строим каталог
    renderClientOrders(); // строим таблицу заказов клиента
    renderAdminOrders(); // строим админ-таблицу
    updateCart();  // инициализируем корзину (пустую)
};