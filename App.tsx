import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/auth/ProtectedRoute';
import Login from './pages/Login';
import MainLayout from './components/layout/Layout'; // <--- Este import es correcto

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route 
        path="/*" 
        element={
          <ProtectedRoute>
            <MainLayout /> {/* <--- Este uso es correcto */}
          </ProtectedRoute>
        } 
      />
    </Routes>
  );
}

export default App;