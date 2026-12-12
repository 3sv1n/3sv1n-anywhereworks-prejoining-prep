export interface User {
  id: number;
  name: string;
  email: string;
}

export type RequestState =
  | { status: 'loading' }
  | { status: 'success'; users: User[] }
  | { status: 'error'; message: string };
