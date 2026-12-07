export function ResumoTarefas({ tarefas }) {
  const total = tarefas.length;
  const concluidas = tarefas.filter((t) => t.concluida).length;
  const pendentes = total - concluidas;

  return (
    <section className="grid grid-cols-3 gap-3">
      <div className="bg-white p-4 rounded-xl border border-slate-200 text-center">
        <p className="text-xs text-slate-500 font-medium">Total</p>
        <p className="text-2xl font-bold text-slate-900">{total}</p>
      </div>
      <div className="bg-white p-4 rounded-xl border border-amber-200 text-center">
        <p className="text-xs text-amber-700 font-medium">Pendentes</p>
        <p className="text-2xl font-bold text-amber-600">{pendentes}</p>
      </div>
      <div className="bg-white p-4 rounded-xl border border-emerald-200 text-center">
        <p className="text-xs text-emerald-700 font-medium">Concluídas</p>
        <p className="text-2xl font-bold text-emerald-600">{concluidas}</p>
      </div>
    </section>
  );
}