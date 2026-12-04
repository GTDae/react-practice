import { useReducer } from "react";
import { counterReducer, initialCount } from "./counterReducer.js";

// useReducer is useState with the update logic moved out into the reducer.
// The component only says what happened, by dispatching an action.
export default function Counter() {
  const [state, dispatch] = useReducer(counterReducer, initialCount);

  return (
    <p>
      <button type="button" onClick={() => dispatch({ type: "decremented_count" })}>
        Less
      </button>{" "}
      <output>{state.count}</output>{" "}
      <button type="button" onClick={() => dispatch({ type: "incremented_count" })}>
        More
      </button>{" "}
      <button type="button" onClick={() => dispatch({ type: "set_count", value: 0 })}>
        Reset
      </button>
    </p>
  );
}
