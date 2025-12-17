import { useState } from "react";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [taskName, setTaskName] = useState("");
  const [editingId, setEditingId] = useState(null);

  // CREATE
  const addTask = () => {
    if (taskName.trim() === "") return;

    setTasks([
      ...tasks,
      { id: Date.now(), name: taskName, status: "Pending" }
    ]);
    setTaskName("");
  };

  // DELETE
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // UPDATE (Edit)
  const updateTask = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, name: taskName } : task
      )
    );
    setEditingId(null);
    setTaskName("");
  };

  // UPDATE (Status)
  const toggleStatus = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, status: task.status === "Pending" ? "Done" : "Pending" }
          : task
      )
    );
  };

  return (
    <div style={styles.container}>
      <h1>To-Do List System</h1>

      <input
        type="text"
        placeholder="Enter task"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
        style={styles.input}
      />

      {editingId ? (
        <button onClick={() => updateTask(editingId)} style={styles.button}>Update Task</button>
      ) : (
        <button onClick={addTask} style={styles.button}>Add Task</button>
      )}

      <table style={styles.table}>
        <thead>
          <tr>
            <th>Task</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map(task => (
            <tr key={task.id}>
              <td>{task.name}</td>
              <td>{task.status}</td>
              <td>
                <button onClick={() => {
                  setEditingId(task.id);
                  setTaskName(task.name);
                }}>Edit</button>
                <button onClick={() => deleteTask(task.id)}>Delete</button>
                <button onClick={() => toggleStatus(task.id)}>Toggle</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  container: {
    width: "500px",
    margin: "40px auto",
    fontFamily: "Arial, sans-serif",
    textAlign: "center"
  },
  input: {
    padding: "8px",
    width: "70%",
    marginRight: "5px"
  },
  button: {
    padding: "8px 12px",
    marginTop: "10px"
  },
  table: {
    width: "100%",
    marginTop: "20px",
    borderCollapse: "collapse"
  }
};
