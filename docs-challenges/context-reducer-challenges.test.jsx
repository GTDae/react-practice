// Renders the solved context and reducer challenges and checks each one.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ContextApp from "./12-passing-data-deeply-with-context/1-replace-prop-drilling-with-context/App.jsx";
import Dispatch from "./13-extracting-state-logic-into-a-reducer/1-dispatch-actions-from-event-handlers/App.jsx";
import ClearOnSend from "./13-extracting-state-logic-into-a-reducer/2-clear-the-input-on-sending-a-message/App.jsx";
import Drafts from "./13-extracting-state-logic-into-a-reducer/3-restore-input-values-when-switching-between-tabs/App.jsx";
import { messengerReducer as draftsReducer, initialState as draftsStart } from "./13-extracting-state-logic-into-a-reducer/3-restore-input-values-when-switching-between-tabs/messengerReducer.js";
import OwnReducer from "./13-extracting-state-logic-into-a-reducer/4-implement-usereducer-from-scratch/App.jsx";

let errors;
beforeEach(() => {
  errors = vi.spyOn(console, "error").mockImplementation(() => {});
  vi.stubGlobal("alert", vi.fn());
});
afterEach(() => {
  expect(errors).not.toHaveBeenCalled();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const box = () => screen.getByRole("textbox");
const contact = (name) => screen.getByRole("button", { name });

describe("Passing Data Deeply with Context", () => {
  it("the image size reaches every image through context", async () => {
    const user = userEvent.setup();
    render(<ContextApp />);
    const images = screen.getAllByRole("img");
    expect(images.length).toBeGreaterThan(1);
    for (const img of images) expect(img).toHaveAttribute("width", "100");
    await user.click(screen.getByRole("checkbox", { name: "Use large images" }));
    for (const img of screen.getAllByRole("img")) expect(img).toHaveAttribute("width", "150");
  });
});

describe("Extracting State Logic into a Reducer", () => {
  it("1: typing and choosing a contact both dispatch", async () => {
    const user = userEvent.setup();
    render(<Dispatch />);
    expect(box()).toHaveValue("Hello");
    await user.type(box(), " there");
    expect(box()).toHaveValue("Hello there");
    await user.click(contact("Alice"));
    expect(screen.getByRole("button", { name: "Send to alice@mail.com" })).toBeInTheDocument();
    expect(box()).toHaveValue("");
  });

  it("2: Send shows the alert and clears the input", async () => {
    const user = userEvent.setup();
    render(<ClearOnSend />);
    await user.click(screen.getByRole("button", { name: "Send to taylor@mail.com" }));
    expect(alert).toHaveBeenCalledWith('Sending "Hello" to taylor@mail.com');
    expect(box()).toHaveValue("");
  });

  it("3: each contact keeps its own draft", async () => {
    const user = userEvent.setup();
    render(<Drafts />);
    await user.type(box(), "!!");
    await user.click(contact("Alice"));
    expect(box()).toHaveValue("Hello, Alice");
    await user.clear(box());
    await user.type(box(), "Braai on Saturday?");
    await user.click(contact("Taylor"));
    expect(box()).toHaveValue("Hello, Taylor!!");
    await user.click(contact("Alice"));
    expect(box()).toHaveValue("Braai on Saturday?");
    // Sending clears only the draft for the contact it was sent to.
    await user.click(screen.getByRole("button", { name: "Send to alice@mail.com" }));
    expect(box()).toHaveValue("");
    await user.click(contact("Taylor"));
    expect(box()).toHaveValue("Hello, Taylor!!");
  });

  it("3: the reducer is a pure function, so it can be tested with no page at all", () => {
    const before = JSON.stringify(draftsStart);
    const next = draftsReducer(draftsStart, { type: "edited_message", message: "Hi" });
    expect(next.messages[0]).toBe("Hi");
    expect(next.messages[1]).toBe("Hello, Alice");
    expect(JSON.stringify(draftsStart)).toBe(before);
    expect(() => draftsReducer(draftsStart, { type: "nonsense" })).toThrow("Unknown action");
  });

  it("4: the hand written useReducer behaves like the real one", async () => {
    const user = userEvent.setup();
    render(<OwnReducer />);
    expect(box()).toHaveValue("Hello, Taylor");
    await user.type(box(), "!");
    expect(box()).toHaveValue("Hello, Taylor!");
    await user.click(contact("Bob"));
    expect(box()).toHaveValue("Hello, Bob");
    await user.click(screen.getByRole("button", { name: "Send to bob@mail.com" }));
    expect(alert).toHaveBeenCalledWith('Sending "Hello, Bob" to bob@mail.com');
    expect(box()).toHaveValue("");
  });
});
