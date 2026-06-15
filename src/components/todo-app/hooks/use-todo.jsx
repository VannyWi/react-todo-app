import { useState } from "react";

export function useTodo() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [editingTodoId, setEditingTodoId] = useState(null);

  const noTodos = todos.length === 0;
  const isEditing = editingTodoId !== null;

  const saveTodo = () => {
    const text = task.trim();

    if (!text) return;

    if (isEditing) {
      setTodos(
        todos.map((todo) =>
          todo.id === editingTodoId ? { ...todo, text } : todo,
        ),
      );
      setEditingTodoId(null);
      setTask("");

      return;
    }

    const newTodo = {
      id: Date.now(),
      text,
      complete: false,
    };

    setTodos([...todos, newTodo]);
    setTask("");
  };

  const editTodo = (todo) => {
    setTask(todo.text);
    setEditingTodoId(todo.id);
  };

  const cancelEdit = () => {
    setTask("");
    setEditingTodoId(null);
  };

  const completeTodo = (todoId) => {
    setTodos(
      todos.map((todo) =>
        todo.id === todoId ? { ...todo, complete: !todo.complete } : todo,
      ),
    );
  };

  const deleteTodo = (todoId) => {
    setTodos(todos.filter((todo) => todo.id !== todoId));

    if (editingTodoId === todoId) {
      cancelEdit();
    }
  };

  return {
    task,
    setTask,
    isEditing,

    todos,
    noTodos,

    saveTodo,
    editTodo,
    cancelEdit,
    completeTodo,
    deleteTodo,
  };
}
