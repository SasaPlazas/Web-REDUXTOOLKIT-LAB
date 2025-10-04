import './App.css';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

function App() {
  return (
    <>
      <section>
        <TaskForm />
        <TaskList />
      </section>
    </>
  );
}

export default App;
