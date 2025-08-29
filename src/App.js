import './App.css';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

// showing the TodoList put together
function App() {
  return (
    <div className='todo-app'>
     <TodoList />
    </div>
  );
}

export default App;
