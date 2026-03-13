function TodoItem({ task }) {
  return (
    <div style={{ 
      display: 'flex',
      alignItems: 'center',
      padding: '12px 15px',
      backgroundColor: '#2a2a2a',
      borderRadius: '10px',
      gap: '12px',
      transition: 'transform 0.2s'
    }}>
      <input 
        type="checkbox" 
        checked={task.completed} 
        readOnly 
        style={{ width: '18px', height: '18px', cursor: 'default' }}
      />
      <span style={{ 
        fontSize: '1rem',
        color: task.completed ? '#888' : '#eee',
        textDecoration: task.completed ? 'line-through' : 'none'
      }}>
        {task.text}
      </span>
    </div>
  );
}

export default TodoItem;