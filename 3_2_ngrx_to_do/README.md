# Lista de tarefas com NgRx

Aplicação Angular standalone que demonstra uma feature NgRx tipada para uma lista de tarefas. Para iniciar, execute `npm install` e `npm start`; para validar, execute `npm test` e `npm run build`.

## Estrutura do estado

- `src/app/todos/todos.actions.ts` define `loadTodos`, `loadTodosSuccess`, `loadTodosError` e `toggleTodoComplete`.
- `src/app/todos/todos.reducer.ts` define `TodosState`, seu estado inicial e as transições imutáveis com `createReducer`.
- `src/app/todos/todos.selectors.ts` usa `createSelector` para expor a lista completa, tarefas pendentes e os estados de carregamento/erro.
- `src/app/todos/todos.effects.ts` escuta `loadTodos`, chama o serviço HTTP e emite sucesso ou erro.
- `src/app/todos/todos.service.ts` encapsula o `HttpClient`.
- `src/app/app.config.ts` registra o reducer e o Effect; `src/app/app.ts` despacha o carregamento inicial e as alternâncias de conclusão.
- `3_2_ngrx_To-do.ts` reexporta a API pública da feature para manter o ponto de entrada do exercício.

## URL HTTP

O serviço usa `https://api.example.com/todos`, um endereço reservado para exemplos. A URL não tem backend associado: o erro de rede é apresentado na tela, e os testes usam `HttpTestingController` para simular respostas de sucesso e falha. Substitua `TODOS_API_URL` em `src/app/todos/todos.service.ts` quando houver uma API disponível.
