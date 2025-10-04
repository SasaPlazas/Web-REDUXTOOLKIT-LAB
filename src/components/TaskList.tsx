import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../store';
import { deleteTask, updateTask } from '../features/tasksSlice';
import { useState } from 'react';

const TaskList = () => {
  const tasks = useSelector((state: RootState) => state.tasks.items);

  if (tasks.length === 0) {
    return <p>No hay tareas. Agrega una con el formulario.</p>;
  }

  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      {tasks.map((task) => (
        <TaskItem key={task.id} taskId={task.id} />
      ))}
    </div>
  );
};

const TaskItem = ({ taskId }: { taskId: string }) => {
  const dispatch = useDispatch<AppDispatch>();
  const task = useSelector((state: RootState) => state.tasks.items.find((t) => t.id === taskId));
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task?.title ?? '');
  const [description, setDescription] = useState(task?.description ?? '');

  if (!task) return null;

  const save = () => {
    dispatch(updateTask({ id: task.id, title, description }));
    setIsEditing(false);
  };

  return (
    <div style={{ border: '1px solid #444', borderRadius: 8, padding: '1rem', textAlign: 'left' }}>
      {isEditing ? (
        <div style={{ display: 'grid', gap: '0.5rem' }}>
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} />
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button onClick={save}>Guardar</button>
            <button onClick={() => setIsEditing(false)}>Cancelar</button>
          </div>
        </div>
      ) : (
        <>
          <h3 style={{ margin: 0 }}>{task.title}</h3>
          {task.description && <p style={{ marginTop: '0.5rem' }}>{task.description}</p>}
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
            <button onClick={() => setIsEditing(true)}>Editar</button>
            <button onClick={() => dispatch(deleteTask(task.id))}>Eliminar</button>
          </div>
        </>
      )}
    </div>
  );
};

export default TaskList;