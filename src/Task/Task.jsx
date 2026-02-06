import { useState, useEffect } from "react";
import "./Task.css";

function Task({filter}) {
  const [newInput, setNewInput] = useState("");
  const [category, setCategory] = useState("");
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!newInput.trim() || !category) return; //Checks to see if input is empty or if category was selected. If it wasn't selected or no input, then don't submit

    const newTask = {
      id: Date.now(), //current timestamp in milliseconds for unique ID
      text: newInput,
      category: category,
    };

    setTasks([...tasks, newTask]);
    setNewInput("");
    setCategory("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

const categoryStyles = {
  Personal: {
    backgroundColor: "#fff3b0",
    color: "#7a5c00",
  },
  School: {
    backgroundColor: "#c7f9cc",
    color: "#14532d",
  },
  Work: {
    backgroundColor: "#cce3ff",
    color: "#1e3a8a",
  },
};

const filteredTasks =
  filter === "All"
    ? tasks
    : tasks.filter((task) => task.category === filter);



  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Add a new task..."
          value={newInput}
          onChange={(e) => setNewInput(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Select a category</option>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="School">School</option>
        </select>

        <button
          type="submit"
          disabled={!newInput.trim() || !category}
        >
          Submit
        </button>
      </form>

      <div className="task-container">
        <h2>Tasks</h2>

        {filteredTasks.map((task) => (
          <div className="task-card" key={task.id}>
            <div className="card-left">
              <p style={categoryStyles[task.category]}>{task.category}</p>
              <span>{task.text}</span>
            </div>

            <div className="card-right">
              <button className="delete-btn" onClick={() => deleteTask(task.id)}>
                ✖ Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Task;
