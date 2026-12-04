import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { BuscaService } from './busca.service';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        {
          provide: BuscaService,
          useValue: { buscar: () => of([]) },
        },
      ],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the reactive search field', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Encontre o que procura');
    expect(compiled.querySelector('input[type="search"]')).toBeTruthy();
  });
});
