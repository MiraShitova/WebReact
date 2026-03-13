import TodoItem from "./TodoItem";

function TodoList({ items }) {
  return (
    <div style={{ 
      textAlign: 'left',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px'
    }}>
      {items.map((todo) => (
        <TodoItem key={todo.id} task={todo} />
      ))}
    </div>
  );
}

export default TodoList;