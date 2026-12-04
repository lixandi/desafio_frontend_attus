import { Injectable, signal } from '@angular/core';
import { Observable, delay, map, of } from 'rxjs';
import { User, UserDraft } from './user.model';

const INITIAL_USERS: User[] = [
  {
    id: 'user-1',
    name: 'Giana Sandrini',
    email: 'giana@atformulas.com.br',
    cpf: '529.982.247-25',
    phone: '(11) 99999-9999',
    phoneType: 'CELULAR',
  },
];

@Injectable({ providedIn: 'root' })
export class UsersService {
  private readonly usersState = signal<User[]>(INITIAL_USERS);

  list(searchTerm = ''): Observable<User[]> {
    const normalizedTerm = searchTerm.trim().toLocaleLowerCase('pt-BR');
    return of(this.usersState()).pipe(
      delay(250),
      map((users) =>
        users.filter((user) => user.name.toLocaleLowerCase('pt-BR').includes(normalizedTerm)),
      ),
    );
  }

  save(draft: UserDraft, id?: string): Observable<User> {
    const user: User = { ...draft, id: id ?? crypto.randomUUID() };
    this.usersState.update((users) =>
      id
        ? users.map((existing) => (existing.id === id ? user : existing))
        : [...users, user],
    );
    return of(user).pipe(delay(150));
  }
}
