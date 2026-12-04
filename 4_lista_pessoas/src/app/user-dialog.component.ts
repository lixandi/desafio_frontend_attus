import { Component, inject, signal } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { finalize } from 'rxjs';
import { PhoneType, User, UserDraft } from './user.model';
import { cpfValidator, phoneValidator } from './user.validators';
import { UsersService } from './users.service';

export interface UserDialogData {
  user?: User;
}

@Component({
  selector: 'app-user-dialog',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './user-dialog.component.html',
  styleUrl: './user-dialog.component.scss',
})
export class UserDialogComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly dialogRef = inject(MatDialogRef<UserDialogComponent, boolean>);
  private readonly usersService = inject(UsersService);
  readonly data = inject<UserDialogData>(MAT_DIALOG_DATA);
  readonly isEditing = Boolean(this.data.user);
  readonly phoneTypes: PhoneType[] = ['CELULAR', 'RESIDENCIAL', 'COMERCIAL'];
  readonly form = this.formBuilder.nonNullable.group({
    email: [this.data.user?.email ?? '', [Validators.required, Validators.email]],
    name: [this.data.user?.name ?? '', [Validators.required, Validators.maxLength(100)]],
    cpf: [this.data.user?.cpf ?? '', [Validators.required, cpfValidator]],
    phone: [this.data.user?.phone ?? '', [Validators.required, phoneValidator]],
    phoneType: [this.data.user?.phoneType ?? 'CELULAR' as PhoneType, Validators.required],
  });
  readonly saving = signal(false);
  readonly saveError = signal('');

  save(): void {
    if (this.form.invalid || this.saving()) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    this.saveError.set('');
    const draft: UserDraft = this.form.getRawValue();
    this.usersService
      .save(draft, this.data.user?.id)
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: () => this.dialogRef.close(true),
        error: () => {
          this.saveError.set('Não foi possível salvar. Tente novamente.');
        },
      });
  }
}
