import { act, render, screen } from "@testing-library/react";
import { ClassClock } from "./Lifecycle.jsx";

describe("Component lifecycle methods", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());
  const tick = (ms) => act(() => vi.advanceTimersByTime(ms));

  it("componentDidMount starts the timer", () => {
    render(<ClassClock interval={1000} />);
    expect(vi.getTimerCount()).toBe(1);
    tick(3000);
    expect(screen.getByText("3 ticks have passed.")).toBeInTheDocument();
  });

  it("componentDidUpdate restarts the timer when the interval prop changes", () => {
    const { rerender } = render(<ClassClock interval={1000} />);
    tick(2000);
    rerender(<ClassClock interval={250} />);
    expect(vi.getTimerCount()).toBe(1);
    tick(1000);
    expect(screen.getByText("6 ticks have passed.")).toBeInTheDocument();
  });

  it("a re-render with the same props leaves the timer alone", () => {
    const { rerender } = render(<ClassClock interval={1000} />);
    tick(500);
    rerender(<ClassClock interval={1000} />);
    tick(500);
    // Had the timer been restarted, the first second would not be up yet.
    expect(screen.getByText("1 ticks have passed.")).toBeInTheDocument();
  });

  it("componentWillUnmount stops the timer", () => {
    const { unmount } = render(<ClassClock interval={1000} />);
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});
