import { FormControl } from '@angular/forms';
import { describe, expect, it } from 'vitest';
import { cpfValidator, phoneValidator } from './user.validators';

describe('CPF validator', () => {
  it('accepts a valid CPF with or without formatting', () => {
    expect(cpfValidator(new FormControl('529.982.247-25'))).toBeNull();
    expect(cpfValidator(new FormControl('52998224725'))).toBeNull();
  });

  it('rejects repeated digits and invalid check digits', () => {
    expect(cpfValidator(new FormControl('111.111.111-11'))).toEqual({ cpf: true });
    expect(cpfValidator(new FormControl('529.982.247-24'))).toEqual({ cpf: true });
  });

  it('leaves required-field handling to the required validator', () => {
    expect(cpfValidator(new FormControl(''))).toBeNull();
  });
});

describe('Phone validator', () => {
  it('accepts Brazilian phone numbers with ten or eleven digits', () => {
    expect(phoneValidator(new FormControl('(11) 3333-4444'))).toBeNull();
    expect(phoneValidator(new FormControl('(11) 99999-4444'))).toBeNull();
  });

  it('rejects numbers with an invalid length', () => {
    expect(phoneValidator(new FormControl('12345'))).toEqual({ phone: true });
  });

  it('leaves required-field handling to the required validator', () => {
    expect(phoneValidator(new FormControl(''))).toBeNull();
  });
});
