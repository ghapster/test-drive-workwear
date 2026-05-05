(() => {
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));

  // ----- Mobile nav -----
  const navToggle = $('#navToggle');
  const navLinks = $('#navLinks');
  navToggle?.addEventListener('click', () => {
    const open = navLinks.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
  });
  $$('#navLinks a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    navToggle.classList.remove('is-open');
  }));

  // ----- Product gallery -----
  const mainImg = $('#mainImg');
  const shotTag = $('#shotTag');
  $$('.thumb').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.thumb').forEach(t => t.classList.remove('is-active'));
      btn.classList.add('is-active');
      const src = btn.dataset.src;
      const tag = btn.dataset.tag;
      if (src && mainImg) mainImg.src = src;
      if (tag && shotTag) shotTag.textContent = tag;
    });
  });

  // ----- Size selector -----
  let activeSize = 'M';
  $$('.size').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.size').forEach(s => s.classList.remove('is-active'));
      btn.classList.add('is-active');
      activeSize = btn.dataset.size;
    });
  });

  // ----- Quantity -----
  const qtyVal = $('#qtyVal');
  let qty = 1;
  const setQty = (n) => {
    qty = Math.max(1, Math.min(10, n));
    qtyVal.textContent = qty;
  };
  $('#qtyMinus')?.addEventListener('click', () => setQty(qty - 1));
  $('#qtyPlus')?.addEventListener('click', () => setQty(qty + 1));

  // ----- Cart (fake) -----
  const cartCount = $('#cartCount');
  let cart = 0;
  $('#addToCart')?.addEventListener('click', () => {
    cart += qty;
    cartCount.textContent = cart;
    cartCount.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.4)' }, { transform: 'scale(1)' }],
      { duration: 320, easing: 'cubic-bezier(.2,.7,.2,1)' }
    );
    showToast(`Added — Heavyweight Tee, size ${activeSize} × ${qty}`);
  });

  $('#cartBtn')?.addEventListener('click', () => {
    if (cart === 0) {
      showToast('Your cart is empty.');
    } else {
      showToast(`${cart} item${cart > 1 ? 's' : ''} in cart · checkout coming soon`);
    }
  });

  // ----- Toast -----
  const toast = $('#toast');
  let toastT;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-show');
    clearTimeout(toastT);
    toastT = setTimeout(() => toast.classList.remove('is-show'), 2400);
  }

  // ----- Email signup -----
  const form = $('#signupForm');
  const emailInput = $('#emailInput');
  const formMsg = $('#formMsg');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = (emailInput.value || '').trim();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    if (!ok) {
      formMsg.textContent = 'Enter a valid email address.';
      emailInput.focus();
      return;
    }
    formMsg.textContent = `You're on the list. We'll be in touch.`;
    emailInput.value = '';
  });
})();
