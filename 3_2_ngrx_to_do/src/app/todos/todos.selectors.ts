import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TodosState } from './todos.reducer';

export const selectTodosState = createFeatureSelector<TodosState>('todos');

export const selectAllTodos = createSelector(
  selectTodosState,
  (state): TodosState['todos'] => state.todos,
);

export const selectPendingTodos = createSelector(
  selectAllTodos,
  (todos) => todos.filter((todo) => !todo.completed),
);

export const selectTodosLoading = createSelector(
  selectTodosState,
  (state): boolean => state.loading,
);

export const selectTodosError = createSelector(
  selectTodosState,
  (state): string | null => state.error,
);
