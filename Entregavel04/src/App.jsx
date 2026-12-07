import { useState, useEffect } from 'react';
import { FormularioTarefa } from './components/FormularioTarefa';
import { ListaTarefas } from './components/ListaTarefas';
import { ResumoTarefas } from './components/ResumoTarefas';
import { TimerSessao } from './components/TimerSessao';

export function App() {
  // Estado elevado (Lifting State Up) compartilhado entre os componentes filhos
  const [tarefas, setTarefas] = useState([
    { id: 1, titulo: 'Refatorar estado para o componente pai', prioridade: 'alta', concluida: true },
    { id: 2, titulo: 'Sincronizar título da aba com useEffect', prioridade: 'media', concluida: false },
    { id: 3, titulo: 'Implementar cleanup do setInterval', prioridade: 'alta', concluida: false },
  ]);

  // Parte 2: Efeito colateral para atualizar o título da aba do navegador
  useEffect(() => {
    const pendentes = tarefas.filter((t) => !t.concluida).length;
    document.title =
      pendentes === 0
        ? 'Tudo concluído! | Tarefas'
        : `${pendentes} ${pendentes === 1 ? 'tarefa pendente' : 'tarefas pendentes'}`;
  }, [tarefas]);

  function adicionarTarefa({ titulo, prioridade }) {
    const nova = {
      id: Date.now(),
      titulo,
      prioridade,
      concluida: false,
    };
    setTarefas([nova, ...tarefas]);
  }

  function alternarConcluida(id) {
    setTarefas(
      tarefas.map((tarefa) =>
        tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
      )
    );
  }

  function removerTarefa(id) {
    setTarefas(tarefas.filter((tarefa) => tarefa.id !== id));
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 py-8 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Gerenciador de Tarefas</h1>
            <p className="text-sm text-slate-500">
              Lifting State Up & Efeitos Colaterais (`useEffect`)
            </p>
          </div>
          <TimerSessao />
        </header>

        {/* Filho 3: Lê o estado elevado para mostrar métricas */}
        <ResumoTarefas tarefas={tarefas} />

        {/* Filho 1: Envia eventos para cima via callback */}
        <FormularioTarefa onAdicionarTarefa={adicionarTarefa} />

        {/* Filho 2: Recebe o array de tarefas e dispara ações */}
        <ListaTarefas
          tarefas={tarefas}
          onAlternarConcluida={alternarConcluida}
          onRemoverTarefa={removerTarefa}
        />
      </div>
    </div>
  );
}

export default App;