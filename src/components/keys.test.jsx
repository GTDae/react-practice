import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ResettableCounter, TodoRows } from "./Keys.jsx";

describe("Keys in React", () => {
  // Type next to the first task, add a row above it, then see where the typing went.
  const typeThenAdd = async (keyBy) => {
    render(<TodoRows keyBy={keyBy} />);
    await userEvent.type(screen.getByLabelText("Note for Light the fire"), "use rooikrans");
    await userEvent.click(screen.getByRole("button", { name: /Add to top/ }));
    const row = (task) => within(screen.getByText(task).closest("li")).getByRole("textbox");
    return { fire: row("Light the fire").value, added: row("New job 1").value };
  };

  it("with ids as keys the typing stays with its own row", async () => {
    expect(await typeThenAdd("id")).toEqual({ fire: "use rooikrans", added: "" });
  });

  it("with the index as key the typing jumps to the new row", async () => {
    expect(await typeThenAdd("index")).toEqual({ fire: "", added: "use rooikrans" });
  });

  it("changing a component's key resets its state", async () => {
    render(<ResettableCounter />);
    await userEvent.click(screen.getByRole("button", { name: "Count: 0" }));
    await userEvent.click(screen.getByRole("button", { name: "Count: 1" }));
    expect(screen.getByRole("button", { name: "Count: 2" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /Reset/ }));
    expect(screen.getByRole("button", { name: "Count: 0" })).toBeInTheDocument();
  });
});
