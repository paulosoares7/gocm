import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useSimulation } from "./SimulationContext";
import { useAnimationFrame } from "./useAnimationFrame";
import { clampTime, durationOf, nextStepTime } from "../engine/playback";
import { createStore, Store } from "../utils/createStore";

interface PlaybackContextData {
  clock: Store<number>; // instante atual (s), atualizado a cada quadro
  playing: boolean;
  duration: number;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  step: () => void;
  reset: () => void;
  seek: (time: number) => void;
}

const PlaybackContext = createContext<PlaybackContextData>({} as PlaybackContextData);

// Relogio da reproducao (tempo real: 1 s simulado = 1 s na tela).
// O instante fica num Store para nao re-renderizar a arvore a cada quadro.
export function PlaybackProvider({ children }: { children: ReactNode }) {
  const { t } = useSimulation().simulation;
  const [clock] = useState(() => createStore(0));
  const [playing, setPlaying] = useState(false);
  const duration = durationOf(t);

  // Nova simulacao (particulas, dt ou tempo total): volta ao inicio.
  useEffect(() => {
    setPlaying(false);
    clock.set(0);
  }, [t, clock]);

  useAnimationFrame((delta) => {
    const next = clampTime(t, clock.get() + delta);
    clock.set(next);
    if (next >= duration) setPlaying(false);
  }, playing);

  const play = useCallback(() => {
    if (clock.get() >= duration) clock.set(0);
    setPlaying(duration > 0);
  }, [clock, duration]);

  const pause = useCallback(() => setPlaying(false), []);

  const step = useCallback(() => {
    setPlaying(false);
    clock.set(nextStepTime(t, clock.get()));
  }, [clock, t]);

  const reset = useCallback(() => {
    setPlaying(false);
    clock.set(0);
  }, [clock]);

  const seek = useCallback((time: number) => clock.set(clampTime(t, time)), [clock, t]);

  const value = useMemo(
    () => ({
      clock,
      playing,
      duration,
      play,
      pause,
      toggle: playing ? pause : play,
      step,
      reset,
      seek,
    }),
    [clock, playing, duration, play, pause, step, reset, seek]
  );

  return <PlaybackContext.Provider value={value}>{children}</PlaybackContext.Provider>;
}

export function usePlayback() {
  return useContext(PlaybackContext);
}

// Instante atual como estado React (para componentes pequenos, ex.: leitura de tempo).
export function usePlaybackTime(): number {
  const { clock } = usePlayback();
  const [time, setTime] = useState(clock.get());
  useEffect(() => {
    setTime(clock.get());
    return clock.subscribe(setTime);
  }, [clock]);
  return time;
}
