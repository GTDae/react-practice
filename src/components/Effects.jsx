import { useEffect, useState } from "react";

// A side effect is anything that reaches outside the component: a timer, a
// network request, the document title. Rendering must stay free of them, so
// they go in useEffect, which runs after the render is on the page.
export function Clock() {
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    // Start the timer once, when the component appears.
    const key = setInterval(() => {
      setCounter((count) => count + 1);
    }, 1000);

    // The clean-up. React calls it when the component goes away, and before
    // running the Effect again. Without it the timer would keep ticking for
    // ever, and StrictMode's second mount in development would start a
    // second timer and the clock would count in twos.
    return () => {
      clearInterval(key);
    };
  }, []); // [] means: run after the first render only.

  return <p>{counter} seconds have passed.</p>;
}

// An Effect with a dependency. It runs after the first render and again
// whenever name changes, keeping something outside React (the tab title)
// in step with state.
export function TitleSetter() {
  const [name, setName] = useState("GT");

  useEffect(() => {
    const before = document.title;
    document.title = `Howzit, ${name}`;
    return () => {
      document.title = before;
    };
  }, [name]);

  return (
    <p>
      <label>
        Name in the tab title <input value={name} onChange={(e) => setName(e.target.value)} />
      </label>
    </p>
  );
}

// No Effect needed. The sum can be worked out from state during rendering,
// so it is neither state nor something to set from an Effect.
export function AdditionDisplay() {
  const [number1, setNumber1] = useState(0);
  const [number2, setNumber2] = useState(0);
  const sum = number1 + number2;

  return (
    <p>
      <button type="button" onClick={() => setNumber1(number1 + 1)}>
        First + 1
      </button>{" "}
      <button type="button" onClick={() => setNumber2(number2 + 1)}>
        Second + 1
      </button>{" "}
      <span data-testid="sum">
        {number1} + {number2} = {sum}
      </span>
    </p>
  );
}

export default function Effects() {
  const [showClock, setShowClock] = useState(true);

  return (
    <section>
      <h2>How to deal with side effects</h2>
      <button type="button" onClick={() => setShowClock(!showClock)}>
        {showClock ? "Remove the clock" : "Show the clock"}
      </button>
      {showClock && <Clock />}
      <TitleSetter />
      <AdditionDisplay />
    </section>
  );
}
