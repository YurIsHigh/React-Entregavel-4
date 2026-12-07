export function ListaTarefas({ tarefas, onAlternarConcluida, onRemoverTarefa }) {
  const badgePrioridade = {
    baixa: 'bg-slate-100 text-slate-700',
    media: 'bg-amber-100 text-amber-800',
    alta: 'bg-red-100 text-red-800',
  };

  if (tarefas.length === 0) {
    return (
      <div className="bg-white p-8 rounded-xl border border-dashed border-slate-300 text-center text-sm text-slate-400">
        Nenhuma tarefa cadastrada ainda. Adicione uma acima!
      </div>
    );
  }

  return (
    <ul className="space-y-2.5">
      {tarefas.map((tarefa) => (
        <li
          key={tarefa.id}
          className={`bg-white p-4 rounded-xl border transition-all flex items-center justify-between gap-3 ${
            tarefa.concluida ? 'border-slate-200 bg-slate-50/70' : 'border-slate-200 shadow-sm'
          }`}
        >
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={tarefa.concluida}
              onChange={() => onAlternarConcluida(tarefa.id)}
              className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
            />
            <span
              className={`text-sm font-medium ${
                tarefa.concluida ? 'line-through text-slate-400' : 'text-slate-800'
              }`}
            >
              {tarefa.titulo}
            </span>
            <span
              className={`text-[11px] font-semibold uppercase px-2 py-0.5 rounded-full ${
                badgePrioridade[tarefa.prioridade]
              }`}
            >
              {tarefa.prioridade}
            </span>
          </div>

          <button
            onClick={() => onRemoverTarefa(tarefa.id)}
            className="text-xs font-medium text-red-600 hover:bg-red-50 px-2.5 py-1 rounded-lg transition-colors"
          >
            Excluir
          </button>
        </li>
      ))}
    </ul>
  );
}