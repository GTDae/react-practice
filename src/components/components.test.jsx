import { render, screen } from "@testing-library/react";
import Greeting from "./Greeting.jsx";
import { Bobotie, FavouriteFoods } from "./FavouriteFood.jsx";

describe("React Components lesson", () => {
  it("a default export renders", () => {
    render(<Greeting />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Howzit");
  });

  it("a named export renders alone", () => {
    render(
      <ul>
        <Bobotie />
      </ul>,
    );
    expect(screen.getByRole("listitem")).toHaveTextContent("Bobotie.");
  });

  it("a component made of other components renders all of them", () => {
    render(<FavouriteFoods />);
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });
});
