type PaginaParams = {
  pagina: number;
  tamanho: number;
};

type Pagina<T> = {
  itens: T[];
  totalRegistros: number;
};

function filtrarEPaginar<T>(
  data: T[],
  filterFn: (item: T) => boolean,
  params: PaginaParams
): Pagina<T> {
  const filtrados = data.filter(filterFn);
  const inicio = (params.pagina - 1) * params.tamanho;
  const itens = filtrados.slice(inicio, inicio + params.tamanho);

  return {
    itens,
    totalRegistros: filtrados.length,
  };
}

// Exemplo de uso
type Usuario = {
  id: number;
  nome: string;
};

const usuarios: Usuario[] = [
  { id: 1, nome: 'Alice' },
  { id: 2, nome: 'Bob' },
  { id: 3, nome: 'Charlie' },
  { id: 4, nome: 'Alice' },
];

const params: PaginaParams = { pagina: 1, tamanho: 2 };

const resultado = filtrarEPaginar(
  usuarios,
  (usuario) => usuario.nome === 'Alice',
  params
);

console.log(resultado);
// Saída esperada:
// {
//   itens: [ { id: 1, nome: 'Alice' }, { id: 4, nome: 'Alice' } ],
//   totalRegistros: 2
// }
