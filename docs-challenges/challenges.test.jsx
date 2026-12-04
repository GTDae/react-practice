// Renders every solved challenge and checks what the challenge asked for.
import { render, screen, within } from "@testing-library/react";
import Bio from "./1-writing-markup-with-jsx/1-convert-some-html-to-jsx/App.jsx";
import FixTheMistake from "./2-javascript-in-jsx-with-curly-braces/1-fix-the-mistake/App.jsx";
import ExtractInfo from "./2-javascript-in-jsx-with-curly-braces/2-extract-information-into-an-object/App.jsx";
import Expression from "./2-javascript-in-jsx-with-curly-braces/3-write-an-expression-inside-jsx-curly-braces/App.jsx";
import Gallery from "./3-passing-props-to-a-component/1-extract-a-component/App.jsx";
import Avatars from "./3-passing-props-to-a-component/2-adjust-the-image-size-based-on-a-prop/App.jsx";
import Cards from "./3-passing-props-to-a-component/3-passing-jsx-in-a-children-prop/App.jsx";
import PackedIcons from "./4-conditional-rendering/1-show-an-icon-for-incomplete-items-with/App.jsx";
import Importance from "./4-conditional-rendering/2-show-the-item-importance-with/App.jsx";
import Drinks from "./4-conditional-rendering/3-refactor-a-series-of-to-if-and-variables/App.jsx";
import TwoLists from "./5-rendering-lists/1-splitting-a-list-in-two/App.jsx";
import NestedLists from "./5-rendering-lists/2-nested-lists-in-one-component/App.jsx";
import ExtractedRecipe from "./5-rendering-lists/3-extracting-a-list-item-component/App.jsx";
import Poem from "./5-rendering-lists/4-list-with-a-separator/App.jsx";
import { people } from "./5-rendering-lists/1-splitting-a-list-in-two/data.js";

const ZARA = "https://react.dev/images/docs/scientists/7vQD0fPs.jpg";

// React logs a console.error for things like a missing key. Fail on any.
let errors;
beforeEach(() => {
  errors = vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  expect(errors).not.toHaveBeenCalled();
  errors.mockRestore();
});

describe("Writing Markup with JSX", () => {
  it("the pasted HTML is valid JSX and renders", () => {
    const { container } = render(<Bio />);
    expect(container.querySelector(".intro h1")).toHaveTextContent("Welcome to my website!");
    expect(container.querySelector("p.summary b i")).toHaveTextContent("pictures");
    expect(container.querySelectorAll("br")).toHaveLength(2);
  });
});

describe("JavaScript in JSX with Curly Braces", () => {
  it("1: the heading shows the name, not the object", () => {
    render(<FixTheMistake />);
    expect(screen.getByRole("heading")).toHaveTextContent("Gregorio Y. Zara's Todos");
  });

  it("2: the image URL comes from the person object", () => {
    render(<ExtractInfo />);
    expect(screen.getByRole("img", { name: "Gregorio Y. Zara" })).toHaveAttribute("src", ZARA);
  });

  it("3: the URL is built from its four parts", () => {
    render(<Expression />);
    expect(screen.getByRole("img")).toHaveAttribute("src", ZARA);
  });
});

describe("Passing Props to a Component", () => {
  it("1: one Profile component draws both scientists, same output as before", () => {
    render(<Gallery />);
    const sections = document.querySelectorAll("section.profile");
    expect(sections).toHaveLength(2);
    expect(sections[0]).toHaveTextContent(
      "Awards: 4 (Nobel Prize in Physics, Nobel Prize in Chemistry, Davy Medal, Matteucci Medal)",
    );
    expect(sections[1]).toHaveTextContent("Profession: geochemist");
    expect(sections[1]).toHaveTextContent("Awards: 2 (Miyake Prize for geochemistry, Tanaka Prize)");
    expect(within(sections[1]).getByRole("img")).toHaveAttribute(
      "src",
      "https://react.dev/images/docs/scientists/YfeOqp2s.jpg",
    );
  });

  it("2: a small avatar asks for the small file and a large one for the big file", () => {
    render(<Avatars />);
    const [small, large] = screen.getAllByRole("img");
    expect(small).toHaveAttribute("width", "40");
    expect(small.getAttribute("src")).toMatch(/7vQD0fPs\.jpg$/);
    expect(large).toHaveAttribute("width", "120");
    expect(large.getAttribute("src")).toMatch(/7vQD0fPb\.jpg$/);
  });

  it("3: Card wraps whatever children it is given", () => {
    render(<Cards />);
    const cards = document.querySelectorAll(".card > .card-content");
    expect(cards).toHaveLength(2);
    expect(within(cards[0]).getByRole("img", { name: "Aklilu Lemma" })).toBeInTheDocument();
    expect(cards[1]).toHaveTextContent("About");
  });
});

describe("Conditional Rendering", () => {
  const items = () => screen.getAllByRole("listitem").map((li) => li.textContent.trim());

  it("1: a tick when packed, a cross when not", () => {
    render(<PackedIcons />);
    expect(items()).toEqual(["Space suit ✅", "Helmet with a golden leaf ✅", "Photo of Tam ❌"]);
  });

  it("2: importance shown only when it is not zero, and no stray 0", () => {
    render(<Importance />);
    expect(items()).toEqual([
      "Space suit (Importance: 9)",
      "Helmet with a golden leaf",
      "Photo of Tam (Importance: 6)",
    ]);
    expect(screen.getAllByRole("listitem")[0].querySelector("i")).toHaveTextContent("(Importance: 9)");
  });

  it("3: the refactored Drink shows the same facts", () => {
    render(<Drinks />);
    const [tea, coffee] = document.querySelectorAll("section");
    expect([...tea.querySelectorAll("dd")].map((dd) => dd.textContent)).toEqual([
      "leaf",
      "15–70 mg/cup",
      "4,000+ years",
    ]);
    expect([...coffee.querySelectorAll("dd")].map((dd) => dd.textContent)).toEqual([
      "bean",
      "80–185 mg/cup",
      "1,000+ years",
    ]);
  });
});

describe("Rendering Lists", () => {
  it("1: chemists in one list, everyone else in another, nobody lost", () => {
    render(<TwoLists />);
    const [chemists, others] = screen.getAllByRole("list");
    expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toEqual([
      "Chemists",
      "Everyone Else",
    ]);
    const expected = people.filter((p) => p.profession === "chemist").length;
    expect(within(chemists).getAllByRole("listitem")).toHaveLength(expected);
    expect(within(others).getAllByRole("listitem")).toHaveLength(people.length - expected);
    for (const li of within(chemists).getAllByRole("listitem")) expect(li).toHaveTextContent("chemist");
    for (const li of within(others).getAllByRole("listitem")) expect(li).not.toHaveTextContent(" chemist ");
  });

  for (const [label, Component] of [
    ["2: nested maps", NestedLists],
    ["3: with the Recipe component extracted", ExtractedRecipe],
  ]) {
    it(`${label}: three recipes, five ingredients each`, () => {
      render(<Component />);
      expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toEqual([
        "Greek Salad",
        "Hawaiian Pizza",
        "Hummus",
      ]);
      const lists = screen.getAllByRole("list");
      expect(lists).toHaveLength(3);
      for (const list of lists) expect(within(list).getAllByRole("listitem")).toHaveLength(5);
      expect(lists[2]).toHaveTextContent("tahini");
    });
  }

  it("4: a separator between the lines and none at either end", () => {
    const { container } = render(<Poem />);
    const tags = [...container.querySelector("article").children].map((el) => el.tagName);
    expect(tags).toEqual(["P", "HR", "P", "HR", "P"]);
  });
});
