import { useState } from 'react';

export function useReducer(reducer, initialState) {
  const [state, setState] = useState(initialState);

  // dispatch asks the reducer for the next state and stores it. The
  // updater form hands the reducer the latest state, so several
  // dispatches in one handler each build on the one before.
  function dispatch(action) {
    setState((s) => reducer(s, action));
  }

  return [state, dispatch];
}
