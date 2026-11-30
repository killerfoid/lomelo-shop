// Получаем параметры из URL
const urlParams = new URLSearchParams(window.location.search);
const productName = urlParams.get('product') || 'Telegram аккаунт';
const productDesc = urlParams.get('desc') || 'Физический аккаунт с гарантией';
const basePrice = parseFloat(urlParams.get('price')) || 49;
const userId = urlParams.get('user_id');
const productId = urlParams.get('product_id');

// Получаем доступные способы оплаты (передаются как строка через запятую)
const availableMethods = urlParams.get('methods') || 'stars,card,send';
const methodsArray = availableMethods.split(',');

// Обновляем заголовок страницы
document.getElementById('pageTitle').textContent = `${productName} - Оплата`;

// Обновляем информацию на странице
document.getElementById('productName').textContent = productName;
document.getElementById('productDesc').textContent = productDesc;
document.getElementById('basePrice').textContent = `${basePrice}₽`;
document.getElementById('totalPrice').textContent = `${basePrice}₽`;

// Скрываем недоступные способы оплаты
document.querySelectorAll('.payment-option').forEach(option => {
    const method = option.dataset.method;
    if (!methodsArray.includes(method)) {
        option.style.display = 'none';
    }
});

// Выбор способа оплаты
let selectedMethod = null;
const paymentOptions = document.querySelectorAll('.payment-option');
const payButton = document.getElementById('payButton');

paymentOptions.forEach(option => {
    option.addEventListener('click', () => {
        // Снимаем выделение со всех опций
        paymentOptions.forEach(opt => opt.classList.remove('selected'));
        
        // Выделяем выбранную опцию
        option.classList.add('selected');
        selectedMethod = option.dataset.method;
        
        // Активируем кнопку оплаты
        payButton.disabled = false;
        payButton.querySelector('.pay-button-text').textContent = 'Оплатить';
    });
});

// Обработка оплаты
payButton.addEventListener('click', () => {
    if (!selectedMethod) {
        alert('Выберите способ оплаты');
        return;
    }

    // Формируем данные для отправки
    const paymentData = {
        user_id: userId,
        product_id: productId,
        method: selectedMethod,
        amount: basePrice
    };

    // Показываем процесс
    payButton.disabled = true;
    payButton.querySelector('.pay-button-text').textContent = 'Обработка...';

    // В зависимости от метода оплаты
    switch (selectedMethod) {
        case 'stars':
            handleStarsPayment(paymentData);
            break;
        case 'card':
            handleCardPayment(paymentData);
            break;
        case 'send':
            handleSendPayment(paymentData);
            break;
    }
});

// Обработка оплаты Stars
function handleStarsPayment(data) {
    // Используем Telegram WebApp API
    if (window.Telegram && window.Telegram.WebApp) {
        // Отправляем запрос боту на создание инвойса
        window.Telegram.WebApp.sendData(JSON.stringify({
            action: 'pay_stars',
            ...data
        }));
        window.Telegram.WebApp.close();
    } else {
        // Fallback - редирект в бота
        window.location.href = `https://t.me/YOUR_BOT_USERNAME?start=pay_stars_${data.product_id}`;
    }
}

// Обработка оплаты картой
function handleCardPayment(data) {
    if (window.Telegram && window.Telegram.WebApp) {
        window.Telegram.WebApp.sendData(JSON.stringify({
            action: 'pay_card',
            ...data
        }));
        window.Telegram.WebApp.close();
    } else {
        window.location.href = `https://t.me/YOUR_BOT_USERNAME?start=pay_card_${data.product_id}`;
    }
}

// Обработка оплаты через @send
function handleSendPayment(data) {
    if (window.Telegram && window.Telegram.WebApp) {
        window.Telegram.WebApp.sendData(JSON.stringify({
            action: 'pay_send',
            ...data
        }));
        window.Telegram.WebApp.close();
    } else {
        window.location.href = `https://t.me/YOUR_BOT_USERNAME?start=pay_send_${data.product_id}`;
    }
}

// Инициализация Telegram WebApp
if (window.Telegram && window.Telegram.WebApp) {
    const tg = window.Telegram.WebApp;
    tg.ready();
    tg.expand();
    
    // Настраиваем основную кнопку (опционально)
    tg.MainButton.text = 'Выберите способ оплаты';
    tg.MainButton.hide();
}

// Анимация при загрузке
document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('.payment-card').style.opacity = '0';
    setTimeout(() => {
        document.querySelector('.payment-card').style.opacity = '1';
    }, 100);
});
