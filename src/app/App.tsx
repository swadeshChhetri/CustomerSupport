import { BrowserRouter } from "react-router-dom";
import { useEffect } from "react";
import { useAuthStore } from "../hooks/useAuthStore";
import { Toaster } from "react-hot-toast";
import { fetchMe } from "../api/authApi";
import AppRoutes from './router/Approutes';



const App = () => {
  const { loadFromStorage, token, setAuth, logout } = useAuthStore();

  useEffect(() => {
    loadFromStorage();

    const init = async () => {
      try {
        if (!token) return;
        const user = await fetchMe();
        setAuth(user, token);
      } catch (err) {
        logout();
      }
    };

    init();
  }, [token]);
  
  return (
    <BrowserRouter>
     <Toaster position="top-right" reverseOrder={false} />
     <AppRoutes />
    </BrowserRouter>
  );
};

export default App;

