// A component is a JavaScript function that returns markup.
// Its name must start with a capital letter. React reads <greeting /> as a
// plain HTML tag and <Greeting /> as this function.
function Greeting() {
  return <h1>Howzit, and welcome to my React practice.</h1>;
}

// A default export: one per file, imported under any name.
export default Greeting;
