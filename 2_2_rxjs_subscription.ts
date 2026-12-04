ngOnInit(): void {
  const pessoaId = 1;

  this.pessoaService.buscarPorId(pessoaId).pipe(
    switchMap(pessoa => 
      this.pessoaService.buscarQuantidadeFamiliares(pessoaId).pipe(
        map(qtd => ({ pessoa, qtd }))
      )
    )
  ).subscribe(({ pessoa, qtd }) => {
    this.texto = `Nome: ${pessoa.nome} | familiares: ${qtd}`;
  });
}
