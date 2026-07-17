const STORAGE_KEY = 'choudhary-admin-state';

const defaultState = {
  products: [
    { id: 'AS-101', name: 'Luxury Sofa', category: 'Living Room', price: 2800, discount: 12, stock: 12, description: 'Handcrafted velvet sofa with warm brass detailing.' },
    { id: 'WS-205', name: 'Wooden Sofa', category: 'Living Room', price: 2200, discount: 10, stock: 8, description: 'Solid ash frame with natural oak finish.' }
  ],
  customers: [
    { id: 'C-001', name: 'Ava Khan', email: 'ava@example.com', spend: 12850, status: 'Premium' },
    { id: 'C-002', name: 'Noah Ali', email: 'noah@example.com', spend: 8450, status: 'Active' }
  ],
  messages: [
    { id: 'MSG-01', name: 'Lina Brooks', email: 'lina@example.com', message: 'Interested in a bespoke dining table for a villa renovation.', read: false },
    { id: 'MSG-02', name: 'Sami Rafi', email: 'sami@example.com', message: 'Please share your latest collection for a private penthouse.', read: true }
  ],
  gallery: [
    { id: 'GAL-01', title: 'Showroom Entry', url: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80' },
    { id: 'GAL-02', title: 'Wooden Lounge', url: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80' }
  ],
  settings: {
    siteTitle: 'Choudhary Furniture',
    email: 'ankit@choudharyfurniture.com',
    phone: '+91 9217637199',
    address: '6/4, Furniture Block, Kirti Nagar, New Delhi – 110015',
    heroHeadline: 'Crafted by hand, perfected over 40 years.',
    whatsapp: '9217637199'
  }
};

let state = loadState();
let activeSection = 'dashboard';
const syncChannel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('choudhary-furniture-sync') : null;

function getStoredStateRaw() {
  try {
    const fromLocal = localStorage.getItem(STORAGE_KEY);
    if (fromLocal) return fromLocal;
  } catch (error) {
    console.warn('Unable to read localStorage state', error);
  }

  const cookieValue = document.cookie
    .split(';')
    .map((entry) => entry.trim())
    .find((entry) => entry.startsWith(`${STORAGE_KEY}=`));

  if (!cookieValue) return null;
  return decodeURIComponent(cookieValue.split('=').slice(1).join('='));
}

function loadState() {
  try {
    const raw = getStoredStateRaw();
    const saved = raw ? JSON.parse(raw) : null;
    return saved ? { ...defaultState, ...saved, settings: { ...defaultState.settings, ...(saved.settings || {}) } } : defaultState;
  } catch (error) {
    console.warn('Unable to load admin state', error);
    return defaultState;
  }
}

function saveState() {
  const serialized = JSON.stringify(state);
  try {
    localStorage.setItem(STORAGE_KEY, serialized);
  } catch (error) {
    console.warn('Unable to write localStorage state', error);
  }

  document.cookie = `${STORAGE_KEY}=${encodeURIComponent(serialized)}; path=/; max-age=31536000; SameSite=Lax`;
}

function notifyStateChange() {
  saveState();
  window.dispatchEvent(new CustomEvent('choudhary-admin-state-updated', { detail: state }));
  if (syncChannel) {
    syncChannel.postMessage({ type: 'state-updated', state });
  }
}

function setActiveSection(section) {
  activeSection = section;
  document.querySelectorAll('.sidebar a[data-section]').forEach((link) => {
    link.classList.toggle('active', link.getAttribute('data-section') === section);
  });
  document.querySelectorAll('.admin-section').forEach((sectionEl) => {
    sectionEl.classList.toggle('active', sectionEl.id === `${section}-view`);
  });
}

function currency(value) {
  return `AED ${Number(value).toLocaleString()}`;
}

function renderDashboard() {
  const summary = document.getElementById('dashboard-summary');
  if (!summary) return;

  summary.innerHTML = `
    <div class="stat-card">
      <strong>${state.products.length}</strong>
      <span>Products</span>
    </div>
    <div class="stat-card">
      <strong>${state.messages.filter((message) => !message.read).length}</strong>
      <span>Unread Messages</span>
    </div>
  `;

  const recentMessages = document.getElementById('recent-messages');
  recentMessages.innerHTML = state.messages.slice(0, 3).map((message) => `
    <div class="list-item">
      <div>
        <strong>${message.name}</strong>
        <p>${message.message}</p>
      </div>
      ${message.read ? '<span class="pill muted">Read</span>' : '<span class="pill">New</span>'}
    </div>
  `).join('');
}

function renderProductsEditor() {
  const select = document.getElementById('edit-product-select');
  if (!select) return;
  select.innerHTML = state.products.map((product) => `<option value="${product.id}" ${product.id === state.products[0]?.id ? 'selected' : ''}>${product.name}</option>`).join('');
  const selected = state.products.find((product) => product.id === select.value) || state.products[0];
  if (selected) {
    document.getElementById('edit-product-id').value = selected.id;
    document.getElementById('edit-product-name').value = selected.name;
    document.getElementById('edit-product-category').value = selected.category;
    document.getElementById('edit-product-price').value = selected.price;
    document.getElementById('edit-product-discount').value = selected.discount;
    document.getElementById('edit-product-stock').value = selected.stock;
    document.getElementById('edit-product-description').value = selected.description;
    // Show current image preview if exists
    const preview = document.getElementById('edit-image-preview') || (() => {
      const el = document.createElement('div');
      el.id = 'edit-image-preview';
      el.style.cssText = 'margin-bottom:0.5rem;font-size:0.85rem;color:var(--muted);';
      document.getElementById('edit-product-image').parentNode.insertBefore(el, document.getElementById('edit-product-image'));
      return el;
    })();
    preview.innerHTML = selected.image ? `<img src="${selected.image}" style="width:60px;height:60px;border-radius:10px;object-fit:cover;display:block;margin-bottom:0.3rem;"> <span>Current image (select new to replace)</span>` : '<span>No image selected</span>';
  }
}

function renderProductsList() {
  const list = document.getElementById('products-admin-list');
  if (!list) return;

  list.innerHTML = state.products.length
    ? state.products.map((product) => `
        <div class="list-item">
          <div style="display:flex;align-items:center;gap:0.75rem;">
            ${product.image ? `<img src="${product.image}" alt="${product.name}" style="width:48px;height:48px;border-radius:10px;object-fit:cover;flex-shrink:0;">` : ''}
            <div>
              <strong>${product.name}</strong>
              <p>${product.category} • ${currency(product.price)} • Stock: ${product.stock}</p>
            </div>
          </div>
          <div class="inline-actions">
            <button class="btn btn-secondary small" data-action="load-product" data-id="${product.id}">Edit</button>
            <button class="btn btn-secondary small" data-action="delete-admin-product" data-id="${product.id}">Delete</button>
          </div>
        </div>
      `).join('')
    : '<p>No products yet.</p>';
}

function renderCustomers() {
  const customersList = document.getElementById('customers-list');
  if (!customersList) return;
  customersList.innerHTML = state.customers.map((customer) => `
    <div class="list-item">
      <div>
        <strong>${customer.name}</strong>
        <p>${customer.email} • ${currency(customer.spend)}</p>
      </div>
      <span class="pill">${customer.status}</span>
    </div>
  `).join('');
}

function renderMessages() {
  const messagesList = document.getElementById('messages-list');
  if (!messagesList) return;
  messagesList.innerHTML = state.messages.map((message) => `
    <div class="list-item ${message.read ? 'muted' : ''}">
      <div>
        <strong>${message.name}</strong>
        <p>${message.email}</p>
        <p>${message.message}</p>
      </div>
      <div class="inline-actions">
        ${message.read ? '<span class="pill muted">Read</span>' : '<button class="btn btn-secondary small" data-action="mark-read" data-id="' + message.id + '">Mark Read</button>'}
      </div>
    </div>
  `).join('');
}

function renderGallery() {
  const galleryList = document.getElementById('gallery-list');
  if (!galleryList) return;
  galleryList.innerHTML = state.gallery.map((item) => `
    <div class="list-item">
      <div>
        <strong>${item.title}</strong>
        <p>${item.url}</p>
      </div>
      <button class="btn btn-secondary small" data-action="delete-gallery" data-id="${item.id}">Remove</button>
    </div>
  `).join('');
}

function renderSettings() {
  const settingsForm = document.getElementById('settings-form');
  if (!settingsForm) return;
  document.getElementById('settings-site-title').value = state.settings.siteTitle;
  document.getElementById('settings-email').value = state.settings.email;
  document.getElementById('settings-phone').value = state.settings.phone;
  document.getElementById('settings-address').value = state.settings.address;
  document.getElementById('settings-hero').value = state.settings.heroHeadline;
  document.getElementById('settings-whatsapp').value = state.settings.whatsapp || '';
}

function renderAll() {
  renderDashboard();
  renderProductsEditor();
  renderProductsList();
  renderCustomers();
  renderMessages();
  renderGallery();
  renderSettings();
}

function showToast(message) {
  const toast = document.getElementById('admin-toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2200);
}

function handleAddProduct(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const fileInput = form.querySelector('[name="product-image"]');
  const file = fileInput?.files?.[0];

  const saveProduct = (imageDataUrl) => {
    const product = {
      id: `PR-${Date.now().toString().slice(-4)}`,
      name: form.querySelector('[name="product-name"]').value.trim(),
      category: form.querySelector('[name="product-category"]').value.trim(),
      image: imageDataUrl || '',
      price: Number(form.querySelector('[name="product-price"]').value) || 0,
      discount: Number(form.querySelector('[name="product-discount"]').value) || 0,
      stock: Number(form.querySelector('[name="product-stock"]').value) || 0,
      description: form.querySelector('[name="product-description"]').value.trim()
    };
    if (!product.name) return;
    state.products.unshift(product);
    notifyStateChange();
    renderAll();
    form.reset();
    showToast('Product added successfully.');
  };

  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => saveProduct(e.target.result);
    reader.readAsDataURL(file);
  } else {
    saveProduct('');
  }
}

function handleEditProduct(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const id = form.querySelector('[name="edit-product-id"]').value;
  const product = state.products.find((item) => item.id === id);
  if (!product) return;
  
  const fileInput = form.querySelector('[name="edit-product-image"]');
  const file = fileInput?.files?.[0];

  const saveEdit = (imageDataUrl) => {
    product.name = form.querySelector('[name="edit-product-name"]').value.trim();
    product.category = form.querySelector('[name="edit-product-category"]').value.trim();
    if (imageDataUrl !== undefined) product.image = imageDataUrl;
    product.price = Number(form.querySelector('[name="edit-product-price"]').value) || 0;
    product.discount = Number(form.querySelector('[name="edit-product-discount"]').value) || 0;
    product.stock = Number(form.querySelector('[name="edit-product-stock"]').value) || 0;
    product.description = form.querySelector('[name="edit-product-description"]').value.trim();
    notifyStateChange();
    renderAll();
    showToast('Product updated successfully.');
  };

  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => saveEdit(e.target.result);
    reader.readAsDataURL(file);
  } else {
    saveEdit(undefined);
  }
}

function handleDeleteProduct() {
  const id = document.getElementById('edit-product-id').value;
  if (!id) return;
  state.products = state.products.filter((product) => product.id !== id);
  notifyStateChange();
  renderAll();
  showToast('Product removed.');
}

function handleLoadProduct(event) {
  const button = event.target.closest('[data-action="load-product"]');
  if (!button) return;
  const id = button.getAttribute('data-id');
  const product = state.products.find((item) => item.id === id);
  if (!product) return;
  const select = document.getElementById('edit-product-select');
  if (select) {
    select.value = product.id;
    renderProductsEditor();
  }
}

function handleDeleteProductByButton(event) {
  const button = event.target.closest('[data-action="delete-admin-product"]');
  if (!button) return;
  const id = button.getAttribute('data-id');
  if (!id) return;
  state.products = state.products.filter((product) => product.id !== id);
  notifyStateChange();
  renderAll();
  showToast('Product deleted.');
}

function handleMarkRead(event) {
  const button = event.target.closest('[data-action="mark-read"]');
  if (!button) return;
  const message = state.messages.find((item) => item.id === button.getAttribute('data-id'));
  if (message) {
    message.read = true;
    notifyStateChange();
    renderMessages();
    renderDashboard();
    showToast('Message marked as read.');
  }
}

function handleDeleteGallery(event) {
  const button = event.target.closest('[data-action="delete-gallery"]');
  if (!button) return;
  const id = button.getAttribute('data-id');
  const item = state.gallery.find((item) => item.id === id);
  if (!item) return;
  if (!confirm(`Are you sure you want to delete "${item.title}" from the gallery?`)) return;
  state.gallery = state.gallery.filter((item) => item.id !== id);
  notifyStateChange();
  renderGallery();
  showToast('Gallery item removed.');
}

function handleAddGallery(event) {
  if (event?.preventDefault) event.preventDefault();
  const form = event?.currentTarget instanceof HTMLFormElement
    ? event.currentTarget
    : event?.target?.closest('form');
  if (!form) return;

  const titleInput = form.querySelector('[name="gallery-title"]');
  const urlInput = form.querySelector('[name="gallery-url"]');
  const title = (titleInput?.value || '').trim();
  const url = (urlInput?.value || '').trim();

  const item = {
    id: `GAL-${Date.now().toString().slice(-4)}`,
    title: title || 'New Gallery Item',
    url: url || 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80'
  };

  state.gallery.unshift(item);
  notifyStateChange();
  renderGallery();
  form.reset();
  showToast('Gallery item added.');
}

function handleSaveSettings(event) {
  event.preventDefault();
  const form = event.currentTarget;
  state.settings = {
    siteTitle: form.querySelector('[name="settings-site-title"]').value.trim(),
    email: form.querySelector('[name="settings-email"]').value.trim(),
    phone: form.querySelector('[name="settings-phone"]').value.trim(),
    address: form.querySelector('[name="settings-address"]').value.trim(),
    heroHeadline: form.querySelector('[name="settings-hero"]').value.trim(),
    whatsapp: form.querySelector('[name="settings-whatsapp"]').value.trim()
  };
  notifyStateChange();
  showToast('Website settings saved.');
}

function attachEvents() {
  document.querySelectorAll('.sidebar a[data-section]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      setActiveSection(link.getAttribute('data-section'));
    });
  });

  document.getElementById('add-product-form')?.addEventListener('submit', handleAddProduct);
  document.getElementById('edit-product-form')?.addEventListener('submit', handleEditProduct);
  document.getElementById('gallery-form')?.addEventListener('submit', handleAddGallery);
  document.getElementById('settings-form')?.addEventListener('submit', handleSaveSettings);
  document.getElementById('content-panel')?.addEventListener('click', (event) => {
    handleLoadProduct(event);
    handleDeleteProductByButton(event);
    handleMarkRead(event);
    handleDeleteGallery(event);
  });

  document.getElementById('edit-product-select')?.addEventListener('change', renderProductsEditor);
}

function initAdmin() {
  renderAll();
  attachEvents();
  setActiveSection(activeSection);
}

initAdmin();
