import { useState } from "react";

// The lesson's example: a button that changes a heading.
export default function HeadingSwitcher() {
  const [heading, setHeading] = useState("Magnificent Monkeys");

  return (
    <>
      <button type="button" onClick={() => setHeading("Radical Rhinos")}>
        Click Me
      </button>
      <h1>{heading}</h1>
    </>
  );
}
