import { Component } from 'react';

// The lesson's second task: a class component that shows how many todos
// there are. It has no state of its own. The number arrives as a prop,
// and in a class props are read from this.props.
class Count extends Component {
  render() {
    const { count } = this.props;
    return (
      <p>
        {count} {count === 1 ? 'task' : 'tasks'} to do
      </p>
    );
  }
}

export default Count;
