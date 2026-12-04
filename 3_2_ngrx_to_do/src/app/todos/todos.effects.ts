import { HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
import { loadTodos, loadTodosError, loadTodosSuccess } from './todos.actions';
import { TodosService } from './todos.service';

@Injectable()
export class TodosEffects {
  private readonly actions$ = inject(Actions);
  private readonly todosService = inject(TodosService);

  readonly loadTodos$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadTodos),
      switchMap(() =>
        this.todosService.getTodos().pipe(
          map((todos) => loadTodosSuccess({ todos })),
          catchError((error: unknown) => of(loadTodosError({ error: getErrorMessage(error) }))),
        ),
      ),
    ),
  );
}

function getErrorMessage(error: unknown): string {
  if (error instanceof HttpErrorResponse) {
    return error.message;
  }

  return error instanceof Error ? error.message : 'Falha ao carregar as tarefas.';
}
