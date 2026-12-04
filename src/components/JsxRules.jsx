// JSX looks like HTML but it is JavaScript. Three rules HTML does not have:
//   1. Return one root element (a fragment <>...</> counts).
//   2. Close every tag, including <input /> and <br />.
//   3. camelCase most attributes: className, strokeWidth, htmlFor.

// The lesson's own HTML, converted. It started as:
//   <h1>Test title</h1>
//   <svg><circle ... stroke-width="2" /></svg>
//   <form><input type="text"></form>
export function ConvertedHtml() {
  return (
    <div>
      <h3>Test title</h3>
      <svg width="50" height="50" viewBox="0 50 50 50" aria-hidden="true">
        <circle cx="25" cy="75" r="20" stroke="green" strokeWidth="2" fill="none" />
      </svg>
      <form>
        <label htmlFor="jsx-demo">A closed input </label>
        <input type="text" id="jsx-demo" />
      </form>
    </div>
  );
}

// Curly braces open a window into JavaScript: any expression can go inside.
const cook = {
  name: "GT",
  dish: "lamb potjie",
  hours: 3,
  theme: { color: "#3dff8f", fontWeight: 700 },
};

export function CurlyBraces() {
  const minutes = cook.hours * 60;
  return (
    <p>
      {/* A value, a calculation, a method call, and an object for style. */}
      <span style={cook.theme}>{cook.name}</span> is making {cook.dish.toUpperCase()}. It needs{" "}
      {cook.hours} hours, which is {minutes} minutes.
    </p>
  );
}

export default function JsxRules() {
  return (
    <section>
      <h2>What is JSX?</h2>
      <ConvertedHtml />
      <CurlyBraces />
    </section>
  );
}
