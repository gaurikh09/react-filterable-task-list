import { useState } from 'react';

const initialTasks = [
  { id: 1, title: 'Review component props', area: 'React fundamentals', status: 'Done', priority: 'Normal' },
  { id: 2, title: 'Wire up task filtering', area: 'State and events', status: 'In progress', priority: 'High' },
  { id: 3, title: 'Practice useEffect cleanup', area: 'Hooks', status: 'To do', priority: 'High' },
  { id: 4, title: 'Read the routing notes', area: 'Router', status: 'Done', priority: 'Normal' },
  { id: 5, title: 'Write a reducer for favorites', area: 'Context and reducers', status: 'To do', priority: 'Normal' },
];

const filters = ['All', 'To do', 'In progress', 'Done'];
const statusStyles = { 'To do': 'neutral', 'In progress': 'attention', Done: 'success' };

export default function TaskList() {
  const [filter, setFilter] = useState('All');
  const [tasks, setTasks] = useState(initialTasks);
  const visibleTasks = filter === 'All' ? tasks : tasks.filter(task => task.status === filter);

  function toggleDone(id) {
    setTasks(current => current.map(task => task.id === id
      ? { ...task, status: task.status === 'Done' ? 'To do' : 'Done' }
      : task));
  }

  return (
    <>
      <div className="controls" aria-label="Filter tasks">
        {filters.map(option => (
          <button className="choice" type="button" key={option} aria-pressed={filter === option} onClick={() => setFilter(option)}>
            {option}
          </button>
        ))}
      </div>
      <p className="result-count" role="status">{visibleTasks.length} of {tasks.length} tasks</p>
      {visibleTasks.length === 0 ? (
        <p className="empty">There are no tasks in this category.</p>
      ) : (
        <ul className="collection">
          {visibleTasks.map(task => (
            <li key={task.id} className="list-row">
              <label className="task-name">
                <input type="checkbox" checked={task.status === 'Done'} onChange={() => toggleDone(task.id)} />
                <span><strong>{task.title}</strong><small>{task.area}</small></span>
              </label>
              <div className="badges">
                {task.priority === 'High' && <span className="badge badge--priority">High priority</span>}
                <span className={`badge badge--${statusStyles[task.status]}`}>{task.status}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
