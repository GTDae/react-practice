// Introduction to React Testing. Vitest's globals are switched on in
// vite.config.js, but they are imported here as the lesson suggests, so a
// linter that does not know about the globals has nothing to complain about.
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import HeadingSwitcher from "./HeadingSwitcher.jsx";

describe("HeadingSwitcher", () => {
  // A snapshot test. The first run writes the rendered HTML to
  // __snapshots__/. Later runs fail if the HTML differs in any way.
  // Cheap to write, but it only says "nothing changed", not "this is right".
  it("renders magnificent monkeys", () => {
    const { container } = render(<HeadingSwitcher />);
    expect(container).toMatchSnapshot();
  });

  // The three kinds of query.
  it("getBy throws when nothing matches, queryBy returns null, findBy waits", async () => {
    render(<HeadingSwitcher />);
    // getByRole with a name is the preferred query: it finds things the way
    // a person using a screen reader would.
    expect(screen.getByRole("heading", { name: "Magnificent Monkeys" })).toBeInTheDocument();
    expect(() => screen.getByRole("heading", { name: "Radical Rhinos" })).toThrow();
    expect(screen.queryByRole("heading", { name: "Radical Rhinos" })).toBeNull();
    await expect(screen.findByRole("heading", { name: "Magnificent Monkeys" })).resolves.toBeTruthy();
  });

  it("renders radical rhinos after button click", async () => {
    // Arrange. setup() comes before render.
    const user = userEvent.setup();
    render(<HeadingSwitcher />);
    const button = screen.getByRole("button", { name: "Click Me" });

    // Act. userEvent is asynchronous, so it is awaited.
    await user.click(button);

    // Assert.
    expect(screen.getByRole("heading").textContent).toMatch(/radical rhinos/i);
  });
});
