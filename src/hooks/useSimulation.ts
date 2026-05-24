import { useReducer, useCallback } from 'react';
import type { SimWorld, SetupConfig } from '../types';
import { tick } from '../simulation/simulationEngine';
import { buildInitialWorld } from '../simulation/initialState';
import { COIN_START, ITEM_COSTS } from '../simulation/constants';

type Action =
  | { type: 'SET_CONFIG'; key: keyof SetupConfig; value: number | boolean }
  | { type: 'START_SIMULATION' }
  | { type: 'TICK' }
  | { type: 'TOGGLE_PAUSE' }
  | { type: 'ADD_MOISTURE'; amount: number }
  | { type: 'RESET' };

interface State {
  world: SimWorld | null;
  config: SetupConfig;
  coins: number;
}

const DEFAULT_CONFIG: SetupConfig = {
  pillBugs: 0, snails: 0, ants: 0,
  moss: 0, ferns: 0, flowers: 0, tallPlants: 0,
  hasSoil: true,
  initialMoisture: 60,
};

const EMPTY_WORLD: SimWorld = {
  day: 0, month: 1, plants: [], creatures: [],
  soilQuality: 50, moisture: 60, hasSoil: true,
  droughtDays: 0, biodiversityScore: 0,
  phase: 'SETUP', endResult: null, history: [],
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'SET_CONFIG': {
      const key = action.key as keyof Omit<SetupConfig, 'hasSoil' | 'initialMoisture'>;
      if (action.key === 'hasSoil' || action.key === 'initialMoisture') {
        return { ...state, config: { ...state.config, [action.key]: action.value } };
      }
      const oldVal = state.config[key] as number;
      const newVal = action.value as number;
      const cost = ITEM_COSTS[key] ?? 0;
      const delta = newVal - oldVal;
      const coinChange = -delta * cost;
      if (delta > 0 && state.coins < cost) return state;
      return {
        ...state,
        config: { ...state.config, [key]: newVal },
        coins: state.coins + coinChange,
      };
    }
    case 'START_SIMULATION':
      return { ...state, world: buildInitialWorld(state.config) };
    case 'TICK': {
      if (!state.world || state.world.phase !== 'RUNNING') return state;
      return { ...state, world: tick(state.world) };
    }
    case 'TOGGLE_PAUSE': {
      if (!state.world) return state;
      const phase = state.world.phase === 'RUNNING' ? 'PAUSED' : 'RUNNING';
      return { ...state, world: { ...state.world, phase } };
    }
    case 'ADD_MOISTURE': {
      if (!state.world) return state;
      const moisture = Math.min(100, state.world.moisture + action.amount);
      return { ...state, world: { ...state.world, moisture } };
    }
    case 'RESET':
      return { world: { ...EMPTY_WORLD }, config: { ...DEFAULT_CONFIG }, coins: COIN_START };
    default:
      return state;
  }
}

export function useSimulation() {
  const [state, dispatch] = useReducer(reducer, {
    world: { ...EMPTY_WORLD },
    config: { ...DEFAULT_CONFIG },
    coins: COIN_START,
  });

  const canStart = state.config.hasSoil && (
    state.config.moss + state.config.ferns + state.config.flowers + state.config.tallPlants +
    state.config.pillBugs + state.config.snails + state.config.ants > 0
  );

  const startSimulation = useCallback(() => dispatch({ type: 'START_SIMULATION' }), []);
  const togglePause = useCallback(() => dispatch({ type: 'TOGGLE_PAUSE' }), []);
  const reset = useCallback(() => dispatch({ type: 'RESET' }), []);
  const addMoisture = useCallback((amount: number) => dispatch({ type: 'ADD_MOISTURE', amount }), []);
  const setConfig = useCallback((key: keyof SetupConfig, value: number | boolean) =>
    dispatch({ type: 'SET_CONFIG', key, value }), []);
  const tickSim = useCallback(() => dispatch({ type: 'TICK' }), []);

  return {
    world: state.world ?? { ...EMPTY_WORLD },
    config: state.config,
    coins: state.coins,
    canStart,
    startSimulation,
    togglePause,
    reset,
    addMoisture,
    setConfig,
    tickSim,
  };
}
