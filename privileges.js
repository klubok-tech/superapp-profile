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
    '<div class="privilegesElasticViewport"><div class="privilegesScroll"><div class="privilegesCards" aria-label="Предложения кэшбэка">' + cards + '</div>' +
    '<div class="privilegesFilters" role="group" aria-label="Фильтр привилегий">' +
    '<button type="button" data-filter="all" aria-pressed="true">Все</button>' +
    '<button type="button" data-filter="alfa" aria-pressed="false">Альфа-Выгода</button>' +
    '<button type="button" data-filter="salary" aria-pressed="false">Зарплата</button></div>' +
    '<div class="privilegesGroups">' + groups + '</div></div></div><div class="privilegesBottom" aria-hidden="true"></div>';
  app.append(screen);
  const scroll = screen.querySelector('.privilegesScroll');
  const back = screen.querySelector('#privilegesBack');
  const filters = [...screen.querySelectorAll('[data-filter]')];
  const sections = [...screen.querySelectorAll('.privilegesGroup')];
  const profileNodes = [app.querySelector(':scope > header'), profileView, app.querySelector(':scope > footer')].filter(Boolean);
  let activeFilter = 'all';
  let returnFocus = null;
  const feedback = () => { if (typeof haptic === 'function') haptic(); };

  // Keep the native momentum scrolling in the middle of the list. Only
  // handle outward gestures at the two boundaries; the clipping viewport
  // stays still while the scroll surface stretches and springs back.
  function installElasticScroll(surface, config = {}) {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const active = () => !config.enabled || config.enabled();
    const enabled = () => !reducedMotion.matches && active();
    const cardRail = config.pinRail || null;
    const proxy = config.gestureProxy || null;
    const ignored = (event, selector) => !!(selector && event.target.closest?.(selector));
    let raw = 0, offset = 0, velocity = 0, lastPull = 0;
    let frame = 0, wheelTimer = 0, touch = null, mouse = null, proxyGesture = null;
    let suppressClickUntil = 0;
    let momentumUntil = 0, nativeTop = 0, nativeTime = 0, nativeVelocity = 0;
    const limit = () => Math.min(92, surface.clientWidth * .22);
    const resistance = value => {
      const max = limit();
      return max ? Math.sign(value) * max * (1 - 1 / (1 + Math.abs(value) * .58 / max)) : 0;
    };
    const rawFromOffset = value => {
      const max = limit();
      if (!max || !value) return 0;
      return Math.sign(value) * max * (1 / (1 - Math.min(.95, Math.abs(value) / max)) - 1) / .58;
    };
    function paint(value) {
      offset = Math.abs(value) < .1 ? 0 : value;
      if (!offset) {
        surface.classList.remove('isElastic');
        surface.style.removeProperty('--elastic-shift');
        surface.style.removeProperty('--elastic-pin-offset');
        config.onPaint?.(0);
        return;
      }
      // When the filters are pinned, compensate for upward displacement
      // at the bottom so they never slip underneath the fixed heading.
      const pinned = cardRail && surface.scrollTop >= cardRail.offsetHeight + surface.clientWidth * 12 / 375 - 1;
      surface.style.setProperty('--elastic-shift', offset.toFixed(2) + 'px');
      surface.style.setProperty('--elastic-pin-offset', (pinned && offset < 0 ? -offset : 0).toFixed(2) + 'px');
      surface.classList.add('isElastic');
      config.onPaint?.(offset);
    }
    function stopMotion() {
      cancelAnimationFrame(frame); frame = 0;
      clearTimeout(wheelTimer); wheelTimer = 0;
    }
    function reset() {
      stopMotion();
      raw = velocity = lastPull = 0; touch = mouse = proxyGesture = null;
      momentumUntil = nativeVelocity = nativeTime = 0;
      suppressClickUntil = 0;
      surface.classList.remove('isElasticDragging');
      paint(0);
    }
    function takeOver() {
      stopMotion();
      raw = rawFromOffset(offset);
      velocity = 0; lastPull = 0;
    }
    function isOutward(delta) {
      const max = Math.max(0, surface.scrollHeight - surface.clientHeight);
      if (config.onlyWhenScrollable && max < 2) return false;
      const y = surface.scrollTop;
      // If an older browser provides its own native rubber band, don't
      // compound it with a second elastic displacement.
      if (y < -1.5 || y > max + 1.5) return false;
      return (delta > 0 && y <= 1) || (delta < 0 && y >= max - 1);
    }
    function pull(delta, now) {
      if (!enabled() || !delta) return false;
      if (!raw && !isOutward(delta)) return false;
      let next = raw + delta;
      if (raw && Math.sign(next) !== Math.sign(raw)) next = 0;
      const cap = limit() * 6;
      raw = Math.max(-cap, Math.min(cap, next));
      const shifted = resistance(raw);
      const dt = lastPull ? Math.max(12, Math.min(60, now - lastPull)) : 16;
      const instantaneous = (shifted - offset) * 1000 / dt;
      velocity = Math.max(-500, Math.min(500, velocity * .55 + instantaneous * .45));
      lastPull = now;
      paint(shifted);
      return true;
    }
    function springBack() {
      stopMotion();
      raw = 0;
      surface.classList.remove('isElasticDragging');
      if (!enabled() || Math.abs(offset) < .25) {
        velocity = 0; paint(0); return;
      }
      let x = offset;
      let v = performance.now() - lastPull < 85 ? velocity : 0;
      let last = performance.now();
      const direction = Math.sign(x);
      const spring = now => {
        let remaining = Math.min(.04, Math.max(.001, (now - last) / 1000));
        last = now;
        // Damped spring, subdivided to remain stable during dropped frames.
        while (remaining > 0) {
          const dt = Math.min(.008, remaining);
          v += (-220 * x - 26 * v) * dt;
          x += v * dt;
          remaining -= dt;
        }
        if (Math.sign(x) !== direction || (Math.abs(x) < .25 && Math.abs(v) < 10) || !enabled()) {
          frame = 0; velocity = 0; paint(0); return;
        }
        paint(x); frame = requestAnimationFrame(spring);
      };
      frame = requestAnimationFrame(spring);
    }
    function begin(id, x, y) {
      takeOver();
      suppressClickUntil = 0;
      momentumUntil = 0;
      nativeTop = surface.scrollTop; nativeTime = performance.now(); nativeVelocity = 0;
      return {id, x, y, lastY:y, axis:null, pulled:false, moved:false, moveTime:performance.now(), dragVelocity:0};
    }
    function move(gesture, x, y, event) {
      const dy = y - gesture.lastY;
      gesture.lastY = y;
      if (!gesture.axis) {
        const dx = x - gesture.x, totalY = y - gesture.y;
        if (Math.max(Math.abs(dx), Math.abs(totalY)) < 5) return false;
        gesture.axis = Math.abs(totalY) > Math.abs(dx) ? 'y' : 'x';
      }
      if (gesture.axis !== 'y' || !pull(dy, performance.now())) return false;
      gesture.pulled = true;
      if (event.cancelable) event.preventDefault();
      surface.classList.add('isElasticDragging');
      return true;
    }
    function finish(gesture) {
      if (gesture?.pulled) suppressClickUntil = performance.now() + 320;
      springBack();
    }

    // Floating controls are siblings, not descendants, of the scroll view.
    // Consume a drag there just as native scrolling would, handing only the
    // unconsumed distance at either boundary to the existing elastic spring.
    function manualDelta(dy, now) {
      if (!dy || !active()) return false;
      if (enabled() && raw && Math.sign(raw) !== Math.sign(dy)) {
        const unwind = Math.sign(dy) * Math.min(Math.abs(raw), Math.abs(dy));
        pull(unwind, now);
        dy -= unwind;
      }
      if (!dy) return !!raw;
      if (enabled() && raw) return pull(dy, now);
      const before = surface.scrollTop;
      const max = Math.max(0, surface.scrollHeight - surface.clientHeight);
      const target = Math.max(0, Math.min(max, before - dy));
      surface.scrollTop = target;
      const remainder = dy + target - before;
      return enabled() && Math.abs(remainder) > .5 && pull(remainder, now);
    }
    function moveManual(gesture, event) {
      if (!active()) return false;
      const y = event.clientY, dx = event.clientX - gesture.x;
      let dy = y - gesture.lastY;
      const now = performance.now();
      if (!gesture.axis) {
        const totalY = y - gesture.y;
        if (Math.max(Math.abs(dx), Math.abs(totalY)) < 6) return false;
        gesture.axis = Math.abs(totalY) > Math.abs(dx) ? 'y' : 'x';
        dy = totalY;
      }
      gesture.lastY = y;
      gesture.moved = true;
      if (gesture.axis !== 'y') return false;
      const elapsed = Math.max(8, Math.min(80, now - gesture.moveTime));
      gesture.dragVelocity = Math.max(-3200, Math.min(3200, gesture.dragVelocity * .35 + dy * 1000 / elapsed * .65));
      gesture.moveTime = now;
      if (manualDelta(dy, now)) gesture.pulled = true;
      if (event.cancelable) event.preventDefault();
      surface.classList.add('isElasticDragging');
      return true;
    }
    function finishManual(gesture, canceled = false) {
      surface.classList.remove('isElasticDragging');
      if (!gesture?.moved) { springBack(); return; }
      suppressClickUntil = performance.now() + 320;
      if (canceled || !enabled() || raw || Math.abs(offset) > .25 || performance.now() - gesture.moveTime > 110 || Math.abs(gesture.dragVelocity) < 70) {
        springBack(); return;
      }
      stopMotion();
      let v = gesture.dragVelocity, last = performance.now();
      const glide = now => {
        if (!active() || !enabled()) { frame = 0; springBack(); return; }
        const dt = Math.min(.035, Math.max(.001, (now - last) / 1000));
        last = now;
        v *= Math.exp(-5.4 * dt);
        if (manualDelta(v * dt, now)) { frame = 0; springBack(); return; }
        if (Math.abs(v) < 22) { frame = 0; return; }
        frame = requestAnimationFrame(glide);
      };
      frame = requestAnimationFrame(glide);
    }
    surface.addEventListener('touchstart', event => {
      if (!enabled() || ignored(event, config.ignoreTouch)) return;
      if (event.touches.length !== 1) { touch = null; springBack(); return; }
      const finger = event.touches[0];
      touch = begin(finger.identifier, finger.clientX, finger.clientY);
    }, {passive:true});
    surface.addEventListener('touchmove', event => {
      if (!touch || event.touches.length !== 1) return;
      const finger = Array.from(event.touches).find(item => item.identifier === touch.id);
      if (finger) move(touch, finger.clientX, finger.clientY, event);
    }, {passive:false});
    surface.addEventListener('touchend', event => {
      if (!touch || Array.from(event.touches).some(item => item.identifier === touch.id)) return;
      const gesture = touch; touch = null; finish(gesture);
      if (!gesture.pulled && gesture.axis === 'y' && performance.now() - nativeTime < 130) {
        momentumUntil = performance.now() + 1800;
      }
    }, {passive:true});

    // A native touch fling can reach an edge after the finger is released.
    // Translate the remaining measured momentum into a short spring impulse
    // instead of stopping the surface abruptly at that edge.
    surface.addEventListener('scroll', () => {
      if (!enabled() || (!touch && !momentumUntil)) return;
      const now = performance.now(), y = surface.scrollTop;
      const delta = y - nativeTop, elapsed = now - nativeTime;
      if (elapsed > 0) nativeVelocity = nativeVelocity * .4 + Math.max(-6000,Math.min(6000,delta * 1000 / Math.max(8,elapsed))) * .6;
      nativeTop = y; nativeTime = now;
      if (momentumUntil && now > momentumUntil) momentumUntil = 0;
      if (touch || !momentumUntil || raw || frame || Math.abs(nativeVelocity) < 220 || !delta || !isOutward(-delta)) return;
      momentumUntil = 0;
      const direction = -Math.sign(delta);
      paint(direction * .5);
      velocity = direction * Math.min(780, Math.abs(nativeVelocity) * .45);
      lastPull = now;
      springBack();
    }, {passive:true});
    surface.addEventListener('touchcancel', () => {
      if (!touch) return;
      const gesture = touch; touch = null; finish(gesture);
    }, {passive:true});

    // Desktop preview: allow full vertical mouse drag when requested, and
    // trackpad wheel momentum to use the same resistance and rebound.
    surface.addEventListener('pointerdown', event => {
      if (event.pointerType !== 'mouse' || event.button !== 0 || !(config.mouseScroll ? active() : enabled()) || ignored(event, config.ignoreMouse)) return;
      mouse = begin(event.pointerId, event.clientX, event.clientY);
    });
    window.addEventListener('pointermove', event => {
      if (!mouse || event.pointerId !== mouse.id || !event.buttons) return;
      const handled = config.mouseScroll ? moveManual(mouse, event) : move(mouse, event.clientX, event.clientY, event);
      if (handled && !surface.hasPointerCapture(event.pointerId)) {
        surface.setPointerCapture(event.pointerId);
      }
    });
    const endMouse = event => {
      if (!mouse || event.pointerId !== mouse.id) return;
      const gesture = mouse; mouse = null;
      if (config.mouseScroll) finishManual(gesture, event.type !== 'pointerup'); else finish(gesture);
    };
    window.addEventListener('pointerup', endMouse);
    window.addEventListener('pointercancel', endMouse);
    surface.addEventListener('lostpointercapture', endMouse);
    surface.addEventListener('wheel', event => {
      if (!enabled() || ignored(event, config.ignoreWheel) || event.ctrlKey || touch || mouse || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      momentumUntil = 0;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? surface.clientHeight : 1;
      const delta = -event.deltaY * unit;
      if (config.mouseScroll && frame) takeOver();
      if (!raw && !isOutward(delta)) return;
      if (frame) takeOver();
      if (!pull(delta, performance.now())) return;
      if (event.cancelable) event.preventDefault();
      clearTimeout(wheelTimer);
      wheelTimer = setTimeout(springBack, 90);
    }, {passive:false});
    surface.addEventListener('click', event => {
      if (performance.now() < suppressClickUntil && event.detail) {
        event.preventDefault(); event.stopImmediatePropagation();
      }
    }, true);

    if (proxy) {
      proxy.addEventListener('pointerdown', event => {
        if (!event.isPrimary || event.button !== 0 || !active() || proxyGesture || mouse || touch) return;
        proxyGesture = begin(event.pointerId, event.clientX, event.clientY);
      });
      window.addEventListener('pointermove', event => {
        if (!proxyGesture || event.pointerId !== proxyGesture.id) return;
        if (moveManual(proxyGesture, event) && !proxy.hasPointerCapture(event.pointerId)) {
          proxy.setPointerCapture(event.pointerId);
        }
      });
      const endProxy = event => {
        if (!proxyGesture || event.pointerId !== proxyGesture.id) return;
        const gesture = proxyGesture; proxyGesture = null;
        finishManual(gesture, event.type !== 'pointerup');
      };
      window.addEventListener('pointerup', endProxy);
      window.addEventListener('pointercancel', endProxy);
      // Touch initially captures the pressed button implicitly. Moving that
      // capture to the footer must not terminate the active drag.
      proxy.addEventListener('lostpointercapture', event => { if (event.target === proxy) endProxy(event); });
      proxy.addEventListener('wheel', event => {
        if (!active() || event.ctrlKey || proxyGesture || touch || mouse || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
        if (event.cancelable) event.preventDefault();
        if (frame) takeOver();
        const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? surface.clientHeight : 1;
        const pulled = manualDelta(-event.deltaY * unit, performance.now());
        clearTimeout(wheelTimer);
        if (pulled || offset) wheelTimer = setTimeout(springBack, 90);
      }, {passive:false});
      proxy.addEventListener('click', event => {
        if (performance.now() < suppressClickUntil && event.detail) {
          event.preventDefault(); event.stopImmediatePropagation();
        }
      }, true);
    }
    return reset;
  }
  const resetElasticScroll = installElasticScroll(scroll, {
    enabled: () => !screen.hidden,
    pinRail: scroll.querySelector('.privilegesCards')
  });

  // Every profile program uses #view. The outer viewport preserves the
  // original rounded profile edge and prevents a gap beneath the tab bar.
  const profileViewport = document.createElement('div');
  profileViewport.id = 'profileElasticViewport';
  profileView.before(profileViewport);
  profileViewport.append(profileView);
  const hero = document.getElementById('hero');
  const pullBackgrounds = new Map();
  let paintedTheme = null;
  function paintProfileEdge(offset) {
    if (offset <= 0) { profileViewport.classList.remove('pullTop'); return; }
    const theme = app.classList.contains('free') ? 'free' : app.classList.contains('p2') ? 'club' : app.classList.contains('p1') ? 'only' : 'alfa';
    if (theme === 'only') profileViewport.style.setProperty('--profile-pull-distance', `${offset}px`);
    if (paintedTheme !== theme) {
      if (!pullBackgrounds.has(theme)) {
        // Use the existing hero artwork/gradient for the uncovered area,
        // not an approximation or an extra image download.
        const bg = theme === 'free' ? getComputedStyle(hero).backgroundColor :
          theme === 'club' ? getComputedStyle(document.getElementById('shade')).background :
          getComputedStyle(hero, theme === 'only' ? '::after' : '::before').background;
        pullBackgrounds.set(theme, bg || 'transparent');
      }
      profileViewport.style.setProperty('--profile-pull-bg',pullBackgrounds.get(theme));
      paintedTheme = theme;
    }
    profileViewport.classList.add('pullTop');
  }
  const resetProfileElastic = installElasticScroll(profileView, {
    enabled: () => screen.hidden && !profileView.inert && !app.classList.contains('closed'),
    gestureProxy: app.querySelector('footer'),
    mouseScroll: true,
    // The program carousel owns mouse pointer capture; don't interfere
    // with its horizontal drag or the native tier selector controls.
    ignoreMouse: '#carousel,#tabs,input,select',
    ignoreTouch: 'input,select',
    onPaint: paintProfileEdge
  });
  const profileObserver = new MutationObserver(resetProfileElastic);
  profileObserver.observe(app,{attributes:true,attributeFilter:['class']});
  profileObserver.observe(profileView,{attributes:true,attributeFilter:['inert']});

  // The chooser is itself a sheet with a separate dismissal gesture.
  // Move only its inner scroll surface; never override the sheet transform.
  const chooser = document.getElementById('chooser');
  const scenarioPanel = document.getElementById('panel');
  const panelScroll = document.createElement('div');
  panelScroll.id = 'panelElasticScroll';
  scenarioPanel.classList.add('elasticPanel');
  while (scenarioPanel.firstChild) panelScroll.append(scenarioPanel.firstChild);
  scenarioPanel.append(panelScroll);
  const resetPanelElastic = installElasticScroll(panelScroll, {
    enabled: () => !chooser.inert && chooser.classList.contains('shown'),
    onlyWhenScrollable: true,
    ignoreTouch: '#grip,input,select',
    ignoreMouse: '#grip,input,select',
    ignoreWheel: '#grip,select'
  });
  const chooserObserver = new MutationObserver(() => {
    resetPanelElastic();
    if (!chooser.inert) panelScroll.scrollTop = 0;
  });
  chooserObserver.observe(chooser,{attributes:true,attributeFilter:['class','inert']});

  function filterPrivileges(filter, withFeedback = false) {
    resetElasticScroll();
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
    resetElasticScroll();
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
