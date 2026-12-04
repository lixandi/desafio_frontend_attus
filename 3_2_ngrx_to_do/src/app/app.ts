import { AsyncPipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import {
  loadTodos,
  selectAllTodos,
  selectPendingTodos,
  selectTodosError,
  selectTodosLoading,
  toggleTodoComplete,
} from '../../3_2_ngrx_To-do';
import { AppState } from './app.state';

@Component({
  selector: 'app-root',
  imports: [AsyncPipe],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  private readonly store = inject(Store<AppState>);
  readonly todos$ = this.store.select(selectAllTodos);
  readonly pendingTodos$ = this.store.select(selectPendingTodos);
  readonly loading$ = this.store.select(selectTodosLoading);
  readonly error$ = this.store.select(selectTodosError);

  ngOnInit(): void {
    this.store.dispatch(loadTodos());
  }

  reloadTodos(): void {
    this.store.dispatch(loadTodos());
  }

  toggleTodo(id: string): void {
    this.store.dispatch(toggleTodoComplete({ id }));
  }
}
