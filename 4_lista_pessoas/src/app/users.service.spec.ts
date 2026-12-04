import { firstValueFrom } from 'rxjs';
import { describe, expect, it } from 'vitest';
import { UsersService } from './users.service';

describe('UsersService', () => {
  it('returns the seeded user and filters by name without case sensitivity', async () => {
    const service = new UsersService();

    await expect(firstValueFrom(service.list())).resolves.toHaveLength(1);
    await expect(firstValueFrom(service.list('giana'))).resolves.toMatchObject([
      { name: 'Giana Sandrini' },
    ]);
    await expect(firstValueFrom(service.list('inexistente'))).resolves.toEqual([]);
  });

  it('creates a user and includes it in subsequent lists', async () => {
    const service = new UsersService();
    const draft = {
      name: 'Ana Costa',
      email: 'ana@example.com',
      cpf: '529.982.247-25',
      phone: '(11) 99999-1111',
      phoneType: 'CELULAR' as const,
    };

    const created = await firstValueFrom(service.save(draft));

    expect(created.id).toBeTruthy();
    await expect(firstValueFrom(service.list('Ana'))).resolves.toContainEqual(created);
  });

  it('updates an existing user without adding a duplicate', async () => {
    const service = new UsersService();
    const original = (await firstValueFrom(service.list()))[0];
    const updated = await firstValueFrom(
      service.save({ ...original, name: 'Giana Atualizada' }, original.id),
    );
    const users = await firstValueFrom(service.list());

    expect(updated.name).toBe('Giana Atualizada');
    expect(users).toHaveLength(1);
    expect(users[0]).toEqual(updated);
  });
});
