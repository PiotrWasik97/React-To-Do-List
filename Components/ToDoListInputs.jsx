import { useState } from "react";
import "./ToDoListInputs.css";

export function ToDoListInputs() {
  const [taskText, setTaskText] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [taskTime, setTaskTime] = useState("");
  const [taskList, setTaskList] = useState([]);
  const [completedTaskList, setCompletedTaskList] = useState([]);

  function AddNewTask() {
    if (
      taskText.trim() === "" ||
      taskDate.trim() === "" ||
      taskTime.trim() === ""
    ) {
      alert("Please fill out all inputs");
      return;
    }

    const newTask = {
      id: Date.now(),
      text: taskText,
      date: taskDate,
      time: taskTime,
    };

    setTaskList((prev) => [...prev, newTask]);
    setTaskText("");
    setTaskDate("");
    setTaskTime("");
  }

  function handleDeleteTask(id, isCompleted = false) {
    if (isCompleted) {
      setCompletedTaskList((prev) => prev.filter((task) => task.id !== id));
    } else {
      setTaskList((prev) => prev.filter((task) => task.id !== id));
    }
  }

  function completeTask(task) {
    setCompletedTaskList((prev) => [...prev, task]);
    setTaskList((prev) => prev.filter((t) => t.id !== task.id));
  }

  function returnTask(task) {
    setTaskList((prev) => [...prev, task]);
    setCompletedTaskList((prev) => prev.filter((t) => t.id !== task.id));
  }

  return (
    <div className="app-wrapper">
      <div className="to-do-list-inputs">
        <div className="inputs-container">
          <input
            className="text-input"
            type="text"
            placeholder="What needs to be done?"
            value={taskText}
            onChange={(e) => setTaskText(e.target.value)}
          />
          <input
            className="date-input"
            type="date"
            value={taskDate}
            onChange={(e) => setTaskDate(e.target.value)}
          />
          <input
            className="time-input"
            type="time"
            value={taskTime}
            onChange={(e) => setTaskTime(e.target.value)}
          />
          <button className="submit-button" onClick={AddNewTask}>
            Submit
          </button>
        </div>

        <h2>Active Tasks</h2>
        <ul className="task-list">
          {taskList.map((task) => (
            <li key={task.id} className="task-item">
              <div className="task-info">
                <span>{task.date}</span> at <span>{task.time}</span> -{" "}
                <span className="task-text">{task.text}</span>
              </div>
              <div className="task-buttons">
                <button
                  onClick={() => completeTask(task)}
                  className="complete-button"
                >
                  Done
                </button>
                <button
                  onClick={() => handleDeleteTask(task.id)}
                  className="delete-button"
                >
                  X
                </button>
              </div>
            </li>
          ))}
        </ul>

        <h2>Completed Tasks</h2>
        <ul className="completed-task-list">
          {completedTaskList.map((task) => (
            <li key={task.id} className="task-item">
              <div className="task-info">
                <span>{task.date}</span> at <span>{task.time}</span> -{" "}
                <span className="task-text">{task.text}</span>
              </div>
              <div className="task-buttons">
                <button
                  onClick={() => returnTask(task)}
                  className="return-button"
                >
                  Return
                </button>
                <button
                  onClick={() => handleDeleteTask(task.id, true)}
                  className="delete-button"
                >
                  X
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
