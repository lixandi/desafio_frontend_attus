import {
  initialTodosState,
  loadTodos,
  loadTodosError,
  loadTodosSuccess,
  selectAllTodos,
  selectPendingTodos,
  todosReducer,
  toggleTodoComplete,
} from '../../../3_2_ngrx_To-do';
import { Todo } from './todo.model';

describe('todosReducer', () => {
  const todos: Todo[] = [
    { id: '1', title: 'Read NgRx docs', completed: false },
    { id: '2', title: 'Write tests', completed: true },
  ];

  it('sets loading and clears an earlier error when loading starts', () => {
    const state = todosReducer({ ...initialTodosState, error: 'Old error' }, loadTodos());

    expect(state.loading).toBeTrue();
    expect(state.error).toBeNull();
  });

  it('stores todos when loading succeeds', () => {
    const state = todosReducer(
      { ...initialTodosState, loading: true },
      loadTodosSuccess({ todos }),
    );

    expect(state.todos).toEqual(todos);
    expect(state.loading).toBeFalse();
    expect(state.error).toBeNull();
  });

  it('stores an error when loading fails', () => {
    const state = todosReducer(
      { ...initialTodosState, loading: true },
      loadTodosError({ error: 'Network error' }),
    );

    expect(state.loading).toBeFalse();
    expect(state.error).toBe('Network error');
  });

  it('toggles completion immutably for the matching task', () => {
    const previousState = { ...initialTodosState, todos };
    const state = todosReducer(previousState, toggleTodoComplete({ id: '1' }));

    expect(state.todos[0].completed).toBeTrue();
    expect(previousState.todos[0].completed).toBeFalse();
    expect(state.todos[1]).toBe(previousState.todos[1]);
  });

  it('selects all todos and only pending todos', () => {
    const allTodos = selectAllTodos.projector({ ...initialTodosState, todos });
    const pendingTodos = selectPendingTodos.projector(allTodos);

    expect(allTodos).toEqual(todos);
    expect(pendingTodos).toEqual([todos[0]]);
  });
});
