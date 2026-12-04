// The lesson's task: show something like your favourite food, and try named
// exports. A file can have many named exports. They are imported by their
// exact names, inside curly braces.

export function Bobotie() {
  return (
    <li>
      <strong>Bobotie.</strong> Spiced mince under a baked egg topping, with yellow rice.
    </li>
  );
}

export function Potjiekos() {
  return (
    <li>
      <strong>Potjiekos.</strong> Layers of meat and vegetables, left alone over coals for hours.
    </li>
  );
}

export function MalvaPudding() {
  return (
    <li>
      <strong>Malva pudding.</strong> Warm, sticky, and served with custard.
    </li>
  );
}

// One component built out of the three above.
export function FavouriteFoods() {
  return (
    <section>
      <h2>Favourite food</h2>
      <ul>
        <Bobotie />
        <Potjiekos />
        <MalvaPudding />
      </ul>
    </section>
  );
}
