import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { catchError, debounceTime, distinctUntilChanged, finalize, of, startWith, switchMap, tap } from 'rxjs';
import { User } from './user.model';
import { UserDialogComponent } from './user-dialog.component';
import { UsersService } from './users.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  private readonly usersService = inject(UsersService);
  private readonly dialog = inject(MatDialog);
  private readonly destroyRef = inject(DestroyRef);
  readonly searchControl = new FormControl('', { nonNullable: true });
  readonly users = signal<User[]>([]);
  readonly loading = signal(true);
  readonly errorMessage = signal('');

  ngOnInit(): void {
    this.searchControl.valueChanges
      .pipe(
        startWith(this.searchControl.value),
        debounceTime(300),
        distinctUntilChanged(),
        tap(() => {
          this.loading.set(true);
          this.errorMessage.set('');
        }),
        switchMap((term) =>
          this.usersService.list(term).pipe(
            catchError(() => {
              this.errorMessage.set('Não foi possível carregar os usuários. Tente novamente.');
              return of([]);
            }),
            finalize(() => this.loading.set(false)),
          ),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((users) => this.users.set(users));
  }

  openUserDialog(user?: User): void {
    this.dialog
      .open(UserDialogComponent, {
        width: '560px',
        maxWidth: 'calc(100vw - 32px)',
        data: { user },
        ariaLabel: user ? 'Editar usuário' : 'Adicionar novo usuário',
      })
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((saved: boolean | undefined) => {
        if (saved) {
          this.refreshUsers();
        }
      });
  }

  retry(): void {
    this.refreshUsers();
  }

  private refreshUsers(): void {
    const term = this.searchControl.value;
    this.loading.set(true);
    this.errorMessage.set('');
    this.usersService
      .list(term)
      .pipe(
        catchError(() => {
          this.errorMessage.set('Não foi possível carregar os usuários. Tente novamente.');
          return of([]);
        }),
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((users) => this.users.set(users));
  }
}
