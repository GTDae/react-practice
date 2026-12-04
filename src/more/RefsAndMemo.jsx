import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";

// useRef, first use: reaching a real DOM element. The ref object's .current
// is null during the first render and holds the button once it is on the
// page, which is why it is used inside an Effect.
export function FocusedButton() {
  const buttonRef = useRef(null);

  useEffect(() => {
    buttonRef.current.focus();
  }, []);

  return (
    <button type="button" ref={buttonRef}>
      Click Me!
    </button>
  );
}

// useRef, second use: a value that survives renders but, unlike state, does
// not cause one when it changes. Here it counts renders without causing more.
export function RenderCounter() {
  const [text, setText] = useState("");
  const renders = useRef(0);

  useEffect(() => {
    renders.current += 1;
  });

  return (
    <p>
      <label>
        Type here <input value={text} onChange={(e) => setText(e.target.value)} />
      </label>{" "}
      <button type="button" onClick={() => alert(`Rendered ${renders.current} times`)}>
        How many renders?
      </button>
    </p>
  );
}

// useMemo caches the result of a calculation between renders. The function
// runs again only when something in the dependency array has changed.
// onCalculate is here so a test can count how often the sum really runs.
export function Cart({ products, onCalculate = () => {} }) {
  const [isOpen, setIsOpen] = useState(true);

  const totalPrice = useMemo(() => {
    onCalculate();
    return products.reduce((total, product) => total + product.price * product.quantity, 0);
    // onCalculate is only a probe for the tests and is left out on purpose.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products]);

  return (
    <div>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? "Close cart" : "Open cart"}
      </button>
      {isOpen && (
        <p>
          Total Price: <strong>R{totalPrice}</strong>
        </p>
      )}
    </div>
  );
}

// memo makes a component skip rendering when its props are the same as last
// time. "The same" means the same reference, and that is the catch: a
// function written inside a component is a brand new function every render.
export const SlowButton = memo(function SlowButton({ children, onClick, onRender = () => {} }) {
  onRender();
  return (
    <button type="button" onClick={onClick}>
      {children}
    </button>
  );
});

// stable switches between a plain handler and one kept by useCallback, so
// the two can be compared side by side.
export function MemoCounter({ stable, onButtonRender }) {
  const [count, setCount] = useState(0);

  // A new function on every render. memo sees a changed prop each time.
  const plainHandler = () => setCount((previous) => previous + 1);

  // useCallback keeps the same function between renders, so memo can skip.
  // It is useMemo for functions: useCallback(fn, deps) is useMemo(() => fn, deps).
  const stableHandler = useCallback(() => setCount((previous) => previous + 1), []);

  return (
    <div>
      <output>{count}</output>{" "}
      <SlowButton onClick={stable ? stableHandler : plainHandler} onRender={onButtonRender}>
        Click me!
      </SlowButton>
    </div>
  );
}
