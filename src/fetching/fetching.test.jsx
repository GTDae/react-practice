import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Image, Profile } from "./Image.jsx";
import styles from "./Image.module.css";

const photo = [{ author: "Alejandro Escamilla", download_url: "https://picsum.photos/id/0/5000/3333" }];
const ok = (body) => ({ status: 200, json: async () => body });

// A promise the test resolves by hand, to control when an answer arrives.
function deferred() {
  let resolve;
  const promise = new Promise((r) => {
    resolve = r;
  });
  return { promise, resolve };
}

afterEach(() => vi.unstubAllGlobals());

describe("Fetching data in React", () => {
  it("shows loading, then the image", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => ok(photo)));
    render(<Image />);
    expect(screen.getByText("Loading...")).toBeInTheDocument();
    const img = await screen.findByRole("img", { name: "A photo by Alejandro Escamilla" });
    expect(img).toHaveAttribute("src", photo[0].download_url);
    expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
  });

  it("a response with an error status is treated as an error", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => ({ status: 404, json: async () => ({}) })));
    render(<Image />);
    expect(await screen.findByText("A network error was encountered")).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("a failed network request is an error too", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => {
      throw new TypeError("Failed to fetch");
    }));
    render(<Image />);
    expect(await screen.findByText("A network error was encountered")).toBeInTheDocument();
  });

  it("lifted up, both requests start at once, before either has answered", async () => {
    const imageAnswer = deferred();
    const bioAnswer = deferred();
    vi.stubGlobal("fetch", vi.fn((url) => (url.includes("picsum") ? imageAnswer.promise : bioAnswer.promise)));
    render(<Profile />);

    // No waterfall: the bio was requested while the image is still loading.
    expect(fetch).toHaveBeenCalledTimes(2);
    expect(screen.getByText("Loading...")).toBeInTheDocument();

    imageAnswer.resolve(ok(photo));
    expect(await screen.findByText("Loading the bio...")).toBeInTheDocument();
    bioAnswer.resolve(ok({ text: "I like long walks to the braai." }));
    expect(await screen.findByText("I like long walks to the braai.")).toBeInTheDocument();
  });

  it("a CSS Module gives each class a generated name", () => {
    expect(typeof styles.frame).toBe("string");
    expect(styles.frame).not.toBe("");
  });
});
