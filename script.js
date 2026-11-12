(() => {
  'use strict';

  const STORAGE_KEY = 'green-acres-local-prices-v1';
  const originals = { eggs: '$4.50', tomatoes: '$3.00', peppers: '$2.75' };
  const priceNodes = [...document.querySelectorAll('[data-price]')];
  const status = document.getElementById('save-status');
  const editButton = document.getElementById('edit-prices');
  const resetButton = document.getElementById('reset-prices');
  const installButton = document.getElementById('install-app');
  const offlineStatus = document.getElementById('offline-status');
  let editing = false;
  let installPrompt;

  document.getElementById('updated-date').textContent = new Intl.DateTimeFormat('en', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
  }).format(new Date());

  function validPrice(value) {
    const cleaned = value.trim().replace(/^\$/, '');
    if (!/^\d{1,4}(?:\.\d{1,2})?$/.test(cleaned)) return null;
    return `$${Number(cleaned).toFixed(2)}`;
  }

  function savePrices() {
    const values = {};
    for (const node of priceNodes) {
      const price = validPrice(node.textContent);
      if (!price) {
        status.textContent = 'Enter a valid amount, such as 4.50.';
        node.focus();
        return false;
      }
      values[node.dataset.price] = price;
      node.textContent = price;
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(values));
      status.textContent = 'Saved on this device only.';
      return true;
    } catch {
      status.textContent = 'Browser storage unavailable; edits are not saved.';
      return false;
    }
  }

  function stopEditing(save) {
    if (save && !savePrices()) return;
    editing = false;
    priceNodes.forEach((node) => {
      node.contentEditable = 'false';
      node.setAttribute('aria-label', `${node.dataset.price} price`);
    });
    editButton.textContent = 'Edit prices';
    resetButton.hidden = true;
  }

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved && typeof saved === 'object') {
      priceNodes.forEach((node) => {
        const price = typeof saved[node.dataset.price] === 'string' ? validPrice(saved[node.dataset.price]) : null;
        if (price) node.textContent = price;
      });
      status.textContent = 'Your local prices are saved on this device.';
    }
  } catch {
    status.textContent = 'Price edits stay on this device.';
  }

  editButton.addEventListener('click', () => {
    if (editing) {
      stopEditing(true);
      return;
    }
    editing = true;
    priceNodes.forEach((node) => {
      node.contentEditable = 'true';
      node.setAttribute('aria-label', `Edit ${node.dataset.price} price`);
      node.setAttribute('inputmode', 'decimal');
    });
    editButton.textContent = 'Save prices';
    resetButton.hidden = false;
    status.textContent = 'Edit each amount, then save. Changes stay on this device.';
    priceNodes[0].focus();
  });

  resetButton.addEventListener('click', () => {
    priceNodes.forEach((node) => { node.textContent = originals[node.dataset.price]; });
    stopEditing(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
      status.textContent = 'Sample prices restored on this device.';
    } catch {
      status.textContent = 'Sample prices restored for this visit.';
    }
  });

  priceNodes.forEach((node) => node.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      node.blur();
    }
  }));

  function updateConnection() {
    const online = navigator.onLine;
    offlineStatus.textContent = online ? 'Online' : 'Offline · saved board available';
    offlineStatus.classList.toggle('is-offline', !online);
  }
  window.addEventListener('online', updateConnection);
  window.addEventListener('offline', updateConnection);
  updateConnection();

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    installPrompt = event;
    installButton.hidden = false;
  });
  installButton.addEventListener('click', async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
    installButton.hidden = true;
  });
  window.addEventListener('appinstalled', () => {
    installButton.hidden = true;
    installPrompt = null;
  });

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(() => {}));
  }
})();
