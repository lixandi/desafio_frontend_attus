import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Action } from '@ngrx/store';
import { provideMockActions } from '@ngrx/effects/testing';
import { Observable, Subject, firstValueFrom } from 'rxjs';
import { loadTodos, loadTodosError, loadTodosSuccess } from './todos.actions';
import { Todo } from './todo.model';
import { TODOS_API_URL, TodosService } from './todos.service';
import { TodosEffects } from './todos.effects';

describe('TodosEffects', () => {
  let actions$: Subject<Action>;
  let effects: TodosEffects;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    actions$ = new Subject<Action>();

    TestBed.configureTestingModule({
      providers: [
        TodosEffects,
        TodosService,
        provideMockActions((): Observable<Action> => actions$),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });

    effects = TestBed.inject(TodosEffects);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('dispatches the success action when the HTTP request succeeds', async () => {
    const todos: Todo[] = [{ id: '1', title: 'Test request', completed: false }];
    const result = firstValueFrom(effects.loadTodos$);

    actions$.next(loadTodos());
    httpTestingController.expectOne(TODOS_API_URL).flush(todos);

    await expectAsync(result).toBeResolvedTo(loadTodosSuccess({ todos }));
  });

  it('dispatches the error action when the HTTP request fails', async () => {
    const result = firstValueFrom(effects.loadTodos$);

    actions$.next(loadTodos());
    httpTestingController.expectOne(TODOS_API_URL).flush('Server unavailable', {
      status: 503,
      statusText: 'Service Unavailable',
    });

    const action = await result;
    expect(action.type).toBe(loadTodosError.type);
    expect('error' in action ? action.error : '').toContain('503 Service Unavailable');
  });
});
