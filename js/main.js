// Ждём, пока загрузится вся страница
document.addEventListener('DOMContentLoaded', function () {
  const mobMenuBtn = document.querySelector('#mobMenu');
  const mobExitMenu = document.querySelector('#mobExit');
  const navMenu = document.querySelector('.navigationMenu');

  if (mobMenuBtn && mobExitMenu && navMenu) {
    mobMenuBtn.addEventListener('click', () => {
      navMenu.classList.toggle('mobileView');
    });

    mobExitMenu.addEventListener('click', () => {
      navMenu.classList.remove('mobileView');
    });
  }

  // menu tabs
  const menuItems = document.querySelectorAll('.menu-item');
  const menuTabs = document.querySelectorAll('.menu-tab');
  console.log('hey');

  // Соответствие русских названий и data-type
  const categoryMap = {
    все: 'all',
    завтраки: 'breakfast',
    'основные блюда': 'main dishes',
    напитки: 'drinks',
    десерты: 'desserts',
  };

  if (menuTabs.length > 0 && menuItems.length > 0) {
    menuTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        // Убираем активный класс у всех табов
        menuTabs.forEach((t) => t.classList.remove('active-tab'));
        // Добавляем активный класс текущему табу
        tab.classList.add('active-tab');

        // Получаем текст таба в нижнем регистре и обрезаем пробелы
        const categoryText = tab.innerHTML.toLowerCase().trim();

        // Если выбрано "все"
        if (categoryText === 'все') {
          menuItems.forEach((item) => item.classList.remove('noDisplay'));
        } else {
          // Получаем соответствующий data-type из карты
          const targetType = categoryMap[categoryText];

          menuItems.forEach((item) => {
            // Показываем только те, у которых data-type совпадает
            if (item.getAttribute('data-type') !== targetType) {
              item.classList.add('noDisplay');
            } else {
              item.classList.remove('noDisplay');
            }
          });
        }
      });
    });
  } else {
    console.log('Не найдены элементы меню');
  }
});
