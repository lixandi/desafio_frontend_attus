class Produto {
  id: number;
  descricao: string;
  quantidadeEstoque: number;

  constructor(id: number, descricao: string, quantidadeEstoque: number) {
    this.id = id;
    this.descricao = descricao;
    this.quantidadeEstoque = quantidadeEstoque;
  }
}

class Verdureira {
  produtos: Produto[];

  constructor() {
    this.produtos = [
      new Produto(1, 'Maçã', 20),
      new Produto(2, 'Laranja', 0),
      new Produto(3, 'Limão', 20),
    ];
  }

  private encontrarProduto(produtoId: number): Produto | undefined {
    return this.produtos.find((produto) => produto.id === produtoId);
  }

  getDescricaoProduto(produtoId: number): string {
    const produto = this.encontrarProduto(produtoId);
    if (!produto) {
      throw new Error('Produto não encontrado');
    }
    return `${produto.id} - ${produto.descricao} (${produto.quantidadeEstoque}x)`;
  }

  hasEstoqueProduto(produtoId: number): boolean {
    const produto = this.encontrarProduto(produtoId);
    if (!produto) {
      throw new Error('Produto não encontrado');
    }
    return produto.quantidadeEstoque > 0;
  }
}
