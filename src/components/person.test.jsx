import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Person from "./Person.jsx";

describe("More on state", () => {
  it("either input updates the full name on every keystroke", async () => {
    render(<Person />);
    const name = screen.getByTestId("full-name");
    expect(name).toHaveTextContent("John Doe");

    await userEvent.type(screen.getByLabelText("First name"), "n");
    expect(name).toHaveTextContent("Johnn Doe");

    await userEvent.clear(screen.getByLabelText("Last name"));
    expect(name).toHaveTextContent("Johnn");
    await userEvent.type(screen.getByLabelText("Last name"), "Smit");
    expect(name).toHaveTextContent("Johnn Smit");
  });

  it("two updater calls in one handler both count", async () => {
    render(<Person />);
    await userEvent.click(screen.getByRole("button", { name: "Add two years" }));
    expect(screen.getByText("Age: 102")).toBeInTheDocument();
  });

  it("changing the name keeps the age, because the object is copied", async () => {
    render(<Person />);
    await userEvent.click(screen.getByRole("button", { name: "Add two years" }));
    await userEvent.type(screen.getByLabelText("First name"), "!");
    expect(screen.getByText("Age: 102")).toBeInTheDocument();
  });
});
