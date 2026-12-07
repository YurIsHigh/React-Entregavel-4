import { useState, useEffect } from 'react';

export function TimerSessao() {
  const [segundosAbertos, setSegundosAbertos] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSegundosAbertos((prev) => prev + 1);
    }, 1000);

    // Função de cleanup: executada quando o componente é desmontado
    return () => {
      clearInterval(intervalId);
    };
  }, []);

  const minutos = String(Math.floor(segundosAbertos / 60)).padStart(2, '0');
  const segundos = String(segundosAbertos % 60).padStart(2, '0');

  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 text-slate-100 text-xs font-mono">
      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
      <span>Sessão ativa: {minutos}:{segundos}</span>
    </div>
  );
}