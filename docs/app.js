/* ==========================================================================
   AULIÉ PATISSERIE — Interactive Prototype Application
   Handles: Product Catalog, Quick-View Modal, Atelier Bag Drawer,
            Category Filtering, Inquiry Form, Header Scroll & WhatsApp Concierge
   ========================================================================== */

(function () {
  'use strict';

  const WHATSAPP_NUMBER = '6282336756290';

  const CATALOG = {
    'kunafa-pistachio': {
      id: 'kunafa-pistachio',
      shortLabel: 'PISTACHIO',
      eyebrow: 'SIGNATURE CREATION',
      category: 'donuts',
      name: 'Kunafa Pistachio Donut',
      price: 29,
      unit: 'Per Piece',
      meta: 'Per Piece · Handcrafted Daily',
      image: 'assets/kunafa-pistachio.jpg',
      description:
        'A soft, fluffy donut filled with rich pistachio cream, finished with golden crispy kunafa and crushed pistachios.',
      filling: 'Roasted Bronte Pistachio Crème',
      finish: 'Golden Crispy Kunafa & Crushed Pistachios',
      allergens: 'Wheat, Dairy, Eggs, Pistachio',
    },
    'choco-bomb': {
      id: 'choco-bomb',
      shortLabel: 'CHOCO BOMB',
      eyebrow: 'SIGNATURE CREATION',
      category: 'donuts',
      name: 'Choco Bomb Almond Donut',
      price: 29,
      unit: 'Per Piece',
      meta: 'Per Piece · Handcrafted Daily',
      image: 'assets/choco-bomb.jpg',
      description:
        'A decadent chocolate-filled donut with silky chocolate ganache, rich chocolate glaze, and delicate toasted almond slices.',
      filling: '70% Single-Origin Dark Chocolate Ganache',
      finish: 'Silky Mirror Glaze & Toasted Almond Slices',
      allergens: 'Wheat, Dairy, Eggs, Almonds, Soy',
    },
    'vanilla-brulee': {
      id: 'vanilla-brulee',
      shortLabel: 'CRÈME BRÛLÉE',
      eyebrow: 'PATISSERIE CLASSIC',
      category: 'donuts',
      name: 'Vanilla Crème Brûlée Donut',
      price: 25,
      unit: 'Per Piece',
      meta: 'Per Piece · Torched to Order',
      image: 'assets/vanilla-brulee.jpg',
      description:
        'Brioche donut filled with Madagascar vanilla bean pastry cream, torched to order with a crisp caramelized amber sugar crust.',
      filling: 'Madagascar Vanilla Bean Crème Pâtissière',
      finish: 'Hand-Torched Amber Caramelized Sugar Crust',
      allergens: 'Wheat, Dairy, Eggs',
    },
    'rose-raspberry': {
      id: 'rose-raspberry',
      shortLabel: 'ROSE VELVET',
      eyebrow: 'FLORAL & BERRY',
      category: 'donuts',
      name: 'Rose & Raspberry Velvet',
      price: 27,
      unit: 'Per Piece',
      meta: 'Per Piece · Handcrafted Daily',
      image: 'assets/rose-raspberry.jpg',
      description:
        'Delicate rosewater-infused glaze over tart raspberry compote filling, finished with crushed freeze-dried raspberries and rose petals.',
      filling: 'Slow-Simmered Tart Raspberry Compote',
      finish: 'Damask Rosewater Glaze & Organic Petals',
      allergens: 'Wheat, Dairy, Eggs',
    },
    'praline-hazelnut': {
      id: 'praline-hazelnut',
      shortLabel: 'PRALINE',
      eyebrow: 'CARAMEL & NUT',
      category: 'donuts',
      name: 'Praline Hazelnut Caramel',
      price: 27,
      unit: 'Per Piece',
      meta: 'Per Piece · Handcrafted Daily',
      image: 'assets/praline-hazelnut.jpg',
      description:
        'Filled with roasted Piedmont hazelnut praline cream and coated in sea-salted caramel glaze with caramelized hazelnut nibs.',
      filling: 'Roasted Piedmont Hazelnut Praline Crème',
      finish: 'Sea-Salted Caramel & Toasted Hazelnuts',
      allergens: 'Wheat, Dairy, Eggs, Hazelnuts',
    },
    'salt-bread-butter': {
      id: 'salt-bread-butter',
      shortLabel: 'BUTTER SALT',
      eyebrow: 'GOLDEN & FLAKY SALT BREAD',
      category: 'salt-bread',
      name: 'Fleur de Sel Butter Salt Bread',
      price: 17,
      unit: 'Per Piece',
      meta: 'Per Piece · Baked Fresh 09:00 & 14:00',
      image: 'assets/salt-bread-butter.jpg',
      description:
        'Crisp, caramelized-base brioche rolled around cultured Normandy butter and finished with delicate fleur de sel crystals.',
      filling: 'Cultured Normandy Salted Butter Core',
      finish: 'Caramelized Base & Guérande Fleur de Sel',
      allergens: 'Wheat, Dairy, Eggs',
    },
    'salt-bread-truffle': {
      id: 'salt-bread-truffle',
      shortLabel: 'TRUFFLE SALT',
      eyebrow: 'SAVORY ATELIER SALT BREAD',
      category: 'salt-bread',
      name: 'Truffle & Chive Salt Bread',
      price: 22,
      unit: 'Per Piece',
      meta: 'Per Piece · Baked Fresh 09:00 & 14:00',
      image: 'assets/salt-bread-truffle.jpg',
      description:
        'Warm, airy salt bread infused with black truffle cultured butter, topped with flaky Maldon sea salt and fresh chives.',
      filling: 'Black Summer Truffle Cultured Butter',
      finish: 'Flaky Maldon Sea Salt & Snipped Chives',
      allergens: 'Wheat, Dairy, Eggs',
    },
    'signature-coffret': {
      id: 'signature-coffret',
      shortLabel: 'COFFRET BOX',
      eyebrow: 'CURATED GIFT BOX',
      category: 'coffrets',
      name: 'AULIÉ Signature Coffret',
      price: 155,
      unit: 'Box of 6',
      meta: 'Box of 6 · Keepsake Satin Ribbon',
      image: 'assets/signature-coffret.jpg',
      description:
        'A curated assortment of six handcrafted signature donuts, presented in our keepsake champagne-ivory ribbon coffret.',
      filling: '6 Assorted Signature Patisserie Creations',
      finish: 'Ivory Keepsake Box & Satin Ribbon',
      allergens: 'Wheat, Dairy, Eggs, Tree Nuts, Soy',
    },
    'cafe-creme': {
      id: 'cafe-creme',
      shortLabel: 'CAFÉ CRÈME',
      eyebrow: 'SALON DE THÉ',
      category: 'pairings',
      name: 'Single-Origin Café Crème',
      price: 22,
      unit: 'Cup',
      meta: 'Velvety Microfoam · Ethiopian Roast',
      image: 'assets/boutique-interior.jpg',
      description: 'Velvety microfoam poured over double-shot single-origin Ethiopian roast espresso.',
      filling: 'Ethiopian Washed Espresso',
      finish: 'Silky Steamed Whole or Oat Milk',
      allergens: 'Dairy (Oat Available)',
    },
    'uji-matcha': {
      id: 'uji-matcha',
      shortLabel: 'UJI MATCHA',
      eyebrow: 'SALON DE THÉ',
      category: 'pairings',
      name: 'Ceremonial Uji Matcha',
      price: 28,
      unit: 'Cup',
      meta: 'First-Harvest Kyoto Matcha',
      image: 'assets/boutique-interior.jpg',
      description: 'Stone-ground first-harvest Kyoto ceremonial matcha whisked to order with creamy oat milk.',
      filling: 'First-Harvest Uji Matcha',
      finish: 'Whisked Chasen Microfoam',
      allergens: 'Oats',
    },
    'earl-grey': {
      id: 'earl-grey',
      shortLabel: 'EARL GREY',
      eyebrow: 'SALON DE THÉ',
      category: 'pairings',
      name: 'French Earl Grey',
      price: 18,
      unit: 'Pot',
      meta: 'Whole-Leaf Botanical Infusion',
      image: 'assets/boutique-interior.jpg',
      description: 'Aromatic whole-leaf black tea steeped with Calabrian bergamot oil and blue cornflower petals.',
      filling: 'Calabrian Bergamot Black Tea',
      finish: 'Blue Cornflower Petals',
      allergens: 'None',
    },
    'vanilla-latte': {
      id: 'vanilla-latte',
      shortLabel: 'VANILLA LATTE',
      eyebrow: 'SALON DE THÉ',
      category: 'pairings',
      name: 'Iced Vanilla Bean Latte',
      price: 26,
      unit: 'Glass',
      meta: 'House-Made Madagascar Syrup',
      image: 'assets/boutique-interior.jpg',
      description: 'Chilled artisan espresso layered with house-made Madagascar vanilla bean syrup and cold milk.',
      filling: 'House-Steeped Vanilla Bean Syrup',
      finish: 'Chilled Double Espresso',
      allergens: 'Dairy (Oat Available)',
    },
  };

  /* Persistent Bag State (localStorage) */
  const STORAGE_KEY = 'aulie_atelier_bag_v1';
  let bag = loadBag();
  let fulfillmentMode = 'pickup';
  let activeModalProductId = 'kunafa-pistachio';
  let modalQty = 2;

  function loadBag() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveBag() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // ignore storage errors in private browsing
    }
    updateBagBadges();
  }

  function formatMoney(amount) {
    return 'Rp ' + Number(amount) + 'K';
  }

  function getBagCount() {
    return bag.reduce((sum, item) => sum + item.qty, 0);
  }

  function getBagSubtotal() {
    return bag.reduce((sum, item) => {
      const product = CATALOG[item.id];
      return sum + (product ? product.price * item.qty : 0);
    }, 0);
  }

  function addToBag(productId, qty) {
    const product = CATALOG[productId];
    if (!product) return;
    const existing = bag.find((item) => item.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      bag.push({ id: productId, qty });
    }
    saveBag();
    renderBagDrawer();
  }

  function updateBagItemQty(productId, delta) {
    const idx = bag.findIndex((item) => item.id === productId);
    if (idx === -1) return;
    bag[idx].qty += delta;
    if (bag[idx].qty <= 0) {
      bag.splice(idx, 1);
    }
    saveBag();
    renderBagDrawer();
  }

  function removeBagItem(productId) {
    bag = bag.filter((item) => item.id !== productId);
    saveBag();
    renderBagDrawer();
  }

  function updateBagBadges() {
    const count = getBagCount();
    document.querySelectorAll('.bag-count-pill').forEach((badge) => {
      badge.textContent = count > 0 ? String(count) : '';
      badge.setAttribute('data-count', String(count));
    });
  }

  /* Toast Notification */
  let toastTimer = null;
  function showToast(message) {
    let toast = document.getElementById('aulie-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'aulie-toast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.innerHTML = `<span class="toast__dot"></span><span>${message}</span>`;
    requestAnimationFrame(() => {
      toast.classList.add('is-visible');
    });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3000);
  }

  /* Inject Shared Product Modal & Bag Drawer DOM */
  function injectOverlays() {
    if (document.getElementById('product-modal-backdrop')) return;

    const modalHTML = `
      <div class="modal-backdrop" id="product-modal-backdrop" aria-hidden="true">
        <div class="product-modal" role="dialog" aria-modal="true" aria-labelledby="modal-product-title">
          <div class="product-modal__left">
            <div class="product-modal__photo-wrap">
              <img id="modal-product-img" src="assets/kunafa-pistachio.jpg" alt="Signature creation" />
            </div>
            <div class="product-modal__switcher">
              <span class="product-modal__switcher-label">PREVIEW CREATION</span>
              <div class="product-modal__switcher-pills" id="modal-switcher-pills"></div>
            </div>
          </div>
          <div class="product-modal__right">
            <div class="product-modal__top">
              <span class="eyebrow" id="modal-product-eyebrow">SIGNATURE CREATION</span>
              <button type="button" class="modal-close-btn" id="modal-close-btn" aria-label="Close quick view">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
            <h2 class="product-modal__title" id="modal-product-title">Kunafa Pistachio Donut</h2>
            <div class="product-modal__price-row">
              <span class="product-modal__price" id="modal-product-price">Rp 29K</span>
              <span class="product-modal__meta" id="modal-product-meta">Per Piece · Handcrafted Daily</span>
            </div>
            <p class="product-modal__desc" id="modal-product-desc"></p>
            <div class="product-modal__specs">
              <div class="spec-row">
                <span class="spec-row__key">FILLING</span>
                <span class="spec-row__val" id="modal-spec-filling"></span>
              </div>
              <div class="spec-row">
                <span class="spec-row__key">FINISH</span>
                <span class="spec-row__val" id="modal-spec-finish"></span>
              </div>
              <div class="spec-row">
                <span class="spec-row__key">ALLERGENS</span>
                <span class="spec-row__val" id="modal-spec-allergens"></span>
              </div>
            </div>
            <div class="product-modal__qty-row">
              <span class="eyebrow">QUANTITY</span>
              <div class="qty-stepper" aria-label="Quantity selector">
                <button type="button" class="qty-stepper__btn" id="modal-qty-minus" aria-label="Decrease quantity">&minus;</button>
                <span class="qty-stepper__val" id="modal-qty-val">2</span>
                <button type="button" class="qty-stepper__btn" id="modal-qty-plus" aria-label="Increase quantity">+</button>
              </div>
            </div>
            <button type="button" class="btn btn--burgundy product-modal__cta" id="modal-order-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              <span id="modal-order-label">ORDER NOW — Rp 58K</span>
            </button>
          </div>
        </div>
      </div>

      <div class="drawer-backdrop" id="bag-drawer-backdrop" aria-hidden="true"></div>
      <aside class="bag-drawer" id="bag-drawer" role="dialog" aria-modal="true" aria-hidden="true" aria-label="Atelier Order Bag">
        <div class="bag-drawer__header">
          <div>
            <span class="eyebrow eyebrow--burgundy">BOUTIQUE CONCIERGE</span>
            <h2 class="bag-drawer__title">Your Atelier Bag</h2>
          </div>
          <button type="button" class="modal-close-btn" id="bag-close-btn" aria-label="Close bag">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <div class="bag-drawer__body" id="bag-drawer-body"></div>
        <div class="bag-drawer__footer" id="bag-drawer-footer"></div>
      </aside>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Modal event bindings
    const backdrop = document.getElementById('product-modal-backdrop');
    document.getElementById('modal-close-btn').addEventListener('click', closeProductModal);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeProductModal();
    });

    document.getElementById('modal-qty-minus').addEventListener('click', () => {
      if (modalQty > 1) {
        modalQty -= 1;
        updateModalPriceAndQty();
      }
    });

    document.getElementById('modal-qty-plus').addEventListener('click', () => {
      if (modalQty < 24) {
        modalQty += 1;
        updateModalPriceAndQty();
      }
    });

    document.getElementById('modal-order-btn').addEventListener('click', () => {
      const product = CATALOG[activeModalProductId];
      if (!product) return;
      addToBag(product.id, modalQty);
      closeProductModal();
      openBagDrawer();
      showToast(`Added ${modalQty} × ${product.name} to your bag`);
    });

    // Bag Drawer bindings
    document.getElementById('bag-close-btn').addEventListener('click', closeBagDrawer);
    document.getElementById('bag-drawer-backdrop').addEventListener('click', closeBagDrawer);

    // Escape key closes overlays
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeProductModal();
        closeBagDrawer();
      }
    });
  }

  function renderModalProduct(productId, keepQty) {
    const product = CATALOG[productId] || CATALOG['kunafa-pistachio'];
    activeModalProductId = product.id;
    if (!keepQty) {
      modalQty = product.id === 'kunafa-pistachio' ? 2 : 1;
    }

    const imgEl = document.getElementById('modal-product-img');
    imgEl.src = product.image;
    imgEl.alt = product.name;

    document.getElementById('modal-product-eyebrow').textContent = product.eyebrow;
    document.getElementById('modal-product-title').textContent = product.name;
    document.getElementById('modal-product-price').textContent = formatMoney(product.price);
    document.getElementById('modal-product-meta').textContent = product.meta;
    document.getElementById('modal-product-desc').textContent = product.description;
    document.getElementById('modal-spec-filling').textContent = product.filling;
    document.getElementById('modal-spec-finish').textContent = product.finish;
    document.getElementById('modal-spec-allergens').textContent = product.allergens;

    // Preview Creation switcher pills (default Pistachio & Choco Bomb, plus active item if different)
    const pillIds = ['kunafa-pistachio', 'choco-bomb'];
    if (!pillIds.includes(product.id)) {
      pillIds[1] = product.id;
    }

    const pillsWrap = document.getElementById('modal-switcher-pills');
    pillsWrap.innerHTML = pillIds
      .map((id) => {
        const p = CATALOG[id];
        const activeClass = id === product.id ? ' is-active' : '';
        return `<button type="button" class="preview-pill${activeClass}" data-preview-id="${id}">${p.shortLabel}</button>`;
      })
      .join('');

    pillsWrap.querySelectorAll('[data-preview-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        renderModalProduct(btn.getAttribute('data-preview-id'), true);
      });
    });

    updateModalPriceAndQty();
  }

  function updateModalPriceAndQty() {
    const product = CATALOG[activeModalProductId];
    if (!product) return;
    document.getElementById('modal-qty-val').textContent = String(modalQty);
    document.getElementById('modal-order-label').textContent = `ORDER NOW — ${formatMoney(
      product.price * modalQty
    )}`;
  }

  function openProductModal(productId) {
    injectOverlays();
    renderModalProduct(productId || 'kunafa-pistachio', false);
    const backdrop = document.getElementById('product-modal-backdrop');
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProductModal() {
    const backdrop = document.getElementById('product-modal-backdrop');
    if (!backdrop) return;
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    if (!document.getElementById('bag-drawer')?.classList.contains('is-open')) {
      document.body.style.overflow = '';
    }
  }

  function openBagDrawer() {
    injectOverlays();
    renderBagDrawer();
    const backdrop = document.getElementById('bag-drawer-backdrop');
    const drawer = document.getElementById('bag-drawer');
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeBagDrawer() {
    const drawer = document.getElementById('bag-drawer');
    const backdrop = document.getElementById('bag-drawer-backdrop');
    if (!drawer || !backdrop) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    if (!document.getElementById('product-modal-backdrop')?.classList.contains('is-open')) {
      document.body.style.overflow = '';
    }
  }

  function buildWhatsAppOrderText() {
    if (bag.length === 0) {
      return 'Hello AULIÉ Patisserie Concierge, I would like to reserve freshly crafted donuts & salt bread.';
    }
    const lines = bag.map((item) => {
      const p = CATALOG[item.id];
      return `• ${item.qty}× ${p.name} (${formatMoney(p.price * item.qty)})`;
    });
    const method =
      fulfillmentMode === 'pickup'
        ? 'Duri Kosambi Atelier Pickup (Jakarta Barat)'
        : 'Curated Jakarta Courier Delivery';
    return [
      'Bonjour AULIÉ Patisserie Concierge,',
      '',
      'I would like to reserve the following creations:',
      ...lines,
      '',
      `Fulfillment: ${method}`,
      `Estimated Subtotal: ${formatMoney(getBagSubtotal())}`,
    ].join('\n');
  }

  function renderBagDrawer(confirmedCode) {
    const body = document.getElementById('bag-drawer-body');
    const footer = document.getElementById('bag-drawer-footer');
    if (!body || !footer) return;

    if (confirmedCode) {
      body.innerHTML = `
        <div class="bag-confirmation">
          <div class="inquiry-success__badge">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <div><span class="bag-confirmation__code">RESERVATION #${confirmedCode}</span></div>
          <h3 class="bag-empty__title">Reserved with Our Atelier</h3>
          <p class="bag-empty__copy">
            Thank you. Our Duri Kosambi boutique concierge has received your reservation for
            <strong>${fulfillmentMode === 'pickup' ? 'Atelier Pickup' : 'Curated Courier'}</strong>.
            Fresh batches are glazed at 09:00 and 14:00.
          </p>
          <button type="button" class="btn btn--outline btn--sm" id="bag-continue-btn">CONTINUE BROWSING</button>
        </div>
      `;
      footer.innerHTML = '';
      document.getElementById('bag-continue-btn').addEventListener('click', closeBagDrawer);
      return;
    }

    if (bag.length === 0) {
      body.innerHTML = `
        <div class="bag-empty">
          <h3 class="bag-empty__title">Your Atelier Bag is Empty</h3>
          <p class="bag-empty__copy">
            Explore our small-batch artisan donuts, golden salt bread, and satin-ribbon coffrets.
          </p>
          <button type="button" class="btn btn--burgundy btn--sm" id="bag-quick-preview">
            PREVIEW KUNAFA PISTACHIO
          </button>
        </div>
      `;
      footer.innerHTML = `
        <div class="bag-footer-actions">
          <a href="menu.html" class="btn btn--outline">EXPLORE SIGNATURE MENU</a>
        </div>
      `;
      document.getElementById('bag-quick-preview').addEventListener('click', () => {
        closeBagDrawer();
        openProductModal('kunafa-pistachio');
      });
      return;
    }

    const itemsHTML = bag
      .map((item) => {
        const p = CATALOG[item.id];
        if (!p) return '';
        return `
          <div class="bag-item">
            <img class="bag-item__img" src="${p.image}" alt="${p.name}" />
            <div class="bag-item__info">
              <div class="bag-item__name">${p.name}</div>
              <div class="bag-item__price">${formatMoney(p.price)} each · ${formatMoney(
          p.price * item.qty
        )}</div>
              <div class="bag-item__controls">
                <div class="bag-qty-mini">
                  <button type="button" data-bag-dec="${p.id}" aria-label="Decrease">&minus;</button>
                  <span>${item.qty}</span>
                  <button type="button" data-bag-inc="${p.id}" aria-label="Increase">+</button>
                </div>
                <button type="button" class="bag-remove-btn" data-bag-rem="${p.id}">Remove</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    body.innerHTML = `
      ${itemsHTML}
      <div class="bag-fulfillment">
        <span class="eyebrow">FULFILLMENT PREFERENCE</span>
        <div class="fulfillment-pills">
          <button type="button" class="fulfillment-pill ${
            fulfillmentMode === 'pickup' ? 'is-active' : ''
          }" data-fulfill="pickup">Atelier Pickup</button>
          <button type="button" class="fulfillment-pill ${
            fulfillmentMode === 'courier' ? 'is-active' : ''
          }" data-fulfill="courier">Curated Courier</button>
        </div>
      </div>
    `;

    const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildWhatsAppOrderText())}`;

    footer.innerHTML = `
      <div class="bag-summary-row">
        <span class="bag-summary-row__label">ESTIMATED TOTAL</span>
        <span class="bag-summary-row__total">${formatMoney(getBagSubtotal())}</span>
      </div>
      <div class="bag-footer-actions">
        <button type="button" class="btn btn--burgundy" id="bag-reserve-btn">CONFIRM ATELIER RESERVATION</button>
        <a href="${waHref}" target="_blank" rel="noopener" class="btn btn--outline">ORDER VIA WHATSAPP CONCIERGE</a>
      </div>
    `;

    body.querySelectorAll('[data-bag-dec]').forEach((btn) => {
      btn.addEventListener('click', () => updateBagItemQty(btn.getAttribute('data-bag-dec'), -1));
    });
    body.querySelectorAll('[data-bag-inc]').forEach((btn) => {
      btn.addEventListener('click', () => updateBagItemQty(btn.getAttribute('data-bag-inc'), 1));
    });
    body.querySelectorAll('[data-bag-rem]').forEach((btn) => {
      btn.addEventListener('click', () => removeBagItem(btn.getAttribute('data-bag-rem')));
    });
    body.querySelectorAll('[data-fulfill]').forEach((btn) => {
      btn.addEventListener('click', () => {
        fulfillmentMode = btn.getAttribute('data-fulfill');
        renderBagDrawer();
      });
    });

    document.getElementById('bag-reserve-btn').addEventListener('click', () => {
      const code = 'AUL-' + String(Math.floor(1000 + Math.random() * 9000));
      bag = [];
      saveBag();
      renderBagDrawer(code);
      showToast('Atelier reservation confirmed');
    });
  }

  /* Wire Global Click Triggers */
  function bindTriggers() {
    // Open specific product modal
    document.querySelectorAll('[data-product-modal]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        openProductModal(el.getAttribute('data-product-modal'));
      });
    });

    // Header / CTA Order Buttons -> open Bag if has items, else Quick-View Modal
    document.querySelectorAll('[data-open-order]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        if (getBagCount() > 0) {
          openBagDrawer();
        } else {
          openProductModal('kunafa-pistachio');
        }
      });
    });

    // Quick add pairing items on Signature Menu
    document.querySelectorAll('[data-quick-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-quick-add');
        const p = CATALOG[id];
        if (!p) return;
        addToBag(id, 1);
        showToast(`Added ${p.name} to your bag`);
      });
    });

    // WhatsApp Concierge Buttons
    document.querySelectorAll('[data-whatsapp-concierge]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const text = buildWhatsAppOrderText();
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
        if (btn.tagName === 'A') {
          btn.setAttribute('href', url);
        } else {
          e.preventDefault();
          window.open(url, '_blank', 'noopener');
        }
      });
    });
  }

  /* Header Scroll State (Home overlay header) */
  function initHeaderScroll() {
    const header = document.querySelector('.site-header--overlay');
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* Mobile Drawer Toggle */
  function initMobileNav() {
    const toggle = document.getElementById('mobile-nav-toggle');
    const drawer = document.getElementById('mobile-nav-drawer');
    if (!toggle || !drawer) return;

    toggle.addEventListener('click', () => {
      const open = drawer.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  /* Signature Menu Category Filters */
  function initMenuFilters() {
    const pills = document.querySelectorAll('[data-filter-category]');
    const cards = document.querySelectorAll('[data-product-category]');
    if (!pills.length || !cards.length) return;

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const selected = pill.getAttribute('data-filter-category');
        pills.forEach((p) => p.classList.toggle('is-active', p === pill));

        cards.forEach((card) => {
          const cat = card.getAttribute('data-product-category');
          const match = selected === 'all' || cat === selected;
          card.classList.toggle('is-hidden', !match);
          if (match) {
            card.classList.add('is-revealed');
          }
        });
      });
    });
  }

  /* Contact Page Atelier Inquiry Form */
  function initInquiryForm() {
    const form = document.getElementById('atelier-inquiry-form');
    const successBox = document.getElementById('inquiry-success-box');
    if (!form || !successBox) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('#inquiry-name').value.trim();
      const contact = form.querySelector('#inquiry-contact').value.trim();
      const topic = form.querySelector('#inquiry-topic').value;
      const date = form.querySelector('#inquiry-date').value;
      const notes = form.querySelector('#inquiry-notes').value.trim();

      if (!name || !contact) {
        showToast('Please enter your name and email or WhatsApp number.');
        return;
      }

      const ref = 'INQ-' + String(Math.floor(1000 + Math.random() * 9000));
      document.getElementById('inquiry-ref-code').textContent = ref;
      document.getElementById('inquiry-guest-name').textContent = name;

      const waMsg = [
        `Bonjour AULIÉ Patisserie (${ref}),`,
        `Name: ${name}`,
        `Contact: ${contact}`,
        `Topic: ${topic}`,
        date ? `Preferred Date: ${date}` : '',
        notes ? `Notes: ${notes}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      const waBtn = document.getElementById('inquiry-wa-forward');
      if (waBtn) {
        waBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMsg)}`;
      }

      form.style.display = 'none';
      successBox.classList.add('is-visible');
      showToast('Atelier inquiry sent to our concierge');
    });

    const resetBtn = document.getElementById('inquiry-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form.reset();
        form.style.display = '';
        successBox.classList.remove('is-visible');
      });
    }
  }

  /* Editorial Scroll Animations, Progress Hairline & Smooth Parallax */
  function initScrollAnimations() {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Reading progress hairline pinned under the header
    const progressEl = document.createElement('div');
    progressEl.className = 'scroll-progress';
    progressEl.setAttribute('aria-hidden', 'true');
    progressEl.innerHTML = '<div class="scroll-progress__bar" id="scroll-progress-bar"></div>';
    document.body.appendChild(progressEl);
    const progressBar = document.getElementById('scroll-progress-bar');

    // 2. Gentle Scroll Cue on Home Hero
    const homeHero = document.querySelector('.hero-home');
    let scrollCue = null;
    if (homeHero) {
      scrollCue = document.createElement('a');
      scrollCue.href = '#signature-creations';
      scrollCue.className = 'hero-scroll-cue';
      scrollCue.setAttribute('aria-label', 'Scroll to explore');
      scrollCue.innerHTML = '<span>Scroll</span><span class="hero-scroll-cue__line"></span>';
      homeHero.appendChild(scrollCue);
    }

    if (prefersReduced) {
      return;
    }

    document.documentElement.classList.add('has-scroll-anim');

    // Tag semantic elements automatically across all 4 pages
    const tagReveal = (selector, type, staggerMs) => {
      document.querySelectorAll(selector).forEach((el, idx) => {
        if (el.hasAttribute('data-reveal')) return;
        el.setAttribute('data-reveal', type || 'up');
        if (staggerMs) {
          const delay = (idx % 4) * staggerMs;
          el.style.setProperty('--reveal-delay', `${delay}ms`);
        }
      });
    };

    // Media curtain reveals
    tagReveal('.framed-photo, .plain-photo, .contact-photo', 'media', 0);
    document.querySelectorAll('.dual-photos__item').forEach((el, idx) => {
      el.setAttribute('data-reveal', 'media');
      el.style.setProperty('--reveal-delay', `${idx * 140}ms`);
    });

    // Editorial copy & headers
    tagReveal('.section-header', 'up', 0);
    tagReveal('.editorial-body', 'up', 80);
    tagReveal('.cta-banner .container', 'scale', 0);
    tagReveal('.atelier-card', 'up', 80);
    tagReveal('.inquiry-card', 'up', 140);
    tagReveal('.site-footer .footer-grid > div', 'up', 90);

    // Staggered cards & lists
    document.querySelectorAll('.product-grid').forEach((grid) => {
      grid.querySelectorAll('.product-card').forEach((card, idx) => {
        card.setAttribute('data-reveal', 'up');
        card.style.setProperty('--reveal-delay', `${(idx % 2) * 110}ms`);
      });
    });

    document.querySelectorAll('.promise-card').forEach((card, idx) => {
      card.setAttribute('data-reveal', 'up');
      card.style.setProperty('--reveal-delay', `${idx * 95}ms`);
    });

    document.querySelectorAll('.ritual-card').forEach((card, idx) => {
      card.setAttribute('data-reveal', 'up');
      card.style.setProperty('--reveal-delay', `${idx * 115}ms`);
    });

    document.querySelectorAll('.pairing-item').forEach((item, idx) => {
      item.setAttribute('data-reveal', 'up');
      item.style.setProperty('--reveal-delay', `${(idx % 2) * 100}ms`);
    });

    document.querySelectorAll('.timeline-card').forEach((card, idx) => {
      card.setAttribute('data-reveal', 'up');
      card.style.setProperty('--reveal-delay', `${idx * 90}ms`);
    });

    tagReveal('.atelier-teaser-card', 'scale', 0);

    const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));

    // Immediately reveal elements already within viewport on initial load
    const revealVisibleNow = () => {
      const vh = window.innerHeight || 900;
      revealEls.forEach((el) => {
        if (el.classList.contains('is-revealed')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.94 && rect.bottom > 0) {
          el.classList.add('is-revealed');
        }
      });
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.08,
          rootMargin: '0px 0px -6% 0px',
        }
      );

      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-revealed'));
    }

    // Trigger page hero flanked eyebrows right away
    document.querySelectorAll('.page-hero .eyebrow--flanked').forEach((el) => {
      el.classList.add('is-revealed');
    });
    requestAnimationFrame(revealVisibleNow);

    // 3. Single rAF-throttled scroll loop: Progress bar + Hero & Dual-Photo Parallax
    const heroBgImg = document.querySelector('.hero-home__bg img');
    const heroContent = document.querySelector('.hero-home__content');
    const dualPhotoItems = Array.from(document.querySelectorAll('.dual-photos__item'));
    let ticking = false;

    const updateOnScroll = () => {
      ticking = false;
      const scrollY = window.scrollY || window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;

      if (progressBar) {
        progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
        progressEl.classList.toggle('is-active', scrollY > 18);
      }

      // Hide hero scroll cue once user starts scrolling
      if (scrollCue) {
        scrollCue.classList.toggle('is-hidden', scrollY > 70);
      }

      // Subtle Home Hero depth parallax
      if (homeHero && heroBgImg) {
        const heroHeight = homeHero.offsetHeight || 680;
        if (scrollY <= heroHeight + 120) {
          const shift = scrollY * 0.24;
          heroBgImg.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(1.06)`;
          if (heroContent) {
            const contentShift = scrollY * 0.1;
            const fade = Math.max(1 - scrollY / (heroHeight * 0.92), 0.15);
            heroContent.style.transform = `translate3d(0, ${contentShift.toFixed(1)}px, 0)`;
            heroContent.style.opacity = fade.toFixed(3);
          }
        }
      }

      // Subtle opposing vertical drift on Our Story dual photos (desktop only)
      if (dualPhotoItems.length === 2 && window.innerWidth > 780) {
        if (
          dualPhotoItems[0].classList.contains('is-revealed') &&
          !dualPhotoItems[0].dataset.parallaxScheduled
        ) {
          dualPhotoItems[0].dataset.parallaxScheduled = '1';
          setTimeout(() => {
            dualPhotoItems.forEach((item) => item.classList.add('is-parallax-ready'));
          }, 1150);
        }
        if (dualPhotoItems[0].classList.contains('is-parallax-ready')) {
          const rect = dualPhotoItems[0].parentElement.getBoundingClientRect();
          const vh = window.innerHeight || 900;
          if (rect.top < vh && rect.bottom > 0) {
            const ratio = (vh - rect.top) / (vh + rect.height) - 0.5;
            const offset = ratio * 22;
            dualPhotoItems[0].style.transform = `translate3d(0, ${(-offset).toFixed(1)}px, 0)`;
            dualPhotoItems[1].style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
          }
        }
      }

      // Safety sweep near bottom of page so footer/bottom cards are always revealed
      if (progress > 0.92) {
        revealEls.forEach((el) => el.classList.add('is-revealed'));
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateOnScroll);
      }
    };

    updateOnScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
  }

  /* Expose shared interactive helpers for 3D Atelier & sub-modules */
  window.AulieApp = {
    openProductModal,
    openBagDrawer,
    addToBag,
    showToast,
  };

  /* Initialize Everything on DOMReady */
  document.addEventListener('DOMContentLoaded', () => {
    injectOverlays();
    updateBagBadges();
    bindTriggers();
    initHeaderScroll();
    initMobileNav();
    initMenuFilters();
    initInquiryForm();
    initScrollAnimations();
  });
})();
