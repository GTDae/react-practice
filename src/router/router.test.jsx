import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";
import routes from "./routes.jsx";

// A router that keeps its history in memory. It starts at the address given.
function renderAt(path) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(<RouterProvider router={router} />);
  return { router, user: userEvent.setup() };
}

const h1 = () => screen.getByRole("heading", { level: 1 }).textContent;

describe("React Router lesson", () => {
  it("draws the home page inside the layout", () => {
    renderAt("/");
    expect(screen.getByRole("navigation", { name: "Main" })).toBeInTheDocument();
    expect(h1()).toBe("Hello from the main page of the app!");
  });

  it("a Link changes the page and the address, and keeps the layout", async () => {
    const { router, user } = renderAt("/");
    await user.click(screen.getByRole("link", { name: "Profiles" }));
    expect(router.state.location.pathname).toBe("/profile");
    expect(h1()).toBe("Hello from profile page!");
    expect(screen.getByRole("navigation", { name: "Main" })).toBeInTheDocument();
  });

  it("NavLink marks the link for the current page", async () => {
    renderAt("/profile");
    expect(screen.getByRole("link", { name: "Profiles" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Home" })).not.toHaveAttribute("aria-current");
  });

  it("the index route fills the outlet when nothing follows /profile", () => {
    renderAt("/profile");
    expect(screen.getByText("Oh, nothing to see here!")).toBeInTheDocument();
  });

  it("a nested route is drawn alongside its parent", async () => {
    const { user } = renderAt("/profile");
    await user.click(screen.getByRole("link", { name: "Popeye" }));
    expect(h1()).toBe("Hello from profile page!");
    expect(screen.getByText("Hi, I am Popeye! I love to eat Spinach!")).toBeInTheDocument();
  });

  it("useParams reads the dynamic segment", () => {
    renderAt("/profile/spinach");
    expect(screen.getByText("Hi, I am Spinach! Popeye loves to eat me!")).toBeInTheDocument();
  });

  it("an unknown name still matches the route and the page says so", () => {
    renderAt("/profile/bluto");
    expect(screen.getByText("There is no profile called bluto.")).toBeInTheDocument();
  });

  it("an address that matches no route shows the error page", () => {
    renderAt("/no/such/page");
    expect(h1()).toBe("Oh no, this route doesn't exist!");
    expect(screen.getByRole("link", { name: /go back to the home page/ })).toHaveAttribute("href", "/");
  });

  it("the protected route redirects home when nobody is signed in", () => {
    const { router } = renderAt("/braai");
    expect(router.state.location.pathname).toBe("/");
    expect(h1()).toBe("Hello from the main page of the app!");
  });

  it("outlet context carries the parent's state to the child route", async () => {
    const { user } = renderAt("/");
    await user.click(screen.getByRole("button", { name: "Sign in as GT" }));
    expect(screen.getByText("Signed in as GT")).toBeInTheDocument();
    await user.click(screen.getByRole("link", { name: "Braai plans" }));
    expect(h1()).toBe("Braai plans for GT");
  });

  it("useNavigate moves to another page from code", async () => {
    const { router, user } = renderAt("/");
    await user.click(screen.getByRole("button", { name: "Sign in as GT" }));
    await user.click(screen.getByRole("link", { name: "Braai plans" }));
    await user.click(screen.getByRole("button", { name: "Invite Popeye" }));
    expect(router.state.location.pathname).toBe("/profile/popeye");
  });
});
