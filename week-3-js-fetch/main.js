import { fetchUsers } from './api.js';

const loadBtn = document.getElementById('load-btn');
const statusEl = document.getElementById('status');
const userList = document.getElementById('user-list');

function renderUsers(users) {
  const items = users.map((user) => {
    const li = document.createElement('li');
    li.textContent = `${user.name} — ${user.email}`;
    return li;
  });

  userList.replaceChildren(...items);
}

async function handleLoad() {
  loadBtn.disabled = true;
  statusEl.className = '';
  statusEl.textContent = 'Loading...';
  userList.replaceChildren();

  try {
    const users = await fetchUsers();
    renderUsers(users);
    statusEl.textContent = `Loaded ${users.length} users.`;
  } catch (error) {
    statusEl.className = 'error';
    statusEl.textContent = error.message;
  } finally {
    loadBtn.disabled = false;
  }
}

loadBtn.addEventListener('click', handleLoad);
