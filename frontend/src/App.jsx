import { useEffect, useState } from "react";
import AuthPage from "./components/AuthPage.jsx";
import Dashboard from "./components/Dashboard.jsx";
import { apiRequest, clearAuth, getStoredAuth, saveAuth } from "./api.js";

function App() {
  const [user, setUser] = useState(getStoredAuth().user);
  const [loading, setLoading] = useState(Boolean(getStoredAuth().token));

  useEffect(() => {
    const verifyUser = async () => {
      const { token } = getStoredAuth();
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const data = await apiRequest("/auth/me");
        setUser(data.user);
        localStorage.setItem("todo_user", JSON.stringify(data.user));
      } catch (error) {
        clearAuth();
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    verifyUser();
  }, []);

  const handleAuthSuccess = (data) => {
    saveAuth(data);
    setUser(data.user);
  };

  const handleLogout = () => {
    clearAuth();
    setUser(null);
  };

  if (loading) {
    return (
      <main className="page-center">
        <div className="loading-card">Loading your tasks...</div>
      </main>
    );
  }

  return user ? (
    <Dashboard user={user} onLogout={handleLogout} />
  ) : (
    <AuthPage onAuthSuccess={handleAuthSuccess} />
  );
}

export default App;
