// The lesson's example: all we know about onClick is that it must be called
// when the button is clicked. What it does is the parent's business.
export default function CustomButton({ onClick }) {
  return <button onClick={onClick}>Click me</button>;
}
