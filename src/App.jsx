import { useState } from "react";
import "./App.css";
import { FaTrashAlt, FaRegEdit, FaCheckCircle } from "react-icons/fa";

function App() {
  const [items, setItems] = useState([]);
  const [item, setItem] = useState("");
  const [editId, setEditId] = useState(null);

  const addItem = () => {
    if (!item.trim()) return;

    const now = new Date();

    if (editId) {
      setItems(
        items.map((todo) =>
          todo.id === editId ? { ...todo, itemName: item } : todo
        )
      );
      setEditId(null);
      setItem("");
      return;
    }

    setItems([
      ...items,
      {
        id: crypto.randomUUID(),
        itemName: item,
        isChecked: false,
        createdAt: now.toLocaleString(),
      },
    ]);

    setItem("");
  };

  const handleRemove = (id) => {
    setItems(items.filter((task) => task.id !== id));
  };

  const startEdit = (task) => {
    setEditId(task.id);
    setItem(task.itemName);
  };

  const toggleData = (id) => {
    setItems(
      items.map((task) =>
        task.id === id ? { ...task, isChecked: !task.isChecked } : task
      )
    );
  };

  const doneCount = items.filter((task) => task.isChecked).length;
  const progressCount = items.filter((task) => !task.isChecked).length;

  return (
    <div className="app">
      <div className="todo-container">
        <h1>MY TO DO LIST</h1>

        <div className="input-row">
          <input
            type="text"
            placeholder="Enter a task... "
            value={item}
            onChange={(e) => setItem(e.target.value)}
          />
          <button onClick={addItem}>{editId ? "Update" : "Save"}</button>
        </div>

        <div className="stats-row">
          <div className="stat-box">Todo Done : {doneCount}</div>
          <div className="stat-box">Todo On Progress : {progressCount}</div>
        </div>

        <div className="tasks-list">
          {items.map((task) => (
            <div className="task-card" key={task.id}>
              <div className="task-info">
                <span className={task.isChecked ? "done-text" : ""}>
                  {task.itemName}
                </span>
                <small>{task.createdAt}</small>
              </div>

              <div className="task-actions">
               <button className="delete-btn" onClick={() => handleRemove(task.id)}>
  <FaTrashAlt />
</button>

<button className="edit-btn" onClick={() => startEdit(task)}>
  <FaRegEdit />
</button>

<button className="check-btn" onClick={() => toggleData(task.id)}>
  <FaCheckCircle />
</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;