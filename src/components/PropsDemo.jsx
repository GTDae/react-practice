import Button from "./Button.jsx";

// A component can also receive JSX between its tags. It arrives as "children".
export function Card({ title, children }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      {children}
    </div>
  );
}

export default function PropsDemo({ onOrder = (dish) => console.log(`Ordered: ${dish}`) }) {
  return (
    <section>
      <h2>Passing data between components</h2>
      <Card title="One Button component, three looks">
        <Button />
        <Button text="Don't click me!" color="#ff6b6b" />
        <Button fontSize={20} />
      </Card>
      <Card title="A function as a prop">
        {/* To pass an argument, wrap the call in an arrow function. */}
        <Button text="Order bobotie" handleClick={() => onOrder("bobotie")} />
        <Button text="Order potjie" handleClick={() => onOrder("potjie")} />
      </Card>
    </section>
  );
}
