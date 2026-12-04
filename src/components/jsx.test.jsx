import { render, screen } from "@testing-library/react";
import { ConvertedHtml, CurlyBraces } from "./JsxRules.jsx";

describe("What is JSX?", () => {
  it("camelCase attributes reach the page under their HTML names", () => {
    const { container } = render(<ConvertedHtml />);
    expect(container.querySelector("circle")).toHaveAttribute("stroke-width", "2");
    expect(screen.getByLabelText(/closed input/)).toHaveAttribute("type", "text");
  });

  it("curly braces run JavaScript", () => {
    render(<CurlyBraces />);
    expect(screen.getByText(/LAMB POTJIE/)).toHaveTextContent("3 hours, which is 180 minutes");
    expect(screen.getByText("GT")).toHaveStyle({ fontWeight: "700" });
  });
});
