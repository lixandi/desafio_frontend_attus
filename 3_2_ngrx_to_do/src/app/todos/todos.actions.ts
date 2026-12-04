import { createAction, props } from '@ngrx/store';
import { Todo } from './todo.model';

export const loadTodos = createAction('[Todos] Load Todos');

export const loadTodosSuccess = createAction(
  '[Todos] Load Todos Success',
  props<{ todos: Todo[] }>(),
);

export const loadTodosError = createAction(
  '[Todos] Load Todos Error',
  props<{ error: string }>(),
);

export const toggleTodoComplete = createAction(
  '[Todos] Toggle Todo Complete',
  props<{ id: string }>(),
);
