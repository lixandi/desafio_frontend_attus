import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { PALAVRAS_TI } from './busca.data';
import { BuscaService } from './busca.service';

describe('BuscaService', () => {
  let service: BuscaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BuscaService);
  });

  it('should provide 100 IT terms', () => {
    expect(PALAVRAS_TI).toHaveLength(100);
  });

  it('should search without case or accent sensitivity', async () => {
    await expect(firstValueFrom(service.buscar('criptografia'))).resolves.toContain(
      'Criptografia',
    );
    await expect(firstValueFrom(service.buscar('INTELIGENCIA artificial'))).resolves.toContain(
      'Inteligência Artificial',
    );
  });
});
