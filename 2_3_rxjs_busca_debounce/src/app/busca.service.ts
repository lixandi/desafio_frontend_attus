import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { PALAVRAS_TI } from './busca.data';

@Injectable({ providedIn: 'root' })
export class BuscaService {
  buscar(term: string): Observable<string[]> {
    const normalizedTerm = this.normalize(term);
    const results = PALAVRAS_TI.filter((word) =>
      this.normalize(word).includes(normalizedTerm),
    );

    return of(results);
  }

  private normalize(value: string): string {
    return value
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLocaleLowerCase('pt-BR')
      .trim();
  }
}
