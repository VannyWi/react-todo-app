import styles from "./todo-app.module.css";

export function TodoControllers({
  task,
  setTask,
  saveTodo,
  isEditing,
  cancelEdit,
}) {
  return (
    <div className={styles.controls}>
      <input
        className={styles.input}
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Escribe tu tarea..."
      />
      <button className={styles.button} onClick={saveTodo}>
        {isEditing ? "Guardar" : "Agregar"}
      </button>
      {isEditing && (
        <button className={styles.button} onClick={cancelEdit}>
          Cancelar
        </button>
      )}
    </div>
  );
}
