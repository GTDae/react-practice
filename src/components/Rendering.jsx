// Lists come from arrays with map. Each item needs a key.
function ListItem({ animal }) {
  return <li>{animal}</li>;
}

// Three early returns: no data yet, an empty list, or the list.
// onlyStartingWith shows the ternary operator and the && operator.
export function List({ animals, onlyStartingWith }) {
  if (!animals) {
    return <p>Loading...</p>;
  }
  if (animals.length === 0) {
    return <p>There are no animals in the list!</p>;
  }

  return (
    <ul>
      {animals.map((animal) =>
        !onlyStartingWith || animal.startsWith(onlyStartingWith) ? (
          <ListItem key={animal} animal={animal} />
        ) : null,
      )}
    </ul>
  );
}

// The && pitfall. A 0 on the left of && is not skipped. React renders it.
export function Inbox({ count }) {
  return (
    <p>
      <span data-testid="wrong">{count && <strong>{count} new messages. </strong>}</span>
      <span data-testid="right">{count > 0 && <strong>{count} new messages. </strong>}</span>
      Inbox checked.
    </p>
  );
}

const bigFive = ["Lion", "Leopard", "Elephant", "Rhino", "Buffalo"];

export default function Rendering() {
  return (
    <section>
      <h2>Rendering techniques</h2>
      <h3>The Big Five</h3>
      <List animals={bigFive} />
      <h3>Only the ones starting with L</h3>
      <List animals={bigFive} onlyStartingWith="L" />
      <h3>An empty list</h3>
      <List animals={[]} />
      <h3>No list yet</h3>
      <List />
      <h3>The 0 pitfall</h3>
      <p className="note">The first span below renders a stray 0. The second does not.</p>
      <Inbox count={0} />
    </section>
  );
}
