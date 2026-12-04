import Greeting from "./components/Greeting.jsx";
import { FavouriteFoods } from "./components/FavouriteFood.jsx";
import JsxRules from "./components/JsxRules.jsx";
import PropsDemo from "./components/PropsDemo.jsx";
import Rendering from "./components/Rendering.jsx";
import Keys from "./components/Keys.jsx";
import Person from "./components/Person.jsx";
import Effects from "./components/Effects.jsx";
import Lifecycle from "./components/Lifecycle.jsx";

// App is the parent of every other component on the page.
function App() {
  return (
    <>
      <Greeting />
      <FavouriteFoods />
      <JsxRules />
      <PropsDemo />
      <Rendering />
      <Keys />
      <Person />
      <Effects />
      <Lifecycle />
    </>
  );
}

export default App;
