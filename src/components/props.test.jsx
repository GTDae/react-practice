import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Button from "./Button.jsx";
import PropsDemo, { Card } from "./PropsDemo.jsx";

describe("Passing data between components", () => {
  it("default props fill in what the parent leaves out", () => {
    render(<Button />);
    const button = screen.getByRole("button", { name: "Click me!" });
    expect(button).toHaveStyle({ fontSize: "14px" });
  });

  it("props override the defaults", () => {
    render(<Button text="Braai" fontSize={20} />);
    expect(screen.getByRole("button", { name: "Braai" })).toHaveStyle({ fontSize: "20px" });
  });

  it("a function prop is called on click, not on render", async () => {
    const handleClick = vi.fn();
    render(<Button handleClick={handleClick} />);
    expect(handleClick).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("an arrow function passes an argument up to the parent", async () => {
    const onOrder = vi.fn();
    render(<PropsDemo onOrder={onOrder} />);
    expect(onOrder).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: "Order potjie" }));
    expect(onOrder).toHaveBeenCalledWith("potjie");
  });

  it("children is whatever sits between the tags", () => {
    render(
      <Card title="Box">
        <em>inside</em>
      </Card>,
    );
    expect(screen.getByText("inside").closest(".card")).toHaveTextContent("Box");
  });
});
