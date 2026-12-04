// Renders every solved state challenge and checks what the challenge asked for.
import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Gallery from "./6-state-a-components-memory/1-complete-the-gallery/App.jsx";
import { sculptureList } from "./6-state-a-components-memory/1-complete-the-gallery/data.js";
import StuckForm from "./6-state-a-components-memory/2-fix-stuck-form-inputs/App.jsx";
import CrashForm from "./6-state-a-components-memory/3-fix-a-crash/App.jsx";
import Greet from "./6-state-a-components-memory/4-remove-unnecessary-state/App.jsx";
import TrafficLight from "./7-state-as-a-snapshot/1-implement-a-traffic-light/App.jsx";
import ClockApp from "./8-choosing-the-state-structure/1-fix-a-component-that-s-not-updating/App.jsx";
import TravelPlan from "./8-choosing-the-state-structure/2-fix-a-broken-packing-list/App.jsx";
import StarMail from "./8-choosing-the-state-structure/3-fix-the-disappearing-selection/App.jsx";
import SelectMail from "./8-choosing-the-state-structure/4-implement-multiple-selection/App.jsx";
import SyncedInputs from "./9-sharing-state-between-components/1-synced-inputs/App.jsx";
import FilterableList from "./9-sharing-state-between-components/2-filtering-a-list/App.jsx";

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

const button = (name) => screen.getByRole("button", { name });

describe("State: A Component's Memory", () => {
  it("1: the gallery stops at both ends and can go back", async () => {
    render(<Gallery />);
    const last = sculptureList.length;
    expect(button("Previous")).toBeDisabled();
    for (let i = 1; i < last; i += 1) await userEvent.click(button("Next"));
    expect(screen.getByText(`(${last} of ${last})`)).toBeInTheDocument();
    expect(button("Next")).toBeDisabled();
    // A click that gets past the disabled button must still not crash.
    fireEvent.click(button("Next"));
    expect(screen.getByText(`(${last} of ${last})`)).toBeInTheDocument();
    await userEvent.click(button("Previous"));
    expect(screen.getByText(`(${last - 1} of ${last})`)).toBeInTheDocument();
  });

  it("2: the inputs take typing and Reset clears them", async () => {
    render(<StuckForm />);
    await userEvent.type(screen.getByPlaceholderText("First name"), "Ada");
    await userEvent.type(screen.getByPlaceholderText("Last name"), "Lovelace");
    expect(screen.getByRole("heading")).toHaveTextContent("Hi, Ada Lovelace");
    await userEvent.click(button("Reset"));
    expect(screen.getByPlaceholderText("First name")).toHaveValue("");
    expect(screen.getByRole("heading")).toHaveTextContent("Hi,");
  });

  it("3: sending feedback shows the thank you with no hooks crash", async () => {
    render(<CrashForm />);
    await userEvent.type(screen.getByPlaceholderText("Message"), "Lekker");
    await userEvent.click(button("Send"));
    expect(alert).toHaveBeenCalledWith('Sending: "Lekker"');
    expect(screen.getByRole("heading")).toHaveTextContent("Thank you!");
  });

  it("4: the greeting uses the name just typed, the first time", async () => {
    vi.stubGlobal("prompt", vi.fn(() => "GT"));
    render(<Greet />);
    await userEvent.click(button("Greet"));
    expect(alert).toHaveBeenCalledWith("Hello, GT!");
  });
});

describe("State as a Snapshot", () => {
  it("the alert names what comes next", async () => {
    render(<TrafficLight />);
    await userEvent.click(button("Change to Stop"));
    expect(alert).toHaveBeenLastCalledWith("Stop is next");
    expect(screen.getByRole("heading")).toHaveTextContent("Stop");
    await userEvent.click(button("Change to Walk"));
    expect(alert).toHaveBeenLastCalledWith("Walk is next");
  });
});

describe("Choosing the State Structure", () => {
  it("1: the clock follows the colour picked in the parent", async () => {
    render(<ClockApp />);
    expect(screen.getByRole("heading").style.color).toBe("lightcoral");
    await userEvent.selectOptions(screen.getByRole("combobox"), "midnightblue");
    expect(screen.getByRole("heading").style.color).toBe("midnightblue");
  });

  it("2: the packed count survives deleting a packed item", async () => {
    render(<TravelPlan />);
    expect(screen.getByText("1 out of 3 packed!")).toBeInTheDocument();
    await userEvent.click(screen.getByLabelText(/Travel journal/));
    expect(screen.getByText("2 out of 3 packed!")).toBeInTheDocument();
    // The original bug: deleting a packed item left the packed count too high.
    await userEvent.click(screen.getAllByRole("button", { name: "Delete" })[0]);
    expect(screen.getByText("1 out of 2 packed!")).toBeInTheDocument();
    await userEvent.type(screen.getByPlaceholderText("Add item"), "Biltong");
    await userEvent.click(button("Add"));
    expect(screen.getByText("1 out of 3 packed!")).toBeInTheDocument();
  });

  it("3: the highlight stays on a letter when it is starred", async () => {
    render(<StarMail />);
    const row = () => screen.getByText(/Time to check in!/).closest("li");
    fireEvent.pointerMove(row());
    expect(row()).toHaveClass("highlighted");
    await userEvent.click(row().querySelector("button"));
    expect(row().querySelector("button")).toHaveTextContent("Unstar");
    expect(row()).toHaveClass("highlighted");
  });

  it("4: several letters can be selected and unselected", async () => {
    render(<SelectMail />);
    const boxes = screen.getAllByRole("checkbox");
    expect(screen.getByText("You selected 0 letters")).toBeInTheDocument();
    await userEvent.click(boxes[0]);
    await userEvent.click(boxes[2]);
    expect(boxes.map((b) => b.checked)).toEqual([true, false, true]);
    expect(screen.getByText("You selected 2 letters")).toBeInTheDocument();
    await userEvent.click(boxes[0]);
    expect(boxes.map((b) => b.checked)).toEqual([false, false, true]);
    expect(screen.getByText("You selected 1 letters")).toBeInTheDocument();
  });
});

describe("Sharing State Between Components", () => {
  it("1: typing in either input fills both", async () => {
    render(<SyncedInputs />);
    const [first, second] = screen.getAllByRole("textbox");
    await userEvent.type(first, "braai");
    expect(second).toHaveValue("braai");
    await userEvent.type(second, "vleis");
    expect(first).toHaveValue("braaivleis");
  });

  it("2: typing s leaves Sushi, Shish kebab and Dim sum", async () => {
    render(<FilterableList />);
    expect(screen.getAllByRole("row")).toHaveLength(5);
    await userEvent.type(screen.getByRole("textbox"), "s");
    const names = screen.getAllByRole("row").map((r) => r.cells[0].textContent);
    expect(names).toEqual(["Sushi", "Shish kebab", "Dim sum"]);
  });
});
