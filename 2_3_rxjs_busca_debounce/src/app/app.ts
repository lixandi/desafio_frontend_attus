import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import {
  catchError,
  concat,
  distinctUntilChanged,
  map,
  of,
  startWith,
  switchMap,
  timer,
} from 'rxjs';
import { BuscaService } from './busca.service';

interface EstadoBusca {
  term: string;
  debouncing: boolean;
  loading: boolean;
  results: string[];
  error: string | null;
}

@Component({
  imports: [CommonModule, ReactiveFormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private readonly buscaService = inject(BuscaService);

  readonly searchControl = new FormControl('', { nonNullable: true });

  readonly state$ = this.searchControl.valueChanges.pipe(
    startWith(this.searchControl.value),
    map((value) => value.trim()),
    distinctUntilChanged(),
    switchMap((term) => {
      if (!term) {
        return of<EstadoBusca>({
          term,
          debouncing: false,
          loading: false,
          results: [],
          error: null,
        });
      }

      return concat(
        of<EstadoBusca>({
          term,
          debouncing: true,
          loading: false,
          results: [],
          error: null,
        }),
        timer(500).pipe(
          switchMap(() =>
            concat(
              of<EstadoBusca>({
                term,
                debouncing: false,
                loading: true,
                results: [],
                error: null,
              }),
              this.buscaService.buscar(term).pipe(
                map(
                  (results): EstadoBusca => ({
                    term,
                    debouncing: false,
                    loading: false,
                    results,
                    error: null,
                  }),
                ),
                catchError(() =>
                  of<EstadoBusca>({
                    term,
                    debouncing: false,
                    loading: false,
                    results: [],
                    error: 'Não foi possível realizar a busca. Tente novamente.',
                  }),
                ),
              ),
            ),
          ),
        ),
      );
    }),
  );
}
