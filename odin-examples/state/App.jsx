import { useState } from 'react';
import './App.css';

const COLORS = ['pink', 'green', 'blue', 'yellow', 'purple'];

function App() {
  const [backgroundColor, setBackgroundColor] = useState(COLORS[0]);
  // A second piece of state is a second useState call.
  const [changeCount, setChangeCount] = useState(0);

  const onButtonClick = (color) => () => {
    // Clicking the colour that is already showing is not a change.
    if (color === backgroundColor) return;
    setBackgroundColor(color);
    setChangeCount(changeCount + 1);
  };

  return (
    <div
      className="App"
      style={{
        backgroundColor,
      }}
    >
      {COLORS.map((color) => (
        <button
          type="button"
          key={color}
          onClick={onButtonClick(color)}
          className={backgroundColor === color ? 'selected' : ''}
        >
          {color}
        </button>
      ))}
      <p className="count">Background colour changes: {changeCount}</p>
    </div>
  );
}

export default App;
