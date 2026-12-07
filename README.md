# Gerenciador de Tarefas — Lifting State Up e `useEffect`

Aplicação desenvolvida com **React**, **Vite** e **Tailwind CSS**, demonstrando o compartilhamento de estado entre múltiplos componentes via *Lifting State Up* e a sincronização com APIs externas do navegador (`document.title` e `setInterval`) utilizando o hook `useEffect`.

## REFLEXÃO

O que acontece se omitirmos o array de dependências do `useEffect`?

Quando o segundo argumento (o array de dependências `[...]`) é completamente omitido (`useEffect(() => { ... })`), o React executa o efeito **após absolutamente toda e qualquer renderização** do componente — tanto na montagem inicial quanto em qualquer atualização de estado ou `props`. Isso gera dois problemas graves:

* **Perda de performance:** Operações custosas ou chamadas de API são refeitas desnecessariamente mesmo quando os dados que o efeito utiliza não mudaram.
* **Loops infinitos:** Se o `useEffect` sem array de dependências atualizar algum estado interno (`setState`), essa atualização dispara uma nova renderização, que por sua vez executa o `useEffect` novamente, travando a aplicação em um ciclo infinito.

*(Resumindo: sem array = roda em toda renderização; array vazio `[]` = roda apenas uma vez na montagem; array com variáveis `[tarefas]` = roda na montagem e sempre que `tarefas` mudar).*

Como funciona o fluxo de dados no *Lifting State Up*?

No React, o fluxo de dados é **unidirecional** (de cima para baixo). Componentes irmãos não conseguem conversar diretamente entre si. Quando dois ou mais componentes precisam ler ou modificar a mesma informação, aplicamos o **Lifting State Up** (elevação de estado):

1. **Elevação para o ancestral comum:** O estado compartilhado é movido dos componentes filhos para o componente pai mais próximo em comum (`App`).
2. **Dados descem via `props`:** O componente pai passa o valor atual do estado para baixo como `props` para os filhos que precisam exibi-lo (`ListaTarefas` e `ResumoTarefas`).
3. **Eventos sobem via funções de callback:** O componente pai também passa funções atualizadoras para os filhos (`onAdicionarTarefa`, `onRemoverTarefa`). Quando o usuário interage com um filho (`FormularioTarefa`), esse filho invoca a função recebida, notificando o pai para atualizar o estado central e re-renderizar todos os filhos sincronizados.
