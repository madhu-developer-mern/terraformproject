import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "/api/todos";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  const getTodos = async () => {
    const res = await axios.get(API_URL);
    setTodos(res.data);
  };

  const addTodo = async () => {
    if (!text.trim()) return;
    await axios.post(API_URL, { text });
    setText("");
    getTodos();
  };

  const toggleComplete = async (id) => {
    await axios.put(`${API_URL}/${id}`);
    getTodos();
  };

  const deleteTodo = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    getTodos();
  };

  useEffect(() => {
    getTodos();
  }, []);

  return (
    <div style={styles.container}>
      <h1>✅ Todo App</h1>
      <div style={styles.inputRow}>
        <input
          style={styles.input}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter todo"
        />
        <button style={styles.addButton} onClick={addTodo}>
          Add
        </button>
      </div>

      <ul style={styles.list}>
        {todos.map((todo) => (
          <li key={todo._id} style={styles.listItem}>
            <span
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                cursor: "pointer",
              }}
              onClick={() => toggleComplete(todo._id)}
            >
              {todo.text}
            </span>
            <button style={styles.deleteButton} onClick={() => deleteTodo(todo._id)}>
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    width: "400px",
    margin: "60px auto",
    textAlign: "center",
    fontFamily: "sans-serif",
  },
  inputRow: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "20px",
  },
  input: {
    padding: "8px",
    width: "70%",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  addButton: {
    marginLeft: "8px",
    padding: "8px 14px",
    border: "none",
    borderRadius: "6px",
    backgroundColor: "#4CAF50",
    color: "white",
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  listItem: {
    background: "#f4f4f4",
    padding: "8px",
    borderRadius: "6px",
    marginBottom: "10px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  deleteButton: {
    background: "none",
    border: "none",
    color: "red",
    cursor: "pointer",
    fontSize: "16px",
  },
};

export default App;
