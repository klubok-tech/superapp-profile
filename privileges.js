// Standalone prototype state from Figma 28145:63482.
(() => {
  const app = document.getElementById('app');
  const options = document.getElementById('options');
  const profileView = document.getElementById('view');
  if (!app || !options || !profileView) return;
  const asset = file => 'assets/privileges/' + file;
  const img = (file, cls = '') => '<img alt="" draggable="false" loading="lazy" decoding="async" class="' + cls + '" src="' + asset(file) + '">';
  const logo = (...files) => '<span class="privilegesLogo" aria-hidden="true">' + files.map(file => img(file)).join('') + '</span>';
  const card = (kind, title, description, art) =>
    '<button type="button" class="privilegesCard ' + kind + '" data-title="' + title + '" data-description="' + description.replace(/<br>/g, ' ') + '">' +
    '<span class="privilegesCardCopy"><strong>' + title + '</strong><small>' + description + '</small></span>' + art + '</button>';
  const product = card('products', '20%', 'Кэшбэк<br>за заказ Продуктов',
    img('5278852e9599c9e7.png', 'privilegesProductReflection') + img('71d91e8b6f7b0874.png', 'privilegesProductArt') + logo('21e741a5ef8cb2ab.png'));
  const cards = card('lamoda', '5%', 'Кэшбэк<br>в Lamoda',
    logo('1f7be0278c05debf.png', 'c8698483463eaec7.png') +
    '<span class="privilegesBag" aria-hidden="true">' + img('68c66d798cb954b3.png', 'privilegesBagArt') +
    '<span class="privilegesBagWordmark">' + img('fdcf70c25dc035ca.png') + '</span></span>') +
    card('fries', '10%', 'Кэшбэк<br>во Вкусно — и точка',
      logo('4547391d25289b87.png', '5b84d40b7405758c.png') + img('a919139ff988f5c3.png', 'privilegesFriesArt')) + product + product;

  // The supplied design shows the combined list. Filter membership is
  // demonstrative: no new benefit terms or prices are introduced.
  const benefitGroups = [
    { title: 'Кэшбэк за покупки', rows: [
      ['Категории кэшбэка', 'До 5% каждый месяц', '4 из 7', ['c6b40c7e724f4c1d.png'], 'alfa'],
      ['Лимит кэшбэка', 'В категориях в месяц', '7000 ₽', ['132efcd16c2d8a85.png'], 'alfa'],
      ['Дарим 3 000 ₽', 'За перевод пенсии через СФР', 'Получить', ['2216ead69e464c28.png'], 'all', 'pension'],
      ['Розыгрыш призов', 'Каждый месяц', 'До 3 млн ₽', ['3dd018a8207d4fdc.png','f678c9ce53d8f383.png'], 'alfa'],
      ['Барабан суперкэшбэка', 'Выиграйте до 100%', '+1 прокрутка', ['97137169e27a4af2.png'], 'alfa', 'crop'],
      ['Лимит кэшбэка', 'В сервисах банка', '10 000 ₽', ['0e3f24ef8437c5e4.png'], 'alfa']
    ]},
    { title: 'Кэшбэк в сервисах', rows: [
      ['Кэшбэк в Альфа-Заправках', 'За оплату топлива', 'До 3%', ['256bd3eca9252aab.png'], 'alfa'],
      ['Кэшбэк в Альфа-Тревел', 'За авиа-билеты и отели', 'До 10%', ['7c8747928d82d65e.png'], 'alfa'],
      ['Кэшбэк в Альфа-Еда', 'За покупки и доставку', 'До 7%', ['63078eb99147f9b5.png'], 'alfa'],
      ['Альфа-Афиша', 'За билеты в кино и театр', 'До 7%', ['21c5b2b8d17f9936.png'], 'alfa'],
      ['Альфа-Подписки', 'За оплату в сервисе', 'До 15%', ['3004bdf5f6fe2dde.png'], 'alfa'],
      ['Альфа-Мобайл', 'За оплату связи', 'Скидка 200 ₽', ['78cbec6188a809e4.png'], 'alfa']
    ]},
    { title: 'WOW-привилегии', rows: [
      ['Розыгрыш призов', 'Каждый месяц', '1 млн ₽', ['874a61b447687e67.png'], 'alfa']
    ]},
    { title: 'Обслуживание', rows: [
      ['Обслуживание в банке', 'По Альфа-Карте', 'Бесплатно', ['592691ca6568e7bc.png'], 'alfa salary'],
      ['Уведомления по картам', 'Каждый месяц', 'Бесплатно', ['38670a122f4bf64a.png'], 'salary'],
      ['Чат поддержки', 'Круглосуточно', 'Включено', ['abe26264539450f5.png'], 'salary']
    ]},
    { title: 'Переводы и наличные', rows: [
      ['Переводы по СБП', 'Без комиссии', 'До 10 млн ₽', ['1afd75ef42d24cf2.png'], 'alfa salary'],
      ['Снятие наличных', 'В любых банкоматах', 'До 200 тыс ₽', ['a74217504a4911ae.png'], 'salary']
    ]},
    { title: 'Накопления', rows: [
      ['Надбавка к ставке', 'По накопительному счёту', '+1%', ['d497fbcfcb5d6778.png'], 'alfa salary'],
      ['Альфа-Инвестиции', 'За оплату комиссии', 'Скидка 20%', ['d0f0925e87d73c18.png'], 'alfa']
    ]},
    { title: 'Кредиты и займы', rows: [
      ['Пропуск платежа', 'По кредитной карте', '1 раз', ['b7b90ec14d64e177.png'], 'salary']
    ]}
  ];
  const groups = benefitGroups.map(group =>
    '<section class="privilegesGroup"><h2 class="privilegesGroupTitle">' + group.title + '</h2>' +
    group.rows.map(([title, desc, badge, files, membership, variant]) =>
      '<button type="button" class="privilegesRow' + (variant === 'pension' ? ' pension' : '') + '" data-membership="' + membership + '" data-title="' + title + '" data-description="' + desc + ' — ' + badge + '">' +
      '<span class="privilegesRowIcon" aria-hidden="true">' + files.map(file => img(file, variant === 'crop' ? 'cropIcon' : '')).join('') + '</span>' +
      '<span class="privilegesRowCopy"><strong>' + title + '</strong><small>' + desc + '</small></span>' +
      '<span class="privilegesBadge">' + badge + '</span></button>').join('') + '</section>').join('');

  const screen = document.createElement('section');
  screen.id = 'privilegesScreen';
  screen.setAttribute('aria-labelledby', 'privilegesTitle');
  screen.hidden = true;
  screen.innerHTML = '<div class="privilegesHeader"><span class="privilegesGrabber" aria-hidden="true"></span>' +
    '<button type="button" id="privilegesBack" aria-label="Назад в профиль">' + img('b0291718622a798f.svg') + '</button>' +
    '<h1 id="privilegesTitle" class="privilegesTitle">Ваши привилегии</h1></div>' +
    '<div class="privilegesScroll"><div class="privilegesCards" aria-label="Предложения кэшбэка">' + cards + '</div>' +
    '<div class="privilegesFilters" role="group" aria-label="Фильтр привилегий">' +
    '<button type="button" data-filter="all" aria-pressed="true">Все</button>' +
    '<button type="button" data-filter="alfa" aria-pressed="false">Альфа-Выгода</button>' +
    '<button type="button" data-filter="salary" aria-pressed="false">Зарплата</button></div>' +
    '<div class="privilegesGroups">' + groups + '</div></div><div class="privilegesBottom" aria-hidden="true"></div>';
  app.append(screen);
  const scroll = screen.querySelector('.privilegesScroll');
  const back = screen.querySelector('#privilegesBack');
  const filters = [...screen.querySelectorAll('[data-filter]')];
  const sections = [...screen.querySelectorAll('.privilegesGroup')];
  const profileNodes = [app.querySelector(':scope > header'), profileView, app.querySelector(':scope > footer')].filter(Boolean);
  let activeFilter = 'all';
  let returnFocus = null;
  const feedback = () => { if (typeof haptic === 'function') haptic(); };

  function filterPrivileges(filter, withFeedback = false) {
    if (withFeedback && filter !== activeFilter) feedback();
    activeFilter = filter;
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
    sections.forEach(section => {
      let any = false;
      section.querySelectorAll('.privilegesRow').forEach(row => {
        row.hidden = filter !== 'all' && !row.dataset.membership.split(' ').includes(filter);
        if (!row.hidden) any = true;
      });
      section.hidden = !any;
    });
  }
  function openPrivileges(origin) {
    if (!screen.hidden) return;
    if (typeof toggleSheet === 'function' && !document.getElementById('chooser').inert) toggleSheet(false);
    returnFocus = origin instanceof HTMLElement ? origin : document.getElementById('home');
    profileNodes.forEach(node => { node.inert = true; });
    screen.hidden = false;
    app.classList.add('privilegesState');
    screen.classList.add('entering');
    app.scrollTop = 0;
    filterPrivileges('all');
    scroll.scrollTop = 0;
    feedback();
    requestAnimationFrame(() => back.focus({preventScroll:true}));
  }
  function closePrivileges() {
    if (screen.hidden) return;
    const focusTarget = returnFocus;
    screen.hidden = true;
    screen.classList.remove('entering');
    app.classList.remove('privilegesState');
    profileNodes.forEach(node => { node.inert = false; });
    app.scrollTop = 0;
    feedback();
    if (focusTarget && focusTarget.isConnected && !focusTarget.closest('#chooser')) focusTarget.focus({preventScroll:true});
    else document.getElementById('home').focus({preventScroll:true});
  }
  window.openPrivilegesScreen = openPrivileges;
  back.onclick = closePrivileges;
  filters.forEach(button => button.onclick = () => filterPrivileges(button.dataset.filter, true));
  screen.addEventListener('click', event => {
    const button = event.target.closest('button[data-title]');
    if (button && typeof info === 'function') info(button.dataset.title, button.dataset.description);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !screen.hidden && !document.getElementById('modal').open) closePrivileges();
  });

  // Entry point in the prototype's existing scenario bottom sheet.
  const option = document.createElement('button');
  option.type = 'button';
  option.id = 'privilegesStateOption';
  option.setAttribute('aria-pressed','false');
  option.innerHTML = img('c6b40c7e724f4c1d.png', 'planArt') + '<span>Ваши привилегии<small>Отдельный экран со всеми привилегиями</small></span>';
  option.onclick = () => openPrivileges(document.getElementById('home'));
  options.append(option);
})();
