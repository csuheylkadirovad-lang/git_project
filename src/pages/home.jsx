import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Home() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div>
      <h1>Welcome to Home!</h1>

      <h2>Hello, {user.name}</h2>

      <p>Username: {user.username}</p>

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Home;
