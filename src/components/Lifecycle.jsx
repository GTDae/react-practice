import { Component, useState } from "react";

// The Clock from the side effects lesson, written as a class, to see the
// lifecycle methods next to the useEffect they were replaced by.
//
//   componentDidMount      useEffect(fn, [])           after the first render
//   componentDidUpdate     useEffect(fn, [deps])       after a later render
//   componentWillUnmount   the function fn returns     just before removal
export class ClassClock extends Component {
  constructor(props) {
    super(props);
    this.state = { counter: 0 };
  }

  startTimer() {
    this.key = setInterval(() => {
      this.setState((state) => ({ counter: state.counter + 1 }));
    }, this.props.interval);
  }

  // The component is on the page. Start anything that needs it to be there.
  componentDidMount() {
    this.startTimer();
  }

  // Runs after every re-render, with the props and state from before it.
  // The comparison matters. Without it, any change would restart the timer,
  // and setting state in here without a condition is an endless loop.
  componentDidUpdate(prevProps) {
    if (prevProps.interval !== this.props.interval) {
      clearInterval(this.key);
      this.startTimer();
    }
  }

  // About to be removed. Stop the timer or it runs for ever.
  componentWillUnmount() {
    clearInterval(this.key);
  }

  // render must be pure: no setState, no timers, just markup.
  render() {
    return <p>{this.state.counter} ticks have passed.</p>;
  }
}

export default function Lifecycle() {
  const [interval, setIntervalMs] = useState(1000);
  const [show, setShow] = useState(true);

  return (
    <section>
      <h2>Component lifecycle methods</h2>
      <button type="button" onClick={() => setShow(!show)}>
        {show ? "Unmount the clock" : "Mount the clock"}
      </button>{" "}
      <button type="button" onClick={() => setIntervalMs(interval === 1000 ? 250 : 1000)}>
        Tick every {interval === 1000 ? "250" : "1000"} ms
      </button>
      {show && <ClassClock interval={interval} />}
    </section>
  );
}
