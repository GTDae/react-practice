// Props are how a parent hands data to a child. They only flow downwards.
// Destructured in the parameter list, with defaults for anything left out.
export default function Button({ text = "Click me!", color = "#3dff8f", fontSize = 14, handleClick }) {
  const buttonStyle = { color, fontSize: fontSize + "px" };

  return (
    // handleClick is passed as a reference. Writing handleClick() here would
    // call it while rendering, not when the button is clicked.
    <button type="button" onClick={handleClick} style={buttonStyle}>
      {text}
    </button>
  );
}
