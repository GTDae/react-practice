import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Header, ProductList, Shop } from "./ShopContext.jsx";
import Counter from "./Counter.jsx";
import { counterReducer, initialCount } from "./counterReducer.js";
import { Cart, FocusedButton, MemoCounter, RenderCounter } from "./RefsAndMemo.jsx";

afterEach(() => vi.unstubAllGlobals());

describe("Managing state with the Context API", () => {
  it("a component two levels down reads the cart with no props passed to it", async () => {
    const user = userEvent.setup();
    render(
      <Shop>
        <Header />
        <ProductList />
      </Shop>,
    );
    expect(screen.getByText("Cart: 0")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Add Boerewors" }));
    await user.click(screen.getByRole("button", { name: "Add Braai tongs" }));
    expect(screen.getByText("Cart: 2")).toBeInTheDocument();
  });

  it("with no provider the default value is used and nothing breaks", async () => {
    const user = userEvent.setup();
    render(
      <>
        <Header />
        <ProductList />
      </>,
    );
    expect(screen.getByText("Cart: 0")).toBeInTheDocument();
    expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
    await user.click(document.body);
  });
});

describe("Reducing state", () => {
  it("the reducer works out the next state from an action", () => {
    expect(counterReducer({ count: 4 }, { type: "incremented_count" })).toEqual({ count: 5 });
    expect(counterReducer({ count: 4 }, { type: "decremented_count" })).toEqual({ count: 3 });
    expect(counterReducer({ count: 4 }, { type: "set_count", value: 10 })).toEqual({ count: 10 });
  });

  it("it never changes the state it was given", () => {
    const state = Object.freeze({ count: 1 });
    expect(counterReducer(state, { type: "incremented_count" })).not.toBe(state);
    expect(state.count).toBe(1);
  });

  it("an unknown action is an error", () => {
    expect(() => counterReducer(initialCount, { type: "incremnted_count" })).toThrow("unknown action");
  });

  it("the component dispatches actions and shows the result", async () => {
    const user = userEvent.setup();
    render(<Counter />);
    await user.click(screen.getByRole("button", { name: "More" }));
    await user.click(screen.getByRole("button", { name: "More" }));
    await user.click(screen.getByRole("button", { name: "Less" }));
    expect(screen.getByRole("status")).toHaveTextContent("1");
    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.getByRole("status")).toHaveTextContent("0");
  });
});

describe("Refs and memoization", () => {
  it("a ref reaches the DOM element, here to focus it on mount", () => {
    render(<FocusedButton />);
    expect(screen.getByRole("button", { name: "Click Me!" })).toHaveFocus();
  });

  it("changing a ref does not cause a render, but it does remember", async () => {
    vi.stubGlobal("alert", vi.fn());
    const user = userEvent.setup();
    render(<RenderCounter />);
    await user.type(screen.getByRole("textbox"), "abc");
    await user.click(screen.getByRole("button", { name: "How many renders?" }));
    // One render on mount and one per keystroke. Counting them in a ref
    // added none of its own.
    expect(alert).toHaveBeenCalledWith("Rendered 4 times");
  });

  it("useMemo recalculates only when its dependency changes", async () => {
    const onCalculate = vi.fn();
    const products = [
      { price: 80, quantity: 2 },
      { price: 45, quantity: 1 },
    ];
    const user = userEvent.setup();
    const { rerender } = render(<Cart products={products} onCalculate={onCalculate} />);
    expect(screen.getByText("R205")).toBeInTheDocument();
    expect(onCalculate).toHaveBeenCalledTimes(1);

    // Closing and opening the cart renders it again, with the same products.
    await user.click(screen.getByRole("button", { name: "Close cart" }));
    await user.click(screen.getByRole("button", { name: "Open cart" }));
    expect(onCalculate).toHaveBeenCalledTimes(1);

    // A new products array is a changed dependency.
    rerender(<Cart products={[...products, { price: 10, quantity: 1 }]} onCalculate={onCalculate} />);
    expect(screen.getByText("R215")).toBeInTheDocument();
    expect(onCalculate).toHaveBeenCalledTimes(2);
  });

  it("memo alone does not help when a new function is passed every render", async () => {
    const onButtonRender = vi.fn();
    const user = userEvent.setup();
    render(<MemoCounter stable={false} onButtonRender={onButtonRender} />);
    await user.click(screen.getByRole("button", { name: "Click me!" }));
    await user.click(screen.getByRole("button", { name: "Click me!" }));
    expect(screen.getByRole("status")).toHaveTextContent("2");
    expect(onButtonRender).toHaveBeenCalledTimes(3);
  });

  it("memo with useCallback lets the button skip every re-render", async () => {
    const onButtonRender = vi.fn();
    const user = userEvent.setup();
    render(<MemoCounter stable onButtonRender={onButtonRender} />);
    await user.click(screen.getByRole("button", { name: "Click me!" }));
    await user.click(screen.getByRole("button", { name: "Click me!" }));
    expect(screen.getByRole("status")).toHaveTextContent("2");
    expect(onButtonRender).toHaveBeenCalledTimes(1);
  });
});
