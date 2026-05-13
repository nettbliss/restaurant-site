// Мобильное меню
const mobMenuBtn = document.querySelector('#mobMenu');
const mobExitMenu = document.querySelector('#mobExit');
const navMenu = document.querySelector('.navigationMenu');

if (mobMenuBtn && navMenu) {
  mobMenuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('mobileView');
  });
}

if (mobExitMenu && navMenu) {
  mobExitMenu.addEventListener('click', () => {
    navMenu.classList.remove('mobileView');
  });
}

// ========== ФИЛЬТР МЕНЮ ==========
// Находим все карточки меню
const menuItems = document.querySelectorAll('.menu-item');
// Находим все кнопки категорий
const menuTabs = document.querySelectorAll('.menu-tab');

// Проверяем, есть ли карточки и кнопки
if (menuItems.length > 0 && menuTabs.length > 0) {
  console.log(`Найдено ${menuItems.length} карточек и ${menuTabs.length} кнопок`);

  // Автоматически добавляем data-type карточкам, если их нет
  const types = ['breakfast', 'main', 'drinks', 'desserts'];
  menuItems.forEach((item, index) => {
    if (!item.getAttribute('data-type')) {
      // Назначаем тип в зависимости от индекса
      item.setAttribute('data-type', types[index % types.length]);
      console.log(`Карточке ${index + 1} присвоен тип: ${types[index % types.length]}`);
    }
  });

  // Добавляем обработчики на кнопки
  menuTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      // Убираем активный класс у всех кнопок
      menuTabs.forEach((t) => t.classList.remove('active-tab', 'active'));
      // Добавляем активный класс текущей кнопке
      tab.classList.add('active-tab', 'active');

      const category = tab.textContent.toLowerCase().trim();
      console.log('Выбрана категория:', category);

      // Фильтруем карточки
      menuItems.forEach((item) => {
        if (category === 'все' || category === 'all') {
          item.style.display = '';
        } else {
          const itemType = item.getAttribute('data-type');
          if (itemType !== category) {
            item.style.display = 'none';
          } else {
            item.style.display = '';
          }
        }
      });
    });
  });

  // Активируем первую кнопку (показать всё)
  if (menuTabs[0]) {
    menuTabs[0].click();
  }
} else {
  console.warn('Не найдены карточки или кнопки меню');
  console.log('Карточек .menu-item:', menuItems.length);
  console.log('Кнопок .menu-tab:', menuTabs.length);
}

// ========== КНОПКА "ПОДРОБНЕЕ О НАС" ==========
const aboutLink = document.querySelector('a[href*="about"], .about-us, [href="pages/about.html"]');
if (aboutLink) {
  aboutLink.addEventListener('click', (e) => {
    console.log('Переход на страницу О нас');
  });
}
