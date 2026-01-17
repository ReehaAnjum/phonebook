const API = 'http://localhost:3000/api/contacts';
const listEl = document.getElementById('list');
const form = document.getElementById('addForm');
const searchInput = document.getElementById('search');
const toast = document.getElementById('toast');

const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('phone');
const emailInput = document.getElementById('email');

const editName = document.getElementById('editName');
const editPhone = document.getElementById('editPhone');
const editEmail = document.getElementById('editEmail');

let contacts = [];
let editId = null;

// --------------------
// Toast
// --------------------
function showToast(msg) {
  toast.innerText = msg;
  toast.style.display = 'block';
  setTimeout(() => toast.style.display = 'none', 2000);
}

// --------------------
// Fetch contacts
// --------------------
async function fetchList() {
  const res = await fetch(API);
  contacts = await res.json();
  contacts.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }));
  render(contacts);
}

// --------------------
// Render contacts
// --------------------
function render(items) {
  listEl.innerHTML = '';
  if (!items.length) {
    listEl.innerHTML = '<p>No contacts</p>';
    return;
  }

  items.forEach(i => {
    const el = document.createElement('div');
    el.className = 'contact';
    el.innerHTML = `
      <div>
        <strong>${escapeHTML(i.name)}</strong><br>
        ${escapeHTML(i.phone)} ${i.email ? ' • ' + escapeHTML(i.email) : ''}
      </div>
      <div>
        <button class="edit" data-id="${i._id}">Edit</button>
        <button class="del" data-id="${i._id}">Delete</button>
      </div>
    `;
    listEl.appendChild(el);
  });
}

function escapeHTML(s) {
  return String(s)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;');
}

// --------------------
// Add Contact (VALIDATED)
// --------------------
form.addEventListener('submit', async e => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  const email = emailInput.value.trim();

  if (!name) return alert('Name is required');
  if (!phone) return alert('Phone number is required');
  if (phone.replace(/\D/g, '').length < 10) return alert('Phone number must have at least 10 digits');

  const duplicate = contacts.some(
    c =>
      c.name.toLowerCase() === name.toLowerCase() ||
      c.phone === phone
  );

  if (duplicate) {
    return alert('Contact with same name or phone number already exists');
  }

  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, phone, email })
  });

  if (!res.ok) {
    const err = await res.json();
    return alert(err.message || 'Error saving contact');
  }

  form.reset();
  showToast('Contact added');
  fetchList();
});

// --------------------
// Delete / Edit
// --------------------
listEl.addEventListener('click', async e => {
  const id = e.target.dataset.id;
  if (!id) return;

  if (e.target.classList.contains('del')) {
    if (!confirm('Delete contact?')) return;

    await fetch(API + '/' + id, { method: 'DELETE' });
    showToast('Contact deleted');
    fetchList();
  }

  if (e.target.classList.contains('edit')) {
    const c = contacts.find(x => x._id === id);
    editId = id;

    editName.value = c.name;
    editPhone.value = c.phone;
    editEmail.value = c.email || '';

    openModal();
  }
});

// --------------------
// Search
// --------------------
searchInput.addEventListener('input', () => {
  const q = searchInput.value.toLowerCase();
  const filtered = contacts.filter(c => c.name.toLowerCase().includes(q));
  filtered.sort((a, b) => a.name.localeCompare(b.name));
  render(filtered);
});

// --------------------
// Modal helpers
// --------------------
function openModal() {
  document.getElementById('modal').style.display = 'flex';
}

function closeModal() {
  document.getElementById('modal').style.display = 'none';
}

// --------------------
// Save Edit (FIXED VALIDATION)
// --------------------
document.getElementById('saveEdit').addEventListener('click', async () => {
  const name = editName.value.trim();
  const phone = editPhone.value.trim();
  const email = editEmail.value.trim();

  if (!name) return alert('Name is required');
  if (!phone) return alert('Phone number is required');
  if (phone.replace(/\D/g, '').length < 10) return alert('Phone number must have at least 10 digits');

  const duplicate = contacts.some(
    c =>
      (c.name.toLowerCase() === name.toLowerCase() ||
       c.phone === phone) &&
      c._id !== editId
  );

  if (duplicate) {
    return alert('Another contact already uses this name or phone number');
  }

  const res = await fetch(API + '/' + editId, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, phone, email })
  });

  if (!res.ok) {
    const err = await res.json();
    return alert(err.message || 'Error updating contact');
  }

  closeModal();
  showToast('Contact updated');
  fetchList();
});

// --------------------
fetchList();
