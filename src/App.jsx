import TodoList from "./components/TodoList";

const MY_TASKS = [
  { id: 1, text: "Купити каву", completed: true },
  { id: 2, text: "Зробити ДЗ по React", completed: false },
  { id: 3, text: "Викласти код на GitHub", completed: false },
  { id: 4, text: "Насолоджуватися результатом", completed: false },
];

function App() {
  return (
    <div style={{ 
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-start',
      paddingTop: '50px',
      fontFamily: "'Inter', sans-serif",
      backgroundColor: '#1a1a1a', // Темний фон для всього екрану
      color: '#fff'
    }}>
      <div style={{ 
        width: '100%',
        maxWidth: '400px',
        padding: '30px',
        borderRadius: '20px',
        backgroundColor: '#242424',
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
        textAlign: 'center'
      }}>
        
        {}
        <h1 style={{ 
          fontSize: '2.2rem',
          fontWeight: '800',
          margin: '0 0 25px 0',
          background: 'linear-gradient(45deg, #646cff, #9f64ff)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          lineHeight: '1.2' 
        }}>
          Мій список задач
        </h1>

        {}
        <TodoList items={MY_TASKS} />

        <p style={{ marginTop: '20px', color: '#666', fontSize: '0.8rem' }}>
          Зроблено з на React + Vite
        </p>
      </div>
    </div>
  );
}

export default App;