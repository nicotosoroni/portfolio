import { useEffect, useState } from 'react';

const formatTime = (totalSeconds: number): string => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return [minutes, seconds]
    .map((part) => String(part).padStart(2, '0'))
    .join(':');
};

const Stopwatch = () => {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const intervalId = setInterval(() => {
      // Mal: setSeconds(seconds + 1) usa el valor capturado al crear el
      // intervalo. La forma funcional siempre recibe el valor actual.
      setSeconds((current) => current + 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isRunning]);

  const reset = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  return (
    <div>
      <p role="timer">{formatTime(seconds)}</p>
      <button type="button" onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? 'Pausar' : 'Iniciar'}
      </button>
      <button type="button" onClick={reset} disabled={seconds === 0}>
        Reiniciar
      </button>
    </div>
  );
};

export default Stopwatch;
