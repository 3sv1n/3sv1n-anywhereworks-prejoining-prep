import { fetchUsers } from './api';
import type { RequestState } from './types';

const loadBtn = document.getElementById('load-btn') as HTMLButtonElement;
const statusEl = document.getElementById('status') as HTMLParagraphElement;
const userList = document.getElementById('user-list') as HTMLUListElement;

function renderState(state: RequestState): void {
  statusEl.className = '';
  loadBtn.disabled = state.status === 'loading';

  if (state.status === 'loading') {
    statusEl.textContent = 'Loading...';
    userList.replaceChildren();
    return;
  }

  if (state.status === 'error') {
    statusEl.className = 'error';
    statusEl.textContent = state.message;
    return;
  }

  const items = state.users.map((user) => {
    const li = document.createElement('li');
    li.textContent = `${user.name} — ${user.email}`;
    return li;
  });

  userList.replaceChildren(...items);
  statusEl.textContent = `Loaded ${state.users.length} users.`;
}

async function handleLoad(): Promise<void> {
  renderState({ status: 'loading' });

  try {
    const users = await fetchUsers();
    renderState({ status: 'success', users });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Something went wrong';
    renderState({ status: 'error', message });
  }
}

loadBtn.addEventListener('click', handleLoad);
