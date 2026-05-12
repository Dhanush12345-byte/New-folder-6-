import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2>Disney+ Hotstar</h2>
      <button onClick={handleLogout}>Logout</button>
    </nav>
  );
}

export default Navbar;