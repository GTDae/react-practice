export default function FeedbackForm() {
  function handleClick() {
    // The name is only needed inside this one click. Nothing on the page
    // shows it, so it does not need to survive a render. A plain variable does.
    const name = prompt('What is your name?');
    alert(`Hello, ${name}!`);
  }

  return (
    <button onClick={handleClick}>
      Greet
    </button>
  );
}
