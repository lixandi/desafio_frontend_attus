import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const cpfValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  const digits = String(control.value ?? '').replace(/\D/g, '');

  if (!digits) {
    return null;
  }
  if (digits.length !== 11 || /^(\d)\1{10}$/.test(digits)) {
    return { cpf: true };
  }

  const calculateDigit = (base: string, factor: number): number => {
    const sum = [...base].reduce(
      (total, digit) => total + Number(digit) * factor--,
      0,
    );
    const remainder = (sum * 10) % 11;
    return remainder === 10 ? 0 : remainder;
  };

  const firstDigit = calculateDigit(digits.slice(0, 9), 10);
  const secondDigit = calculateDigit(digits.slice(0, 10), 11);

  return firstDigit === Number(digits[9]) && secondDigit === Number(digits[10])
    ? null
    : { cpf: true };
};

export const phoneValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  const digits = String(control.value ?? '').replace(/\D/g, '');
  if (!digits) {
    return null;
  }
  return /^\d{10,11}$/.test(digits) ? null : { phone: true };
};
