import styles from "./todo-app.module.css";

export function Todo({ todo, editTodo, completeTodo, deleteTodo }) {
  return (
    <li className={styles.todo}>
      <span
        className={`${styles.todoText} ${todo.complete ? styles.completed : ""}`}
        onClick={() => completeTodo(todo.id)}
      >
        {todo.text}
      </span>

      <button className={styles.button} onClick={() => editTodo(todo)}>
        Editar
      </button>

      <button
        className={`${styles.button} ${styles.deleteButton}`}
        onClick={() => deleteTodo(todo.id)}
      >
        Eliminar
      </button>
    </li>
  );
}
