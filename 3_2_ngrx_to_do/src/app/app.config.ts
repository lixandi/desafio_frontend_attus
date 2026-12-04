import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideEffects } from '@ngrx/effects';
import { provideStore } from '@ngrx/store';
import { AppState } from './app.state';
import { TodosEffects, todosReducer } from '../../3_2_ngrx_To-do';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection(),
    provideHttpClient(),
    provideStore<AppState>({ todos: todosReducer }),
    provideEffects(TodosEffects),
  ],
};
