# HTML страница оплаты - Lomelo Shop

## 📁 Структура

```
payment_page/
├── index.html   - главная страница
├── style.css    - стили
├── script.js    - логика оплаты
└── README.md    - эта инструкция
```

## 🎨 Дизайн

- **Адаптивный дизайн** - работает на всех устройствах
- **Современный UI** - градиентный фон, тени, анимации
- **Telegram-стиль** - знакомый интерфейс для пользователей
- **3 способа оплаты**:
  - ⭐ Telegram Stars
  - 💳 Банковская карта (СБП)
  - 💸 @send

## 🚀 Как использовать

### Вариант 1: Локальное тестирование

1. Откройте `index.html` в браузере
2. Выберите способ оплаты
3. Нажмите "Оплатить"

### Вариант 2: Telegram WebApp

1. Загрузите файлы на хостинг (GitHub Pages, Vercel, Netlify)
2. Получите URL вашей страницы
3. В боте используйте WebApp:

```python
from aiogram.types import InlineKeyboardButton, WebAppInfo

# Создание кнопки с WebApp
button = InlineKeyboardButton(
    text="💳 Оплатить через сайт",
    web_app=WebAppInfo(url="https://your-domain.com/payment_page/")
)
```

### Вариант 3: С параметрами

Передавайте данные через URL:

```
https://your-domain.com/payment_page/?product=iPhone&price=49990&user_id=123&product_id=1
```

Параметры:
- `product` - название товара
- `desc` - описание товара
- `price` - цена
- `user_id` - ID пользователя Telegram
- `product_id` - ID товара в базе

## 🔧 Интеграция с ботом

### 1. Обработка данных от WebApp

```python
@router.message(F.web_app_data)
async def handle_webapp_data(message: Message):
    import json
    data = json.loads(message.web_app_data.data)
    
    action = data.get('action')
    user_id = data.get('user_id')
    product_id = data.get('product_id')
    amount = data.get('amount')
    method = data.get('method')
    
    if action == 'pay_stars':
        # Создать Stars инвойс
        await send_stars_invoice(message, product_id, amount)
    elif action == 'pay_card':
        # Показать реквизиты карты
        await send_card_payment(message, amount)
    elif action == 'pay_send':
        # Показать инструкцию @send
        await send_send_payment(message, amount)
```

### 2. Добавление кнопки в бот

```python
from aiogram.types import InlineKeyboardMarkup, InlineKeyboardButton, WebAppInfo

def payment_webapp_kb(product_id: int, price: float) -> InlineKeyboardMarkup:
    product = db.get_product(product_id)
    url = (
        f"https://your-domain.com/payment_page/"
        f"?product={product['name']}"
        f"&price={price}"
        f"&product_id={product_id}"
        f"&user_id={{user_id}}"  # Подставится динамически
    )
    
    return InlineKeyboardMarkup(inline_keyboard=[
        [InlineKeyboardButton(
            text="💳 Оплатить через сайт",
            web_app=WebAppInfo(url=url)
        )],
        [InlineKeyboardButton(text="⬅️ Назад", callback_data="back_to_product")]
    ])
```

## 🌐 Хостинг (бесплатно)

### GitHub Pages:
1. Создайте репозиторий на GitHub
2. Загрузите папку `payment_page`
3. Включите GitHub Pages в настройках
4. URL: `https://username.github.io/repo-name/payment_page/`

### Vercel:
1. Установите Vercel CLI: `npm i -g vercel`
2. Перейдите в папку: `cd payment_page`
3. Деплой: `vercel`
4. URL предоставит Vercel

### Netlify:
1. Перетащите папку на https://app.netlify.com/drop
2. Получите URL мгновенно

## 📝 Настройка

### Изменить название бота:
В `index.html` найдите:
```html
<span class="logo-text">Lomelo Shop</span>
```

### Изменить цвета:
В `style.css` найдите `:root`:
```css
:root {
    --primary-color: #0088cc;  /* Основной цвет */
    --primary-dark: #006699;   /* Темный оттенок */
}
```

### Изменить username бота:
В `script.js` замените `YOUR_BOT_USERNAME` на username вашего бота:
```javascript
window.location.href = `https://t.me/YOUR_BOT_USERNAME?start=pay_stars_${data.product_id}`;
```

## 🔒 Безопасность

⚠️ **ВАЖНО:**
- Никогда не храните секретные ключи в HTML/JS
- Всегда проверяйте платежи на стороне бота
- Используйте HTTPS для продакшена
- Валидируйте все входящие данные

## 📱 Telegram WebApp API

Документация: https://core.telegram.org/bots/webapps

Основные методы:
- `Telegram.WebApp.ready()` - инициализация
- `Telegram.WebApp.expand()` - развернуть на весь экран
- `Telegram.WebApp.sendData()` - отправить данные боту
- `Telegram.WebApp.close()` - закрыть WebApp

## 🎯 Преимущества WebApp

✅ Красивый UI/UX
✅ Встроен в Telegram
✅ Не нужно выходить из чата
✅ Работает на всех платформах
✅ Легко обновлять

## 🐛 Отладка

### Локально:
Откройте консоль браузера (F12) для просмотра ошибок

### В Telegram:
1. Включите отладку в настройках Telegram
2. Откройте WebApp
3. Просмотрите логи в консоли

## 📞 Поддержка

Если нужна помощь с интеграцией, обращайтесь в поддержку бота.
