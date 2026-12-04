import { Component } from 'react';
import Count from './Count';

class ClassInput extends Component {
  constructor(props) {
    super(props);

    // Each todo now has an id. The text was the key before, which breaks as
    // soon as a todo is edited or two todos say the same thing.
    this.state = {
      todos: [
        { id: crypto.randomUUID(), text: 'Just some demo tasks' },
        { id: crypto.randomUUID(), text: 'As an example' },
      ],
      inputVal: '',
      // Which todo is being edited, and what its input holds. null = none.
      editingId: null,
      editVal: '',
    };

    // Methods of a class are not tied to the object. Passed as an event
    // handler, a method would lose its "this", so each one is bound here.
    this.handleInputChange = this.handleInputChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleDelete = this.handleDelete.bind(this);
    this.handleEdit = this.handleEdit.bind(this);
    this.handleEditChange = this.handleEditChange.bind(this);
    this.handleResubmit = this.handleResubmit.bind(this);
  }

  handleInputChange(e) {
    // setState merges what it is given into the existing state, so only
    // the part that changes needs to be returned.
    this.setState({ inputVal: e.target.value });
  }

  handleSubmit(e) {
    e.preventDefault();
    this.setState((state) => ({
      todos: state.todos.concat({ id: crypto.randomUUID(), text: state.inputVal }),
      inputVal: '',
    }));
  }

  handleDelete(id) {
    this.setState((state) => ({
      todos: state.todos.filter((todo) => todo.id !== id),
      // Deleting the todo that is being edited also ends the edit.
      editingId: state.editingId === id ? null : state.editingId,
    }));
  }

  handleEdit(todo) {
    this.setState({ editingId: todo.id, editVal: todo.text });
  }

  handleEditChange(e) {
    this.setState({ editVal: e.target.value });
  }

  handleResubmit() {
    this.setState((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === state.editingId ? { ...todo, text: state.editVal } : todo,
      ),
      editingId: null,
      editVal: '',
    }));
  }

  render() {
    return (
      <section>
        <h3>{this.props.name}</h3>
        {/* The input field to enter To-Do's */}
        <form onSubmit={this.handleSubmit}>
          <label htmlFor="task-entry">Enter a task: </label>
          <input
            type="text"
            id="task-entry"
            name="task-entry"
            value={this.state.inputVal}
            onChange={this.handleInputChange}
          />
          <button type="submit">Submit</button>
        </form>
        <h4>All the tasks!</h4>
        <Count count={this.state.todos.length} />
        {/* The list of all the To-Do's, displayed */}
        <ul>
          {this.state.todos.map((todo) => {
            const isEditing = todo.id === this.state.editingId;
            return (
              <li key={todo.id}>
                {isEditing ? (
                  <input
                    type="text"
                    aria-label={`Edit task: ${todo.text}`}
                    value={this.state.editVal}
                    onChange={this.handleEditChange}
                  />
                ) : (
                  todo.text
                )}{' '}
                {isEditing ? (
                  <button type="button" onClick={this.handleResubmit}>
                    Resubmit
                  </button>
                ) : (
                  <button type="button" onClick={() => this.handleEdit(todo)}>
                    Edit
                  </button>
                )}{' '}
                <button type="button" onClick={() => this.handleDelete(todo.id)}>
                  Delete
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    );
  }
}

export default ClassInput;
