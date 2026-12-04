// Renders every solved Effect challenge and checks what the challenge asked for.
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Reconnecting from "./10-lifecycle-of-reactive-effects/1-fix-reconnecting-on-every-keystroke/App.jsx";
import SwitchSync from "./10-lifecycle-of-reactive-effects/2-switch-synchronization-on-and-off/App.jsx";
import StaleValue from "./10-lifecycle-of-reactive-effects/3-investigate-a-stale-value-bug/App.jsx";
import ConnectionSwitch from "./10-lifecycle-of-reactive-effects/4-fix-a-connection-switch/App.jsx";
import SelectChain from "./10-lifecycle-of-reactive-effects/5-populate-a-chain-of-select-boxes/App.jsx";
import Transform from "./11-you-might-not-need-an-effect/1-transform-data-without-effects/App.jsx";
import Cache from "./11-you-might-not-need-an-effect/2-cache-a-calculation-without-effects/App.jsx";
import Contacts from "./11-you-might-not-need-an-effect/3-reset-state-without-effects/App.jsx";
import SubmitForm from "./11-you-might-not-need-an-effect/4-submit-a-form-without-effects/App.jsx";

let errors;
let log;
beforeEach(() => {
  errors = vi.spyOn(console, "error").mockImplementation(() => {});
  log = vi.spyOn(console, "log").mockImplementation(() => {});
});
afterEach(() => {
  expect(errors).not.toHaveBeenCalled();
  vi.restoreAllMocks();
});

const logged = (pattern) => log.mock.calls.filter(([line]) => pattern.test(line)).length;
const dot = () => document.querySelector('div[style*="translate"]').style.transform;
const movePointer = (x, y) => fireEvent(window, new MouseEvent("pointermove", { clientX: x, clientY: y }));

describe("Lifecycle of Reactive Effects", () => {
  it("1: typing a message does not reconnect, changing room does", async () => {
    render(<Reconnecting />);
    expect(logged(/Connecting/)).toBe(1);
    await userEvent.type(screen.getByRole("textbox"), "howzit");
    expect(logged(/Connecting/)).toBe(1);
    await userEvent.selectOptions(screen.getByRole("combobox"), "travel");
    expect(logged(/Connecting to "travel"/)).toBe(1);
    expect(logged(/Disconnected from "general"/)).toBe(1);
  });

  for (const [label, Component] of [
    ["2: the checkbox switches the listener off and on", SwitchSync],
    ["3: the handler sees the current checkbox value", StaleValue],
  ]) {
    it(label, () => {
      render(<Component />);
      movePointer(50, 60);
      expect(dot()).toBe("translate(50px, 60px)");
      // fireEvent, not userEvent: userEvent moves a pretend pointer to the
      // checkbox first, and that movement would itself move the dot.
      fireEvent.click(screen.getByRole("checkbox"));
      movePointer(200, 200);
      expect(dot()).toBe("translate(50px, 60px)");
      fireEvent.click(screen.getByRole("checkbox"));
      movePointer(70, 80);
      expect(dot()).toBe("translate(70px, 80px)");
    });
  }

  it("4: ticking encryption reconnects straight away", async () => {
    render(<ConnectionSwitch />);
    expect(logged(/Connecting to "general.*\(unencrypted\)/)).toBe(1);
    await userEvent.click(screen.getByRole("checkbox"));
    expect(logged(/Disconnected from "general" room \(unencrypted\)/)).toBe(1);
    expect(logged(/Connecting to "general.*\(encrypted\)/)).toBe(1);
  });

  it("5: picking a planet fills the list of its places", async () => {
    render(<SelectChain />);
    const [planet, place] = screen.getAllByRole("combobox");
    const places = () => [...place.options].map((o) => o.textContent);
    await screen.findByRole("option", { name: "Laos" }, { timeout: 4000 });
    expect(places()).toEqual(["Laos", "Spain", "Vietnam"]);
    expect(screen.getByText(/You are going to/)).toHaveTextContent("laos on earth");

    await userEvent.selectOptions(planet, "mars");
    await screen.findByRole("option", { name: "Vishniac" }, { timeout: 4000 });
    expect(places()).toEqual(["Aluminum City", "New New York", "Vishniac"]);
    expect(screen.getByText(/You are going to/)).toHaveTextContent("aluminum-city on mars");
  });
});

describe("You Might Not Need an Effect", () => {
  it("1: the list, the filter and the footer all work with no Effects", async () => {
    render(<Transform />);
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getByText("1 todos left")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("checkbox"));
    expect(screen.getAllByRole("listitem").map((li) => li.textContent)).toEqual(["Get carrots"]);
    await userEvent.type(screen.getByRole("textbox"), "Get biltong");
    await userEvent.click(screen.getByRole("button", { name: "Add" }));
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("2 todos left")).toBeInTheDocument();
  });

  it("2: typing does not recalculate the visible todos", async () => {
    render(<Cache />);
    const before = logged(/getVisibleTodos\(\) was called/);
    expect(before).toBeGreaterThan(0);
    await userEvent.type(screen.getByRole("textbox"), "Get rusks");
    expect(logged(/getVisibleTodos\(\) was called/)).toBe(before);
    await userEvent.click(screen.getByRole("button", { name: "Add" }));
    expect(logged(/getVisibleTodos\(\) was called/)).toBe(before + 1);
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
  });

  it("3: choosing another contact resets the form, and Save and Reset still work", async () => {
    render(<Contacts />);
    const name = () => screen.getByLabelText(/Name/);
    await userEvent.type(name(), " edited");
    await userEvent.click(screen.getByRole("button", { name: "Alice" }));
    expect(name()).toHaveValue("Alice");
    expect(screen.getByLabelText(/Email/)).toHaveValue("alice@mail.com");

    await userEvent.type(name(), " B");
    await userEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(name()).toHaveValue("Alice");
    await userEvent.type(name(), " B");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(screen.getByRole("button", { name: "Alice B" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Taylor" }));
    expect(name()).toHaveValue("Taylor");
  });

  it("4: one message is sent per Send, and reopening the chat sends nothing", async () => {
    render(<SubmitForm />);
    await userEvent.type(screen.getByPlaceholderText("Message"), "Hi");
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(log.mock.calls.map(([line]) => line)).toEqual(["Sending message: Hi"]);
    // The original bug: reopening the chat sent an empty message.
    await userEvent.click(screen.getByRole("button", { name: "Open chat" }));
    expect(logged(/Sending message/)).toBe(1);
    expect(screen.getByPlaceholderText("Message")).toHaveValue("");
  });
});
