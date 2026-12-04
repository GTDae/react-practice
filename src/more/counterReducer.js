// A reducer: a pure function that takes the current state and an action,
// and returns the next state. It never changes the state it was given.
// The action says what happened ("incremented_count"), not what to do.
export const initialCount = { count: 0 };

export function counterReducer(state, action) {
  switch (action.type) {
    case "incremented_count": {
      return { count: state.count + 1 };
    }
    case "decremented_count": {
      return { count: state.count - 1 };
    }
    case "set_count": {
      return { count: action.value };
    }
    default: {
      // A typo in an action type should fail loudly, not do nothing.
      throw new Error("unknown action: " + action.type);
    }
  }
}
