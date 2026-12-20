(() => {
  const coins = {
    india: { name: 'India', symbol: '₹', denomination: 'ONE RUPEE', number: '1', motif: '✳', light: '#fff1ad', mid: '#d5a93f', dark: '#805918', title: 'Indian rupee coin' },
    usa: { name: 'United States', symbol: '$', denomination: 'ONE DOLLAR', number: '1', motif: '★', light: '#eee9ce', mid: '#b5a66f', dark: '#665b39', title: 'US dollar coin' },
    euro: { name: 'Euro area', symbol: '€', denomination: 'ONE EURO', number: '1', motif: '✦', light: '#d9d8ba', mid: '#a6a06a', dark: '#605d3e', title: 'one euro coin' },
    uk: { name: 'United Kingdom', symbol: '£', denomination: 'ONE POUND', number: '1', motif: '♛', light: '#f2dfc8', mid: '#c59366', dark: '#71472f', title: 'British pound coin' },
    japan: { name: 'Japan', symbol: '¥', denomination: 'ONE YEN', number: '1', motif: '✿', light: '#f6f6f4', mid: '#b6c0c5', dark: '#67747b', title: 'Japanese yen coin' },
    canada: { name: 'Canada', symbol: '$', denomination: 'ONE DOLLAR', number: '1', motif: '✦', light: '#f1dfcf', mid: '#c68e6b', dark: '#714735', title: 'Canadian dollar coin' },
    australia: { name: 'Australia', symbol: 'A$', denomination: 'ONE DOLLAR', number: '1', motif: '✧', light: '#eee2c2', mid: '#c1a46a', dark: '#716039', title: 'Australian dollar coin' },
    china: { name: 'China', symbol: '¥', denomination: 'ONE YUAN', number: '1', motif: '福', light: '#fff0bf', mid: '#d5a43d', dark: '#77500d', title: 'Chinese yuan coin' }
  };

  const coin = document.querySelector('#hero-coin');
  const flipButton = document.querySelector('#flip-button');
  const result = document.querySelector('#toss-result');
  const chips = [...document.querySelectorAll('.country-chip')];
  const demoCount = document.querySelector('.demo-count');
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');
  let selectedCoin = 'india';
  let tossing = false;

  function selectCoin(key) {
    const selected = coins[key];
    if (!selected) return;
    selectedCoin = key;
    coin.classList.remove('is-tails');
    coin.style.setProperty('--coin-light', selected.light);
    coin.style.setProperty('--coin-mid', selected.mid);
    coin.style.setProperty('--coin-dark', selected.dark);
    document.querySelector('#coin-symbol').textContent = selected.symbol;
    document.querySelector('#coin-number').textContent = selected.number;
    document.querySelector('#coin-country-front').textContent = selected.name.toUpperCase();
    document.querySelector('#coin-country-back').textContent = selected.name.toUpperCase();
    document.querySelector('#coin-denomination').textContent = selected.denomination;
    document.querySelector('#coin-year').textContent = `2025 · ${selected.name.toUpperCase()}`;
    document.querySelector('#coin-motif').textContent = selected.motif;
    document.querySelector('#coin-motif-back').textContent = selected.motif;
    coin.setAttribute('aria-label', `${selected.title}, heads side`);
    result.textContent = `${selected.name} coin selected.`;
    const index = Object.keys(coins).indexOf(key) + 1;
    demoCount.textContent = `${String(index).padStart(2, '0')} / 08`;
    chips.forEach((chip) => {
      const active = chip.dataset.coin === key;
      chip.classList.toggle('is-selected', active);
      chip.setAttribute('aria-pressed', String(active));
    });
  }

  function toss() {
    if (tossing) return;
    tossing = true;
    const heads = Math.random() >= 0.5;
    const selected = coins[selectedCoin];
    const turns = heads ? 1440 : 1260;
    flipButton.disabled = true;
    flipButton.innerHTML = '<span class="button-coin" aria-hidden="true">↻</span> In the air…';
    coin.classList.remove('is-tails', 'is-flipping');
    void coin.offsetWidth;
    coin.style.setProperty('--spin-end', `${turns}deg`);
    coin.classList.add('is-flipping');
    result.textContent = 'Up it goes…';

    let completed = false;
    const finish = () => {
      if (completed) return;
      completed = true;
      coin.classList.remove('is-flipping');
      coin.classList.toggle('is-tails', !heads);
      coin.setAttribute('aria-label', `${selected.title}, ${heads ? 'heads' : 'tails'} side`);
      result.textContent = `${heads ? 'Heads' : 'Tails'}! The ${selected.name} coin says so.`;
      flipButton.disabled = false;
      flipButton.innerHTML = '<span class="button-coin" aria-hidden="true">↻</span> Toss again';
      tossing = false;
    };
    coin.addEventListener('animationend', finish, { once: true });
    window.setTimeout(finish, 1350);
  }

  chips.forEach((chip) => chip.addEventListener('click', () => selectCoin(chip.dataset.coin)));
  flipButton.addEventListener('click', toss);

  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav.classList.toggle('is-open', open);
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    nav.classList.remove('is-open');
  }));

  document.querySelector('#year').textContent = new Date().getFullYear();

  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.step-card, .collection-copy, .collection-card, .credit-card, .faq-layout, .final-cta').forEach((element) => {
      element.classList.add('reveal');
      observer.observe(element);
    });
  }
})();
