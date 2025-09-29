import { useRef, useCallback } from 'react';

export function useStopwatch() {
  const startTime = useRef<number | null>(null);
  const endTime = useRef<number | null>(null);

  const start = useCallback(() => {
    startTime.current = performance.now();
    endTime.current = null;
  }, []);

  const stop = useCallback(() => {
    if (startTime.current !== null) {
      endTime.current = performance.now();
    }
  }, []);

  const getElapsedTime = useCallback(() => {
    if (startTime.current === null) return 0;
    const end = endTime.current || performance.now();
    return Math.round(end - startTime.current);
  }, []);

  const reset = useCallback(() => {
    startTime.current = null;
    endTime.current = null;
  }, []);

  return {
    start,
    stop,
    getElapsedTime,
    reset,
  };
}
