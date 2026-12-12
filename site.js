document.documentElement.classList.add('js');

const slideshow = document.querySelector('.hero-controls');
if (slideshow) {
  const hero = slideshow.closest('.hero');
  const slides = [...hero.querySelectorAll('[data-hero-slide]')];
  const captions = [...hero.querySelectorAll('.hero-slide-copy')];
  const primaryLink = hero.querySelector('[data-hero-cta]');
  const primaryLabel = primaryLink.querySelector('[data-hero-cta-text]');
  const playButton = slideshow.querySelector('[data-hero-play]');
  const dots = [...slideshow.querySelectorAll('[data-hero-jump]')];
  const status = slideshow.querySelector('.hero-slide-status');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let playing = !motion.matches;
  let hovering = false;
  let timer;

  function showSlide(step, announced = false) {
    slides[current].classList.remove('is-active');
    captions[current].classList.remove('is-active');
    captions[current].setAttribute('aria-hidden', 'true');
    current = (current + step + slides.length) % slides.length;
    const slide = slides[current];
    const caption = captions[current];
    slide.classList.add('is-active');
    caption.classList.add('is-active');
    caption.removeAttribute('aria-hidden');
    dots.forEach((dot, index) => {
      if (index === current) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    primaryLink.href = caption.dataset.heroCtaHref;
    primaryLabel.textContent = caption.dataset.heroCtaLabel;
    if (announced) status.textContent = `${current + 1} of ${slides.length}: ${caption.querySelector('.hero-headline').textContent}`;
  }

  function scheduleSlide() {
    clearTimeout(timer);
    if (playing && !hovering && !document.hidden) {
      timer = setTimeout(() => {
        showSlide(1);
        scheduleSlide();
      }, 4000);
    }
  }

  function setPlaying(next) {
    playing = next;
    playButton.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
    playButton.firstElementChild.textContent = playing ? 'Ⅱ' : '▷';
    scheduleSlide();
  }

  slideshow.querySelectorAll('[data-hero-step]').forEach(button => {
    button.addEventListener('click', () => {
      setPlaying(false);
      showSlide(Number(button.dataset.heroStep), true);
    });
  });
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      setPlaying(false);
      if (index !== current) showSlide(index - current, true);
    });
  });
  playButton.addEventListener('click', () => setPlaying(!playing));
  hero.addEventListener('focusin', event => {
    if (event.target !== playButton) setPlaying(false);
  });
  hero.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') {
      hovering = true;
      scheduleSlide();
    }
  });
  hero.addEventListener('pointerleave', () => {
    hovering = false;
    scheduleSlide();
  });
  motion.addEventListener('change', event => {
    if (event.matches) setPlaying(false);
  });
  document.addEventListener('visibilitychange', scheduleSlide);
  slideshow.hidden = false;
  setPlaying(playing);
}

const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');
const desktopNavigation = matchMedia('(min-width: 1221px)');
let openGroup = null;
let pinnedDropdown = false;

function setDropdown(group, pin = false) {
  if (openGroup !== group) {
    if (openGroup) {
      openGroup.removeAttribute('data-open');
      openGroup.querySelector('.nav-toggle').setAttribute('aria-expanded', 'false');
    }
    if (group) {
      group.setAttribute('data-open', '');
      group.querySelector('.nav-toggle').setAttribute('aria-expanded', 'true');
    }
  }
  openGroup = group;
  pinnedDropdown = Boolean(group && pin);
}

function setMenu(open) {
  navigation.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  if (!open) setDropdown(null);
}

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
navigation.querySelectorAll('.nav-group').forEach(group => {
  const button = group.querySelector('.nav-toggle');
  button.addEventListener('click', () => {
    setDropdown(openGroup === group && pinnedDropdown ? null : group, true);
  });
  button.addEventListener('keydown', event => {
    if (event.key !== 'ArrowDown') return;
    event.preventDefault();
    setDropdown(group, true);
    group.querySelector('.nav-panel a')?.focus();
  });
  group.addEventListener('pointerenter', event => {
    if (desktopNavigation.matches && event.pointerType === 'mouse' &&
        !pinnedDropdown && !navigation.contains(document.activeElement)) {
      setDropdown(group);
    }
  });
  group.addEventListener('pointerleave', () => {
    if (openGroup === group && !pinnedDropdown && !group.contains(document.activeElement)) {
      setDropdown(null);
    }
  });
});
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('pointerdown', event => {
  if (openGroup && !openGroup.contains(event.target)) setDropdown(null);
});
document.addEventListener('focusin', event => {
  if (openGroup && !openGroup.contains(event.target)) setDropdown(null);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (openGroup) {
    const toggle = openGroup.querySelector('.nav-toggle');
    const returnFocus = openGroup.contains(document.activeElement);
    setDropdown(null);
    if (returnFocus) toggle.focus();
    event.preventDefault();
  } else if (menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
    event.preventDefault();
  }
});
desktopNavigation.addEventListener('change', () => setMenu(false));

const tabList = document.querySelector('.cap-tabs');
if (tabList) {
const tabs = Array.from(tabList.querySelectorAll('button'));
const panels = tabs.map(tab => document.getElementById(tab.dataset.panel));
const serviceLinks = document.querySelectorAll('[data-service]');

function selectTab(index, moveFocus = false) {
  tabs.forEach((tab, position) => {
    const active = position === index;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    panels[position].hidden = !active;
  });
  serviceLinks.forEach(link => { link.hidden = link.dataset.service !== panels[index].id; });
  if (moveFocus) tabs[index].focus();
}

function selectLinkedPanel() {
  const index = panels.findIndex(panel => '#' + panel.id === location.hash);
  if (index !== -1) selectTab(index);
}

tabList.setAttribute('role', 'tablist');
tabs.forEach((tab, index) => {
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', panels[index].id);
  panels[index].setAttribute('role', 'tabpanel');
  panels[index].setAttribute('aria-labelledby', tab.id);
  panels[index].tabIndex = 0;
  tab.addEventListener('click', () => selectTab(index));
  tab.addEventListener('keydown', event => {
    const targets = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1
    };
    if (!Object.hasOwn(targets, event.key)) return;
    event.preventDefault();
    selectTab(targets[event.key], true);
  });
});
selectTab(0);
selectLinkedPanel();
window.addEventListener('hashchange', selectLinkedPanel);
tabList.hidden = false;
}

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12 });
  document.querySelectorAll('.section-head, .project, .hse-layout > *, .contact > *').forEach(element => {
    if (element.getBoundingClientRect().top < innerHeight) return;
    element.classList.add('reveal');
    observer.observe(element);
  });
}

const form = document.querySelector('#rfq');
if (form) {
const status = form.querySelector('[role="status"]');
const submit = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async event => {
  event.preventDefault();
  submit.disabled = true;
  status.textContent = 'Submitting your inquiry…';
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new URLSearchParams(new FormData(form))
    });
    const result = await response.json();
    if (!response.ok) {
      status.textContent = result.error || 'Submission failed. Please try again.';
      return;
    }
    form.reset();
    status.textContent = 'Inquiry received. Your reference is ' + result.reference + '.';
  } catch {
    status.textContent = 'We couldn’t submit your inquiry. Please try again.';
  } finally {
    submit.disabled = false;
  }
});
}

const notice = document.querySelector('.cookie-notice');
if (notice) {
  const preferenceKey = 'rossi-cookie-preferences-v1';
  const preferenceLifetime = 180 * 24 * 60 * 60 * 1000;
  const closeNotice = notice.querySelector('[data-cookie-close]');
  let opener;

  try {
    const savedAt = Number(localStorage.getItem(preferenceKey));
    notice.hidden = savedAt > 0 && Date.now() - savedAt < preferenceLifetime;
  } catch {
    notice.hidden = false;
  }

  closeNotice.addEventListener('click', () => {
    try {
      localStorage.setItem(preferenceKey, String(Date.now()));
    } catch {
      // The notice can still close when this browser blocks storage.
    }
    notice.hidden = true;
    opener?.focus();
  });
  document.querySelectorAll('[data-cookie-settings]').forEach(button => {
    button.hidden = false;
    button.addEventListener('click', () => {
      opener = button;
      notice.hidden = false;
      closeNotice.focus({ preventScroll: true });
    });
  });
}
