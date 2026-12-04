import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ClassInput from "./components/ClassInput.jsx";

const rows = () => screen.getAllByRole("listitem");
const row = (text) => rows().find((li) => li.textContent.includes(text));
const inRow = (text, name) => within(row(text)).getByRole("button", { name });

describe("Class based components: Odin's ClassInput with the three tasks done", () => {
  it("still adds a task, and reads its name from this.props", async () => {
    render(<ClassInput name="Class based component!" />);
    expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent("Class based component!");
    await userEvent.type(screen.getByLabelText("Enter a task:"), "Light the fire");
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));
    expect(rows()).toHaveLength(3);
    expect(row("Light the fire")).toBeTruthy();
    expect(screen.getByLabelText("Enter a task:")).toHaveValue("");
  });

  it("task 1: Delete removes that task and no other", async () => {
    render(<ClassInput name="x" />);
    await userEvent.click(inRow("Just some demo tasks", "Delete"));
    expect(rows()).toHaveLength(1);
    expect(rows()[0]).toHaveTextContent("As an example");
  });

  it("task 2: the Count component follows the number of tasks", async () => {
    render(<ClassInput name="x" />);
    expect(screen.getByText("2 tasks to do")).toBeInTheDocument();
    await userEvent.click(inRow("As an example", "Delete"));
    expect(screen.getByText("1 task to do")).toBeInTheDocument();
    await userEvent.click(inRow("Just some demo tasks", "Delete"));
    expect(screen.getByText("0 tasks to do")).toBeInTheDocument();
  });

  it("task 3: Edit swaps the text for an input and the button for Resubmit", async () => {
    render(<ClassInput name="x" />);
    await userEvent.click(inRow("As an example", "Edit"));
    const input = screen.getByLabelText("Edit task: As an example");
    expect(input).toHaveValue("As an example");
    expect(screen.queryByRole("button", { name: "Resubmit" })).toBeInTheDocument();
    // The other row is untouched and still offers Edit.
    expect(inRow("Just some demo tasks", "Edit")).toBeInTheDocument();

    await userEvent.clear(input);
    await userEvent.type(input, "Marinate the chops");
    await userEvent.click(screen.getByRole("button", { name: "Resubmit" }));
    expect(rows().map((li) => li.firstChild.textContent)).toEqual(["Just some demo tasks", "Marinate the chops"]);
    expect(screen.queryByRole("button", { name: "Resubmit" })).not.toBeInTheDocument();
  });

  it("two tasks with the same text are still separate tasks", async () => {
    render(<ClassInput name="x" />);
    await userEvent.type(screen.getByLabelText("Enter a task:"), "As an example");
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));
    expect(rows()).toHaveLength(3);
    await userEvent.click(within(rows()[2]).getByRole("button", { name: "Delete" }));
    expect(rows()).toHaveLength(2);
    expect(rows()[1]).toHaveTextContent("As an example");
  });

  it("deleting the task being edited ends the edit", async () => {
    render(<ClassInput name="x" />);
    await userEvent.click(inRow("As an example", "Edit"));
    await userEvent.click(within(rows()[1]).getByRole("button", { name: "Delete" }));
    expect(screen.queryByRole("button", { name: "Resubmit" })).not.toBeInTheDocument();
    expect(rows()).toHaveLength(1);
  });
});
