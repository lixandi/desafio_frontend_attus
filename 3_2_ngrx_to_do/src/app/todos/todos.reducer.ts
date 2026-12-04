import { createReducer, on } from '@ngrx/store';
import {
  loadTodos,
  loadTodosError,
  loadTodosSuccess,
  toggleTodoComplete,
} from './todos.actions';
import { Todo } from './todo.model';

export interface TodosState {
  todos: Todo[];
  loading: boolean;
  error: string | null;
}

export const initialTodosState: TodosState = {
  todos: [],
  loading: false,
  error: null,
};

export const todosReducer = createReducer(
  initialTodosState,
  on(loadTodos, (state): TodosState => ({ ...state, loading: true, error: null })),
  on(
    loadTodosSuccess,
    (state, { todos }): TodosState => ({ ...state, todos, loading: false, error: null }),
  ),
  on(
    loadTodosError,
    (state, { error }): TodosState => ({ ...state, loading: false, error }),
  ),
  on(
    toggleTodoComplete,
    (state, { id }): TodosState => ({
      ...state,
      todos: state.todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    }),
  ),
);
