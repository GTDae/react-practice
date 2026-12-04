import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App.jsx";

it("counts background colour changes, and only real changes", async () => {
  const { container } = render(<App />);
  const app = container.querySelector(".App");
  expect(app.style.backgroundColor).toBe("pink");
  expect(screen.getByText("Background colour changes: 0")).toBeInTheDocument();

  await userEvent.click(screen.getByRole("button", { name: "green" }));
  await userEvent.click(screen.getByRole("button", { name: "blue" }));
  expect(app.style.backgroundColor).toBe("blue");
  expect(screen.getByText("Background colour changes: 2")).toBeInTheDocument();

  // The same colour again is not a change.
  await userEvent.click(screen.getByRole("button", { name: "blue" }));
  expect(screen.getByText("Background colour changes: 2")).toBeInTheDocument();
});
