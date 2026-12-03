import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Demo from './TaskList.jsx';
import './styles.css';

function App() {
  return (
    <main className="shell">
      <header className="page-header">
        <h1>Filterable React task list</h1>
        <p>Filter tasks by status and check them off as you go.</p>
      </header>
      <Demo />
    </main>
  );
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>);
