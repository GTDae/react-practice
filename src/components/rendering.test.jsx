import { render, screen } from "@testing-library/react";
import { Inbox, List } from "./Rendering.jsx";

describe("Rendering techniques", () => {
  const animals = ["Lion", "Leopard", "Elephant"];

  it("maps an array to list items", () => {
    render(<List animals={animals} />);
    expect(screen.getAllByRole("listitem").map((li) => li.textContent)).toEqual(animals);
  });

  it("renders only the items that pass a condition", () => {
    render(<List animals={animals} onlyStartingWith="L" />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });

  it("handles a missing list and an empty list", () => {
    const { rerender } = render(<List />);
    expect(screen.getByText("Loading...")).toBeInTheDocument();
    rerender(<List animals={[]} />);
    expect(screen.getByText("There are no animals in the list!")).toBeInTheDocument();
  });

  it("the && pitfall: a 0 on the left is rendered", () => {
    render(<Inbox count={0} />);
    expect(screen.getByTestId("wrong")).toHaveTextContent("0");
    expect(screen.getByTestId("right")).toBeEmptyDOMElement();
  });

  it("with a real count both versions agree", () => {
    render(<Inbox count={3} />);
    expect(screen.getByTestId("wrong")).toHaveTextContent("3 new messages.");
    expect(screen.getByTestId("right")).toHaveTextContent("3 new messages.");
  });
});
