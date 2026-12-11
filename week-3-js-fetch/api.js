const API_URL = 'https://jsonplaceholder.typicode.com/users?_limit=5';

export async function fetchUsers() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}
