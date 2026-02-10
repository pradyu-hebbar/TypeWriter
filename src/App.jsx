import { useAuth } from './context/AuthContext';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

function App() {
  const { user } = useAuth();

  return (
    <div className="app-container">
      {user ? <Dashboard /> : <Login />}
    </div>
  );
}

export default App
