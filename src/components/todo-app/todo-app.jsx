import { Todo } from "./todo";
import { useTodo } from "./hooks/use-todo";
import { TodoControllers } from "./todo-controllers";
import styles from "./todo-app.module.css";

export function TodoApp() {
  const {
    task,
    setTask,
    saveTodo,
    isEditing,
    todos,
    noTodos,
    editTodo,
    cancelEdit,
    completeTodo,
    deleteTodo,
  } = useTodo();

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Aplicacion de tareas</h2>

      <TodoControllers
        task={task}
        saveTodo={saveTodo}
        setTask={setTask}
        isEditing={isEditing}
        cancelEdit={cancelEdit}
      />

      {noTodos && <p className={styles.empty}>No hay tareas</p>}
      {!noTodos && (
        <ul className={styles.list}>
          {todos.map((todo) => (
            <Todo
              key={todo.id}
              todo={todo}
              editTodo={editTodo}
              completeTodo={completeTodo}
              deleteTodo={deleteTodo}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
