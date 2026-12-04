# Desafios Frontend Attus

Repositório com exercícios TypeScript e mini projetos Angular sobre refatoração, tipos, detecção de mudanças, RxJS, Signals, NgRx e gerenciamento de pessoas.

## Requisitos

- Node.js e npm instalados.
- A versão do Node deve ser compatível com a versão Angular de cada mini projeto.
- Para os projetos Angular, execute os comandos dentro da pasta correspondente.

Confira as versões instaladas:

```powershell
node --version
npm --version
```

## Exercícios TypeScript na raiz

Os arquivos abaixo são exercícios independentes. Para executá-los com `tsx`, abra o terminal na raiz do repositório:

```powershell
npx --yes tsx .\1_1_refatoracao.ts
npx --yes tsx .\1_2_generics_tipo_unitario.ts
npx --yes tsx .\2_1_change_detection_OnPush.ts
npx --yes tsx .\2_2_rxjs_subscription.ts
npx --yes tsx .\2_4_performance_OnPush_trackBy.ts
```

- `1_1_refatoracao.ts`: exercício de refatoração.
- `1_2_generics_tipo_unitario.ts`: exercício sobre generics e tipos.
- `2_1_change_detection_OnPush.ts`: exemplo de detecção de mudanças com `OnPush`.
- `2_2_rxjs_subscription.ts`: exemplo de subscriptions com RxJS.
- `2_4_performance_OnPush_trackBy.ts`: exemplo de otimização com `OnPush` e `trackBy`.

Os arquivos que usam APIs do Angular podem precisar ser executados dentro de uma aplicação Angular, em vez de diretamente com `tsx`.

## Mini projetos Angular

Para cada projeto:

1. Abra o PowerShell na pasta indicada.
2. Instale as dependências com `npm install`.
3. Inicie a aplicação com `npx ng serve`.
4. Acesse o endereço informado no terminal, geralmente `http://localhost:4200`.

Use `npx ng serve --open` para tentar abrir o navegador automaticamente. Para executar outro projeto simultaneamente, escolha uma porta diferente, por exemplo, `npx ng serve --port 4201`.

### Busca com debounce e RxJS

```powershell
cd .\2_3_rxjs_busca_debounce
npm install
npx ng serve
```

Para executar os testes, se configurados:

```powershell
npx ng test
```

### Angular Signals

```powershell
cd ..\3_1_angular_signals
npm install
npx ng serve
```

Para executar os testes, se configurados:

```powershell
npx ng test
```

### Lista de tarefas com NgRx

```powershell
cd ..\3_2_ngrx_to_do
npm install
npx ng serve
```

Para executar os testes, se configurados:

```powershell
npx ng test
```

### Lista de pessoas

```powershell
cd ..\4_lista_pessoas
npm install
npx ng serve
```

Para executar os testes, se configurados:

```powershell
npx ng test
```

## Build

Dentro da pasta de qualquer mini projeto Angular, gere o build de produção com:

```powershell
npx ng build
```

Os arquivos gerados ficam no diretório de saída definido pela configuração Angular do projeto.

## Observação

Os comandos de teste e os scripts npm podem variar entre projetos. Consulte o `package.json` de cada pasta para ver os comandos e versões exatos, por exemplo, com `Get-Content .\package.json`.