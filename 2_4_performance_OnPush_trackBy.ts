import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Item {
  id: number;
  nome: string;
  categoria: string;
}

@Component({
  selector: 'app-lista-itens',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section>
      <h2>Itens ({{ itens.length }})</h2>
      <button type="button" (click)="renomearPrimeiroItem()">
        Renomear primeiro item
      </button>

      <ul>
        <li *ngFor="let item of itens; trackBy: trackById">
          <strong>{{ item.nome }}</strong>
          <span> — {{ item.categoria }} (ID: {{ item.id }})</span>
        </li>
      </ul>
    </section>
  `,
})
export class ListaItensComponent {
  itens: Item[] = Array.from({ length: 500 }, (_, index) => ({
    id: index + 1,
    nome: `Item ${index + 1}`,
    categoria: `Categoria ${(index % 10) + 1}`,
  }));

  trackById(_index: number, item: Item): number {
    return item.id;
  }

  renomearPrimeiroItem(): void {
    const primeiroId = this.itens[0]?.id;

    if (primeiroId === undefined) {
      return;
    }

    // Nova referência para que o padrão imutável funcione bem com OnPush.
    this.itens = this.itens.map((item) =>
      item.id === primeiroId ? { ...item, nome: `${item.nome} (atualizado)` } : item,
    );
  }
}

/*
 * trackById associa cada linha à identidade estável do item. Quando a lista é
 * recriada ou reordenada, o Angular reutiliza os elementos DOM das mesmas IDs
 * em vez de destruir e renderizar novamente todas as linhas.
 *
 * OnPush verifica este componente quando recebe uma nova referência de input,
 * quando ocorre um evento no próprio componente ou quando um Observable
 * consumido com async emite. Por isso, atualizações de coleções devem trocar a
 * referência (por exemplo, com map), não mutar silenciosamente o mesmo array.
 *
 * Com Default, a detecção é executada com mais frequência na árvore de
 * componentes após eventos e outras notificações do Angular. Em uma lista
 * grande, isso pode aumentar o trabalho de verificação. trackBy ainda evita
 * recriações desnecessárias do DOM, mas não impede a detecção de mudanças.
 */