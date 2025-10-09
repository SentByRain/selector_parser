<h1 align="center"> Selector Parser Widget </h1>
<p align="center">
  <img  src="https://raw.githubusercontent.com/SentByRain/selector_parser/main/img/design.png"> </img>
</p>
<p align="center">
  <img src="https://img.shields.io/badge/version-1.0.0-blue.svg" alt="Version">
  <img src="https://img.shields.io/badge/tampermonkey-compatible-green.svg" alt="Tampermonkey">
</p>

Инструмент для поиска и проверки уникальности CSS-селекторов на веб-страницах.

## 🚀 Основные фичи

- Выбор элементов прямо на странице кликом мыши;
- Возможность перемещение по DOM вверх и вниз для получения селектора нужного элемента;
- Визуальная подсветка выбранных элементов;
- Проверка уникальности селектора;
- Экспорт конфигурации в JSON формате
- Автоматический поиск селекторов (comming soon)

## 📦 Установка

### Шаг 1: Установка Tampermonkey

Установите расширение Tampermonkey для вашего браузера:

- [Chrome Web Store](https://chrome.google.com/webstore/detail/tampermonkey/)
- [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/tampermonkey/)
- [Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/)
- [Safari Extension](https://apps.apple.com/app/tampermonkey/id1482490089)

### Шаг 2: Добавление скрипта в Tampermokey

- Нажмите на иконку расширения, выберите "Создать новый скрипт"
- Очистите весь текст, вместо него вставьте код из спойлера ниже
  <details> 
      <summary>Код для Tampermonkey</summary>
    
        // ==UserScript==
        // @name         Selector parser
        // @version      dynamic
        // @description  Widget for parsing selectors of target elements
        // @author       Anton Edigarev
        // @match        *://*/*
        // @require      https://github.com/SentByRain/selector_parser/raw/main/bundle.js
        // @downloadURL  https://github.com/SentByRain/selector_parser/raw/main/bundle.js
        // @updateURL    https://github.com/SentByRain/selector_parser/raw/main/bundle.js
        // @run-at       document-ready
        // @grant        none
        // ==/UserScript==
  
  </details>

- Вставьте скопированный код
- Сохраните скрипт (Ctrl+S / Cmd+S)

✅ Готово! Виджет будет доступен на всех сайтах.

🔴**IMPORTANT**

_Для того, чтобы вам автоматически приходили обновления виджета, перейдите в настройки Tampermonkey и в разделе "Внешние ресурсы" поставьте интервал обновления "Всегда" или "Ежедневно"._

## How to use it || Ручной выбор элементов

1. **Нажмите кнопку редактирования ✏️**

   - Поле селектора станет желтым
   - Появятся кнопки навигации (↑ ↓)
   - Курсор изменится на режим выбора

2. **Кликните по элементу на странице**

   - Элемент будет подсвечен красным оверлеем
   - Селектор автоматически появится в поле
   - Режим выбора завершится

3. **Если нужно, скорректируйте выбор стелочками вверх/вниз**

#### Горячие клавиши в режиме выбора:

- **Enter** - Подтвердить выбор
- **Escape** - Отменить выбор

### Поиск по готовому селектору

Если у вас уже есть CSS-селектор, виджет поможет проверить его уникальность и подсветить все найденные элементы на странице.

1. **Введите селектор в поле "Поиск по селектору"**

   ```css
   .product-card .price;
   ```

2. **Нажмите "Поиск" или Enter**

   - Элементы будут подсвечены на странице
   - Появится уведомление о количестве найденных элементов

3. **Или используйте "Вставить из буфера"**
   - Скопируйте селектор из devtools
   - Нажмите кнопку "Вставить из буфера"
   - Селектор автоматически вставится и выполнится поиск

#### Типы уведомлений:

- ✅ **"Элемент найден и выделен"** - Найден 1 элемент
- ℹ️ **"Найдено N элементов"** - Найдено несколько элементов
- ⚠️ **"Элементы не найдены"** - Селектор не вернул результатов
- ❌ **"Неверный CSS-селектор"** - Синтаксическая ошибка в селекторе

---

### Экспорт конфигурации

```json
{
  "configName": "productPageKeyWordsConfig",
  "parameters": [
    {
      "name": "id",
      "selector": ".product-sku:nth-child(1)"
    },
    {
      "name": "name",
      "selector": ".product-title"
    },
    {
      "name": "price",
      "selector": ".price-current"
    }
  ],
  "url": "https://example.com/product/12345",
  "timestamp": "2025-10-03T09:15:30.123Z"
}
```

---

## 👨‍💻 Автор - **@a.edigarev**

## 👨‍💼 Team Lead - **@alekse.kozlov**


