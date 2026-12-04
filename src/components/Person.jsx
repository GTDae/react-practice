import { useState } from "react";

// The lesson's Person component with its assignment done: two inputs, either
// of which updates the full name in the heading on every keystroke.
export default function Person() {
  // One object in state. It is never changed in place. Every update builds a
  // new object, because React compares old and new with Object.is and an
  // object that was mutated is still "the same" object.
  const [person, setPerson] = useState({ firstName: "John", lastName: "Doe", age: 100 });

  // The full name is NOT state. It can be worked out from state, so it is
  // worked out on every render. Storing it too would let the two drift apart.
  const fullName = `${person.firstName} ${person.lastName}`;

  // One handler for both inputs. The input's name says which field to change.
  const handleNameChange = (event) => {
    setPerson({ ...person, [event.target.name]: event.target.value });
  };

  // Updater functions. Each receives the latest state, so two calls in a row
  // really do add 2. Two calls of setPerson({ ...person, age: person.age + 1 })
  // would both read the same snapshot and add 1 between them.
  const handleIncreaseAgeTwice = () => {
    setPerson((prev) => ({ ...prev, age: prev.age + 1 }));
    setPerson((prev) => ({ ...prev, age: prev.age + 1 }));
  };

  return (
    <section>
      <h2>More on state</h2>
      <h3 data-testid="full-name">{fullName}</h3>
      <p>Age: {person.age}</p>
      {/* Controlled inputs: the value comes from state, and every keystroke
          goes through onChange back into state. */}
      <p>
        <label>
          First name{" "}
          <input name="firstName" value={person.firstName} onChange={handleNameChange} />
        </label>{" "}
        <label>
          Last name <input name="lastName" value={person.lastName} onChange={handleNameChange} />
        </label>
      </p>
      <button type="button" onClick={handleIncreaseAgeTwice}>
        Add two years
      </button>
    </section>
  );
}
