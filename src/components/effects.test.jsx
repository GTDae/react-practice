import { StrictMode } from "react";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AdditionDisplay, Clock, TitleSetter } from "./Effects.jsx";

describe("How to deal with side effects", () => {
  describe("Clock", () => {
    beforeEach(() => vi.useFakeTimers());
    afterEach(() => vi.useRealTimers());

    const tick = (ms) => act(() => vi.advanceTimersByTime(ms));

    it("counts one per second", () => {
      render(<Clock />);
      expect(screen.getByText("0 seconds have passed.")).toBeInTheDocument();
      tick(3000);
      expect(screen.getByText("3 seconds have passed.")).toBeInTheDocument();
    });

    it("still counts in ones under StrictMode, because the first timer is cleaned up", () => {
      render(
        <StrictMode>
          <Clock />
        </StrictMode>,
      );
      tick(3000);
      expect(screen.getByText("3 seconds have passed.")).toBeInTheDocument();
    });

    it("stops its timer when it is removed", () => {
      const { unmount } = render(<Clock />);
      expect(vi.getTimerCount()).toBe(1);
      unmount();
      expect(vi.getTimerCount()).toBe(0);
    });
  });

  it("an Effect with a dependency reruns when it changes, and cleans up", async () => {
    document.title = "Before";
    const { unmount } = render(<TitleSetter />);
    expect(document.title).toBe("Howzit, GT");
    await userEvent.type(screen.getByRole("textbox"), "D");
    expect(document.title).toBe("Howzit, GTD");
    unmount();
    expect(document.title).toBe("Before");
  });

  it("a value worked out during render needs no Effect", async () => {
    render(<AdditionDisplay />);
    await userEvent.click(screen.getByRole("button", { name: "First + 1" }));
    await userEvent.click(screen.getByRole("button", { name: "Second + 1" }));
    await userEvent.click(screen.getByRole("button", { name: "Second + 1" }));
    expect(screen.getByTestId("sum")).toHaveTextContent("1 + 2 = 3");
  });
});
