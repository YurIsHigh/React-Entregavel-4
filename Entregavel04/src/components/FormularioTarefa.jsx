import { useState } from 'react';

export function FormularioTarefa({ onAdicionarTarefa }) {
  const [titulo, setTitulo] = useState('');
  const [prioridade, setPrioridade] = useState('media');

  function handleSubmit(e) {
    e.preventDefault();
    if (!titulo.trim()) return;

    onAdicionarTarefa({
      titulo: titulo.trim(),
      prioridade,
    });

    setTitulo('');
    setPrioridade('media');
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4"
    >
      <h2 className="text-base font-bold text-slate-800">Nova Tarefa</h2>

      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Descreva a tarefa..."
          className="flex-1 px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
        />

        <select
          value={prioridade}
          onChange={(e) => setPrioridade(e.target.value)}
          className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-700 focus:outline-none focus:border-blue-500"
        >
          <option value="baixa">Prioridade Baixa</option>
          <option value="media">Prioridade Média</option>
          <option value="alta">Prioridade Alta</option>
        </select>

        <button
          type="submit"
          className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-colors"
        >
          Adicionar
        </button>
      </div>
    </form>
  );
}