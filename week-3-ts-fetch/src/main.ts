import { fetchUsers } from './api';
import type { RequestState, User } from './types';

const loadBtn = document.querySelector<HTMLButtonElement>('#load-btn');
const statusEl = document.querySelector<HTMLParagraphElement>('#status');
const userList = document.querySelector<HTMLUListElement>('#user-list');

if (!loadBtn || !statusEl || !userList) {
  throw new Error('Required DOM elements are missing');
}

const button = loadBtn;
const status = statusEl;
const list = userList;

function renderUsers(users: User[]): void {
  const items = users.map((user) => {
    const li = document.createElement('li');
    li.textContent = `${user.name} — ${user.email}`;
    return li;
  });

  list.replaceChildren(...items);
}

function render(state: RequestState): void {
  status.className = '';

  switch (state.status) {
    case 'idle':
      button.disabled = false;
      status.textContent = '';
      list.replaceChildren();
      break;
    case 'loading':
      button.disabled = true;
      status.textContent = 'Loading...';
      list.replaceChildren();
      break;
    case 'success':
      button.disabled = false;
      renderUsers(state.users);
      status.textContent = `Loaded ${state.users.length} users.`;
      break;
    case 'error':
      button.disabled = false;
      status.className = 'error';
      status.textContent = state.message;
      break;
  }
}

async function handleLoad(): Promise<void> {
  render({ status: 'loading' });

  try {
    const users = await fetchUsers();
    render({ status: 'success', users });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Something went wrong';
    render({ status: 'error', message });
  }
}

button.addEventListener('click', () => {
  void handleLoad();
});

render({ status: 'idle' });
