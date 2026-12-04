import { useState } from "react";

// Ids are made once, when the data is made. Never during a render.
const starters = [
  { id: crypto.randomUUID(), task: "Light the fire" },
  { id: crypto.randomUUID(), task: "Marinate the chops" },
];

// Each row has a text box that React does not control, so whatever you type
// lives in the DOM node. That makes it easy to see which node React reused.
// With keyBy="id" a new first row gets a new node and the old rows keep theirs.
// With keyBy="index" React reuses node 0 for the new row, and your typing
// ends up next to the wrong task.
export function TodoRows({ keyBy }) {
  const [todos, setTodos] = useState(starters);

  const addToTop = () => {
    setTodos([{ id: crypto.randomUUID(), task: `New job ${todos.length - 1}` }, ...todos]);
  };

  return (
    <div>
      <button type="button" onClick={addToTop}>
        Add to top ({keyBy})
      </button>
      <ul>
        {todos.map((todo, index) => (
          <li key={keyBy === "id" ? todo.id : index}>
            <span>{todo.task}</span> <input aria-label={`Note for ${todo.task}`} />
          </li>
        ))}
      </ul>
    </div>
  );
}

// Keys are not only for lists. Changing a component's key tells React to
// throw the old one away and start a fresh one, state and all.
function Counter({ onReset }) {
  const [count, setCount] = useState(0);
  return (
    <p>
      <button type="button" onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>{" "}
      <button type="button" onClick={onReset}>
        Reset by changing the key
      </button>
    </p>
  );
}

export function ResettableCounter() {
  const [key, setKey] = useState(0);
  return <Counter key={key} onReset={() => setKey(key + 1)} />;
}

export default function Keys() {
  return (
    <section>
      <h2>Keys in React</h2>
      <p className="note">Type in the first box of each list, then press its Add button.</p>
      <TodoRows keyBy="id" />
      <TodoRows keyBy="index" />
      <ResettableCounter />
    </section>
  );
}
